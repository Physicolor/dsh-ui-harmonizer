import { emptySpace, type Space } from '../core/harmony/rail.ts'
import type { HarmonyRuntime } from '../core/harmony/runtime.ts'
import type { Compatibility } from '../core/harmony/compatibility.ts'
import { coordinateSummary, coverPinnedStack, measureDeck, type MeasuredDeck, type TrackRest } from './chrome/panel-inset.ts'
import { readChatWidth } from './chat-width.ts'

const MAIN = '[data-conversation-content][data-conversation-variant="main"][data-content-phase="active"]'
const TOP = '[data-session-panel]:not([data-session-panel-motion="exit"])'
const RAIL = '.dsx-stats-rail'
const FRAME_BAR = '[data-rightbar-col],[class$="_rightbarCol"]'
const WATCH = [MAIN, '[data-conversation-scroll]', '[data-chat-flow]', '[data-composer-card]', TOP,
  RAIL, FRAME_BAR, '[data-slot="conversation.session.header"]', '[data-slot="conversation.chat.aside"]'].join(',')
const GAP = 16
const KNOB = 44 // preserve turn navigation, width grips and scrollbar
const RIGHT = '--enhc-rail-panel-inset'
const NATIVE_INSET = '--enhc-summary-inset'

/**
 * Read both visible boundaries after Harness has laid out its three tracks.
 * Native summary and Widgets share one vertical stack. Never add their widths,
 * assign another padding, edit their switches, or grant space on other views.
 */
export function mountRailSpace(runtime: HarmonyRuntime, config: Compatibility): () => void {
  const root = document.documentElement
  const observed = new Set<Element>()
  let frame = 0
  let previousScroll: HTMLElement | null = null
  let restTrack: TrackRest | undefined
  let tracked: HTMLElement | undefined
  let releaseTimer = 0
  let lastDeck: MeasuredDeck | undefined
  let checkedMotion = false
  let suspended = false
  // A viewport-relative grant from the last resting layout must not cover
  // the file panel as it moves. Keep registrations, revoke only their space.
  const suspend = (): void => {
    if (suspended) return
    suspended = true
    runtime.setSpace(emptySpace(), emptySpace())
  }
  const releaseTrack = (): void => {
    clearTimeout(releaseTimer)
    releaseTimer = 0
    tracked?.removeAttribute('data-enhc-summary-track')
    tracked?.style.removeProperty(NATIVE_INSET)
    tracked = undefined
  }
  let coveredDrawer: HTMLElement | null = null
  let yieldedStack: HTMLElement | null = null
  const yieldStack = (main: HTMLElement | null): void => {
    if (main === yieldedStack) return
    yieldedStack?.removeAttribute('data-enhc-stack-covered')
    yieldedStack = main
    main?.setAttribute('data-enhc-stack-covered','')
  }
  // pointer-events does not remove the hidden controls from Tab navigation.
  // Keep any inert state supplied by the owner and release only our own.
  const cover = (drawer: HTMLElement | null): void => {
    if (coveredDrawer === drawer) return
    if (coveredDrawer) coveredDrawer.inert = false
    coveredDrawer = drawer && !drawer.inert ? drawer : null
    if (coveredDrawer) coveredDrawer.inert = true
  }
  let active = true
  const write = (el: HTMLElement, name: string, value: string): void => {
    if (!value) { if (el.style.getPropertyValue(name)) el.style.removeProperty(name); return }
    if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value)
  }
  const publish = (left: Space, right: Space, join = 0): void => {
    suspended = false
    write(root, RIGHT, join > 0 ? join + 'px' : '')
    if ((join > 0) !== root.hasAttribute('data-enhc-rail-shared')) root.toggleAttribute('data-enhc-rail-shared', join > 0)
    runtime.setSpace(left, right)
  }
  const schedule = (): void => {
    if (active && !frame) frame = requestAnimationFrame(measure)
  }
  const resize = new ResizeObserver(schedule)
  const align = (): boolean => {
    if (!restTrack?.frame.isConnected || !restTrack.frame.matches('[data-animating]') ||
        !root.classList.contains('enhc-panel-glide') ||
        (restTrack.deck && config.effective('dsh-widgets') === 'native')) return false
    // On rapid reversal reuse the same function of available width.
    if (!checkedMotion) {
      const expression = coordinateSummary(restTrack)
      if (tracked) releaseTrack()
      if (expression) {
        tracked = restTrack.scroll
        write(restTrack.scroll, NATIVE_INSET, expression)
        restTrack.scroll.setAttribute('data-enhc-summary-track', restTrack.deck ? 'widgets' : 'native')
        checkedMotion = true
      }
    }
    return true
  }
  const measure = (): void => {
    frame = 0
    // The browser is already interpolating the tracks. Re-reading all boxes
    // during each sample forces extra layouts. Rebind once at rest instead.
    if (align()) {
      checkedMotion = true
      suspend()
      return
    }
    checkedMotion = false
    if (document.querySelector('[data-animating][class$="_frame"],[data-dragging][class$="_frame"]')) {
      releaseTrack()
      suspend()
      return
    }
    const main = document.querySelector<HTMLElement>(MAIN)
    const scroll = main?.querySelector<HTMLElement>('[data-conversation-scroll]')
    const flow = main?.querySelector<HTMLElement>('[data-chat-flow]')
    const input = main?.querySelector<HTMLElement>('[data-composer-card]')
    const summary = main?.querySelector<HTMLElement>(TOP)
    const bar = document.querySelector<HTMLElement>(FRAME_BAR)
    // 1.9.6 portals its fixed layer to body. Earlier versions keep it in the slot.
    const deck = main?.querySelector<HTMLElement>(RAIL) ??
      document.querySelector<HTMLElement>('body > .dsx-stats-drawer-layer .dsx-stats-rail')
    if (previousScroll && previousScroll !== scroll) {
      write(previousScroll, '--enhc-rail-rest-width', '')
      lastDeck = undefined
    }
    previousScroll = scroll ?? null
    restTrack = undefined
    const targets = new Set<Element>()
    for (const el of [main, scroll, flow, input, summary, bar, deck]) if (el) {
      targets.add(el)
      if (!observed.has(el)) { resize.observe(el); observed.add(el) }
    }
    for (const el of observed) if (!targets.has(el)) { resize.unobserve(el); observed.delete(el) }
    if (!main || !scroll || !flow || !input || !scroll.clientWidth || !input.offsetWidth || !flow.offsetWidth) {
      releaseTrack()
      if (scroll) write(scroll, '--enhc-rail-rest-width', '')
      yieldStack(null)
      cover(null)
      publish(emptySpace(), emptySpace())
      return
    }
    const view = scroll.getBoundingClientRect()
    const column = flow.getBoundingClientRect()
    const composer = input.getBoundingClientRect()
    const rightEdge = Math.min(innerWidth, view.right, bar?.offsetWidth ? bar.getBoundingClientRect().left : innerWidth)
    const edge = Math.max(column.right, composer.right)
    const inner = Math.min(composer.left, column.left)
    const grip = (side: string): DOMRect | undefined => {
      const el = main.querySelector<HTMLElement>('[data-width-handle][data-side="' + side + '"]')
      return el?.offsetWidth ? el.getBoundingClientRect() : undefined
    }
    const left = Math.min(inner, grip('left')?.left ?? inner)
    const right = Math.max(edge, grip('right')?.right ?? edge)
    const top = Math.ceil(Math.max(0, view.top) + 8)
    const bottom = Math.floor(Math.min(innerHeight, view.bottom, composer.top) - 8)
    const panel = summary?.getBoundingClientRect()
    const widget = deck?.closest<HTMLElement>('.dsx-stats-drawer')
    const occupied = deck && widget && document.body.classList.contains('dsx-stats-active') &&
      !widget.matches('[data-yielded],[data-no-room],[data-retired]') ? deck.offsetWidth : 0
    const responsive = !!(deck && widget && !widget.matches('[data-retired]') &&
      config.effective('dsh-widgets') !== 'native' && document.body.classList.contains('dsx-stats-active'))
    const rest = responsive ? deck.offsetWidth : 0
    const inset = Math.ceil(Math.max(0, innerWidth - rightEdge))
    const hasBar = (bar?.offsetWidth ?? 0) > 1
    const grid = bar?.parentElement
    let stackCovered = false
    let settling = false
    if (!responsive) lastDeck = undefined
    if (grid && grid.matches('[class$="_frame"]') && grid.contains(main) &&
        (responsive || (!document.body.classList.contains('dsx-stats-active') && main.querySelector('[data-session-panel-probe]')))) {
      const width = main.offsetWidth
      const closed = width + (bar?.offsetWidth ?? 0)
      const preference = readChatWidth()
      if (responsive) {
        if (!lastDeck || lastDeck.closed !== closed || lastDeck.preference !== preference)
          lastDeck = { closed, preference }
        const style = getComputedStyle(main)
        stackCovered = hasBar && coverPinnedStack(main,style,width,width - scroll.clientWidth,preference)
        // The layout check above is independent of the previous reservation.
        // Restore the real claim before sampling a newly expanded window.
        yieldStack(stackCovered ? main : null)
        const claim = parseFloat(style.getPropertyValue('--dsh-chat-end-inset'))
        const actual = parseFloat(getComputedStyle(scroll).paddingInlineEnd)
        // In the last few pixels of a tier change the native content width
        // can settle a resize delivery later than the grid. Widgets then
        // reports e.g. 290 before restoring a 310px deck. Handing padding
        // back in that interval starts a second, visibly reversing tween.
        // Keep only an already validated full-width grant. The deck resize
        // normally releases it, with a bounded fallback for an absent owner.
        const target = lastDeck.layout?.width
        if (hasBar && !stackCovered && tracked === scroll && target &&
            Math.abs(actual - target) < 1 && claim > 0 && claim < target - 1 && claim >= target - 60) {
          settling = true
          if (!releaseTimer) releaseTimer = window.setTimeout(() => {
            releaseTrack()
            schedule()
          },550)
        }
        if (Number.isFinite(claim) && Math.abs(actual - claim) < 1) {
          if (hasBar) {
            lastDeck.open = width
            lastDeck.openInset = claim
          } else {
            if (lastDeck.closedInset !== claim) lastDeck.open = undefined
            lastDeck.closedInset = claim
            lastDeck.layout = occupied && deck ? measureDeck(deck,main,style) : undefined
          }
        }
      }
      restTrack = { frame:grid, main, scroll, closed, open:hasBar ? width : 0, gutter:width - scroll.clientWidth,
        left:main.getBoundingClientRect().left - grid.getBoundingClientRect().left, preference, deck:lastDeck }
    }
    if (!settling) releaseTrack()
    if (!stackCovered) yieldStack(null)
    // The deck's cards already have insets of their own. Leave a separate
    // gap for the input box. The host chooses whether its own panel docks.
    const joins = !stackCovered && config.effective('dsh-widgets') !== 'native' && hasBar && occupied > 0 &&
      rightEdge - edge >= occupied + GAP && (!panel || panel.left >= edge + GAP) &&
      (!panel || panel.bottom + 48 < view.bottom) && bottom > top
    cover(responsive && widget && hasBar && !joins ? widget : null)
    const existing = Math.max(panel ? rightEdge - panel.left : 0, (!hasBar || joins) ? occupied : 0)
    write(scroll, '--enhc-rail-rest-width', rest ? rest + 'px' : '')
    publish(
      { room: left - view.left - GAP - KNOB, inset: view.left + KNOB, top, bottom },
      { room: rightEdge - right - GAP - Math.max(KNOB, existing + GAP),
        inset: inset + Math.max(KNOB, existing + GAP), top, bottom },
      joins ? inset : 0,
    )
  }

  // Avoid observing arbitrary classes/styles over the whole transcript.
  // A letter streamed into an existing block cannot install a new rail.
  const mutations = new MutationObserver(changes => {
    // Widgets uses a different width at some intermediate breakpoints. Set
    // the expression in the same commit as the grid change. Waiting for the
    // following rAF allows one frame of the fallback padding to appear.
    if (restTrack?.deck && !checkedMotion && changes.some(c => c.target === restTrack?.frame &&
        c.attributeName === 'data-animating')) align()
    if (!suspended && changes.some(c => (c.attributeName === 'data-animating' || c.attributeName === 'data-dragging') &&
        c.target instanceof Element && c.target.matches('[class$="_frame"]:is([data-animating],[data-dragging])'))) suspend()
    for (const change of changes) {
      if (change.type === 'attributes') return schedule()
      for (const node of [...change.addedNodes, ...change.removedNodes]) {
        if (node instanceof Element && (node.matches(WATCH) || node.querySelector(WATCH))) return schedule()
      }
    }
  })
  mutations.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: [
    'data-yielded', 'data-no-room', 'data-retired', 'data-content-phase', 'data-session-panel-motion',
    'data-session-panel', 'data-sidebar-right-open', 'data-rightbar-collapsed', 'data-animating', 'data-dragging',
  ] })
  mutations.observe(root, { attributes: true, attributeFilter: ['data-enhc-instant', 'data-enhc-opening'] })
  const onEnd = (e: Event): void => {
    if (e.target instanceof Element && e.target.matches(WATCH + ',[data-dockkit-host],.dsx-stats-drawer,[class$="_frame"]')) schedule()
  }
  document.addEventListener('transitionend', onEnd, true)
  document.addEventListener('animationend', onEnd, true)
  const invalidate = (): void => {
    if (releaseTimer) releaseTrack()
    schedule()
  }
  window.addEventListener('resize', invalidate)
  const off = config.subscribe(invalidate)
  measure()
  return () => {
    active = false
    off()
    resize.disconnect()
    mutations.disconnect()
    document.removeEventListener('transitionend', onEnd, true)
    document.removeEventListener('animationend', onEnd, true)
    window.removeEventListener('resize', invalidate)
    cancelAnimationFrame(frame)
    observed.clear()
    releaseTrack()
    cover(null)
    yieldStack(null)
    if (previousScroll) write(previousScroll, '--enhc-rail-rest-width', '')
    publish(emptySpace(), emptySpace())
  }
}
