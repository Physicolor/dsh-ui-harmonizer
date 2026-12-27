# Conversation margins · uiHarmony 1.1

This is an optional community service supplied by DSH UI Harmonizer. A placement describes **residual space inside the conversation**. Harness controls the window, transcript, composer and sidebar. The service does not add a host slot, move another plugin’s DOM or change anyone’s saved width.

## Choose the surface first

- For an extra section of the native summary, check `conversation.session.panel.section` on the target host. In Desktop 0.3.0-rc.3, Harness owns the single `conversation.chat.aside`. Never replace it to fit a widget.
- A lasting file view alongside chat belongs in a right sidebar pane. A view of the same conversation can use `conversation.view`. A single interaction next to the input belongs near its trigger.
- Use a margin for optional, glanceable content. Reserve turn navigation, resizing, scrolling, approvals and message input. Leave inactive portions of a floating layer transparent to pointer events. Give users a separate way to reach the content.
- The host can decide to hide its summary. Keep that choice. A vertically stacked summary and widget deck consume one strip. If the user opens the sidebar and the strip still fits, keep it interactive. If it no longer fits, yield temporarily and restore the previous choice on close.

See the [placement guide](plugin-design-guide.md) for the full decision table. The older 0.2 runtime inventory describes a different API surface.

## Use a grant

Resolve the optional service from the DSH client context once the provider is present. Tie cleanup to the lifetime of the consumer. This example assumes the caller owns a fixed-position container for secondary content, outside a transformed ancestor. `showFallback` controls another entry point, such as a menu action.

```ts
function mountPreview(ctx, element, showFallback) {
  const service = ctx.get('uiHarmony')
  if (!service || typeof service.railSlots !== 'function') {
    element.hidden = true
    showFallback(true)
    return () => {}
  }
  const id = 'my-plugin:preview'
  const unregister = service.registerSurface({
    id, role: 'right-rail', occupancy: 'block',
    minWidth: 192, preferredWidth: 252, priority: 0, order: 10,
  })
  const sync = () => {
    const grant = service.railSlots('right').find(slot => slot.id === id)
    const budget = service.railBudget('right')
    const visible = Boolean(grant?.width && budget.bottom - budget.top >= 120)
    element.hidden = !visible
    element.inert = !visible
    showFallback(!visible)
    if (visible) Object.assign(element.style, {
      position: 'fixed', right: grant.inset + 'px',
      width: grant.width + 'px', top: budget.top + 'px',
      maxHeight: (budget.bottom - budget.top) + 'px', overflow: 'auto',
      boxSizing: 'border-box',
    })
  }
  const unsubscribe = service.onChange(sync)
  sync()
  return () => {
    unsubscribe()
    unregister()
    element.remove()
  }
}
```

Call this only when the user has enabled the preview. Release the declaration when the user closes it. A transient zero grant is distinct from a user choosing to close it. Defer focus to a visible control when the preview must yield. On hosts without this service, use the fallback directly. Rebind on service replacement if the host supports it.

## What the service guarantees

| API | Meaning |
| --- | --- |
| `registerSurface(surface)` | Returns a disposer. Use a globally unique, stable ID such as `package:purpose`. Re-registering replaces that ID. Disposing an older registration leaves the newer one intact. |
| `surfaces()` | All declarations, including informational roles. An unregistered window cannot be inferred from this list. |
| `railBudget(side)` | CSS pixels. `total` is the room left after known host controls and an existing summary or widget strip. `reserved` includes gaps, `free` is the remainder. `top` and `bottom` are viewport Y coordinates. |
| `railSlots(side)` | Ordered grants with `id`, `inset`, `width` and `deferred`. Insets start at the corresponding physical viewport edge. The side defaults to `right`. |
| `effectiveWidth(id)` | Granted width or zero for an unknown or deferred surface. |
| `onChange(listener)` | Returns an unsubscribe function. Reread the budget and grant after changes. Do not re-register from the listener. |
| `glassAware()` | The current material preference. Use semantic colors. |

Registrations with role `left-rail` or `right-rail`, finite positive `minWidth` and occupancy other than `float` compete for space. Other declarations remain informational for compatibility with 1.0. Neither `occupies` nor `widthVariable` requests a grant.

Higher numeric priority comes first, then lower order, then stable ID in ascending order. First fit every minimum in this order with a 12 CSS pixel gap between granted neighbors. Then distribute remaining space up to `preferredWidth` in the same order. For example, 265 pixels can hold two cards with minima of 120 and 130. The first can grow to 123 after reserving the gap. A request that cannot fit is deferred with width zero. A smaller subsequent request may still fit. Budget state is `none` when there is no space or all requests are deferred, `partial` when only some fit and `open` otherwise.

Measurements settle after host movement. During a recognized grid transition or drag, the service temporarily returns zero for viewport-relative grants. Keep registrations and user choices intact. Recheck on change and suspend the overlay while its grant is zero. Avoid animating an independent padding reservation. There is no global layer registry and no automatic coordination of arbitrary unregistered overlays.

## Verification

Exercise both sides, zero room, exact-fit boundaries, priority ties, hot replacement, provider removal and return from a hidden state. Test actual controls by pointer and keyboard at rest. Check both opening and closing, narrow and wide windows, a resized sidebar and reduced motion. Run `npm test` and the [isolated layout checks](../scripts/verify/README.md).
