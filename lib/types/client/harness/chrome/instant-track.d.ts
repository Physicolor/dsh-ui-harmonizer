/**
 * Right-panel toggle: the track lands in one frame, the conversation glides, and
 * the panel slides over the space it took.
 *
 * WHAT THE MOTION IS
 *
 * The frame's grid track is snapped to its final value in the click's own task
 * (`data-enhc-instant` + finishing the 1ms transition that publishes the beat
 * dsh-widgets' rail yield reads), the conversation's CONTENT BOX is squeezed by a
 * CSS transition on the same 300ms curve (`beginPinch`), and the right-hand
 * occupant rides the product's own slide — or the keyframe this module's
 * stylesheet adds for the OPEN direction (`data-enhc-opening`).
 *
 * The pinch is three writes and one variable:
 *
 *   1. at the click, before the product writes the track, the conversation
 *      viewport (`_scrollBody`) is pinned to its CURRENT width. That width is the
 *      wider of the two resting states (the panel takes 768px out of the closed
 *      one), and pinning it is what keeps the clip from shrinking under the
 *      transcript in the commit frame;
 *   2. in the commit's own task the pin is released long enough to READ the
 *      product's target geometry, then re-applied at the wider of the two widths
 *      with `padding-right` set to the value that reproduces the pre-toggle
 *      content box;
 *   3. `padding-right` is eased to the value that reproduces the post-toggle
 *      content box. Both things the conversation is laid out against — the
 *      column's `margin: 0 auto` centring and its responsive `max-width` — follow
 *      continuously instead of stepping, and the clip's border box never moves;
 *   4. `--dsh-chat-user-width`, the product's own measure for the column (written
 *      inline on the conversation wrapper in the same commit that writes the
 *      track), is registered as an animatable `<length>` and carries the same
 *      300ms curve, so `max-width` interpolates on that clock too;
 *   5. when the padding transition ends, the pin, the padding and the owner's
 *      transition are dropped in ONE task, and the content box does not move.
 *
 * WHY THE CLIP IS PINNED, AND WHY PADDING IS THE CHANNEL
 *
 * The conversation is not one box: the transcript column and the composer capsule
 * both live inside `_scrollBody`, the scroll container, and its padding box is
 * the clip (measured: 1425px wide closed, 657px open, a 5px scrollbar, and the
 * panel's column — 768px of it — is taken out of it in the SAME commit that
 * writes the track). A cover that only moved a box was therefore painted outside
 * the new clip from its very first frame: measured on a 1707x1067 window, 588px
 * of transcript at its old 466px left edge ran 117px past the 937px clip and the
 * panel's surface covered that strip — the report "the area appears pressed
 * against the sidebar and only then translates". Holding the clip is what removes
 * that, and it is also what makes padding a legal channel: with the border box
 * pinned, `padding-right` IS the distance from the content box's right edge to
 * the clip's edge, so a transition on it is the squeeze itself.
 *
 * WHY A TRANSITION AND NOT A PER-FRAME CARRY
 *
 * The previous answer, retained below uncalled as the rollback path (`startFlip`,
 * `startWidthCarry`, `MOTION_ENABLED = false`), carried each payload box by left
 * + width inside the pinned clip. It is geometrically exact, but the transcript
 * re-wraps on every frame of the ease and every frame needs a JavaScript
 * measurement: measured 5-6 painted positions per 300ms toggle on a long
 * conversation, and on a 2.9k-node one the animated width cost p50 7.3ms /
 * p90 53.8ms per frame (4.2 / 8.2 idle-adjacent), ~4x that on the long threads
 * this product is used for. The pinch does the same "hold the clip, move the
 * content box" with one property change the browser interpolates itself:
 * measured 6+ intermediate widths per toggle, all three transitions starting in
 * the same millisecond, and no JavaScript on the animation frames.
 *
 * The header is the one host carried by WIDTH instead, because its LEFT edge is
 * pinned to the left column and only its right edge travels; its content (the
 * tabs, the badge pool, the right-hand buttons) is small enough that the reflow
 * per frame is cheap, and the alternative — a positional offset — cannot widen a
 * title column.
 *
 * WHY THE SNAP EXISTS (unchanged)
 *
 * `harness/frame-column-transition.module.css` keeps the AppFrame's
 * `grid-template-columns` transition permanently, because DSH 0.2.0 gates it
 * behind `[data-animating]` and sets that attribute on the same commit that
 * writes the new track — so the transition never starts. That permanent tween is
 * right for the LEFT panel, whose track change costs one relayout. It is wrong
 * for the RIGHT panel, because opening/closing it rewrites a LAYOUT property
 * across the whole frame:
 *
 *   measured (1707x1067, one right-panel toggle, long conversation loaded)
 *     - the center track eases 1427px -> 659px, and every frame of the 300ms
 *       window re-lays out the entire frame (scrollHeight 10857 -> 10905 ->
 *       10929 -> stable);
 *     - the product's own ResizeObserver wakes per frame: 27 callbacks against
 *       10 for the equivalent left-panel toggle (3.7x);
 *     - main-thread exclusive time in that window goes to UpdateLayoutTree
 *       (506.8ms of a 987.0ms busy window; Layerize 210.3ms, Paint 71.3ms),
 *       i.e. the thread is re-styling and re-laying out, not painting — while
 *       the compositor thread spends 0.6ms and the GPU thread 0ms;
 *     - sampled at frame granularity the whole 226ms ease produced 3 frames
 *       (~13fps inside the window, 70-80fps outside it).
 *
 * The track is snapped by setting `data-enhc-instant` on `<html>` in a
 * CAPTURE-phase listener, i.e. before the product's own handler writes the new
 * track — a bubble-phase or observer-based gate is too late, because the
 * before-change style is already the after-change one by then. It is an
 * attribute rather than a class because the theme observer on `<html>`'s
 * `class` would rebuild the material layer on each write (measured 6.74ms); see
 * `INSTANT_ATTR`.
 *
 * WHY THE GATE IS FINISHED, NOT SKIPPED
 *
 * `0.001s` is deliberate (a transition is what publishes the `transitionrun`
 * beat dsh-widgets' rail yield reads, and `0s` — i.e. no transition at all —
 * costs that beat), but a NON-ZERO duration also means the computed value is
 * still the OLD one for the whole rendering step that starts the transition:
 * measured in isolation, `transition: width 0.001s` reads 700px in the step that
 * writes 200px and 200px only in the next one. So the step whose paint should
 * hold the new layout does not lay the new track out at all — while the
 * product's panel slide needs no layout and starts in that very step.
 *
 * Finishing the gate's transitions in the microtask that follows the product's
 * own track write settles the value inside that same task, so the layout, the
 * product's own ResizeObserver, the carry and the slide all land in ONE
 * rendering step. The transition still runs and still dispatches
 * `transitionrun`/`transitionstart`/`transitionend`, which is the whole point of
 * keeping it (`finish()` in a `MutationObserver` callback on the writing task
 * reads the new value in that task and still emits run/start/end — verified in
 * isolation before this was written).
 *
 * WHY THE OPEN DIRECTION NEEDS A SLIDE OF ITS OWN
 *
 * The product's occupant owns two rules (module `OUqwTW`):
 *
 *   [data-dockkit-host=dock]                            { transform: translateX(var(--dsh-sidebar-width));
 *                                                         visibility: hidden;
 *                                                         transition: transform .3s, visibility 0s linear .3s }
 *   [data-sidebar-right-open] [data-dockkit-host=dock]  { transform: none; visibility: visible;
 *                                                         transition: transform .3s }
 *
 * so the slide is written for BOTH directions — but it only ever RUNS on the
 * close. `SidebarPanel` renders `DockLayout` while expanded, i.e. React mounts
 * the dock IN THE SAME COMMIT that sets `data-sidebar-right-open`; a newly
 * created element has no before-change style, so no transition starts and the
 * dock is inserted directly at its resting rect. `frame-column-transition.module.css`
 * restores the missing half as a keyframe slide (`anim_enhc-panel-glide-in`),
 * which needs no before-change style.
 *
 * WHY THE PANEL'S SURFACE IS NO LONGER PAINTED
 *
 * An earlier build filled the strip the dock had not covered yet with the panel's
 * own surface (read from the dock's first painted child), because the
 * conversation had already shrunk away and the strip showed the frame's
 * background — a grey block that appeared first and was then covered. With the
 * clip held the strip is painted with the CONVERSATION, which is what belongs
 * there while the panel is still arriving, so that fill would now hide the very
 * motion this module is for. Nothing else needed it: the dock covers the strip
 * by the end of the slide.
 *
 * Layer: harness/chrome (DOM behaviour aimed at the DSH shell's own chrome).
 * Seams: `<html>` root classes the harness stylesheet keys on, the product's own
 * `data-sidebar-right-*` toggle attributes, `data-conversation-scroll`, and the
 * hashed module classes the conversation is built from (`_frame`, `_scrollBody`,
 * `_column`, plus the composer bar and header slots the product publishes). No
 * private class names are invented; every hashed one is a suffix match.
 *
 * Everything here is behaviour, not policy: whether any of it runs is decided by
 * the `enhc-panel-glide` root class, which `core/apply.ts` flips from the
 * Settings switch. The CSS gate is written against both
 * (`html.enhc-panel-glide[data-enhc-instant]`), so with the setting off this
 * module is inert twice over.
 */
/** Root class `core/apply.ts` keeps while the user has the option enabled. */
export declare const PANEL_GLIDE_CLASS = "enhc-panel-glide";
/**
 * Mount the right-panel motion. Returns the disposer `ctx.effect` wants; the
 * listener, the pending timer, the snap class, the carry and the reservation
 * hold all go away with it.
 */
export declare function mountInstantTrack(): () => void;
