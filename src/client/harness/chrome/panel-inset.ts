/**
 * Pinned summary on the desktop 0.3 frame. Its native 160ms inset transition
 * can continue shrinking the page after the 300ms grid has already arrived.
 * Recover a single, reversible interpolation from the two rest geometries.
 * The browser supplies the current width. No per-frame JS or second clock.
 */
export interface TrackGeometry {
  closed: number
  open: number
  gutter: number
  reserve: number
  clearance: number
  preference: number | null
}

function freeSpace(width: number, gutter: number, preference: number | null): number {
  const content = preference === null
    ? Math.min(880, Math.max(680, width * .64))
    : Math.min(Math.max(640, preference), Math.max(640, width - 176))
  return width - gutter - content
}

export function nativeInset(width: number, geometry: TrackGeometry): number {
  const { gutter, reserve, clearance, preference } = geometry
  const free = freeSpace(width, gutter, preference)
  // Mirrors ConversationRoot's resolved end inset. A panel smaller than its
  // minimum is undocked. When the natural margin fits it, no shift is needed.
  if (free < reserve + clearance) return 0
  return Math.max(0, 2 * reserve - free)
}

export function trackExpression(g: TrackGeometry): string {
  if (![g.closed, g.open, g.reserve, g.clearance, g.gutter].every(Number.isFinite) ||
      g.closed <= g.open || g.open < 400 || g.reserve < 1 || g.clearance < 0 || g.gutter < 0 ||
      g.preference !== null && (!Number.isFinite(g.preference) || g.preference < 1)) return ''
  return interpolateInsets(g.closed, g.open, nativeInset(g.closed, g), nativeInset(g.open, g))
}

export function interpolateInsets(closed: number, open: number, start: number, end: number): string {
  if (![closed, open, start, end].every(Number.isFinite) || closed <= open || open < 400 ||
      start < 0 || end < 0 || start >= closed || end >= open) return ''
  // A narrow range can straddle a docking threshold. Do not overrun the
  // track, even if the summary’s contract changes after this build.
  if (Math.abs(start - end) > closed - open) return ''
  const fraction = (start - end) / (closed - open)
  return `clamp(0px, calc(${end}px + (100% - ${open}px) * ${fraction.toFixed(7)}), ${Math.max(start, end)}px)`
}

export interface MeasuredDeck {
  closed: number
  preference: number | null
  closedInset?: number
  open?: number
  openInset?: number
  /** Validated physical dimensions of a visible, resting deck. */
  layout?: DeckLayout
}

interface DeckLayout {
  width: number
  cell: number
  pad: number
  reserve: number
  clearance: number
}

const px = (style: CSSStyleDeclaration, name: string): number => {
  const value = style.getPropertyValue(name).trim()
  return /^\d+(\.\d+)?px$/.test(value) ? parseFloat(value) : NaN
}

/** Only accept the host's own measured reserve, not another plugin's claim. */
function summaryMetrics(style: CSSStyleDeclaration): { reserve:number, clearance:number } | undefined {
  const reserve = px(style,'--dsh-chat-end-reserve')
  const clearance = px(style,'--dsh-composer-side-clearance') + 16
  const expected = px(style,'--panel-clear') + px(style,'--panel-edge') + px(style,'--panel-min-width')
  if (![expected,reserve,clearance].every(Number.isFinite) || Math.abs(reserve - expected) > 1) return
  return {reserve,clearance}
}

/** The reserve marker reports the user's pinned intent even when the host
 * undocks its summary. Never re-enable an unpinned card. */
export function coverPinnedStack(main: HTMLElement, style: CSSStyleDeclaration, width: number,
  gutter: number, preference: number | null): boolean {
  if (!main.querySelector('[data-session-panel-probe][data-session-panel-reserve]')) return false
  const native = summaryMetrics(style)
  return !!native && freeSpace(width,gutter,preference) < native.reserve + native.clearance - .001
}

export function measureDeck(deck: HTMLElement, main: HTMLElement, style: CSSStyleDeclaration): DeckLayout | undefined {
  const pad = px(style,'--dsx-rail-pad')
  const width = px(style,'--dsx-rail-w')
  const cell = deck.querySelector<HTMLElement>('.dsx-stats-card-slot')?.offsetWidth ?? 0
  const native = main.querySelector('[data-session-panel-probe][data-session-panel-reserve]')
    ? summaryMetrics(style) : {reserve:0,clearance:0}
  if (!native || !Number.isFinite(pad) || !Number.isFinite(width) || !width ||
      deck.offsetWidth !== width || cell < 100 || width < cell + 2 * pad) return
  return {width,cell,pad,...native}
}

/**
 * First opening only. Widgets 1.9.6 reserves 74px for edge controls and a
 * further 24px safety gap, uses cells >=100px and grows by up to two 10px
 * steps. Use the observed shape only where the target is unambiguous.
 * No other plugin's settings or storage are read. A settled sample wins.
 */
export function projectDeck(deck: MeasuredDeck, open: number, gutter: number): number | undefined {
  const roomAt = (width: number): number => Math.round(freeSpace(width,0,deck.preference) - 74) - 24
  const room = roomAt(open)
  if (room < 100) return 0
  if (!deck.layout) return
  const {width,cell,pad,reserve,clearance} = deck.layout
  const geometry = {closed:deck.closed, open, gutter, reserve, clearance, preference:deck.preference}
  if (deck.closedInset === undefined || Math.abs(Math.max(width,nativeInset(deck.closed,geometry)) - deck.closedInset) > 1) return
  if (reserve && freeSpace(open,gutter,deck.preference) < reserve + clearance - .001) return 0
  const native = nativeInset(open,geometry)
  if (room < 100 + 2 * pad || native >= room) return native
  if (room >= width) return Math.max(native,width)
  // Only a full, two-column deck with spare room in the original layout
  // tells us its actual ceiling. A wide tile or a custom grid is ambiguous.
  if (2 * cell + 3 * pad !== width || roomAt(deck.closed) < width + 20) return
  // Two cells resize in 10px steps. A pinned card wider than even the
  // largest possible step determines the whole shared strip.
  const maxTwin = 20 * Math.floor((room - 3 * pad) / 20) + 3 * pad
  if (native >= Math.max(maxTwin, cell + 2 * pad)) return native
  const twoMinimum = 2 * Math.max(100,cell - 20) + 3 * pad
  if (room < twoMinimum && room >= cell + 2 * pad) return Math.max(native,cell + 2 * pad)
  return
}

/** A measured rest width belongs to this session, window and user width. */
export function deckExpression(deck: MeasuredDeck, open: number, gutter: number): string {
  if (deck.closedInset === undefined) return ''
  const end = deck.open === open ? deck.openInset : projectDeck(deck,open,gutter)
  return end === undefined ? '' : interpolateInsets(deck.closed, open, deck.closedInset, end)
}

export interface TrackRest {
  frame: HTMLElement
  main: HTMLElement
  scroll: HTMLElement
  closed: number
  open: number
  gutter: number
  left: number
  preference: number | null
  deck?: MeasuredDeck
}

export function coordinateSummary(rest: TrackRest): string {
  const { frame, main, scroll, closed, left } = rest
  if (!frame.isConnected || !main.isConnected || !scroll.isConnected ||
      document.body.classList.contains('dsx-stats-active') !== !!rest.deck ||
      frame.matches('[data-dragging],[data-rightbar-instant],[data-rightbar-fullscreen],[data-sidebar-drawer]')) return ''
  // Only handle the observed 0.3 grid. Other layouts retain native behavior.
  const sizes = frame.style.gridTemplateColumns.match(/^([\d.]+)px minmax\((?:0|400)px, 1fr\) minmax\(0px, ([\d.]+)px\)$/)
  if (!sizes || Math.abs(Number(sizes[1]) - left) > 1) return ''
  const width = Number(sizes[2])
  const open = width > 0 ? Math.max(400, closed - width) : rest.open
  if (rest.deck) return deckExpression(rest.deck, open, rest.gutter)
  if (!main.querySelector('[data-session-panel-probe][data-session-panel-reserve]')) return ''
  const metrics = summaryMetrics(getComputedStyle(main))
  return metrics ? trackExpression({ ...rest, open, ...metrics }) : ''
}
