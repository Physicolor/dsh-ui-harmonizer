/**
 * Browser entry. Install the harmony service, publish the initial preferences,
 * then attach reversible layout, settings and motion adapters. Keep groups
 * usable on earlier Harness versions that only declare settings.general.item.
 */
export type {
  HarmonyService, HarmonySurface, HarmonySurfaceRole, RailBudget, RailPlacement, RailSide,
} from './core/harmony/contract.ts'
import * as React from 'react'
import * as Primitives from '@deepseek-ai/dsh-client-ui-primitives'
import type { Context as ClientContext } from '@deepseek-ai/cordis'
// Stylesheets: ONE entry, imported in the order the layers must cascade in.
// The former single `enhancer.module.css` is split by target (harness /
// plugins/<package> / self) — see styles/index.ts for the order contract.
import './styles/index.ts'
import { GeneralHeader } from './self/settings/general-header.tsx'
import { SettingsGeneralRow, type GeneralGroup } from './self/settings/general-rows.tsx'
import { adoptSharedWidth, writeChatWidth } from './harness/chat-width.ts'
import { applyState, disposeDynamicStyle } from './core/apply.ts'
import { loadState } from './core/state-store.ts'
import type { EnhancerState } from './core/state-model.ts'
import { FONT_PRESETS } from './self/font-presets.ts'
import { mountTitleTooltips } from './harness/chrome/title-tooltip.ts'
import { createCompatibility, mountAdapterPolicy, ownerId } from './core/harmony/compatibility.ts'
import { mountPluginParts } from './harness/settings-header/plugin-parts.ts'
import { mountPluginSurfaces } from './harness/plugin-surfaces.ts'
import { getDoctorSectionLabel } from './core/i18n.ts'
import { createHarmonyRuntime } from './core/harmony/runtime.ts'
import { DoctorView } from './self/doctor/view.tsx'
import { mountSettingsPageHeaders } from './harness/settings-header/reconciler.ts'
import { mountMenuAnchorWidth } from './harness/chrome/menu-anchor.ts'
import { mountStyleKeeper } from './harness/chrome/style-keeper.ts'
import { mountFrameTrackTransition } from './harness/chrome/frame-track.ts'
import { mountInstantTrack, PANEL_GLIDE_CLASS } from './harness/chrome/instant-track.ts'
import { mountSurfaceMotion } from './harness/chrome/surface-motion.ts'
import { mountHistory } from './harness/chrome/history.ts'
import { mountHeaderFit } from './harness/header-fit.ts'
import { mountTurnNavigatorRoom } from './harness/turn-navigator-room.ts'
import { mountRailSpace } from './harness/rail-space.ts'

/**
 * Plugin id stamped on every style tag we own, and the label on every
 * `ctx.effect` (fiber diagnostics). ONE spelling: the historical
 * `harness-ui-enhancer` survived in three places (here, tsdown.config.ts's
 * bundle id, title-tooltip's tag id) and the loader could only sweep the tags
 * that matched its own id — the tooltip bubble's stylesheet leaked on unload
 * because of it. `dsh-ui-harmonizer` is the package name and the loader's id.
 */
const PLUGIN_ID = 'dsh-ui-harmonizer'
const SESSION_HEADER = '[data-slot="conversation.session.header"]'

/** Streaming chat and widget updates must not rescan the document for tabs. */
function headerChanged(changes: MutationRecord[]): boolean {
  for (const change of changes) {
    if (change.target instanceof Element && change.target.closest(SESSION_HEADER)) return true
    for (const node of change.addedNodes) {
      if (node instanceof Element && (node.matches(SESSION_HEADER) ||
          (node.childElementCount && node.querySelector(SESSION_HEADER)))) return true
    }
  }
  return false
}

/** Required services: the slot registry (React is a platform module). */
export const inject = ['slots']

/**
 * Client plugin body: restore persisted state, apply CSS, register surfaces.
 * @param ctx - client root context.
 */
export function apply(ctx: ClientContext): void {
  const state: EnhancerState = loadState()
  const compatibility = createCompatibility(ctx.slots as Parameters<typeof createCompatibility>[0])
  ctx.effect(() => mountAdapterPolicy(compatibility), `${PLUGIN_ID}: stylesheet preferences`)

  // Turn navigator room (turn-navigator-room.ts). The product hides 轮次导航 with
  // a container query on the navigator's own slot, whose inline size is the
  // conversation scroll box's content width — so any plugin's `padding-right`
  // reservation on that box switches the navigator off while the transcript
  // still has room to spare. This publishes the free width beside the transcript
  // and the stylesheet re-allows the navigator when it genuinely fits; with no
  // measurement the navigator keeps the product's own behaviour.
  ctx.effect(() => mountTurnNavigatorRoom(), `${PLUGIN_ID}: turn navigator room`)

  // Harmony Contract runtime: publishes the negotiation variables on <html> and
  // exposes `ctx.get('uiHarmony')` so other plugins DECLARE what they occupy
  // instead of being measured by guesswork. The disposer removes the service,
  // the variables and the material watcher together with the fiber.
  const harmony = createHarmonyRuntime(
    (name, value) => ctx.reflect.provide(name, value),
  )
  ctx.effect(() => () => harmony.dispose(), `${PLUGIN_ID}: harmony contract`)
  ctx.effect(() => mountRailSpace(harmony, compatibility), `${PLUGIN_ID}: conversation margins`)

  // Declare our own surface so the Doctor's inventory is not empty and any
  // co-tenant can avoid it by reading the contract rather than our CSS.
  ctx.effect(() => {
    const disposers = [
      harmony.service.registerSurface({
        id: 'dsh-ui-harmonizer:settings-rows',
        role: 'settings-page',
        tokens: ['--dsw-alias-border-l2', '--dsw-alias-state-business-primary'],
        opaque: false,
        note: 'the rows in Settings → General, plus the UI Compatibility page',
      }),
    ]
    return () => { for (const dispose of disposers) dispose() }
  }, `${PLUGIN_ID}: surface declarations`)

  // Fiber-scoped cleanup: the dynamic style tag and root properties disappear
  // when this plugin stops, updates, or is removed.
  ctx.effect(() => {
    applyState(state)
    return disposeDynamicStyle
  }, `${PLUGIN_ID}: css lifecycle`)

  // REMOVED (0.9.0): the better-sidebar toggle-state sync.
  //
  // It keyed on `.nArs4W_panelHidden` / `.nArs4W_bottomPanelHidden`, two hashed
  // CSS-module classes, and the whole-height toggle-cluster seat it drove
  // targeted `nArs4W_toggleCluster`. Measured against the installed
  // dsh-better-sidebar 0.24.1 (CSS-module map: 192 keys): `panelHidden`,
  // `toggleCluster` and `panelResize` are all absent, and the plugin has not
  // published `--dsh-sidebar-width` since 0.19.0 — it registers its controls
  // into the product's own header seats and publishes `--dsh-title-bar-strip` /
  // `--dsh-sidebar-height` instead.
  //
  // Consequence of keeping it: `panelOpen` was permanently `true` whenever the
  // panel node existed, so `html.enhc-panel-open` latched on and the "compact
  // floating seat" became the default shape — the seat design running backwards,
  // silently. The mechanism is deleted rather than repaired: reading another
  // plugin's private classes is the thing the Harmony Contract exists to stop,
  // and the surface it styled no longer exists.

  // Relocate the session tabs (对话/轨迹) into the title row, right after the
  // header actions, so the header is a single line and the tabs read as
  // capsule segments next to the 创作模式 badge. Pure DOM move — the product
  // still owns the tab logic (aria-selected/class updates land on the same
  // node, and if a re-render ever rebuilds it, the observer moves it back).
  // The lookup is scoped to the session header container so unrelated "_tabs"
  // elements (e.g. the plugin-market tabs in the settings panel) are never
  // mistaken for the conversation tabs.
  //
  // REVERSIBLE (fixed 2026-09-30): the move used to be one-way. The disposer
  // only called `observer.disconnect()`, so the tabs stayed inside the title
  // cluster after the plugin stopped or hot-reloaded — and because the product
  // renders them back where ITS tree says they belong on the next commit, the
  // residue showed up as the tabs flickering between two seats on every load.
  // The first move therefore records (parent, nextSibling) of the ORIGINAL seat
  // and the disposer puts the node back exactly there. Per the lifecycle
  // contract: skip the restore when the original parent has left the document
  // (its whole subtree is React's to discard), and stay idempotent — the guard
  // below means a node already back home is never moved a second time.
  ctx.effect(() => {
    let origin: { parent: Node, nextSibling: Node | null, element: Element } | null = null
    const relocateTabs = (): void => {
      const header = document.querySelector(SESSION_HEADER)
      // Replacement headers own their layout. Require the host row, title,
      // utility and view seats together before moving a React-owned tab strip.
      const row = header?.querySelector(':scope > [class$="_titleRow"]')
      const titleCluster = row?.querySelector(':scope > [class$="_titleCluster"]')
      const actions = titleCluster?.querySelector(':scope > [class$="_headerActions"]')
      const tabs = header?.querySelector(':scope > [class$="_tabs"]')
      if (!header || !titleCluster || !tabs || !actions || header.matches('[data-plugin]:not([data-plugin^="@deepseek-ai/"])') ||
          !titleCluster.querySelector(':scope > [class$="_crumbs"]') ||
          !row?.querySelector(':scope > [class$="_headerUtilities"]') ||
          !tabs.querySelector('[data-conversation-tabs][role="tablist"]')) return
      if (origin?.element !== tabs) origin = { parent: tabs.parentNode as Node, nextSibling: tabs.nextSibling, element: tabs }
      tabs.setAttribute('data-enhc-relocated', '')
      titleCluster.insertBefore(tabs, actions.nextSibling)
    }
    relocateTabs()
    const observer = new MutationObserver(records => { if (headerChanged(records)) relocateTabs() })
    observer.observe(document.body, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      const tabs = origin?.element
      tabs?.removeAttribute('data-enhc-relocated')
      // `isConnected` on the recorded parent is the "the original seat still
      // exists" test; a detached parent would make the restore a move into a
      // garbage subtree. `tabs.parentElement === titleCluster` keeps this
      // idempotent: already home ⇒ nothing to do.
      if (!tabs?.isConnected || origin === null) return
      if (!(origin.parent as Element).isConnected) return
      if (!tabs.parentElement?.matches('[class$="_titleCluster"]')) return
      const ref = origin.nextSibling?.parentNode === origin.parent ? origin.nextSibling : null
      origin.parent.insertBefore(tabs, ref)
    }
  }, `${PLUGIN_ID}: session tabs relocation`)

  // The bottom-workbench toggle (dsh-better-sidebar's BottomDockToggle, marked
  // with `data-dsh-bottom-toggle`) registers into the session header's utilities
  // seat, which sits BETWEEN the header actions and the product's own right-bar
  // button — so it lands mid-row instead of at the row's right edge. Move its
  // wrapper to the end of the title cluster so it becomes the last control of the
  // header row, which is where a panel toggle is expected. Pure DOM move: the
  // plugin keeps ownership of the button, its aria state and its click handler,
  // and a re-render that rebuilds the cluster is re-placed by the observer.
  //
  // REVERSIBLE (fixed 2026-09-30): same one-way defect as the tabs above — the
  // disposer left the wrapper parked at the end of the cluster, so a disabled or
  // hot-reloaded plugin kept a foreign node in the header row. The first move
  // records the wrapper's original (parent, nextSibling) and the disposer puts
  // it back; a detached original parent makes the restore a no-op, and the
  // "already the last child" guard keeps a repeated move / dispose idempotent.
  const mountBottomToggle = (): (() => void) => {
    let origin: { parent: Node, nextSibling: Node | null, element: HTMLElement } | null = null
    const placeBottomToggle = (): void => {
      const button = document.querySelector(SESSION_HEADER + ' [data-dsh-bottom-toggle]')
      const holder = button === null ? null : button.parentElement
      const cluster = holder === null ? null : holder.parentElement
      if (holder === null || cluster === null) return
      if (!cluster.className.includes('_titleCluster')) return
      if (cluster.lastElementChild === holder) return
      if (origin?.element !== holder) origin = { parent: holder.parentNode as Node, nextSibling: holder.nextSibling, element: holder }
      cluster.appendChild(holder)
    }
    placeBottomToggle()
    const observer = new MutationObserver(records => { if (headerChanged(records)) placeBottomToggle() })
    observer.observe(document.body, { childList: true, subtree: true })
    return () => {
      observer.disconnect()
      const holder = origin?.element
      if (!holder?.isConnected || origin === null) return
      if (!(origin.parent as Element).isConnected) return
      // Only a wrapper this instance actually parked (i.e. still inside the
      // title cluster) is ours to return; one the product re-seated itself is
      // left alone.
      if (!holder.parentElement?.className.includes('_titleCluster')) return
      const ref = origin.nextSibling?.parentNode === origin.parent ? origin.nextSibling : null
      origin.parent.insertBefore(holder, ref)
    }
  }
  ctx.effect(() => {
    let stop: (() => void) | undefined
    const reconcile = (): void => {
      if (compatibility.effective('dsh-better-sidebar') !== 'native') stop ??= mountBottomToggle()
      else { stop?.(); stop = undefined }
    }
    reconcile()
    const unsubscribe = compatibility.subscribe(reconcile)
    return () => { unsubscribe(); stop?.() }
  }, `${PLUGIN_ID}: bottom-panel toggle placement`)

  // Settings page headers — ONE architecture for every page (settings-page.ts).
  //
  // The product renders each settings page inside its own container and only the
  // official pages happen to open with `h2._title + p._intro`; third-party pages
  // ship their own markup and some pages ship no title at all. Historically this
  // plugin patched each case separately (an inline-styled React block, a bare
  // injected `<h2>`, and per-plugin CSS rules keyed on foreign class names). The
  // reconciler now marks the page's real heading/description with our class pair
  // — or injects the heading when the page has none, labelled from the active
  // settings-nav item — so one stylesheet rule set places every header. Pure
  // additive DOM: nothing is moved or re-parented, and a page that already
  // conforms is left untouched.
  ctx.effect(() => mountSettingsPageHeaders(), `${PLUGIN_ID}: settings page headers`)
  ctx.effect(() => mountPluginParts(compatibility), `${PLUGIN_ID}: plugin appearance`)
  ctx.effect(() => mountPluginSurfaces(compatibility), `${PLUGIN_ID}: plugin surfaces`)

  // Row popups match their row's width (menu-anchor.ts). The product's portalled
  // Menu is content-driven (218–360px) while the sidebar rows it hangs from are
  // full-width, so the account menu painted narrower than the row that opened it.
  ctx.effect(() => mountMenuAnchorWidth(), `${PLUGIN_ID}: row popup width`)

  // Third-party stylesheet keeper (style-keeper.ts). The client-module loader's
  // `claimStyles` pass adopts every UNTAGGED `<style>` in the document for the
  // plugin materializing at that moment, and `removeOwnedStyles` deletes it when
  // that adopter later reloads or is pruned — so a plugin that hand-injects its
  // stylesheet once (dsh-notification's `#dsh-notification-style`) loses it for
  // the rest of the session. Restore vanished stylesheets after a grace period;
  // an owner that legitimately hot-reloaded re-injects first and we stand down.
  ctx.effect(() => mountStyleKeeper(compatibility), `${PLUGIN_ID}: third-party stylesheet keeper`)

  // The AppFrame column-track animation gate (frame-track.ts). DSH 0.2.0 gates
  // the frame's `grid-template-columns` transition behind `[data-animating]`,
  // which React sets in a layout effect on the SAME commit that writes the new
  // track, so the before-change style carries no transition and none ever runs:
  // the conversation column snaps to its new width instead of gliding, and
  // every consumer of that clock (the viewArea/composerSeat squeeze above,
  // dsh-widgets' rail yield) loses its animation with it. The stylesheet keeps
  // the transition on the frame permanently; this module owns the one exclusion
  // the product implements in JS rather than CSS — a window resize.
  ctx.effect(() => mountFrameTrackTransition(), `${PLUGIN_ID}: frame track animation`)

  // Only the legacy frame needs the instant-track fallback. In the current
  // renderer the host owns grid timing. The conversation and its margins
  // follow the same physical width in rail-space.ts and panel-inset.ts.
  ctx.effect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let stop: (() => void) | undefined
    const sync = (): void => {
      stop?.()
      stop = undefined
      document.documentElement.classList.toggle(PANEL_GLIDE_CLASS, state.panelGlide && !reduced.matches)
      if (!reduced.matches) stop = mountInstantTrack()
    }
    sync()
    reduced.addEventListener('change', sync)
    return () => { reduced.removeEventListener('change', sync); stop?.() }
  }, `${PLUGIN_ID}: instant track + panel glide`)
  ctx.effect(() => mountSurfaceMotion(compatibility), `${PLUGIN_ID}: shared surface motion`)
  let stopHistory: (() => void) | undefined
  const syncHistory = (): void => {
    if (state.deferHistory) stopHistory ??= mountHistory()
    else { stopHistory?.(); stopHistory = undefined }
  }
  ctx.effect(() => {
    syncHistory()
    return () => { stopHistory?.(); stopHistory = undefined }
  }, `${PLUGIN_ID}: offscreen history`)

  // Header badge fit (header-fit.ts). The stylesheet makes the tab strip
  // unshrinkable, which moves the whole cost of a narrowing header onto the
  // session title; this decides how much of the row the badges may keep, in the
  // order the user asked for (标准模式 -> 智能体团队 -> 子智能体), and gives them
  // back when the row grows. Registered after the two DOM moves above, because
  // it measures the row they build.
  ctx.effect(() => mountHeaderFit(), `${PLUGIN_ID}: header badge fit`)

  // Tooltip harmonizer: elements that only carry the raw HTML `title`
  // attribute (model selector trigger, various product controls) pop the
  // OS-native tooltip and break the visual language kept by every surface
  // that routes through the official Tooltip primitive. The mount lifts the
  // title during hover/focus, suppresses the native popup, and re-renders the
  // same text in a bubble replicating the primitive's geometry + tokens.
  // One effect owns listeners/timers/bubble/style; the disposer restores any
  // lifted title so stopping the plugin leaves zero residue.
  ctx.effect(() => mountTitleTooltips(anchor => {
    if (anchor.closest('[data-enhc-native]')) return false
    const id = ownerId(anchor.closest('[data-slot-item][data-plugin]')?.getAttribute('data-plugin'))
    return !id || compatibility.effective(id) !== 'native'
  }), `${PLUGIN_ID}: unified native-title tooltips`)

  // Model names and effort labels, including any provider suffix, belong to
  // the provider. Do not rewrite visible text, title or accessible names.

  const patch = (next: Partial<EnhancerState>): void => {
    if (next.width === undefined) adoptSharedWidth(state)
    else writeChatWidth(next.width)
    Object.assign(state, next)
    applyState(state)
    if (next.deferHistory !== undefined) syncHistory()
  }
  const surfaceProps = {
    state,
    onApply: patch,
    presets: FONT_PRESETS,
  }

  ctx.slots.inject('settings.general.item', () => ctx.slots.register(
    { name: 'settings.general.item', id: 'ui-enhancer-header', order: -100 },
    GeneralHeader,
  ))
  // Keep fonts next to the host font-size control. The other rows use the
  // host's Display and Interaction groups when actually declared. Watch for
  // late registration and unload so the fallback never duplicates a setting.
  const activeGroups = new Set<GeneralGroup>()
  const listeners = new Set<() => void>()
  const listen = (fn: () => void): (() => void) => {
    listeners.add(fn)
    return () => { listeners.delete(fn) }
  }
  const grouped = ['display','interaction'] as const
  const snapshot = (): string => grouped.filter(key => activeGroups.has(key)).join(',')
  for (const key of grouped) {
    const name = 'settings.general.group.' + key + '.item'
    ctx.slots.inject(name, () => {
      const dispose = ctx.slots.register({ name, id: 'ui-enhancer-' + key, order: key === 'display' ? 45 : 30 },
        () => React.createElement(SettingsGeneralRow, { ...surfaceProps, groups: [key] }))
      activeGroups.add(key)
      for (const fn of listeners) fn()
      return () => {
        if (typeof dispose === 'function') dispose()
        activeGroups.delete(key)
        for (const fn of listeners) fn()
      }
    })
  }
  ctx.slots.inject('settings.general.item', () => ctx.slots.register(
    { name: 'settings.general.item', id: 'ui-enhancer', order: 30 },
    function GeneralSettings() {
      React.useSyncExternalStore(listen, snapshot)
      return React.createElement(SettingsGeneralRow, { ...surfaceProps,
        groups: ['general', ...grouped.filter(key => !activeGroups.has(key))] })
    },
  ))

  // Compatibility preferences and the local diagnostics report share a page.
  // `label` is a THUNK (the slot contract reads it at render time), so switching
  // Settings → Language re-reads the nav entry; passing the string froze it at
  // the language that happened to be active when the plugin loaded.
  ctx.slots.inject('settings.section', () => ctx.slots.register(
    { name: 'settings.section', id: 'ui-harmony', order: 40, label: () => getDoctorSectionLabel() },
    () => React.createElement(DoctorView, { service: harmony.service, compatibility }),
  ))
  // This is a separate, optional extension point in 0.3. Older renderers
  // supply their own navigation icon and never need an extra page decoration.
  const sliders = (Primitives as unknown as { IconSlidersTwoOutlineMedium?: React.ElementType }).IconSlidersTwoOutlineMedium
  if (sliders) {
    ctx.slots.inject('settings.section.icon', () => ctx.slots.register(
      { name: 'settings.section.icon', id: 'ui-harmony', order: 40 }, () => React.createElement(sliders, { size: 16 }),
    ))
  }
}
