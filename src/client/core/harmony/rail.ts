import type { HarmonySurface, RailBudget, RailPlacement, RailSide } from './contract.ts'

export interface Space {
  /** Already excludes host content, edge controls, summary and any legacy deck. */
  room: number
  inset: number
  top: number
  bottom: number
}
export interface Layout { budget: RailBudget, slots: RailPlacement[] }
export const emptySpace = (): Space => ({ room: 0, inset: 0, top: 0, bottom: 0 })
const rank = (n?: number): number => n !== undefined && Number.isFinite(n) ? n : 0
const length = (n?: number): number => Math.max(0, Math.ceil(rank(n)))
const gap = 12

/** Admit by minimum width before distributing surplus. No optional expansion
 * can displace a neighbour that would fit. Insets include the actual gaps. */
export function allocate(space: Space, all: readonly HarmonySurface[], side: RailSide): Layout {
  const requests = all.filter(s => s.role === side + '-rail' && s.occupancy !== 'float' && length(s.minWidth) > 0)
  requests.sort((a, b) => rank(b.priority) - rank(a.priority) || rank(a.order) - rank(b.order) ||
    (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
  const inset = length(space.inset)
  const total = space.bottom > space.top
    ? Math.max(0, Math.floor(rank(space.room) + rank(space.inset) - inset)) : 0
  let free = total
  const widths = requests.map(surface => {
    const min = length(surface.minWidth)
    const cost = min + (free === total ? 0 : gap)
    if (cost > free) return 0
    free -= cost
    return min
  })
  let reserved = 0
  const slots = requests.map((surface, index) => {
    const min = widths[index]
    if (!min) return { id: surface.id, width: 0, inset: 0, deferred: true }
    const start = reserved + (reserved ? gap : 0)
    const extra = Math.min(free, Math.max(0, length(surface.preferredWidth) - min))
    free -= extra
    const width = min + extra
    reserved = start + width
    return { id: surface.id, width, inset: inset + start, deferred: false }
  })
  const state = total === 0 || (requests.length > 0 && reserved === 0) ? 'none' :
    slots.some(s => s.deferred) ? 'partial' : 'open'
  return { slots, budget: { total, reserved, free, state, top: space.top, bottom: space.bottom } }
}
