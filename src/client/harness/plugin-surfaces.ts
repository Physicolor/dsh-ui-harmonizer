import { ownerId, permits, type Compatibility, type Finding, type Metric, type Part } from '../core/harmony/compatibility.ts'

// Trust the renderer boundary, never package names, visible labels or CSS hashes.
const MAIN = '[data-slot="main"][data-plugin]:not([data-plugin^="@deepseek-ai/"])'
const INPUT = ':is([data-slot="conversation.input.left"],[data-slot="conversation.input.right"])'
const OWNER = '[data-plugin][data-slot-item]'
const TARGET = MAIN + ',' + INPUT + ' > ' + OWNER + ':not([data-plugin^="@deepseek-ai/"])'
const REFERENCE = ':is([data-slot="conversation.input.permission"],[data-slot="conversation.input.model"])[data-plugin^="@deepseek-ai/"]'
const WATCH = TARGET + ',' + REFERENCE
const PROTECTED = '[data-enhc-native],[hidden],[aria-hidden="true"],[inert],[contenteditable],textarea,input,select,pre,code,canvas,video,article,iframe,[aria-live],[data-status],[role="log"],[role="status"],[role="alert"],[role="dialog"],[role="menu"],[role="listbox"],[role="application"],[role="toolbar"],[role="tablist"],[role="switch"]'
const MARK = 'data-enhc-surface'
type Kind = 'stage' | 'tile' | 'compact' | 'grid' | 'trigger'
type Metrics = Partial<Record<Metric, string>>
type Match = { kind: Kind, vars?: Record<string, string> }
const px = parseFloat

function rgb(value: string): number[] | undefined {
  const hex = value.trim().match(/^#([a-f\d]{3}|[a-f\d]{6})$/i)?.[1]
  if (hex) return hex.match(hex.length === 3 ? /./g : /../g)?.map(x => parseInt(x.length === 1 ? x + x : x, 16))
  return value.match(/^rgb\((\d+), (\d+), (\d+)\)$/)?.slice(1).map(Number)
}

// Only opaque, neutral surfaces near the host's own luminance. Leave artwork,
// custom themes with unrecognized colors and deliberate contrasts alone.
function near(style: CSSStyleDeclaration, base: number[]): boolean {
  const color = rgb(style.backgroundColor)
  return !!color && style.backgroundImage === 'none' && Math.max(...color) - Math.min(...color) <= 12 &&
    color.every((v, i) => Math.abs(v - base[i]) <= 30)
}

type Use = (node: HTMLElement, kind: Kind, metrics: Metrics, vars?: Record<string, string>) => void

function pageParts(host: HTMLElement, use: Use): void {
  const roots = [...host.children].filter((n): n is HTMLElement => n instanceof HTMLElement && n.offsetWidth > 0)
  if (roots.length !== 1) return
  const root = roots[0]
  if (!root.matches('main,section,div,[role="main"]') || root.closest(PROTECTED) ||
      root.querySelector('[data-chat-flow],[data-composer-card]')) return
  const bounds = host.offsetWidth ? host : host.parentElement
  if (!bounds || !bounds.offsetWidth || root.offsetWidth < bounds.offsetWidth * .9 ||
      root.offsetHeight < bounds.offsetHeight * .85 || root.offsetHeight < 180) return
  const theme = getComputedStyle(document.body)
  const base = rgb(theme.getPropertyValue('--dsw-alias-bg-base'))
  if (!base) return
  const safe = (node: HTMLElement) => node.closest('[data-plugin]') === host && !node.closest(PROTECTED)
  // Walk layout containers only. Never descend into a card's chart, table or text.
  const groups: { parent: HTMLElement, items: HTMLElement[] }[] = []
  const queue = [root]
  let budget = 160
  while (queue.length && budget > 0) {
    const parent = queue.shift()!
    const items: HTMLElement[] = []
    for (const node of parent.children) {
      if (--budget < 0) break
      if (!(node instanceof HTMLElement) || !node.matches('div,section,ul,li,main,button,a') ||
          !safe(node) || node.offsetWidth < 76 || node.offsetHeight < 54) continue
      const s = getComputedStyle(node)
      if (s.position === 'fixed' || s.position === 'absolute') continue
      if (px(s.borderTopLeftRadius) >= 3 && px(s.borderTopLeftRadius) <= 32 &&
          px(s.paddingInlineStart) >= 4 && px(s.borderTopWidth) > 0 &&
          near(s, base) && !node.matches('[aria-pressed],[aria-selected],[aria-expanded]') &&
          !node.querySelector('[contenteditable],textarea,canvas,video,iframe,[data-plugin],[data-enhc-native]')) {
        items.push(node)
      } else if (!node.matches('a,button,[role="button"]')) queue.push(node)
    }
    if (items.length) groups.push({ parent, items })
  }
  const repeated = groups.some(g => g.items.length >= 2)
  if (!repeated && !root.querySelector('h1,[role="heading"][aria-level="1"]')) return
  if (near(getComputedStyle(root), base)) use(root, 'stage', { backgroundColor: 'rgb(' + base.join(', ') + ')' })
  if (!repeated) return
  for (const { parent, items } of groups) {
    const layout = getComputedStyle(parent)
    if (!/^(grid|flex)$/.test(layout.display)) continue
    if (parent !== root && items.length > 1 && items.length === parent.childElementCount &&
        layout.display === 'grid' && layout.rowGap === layout.columnGap &&
        px(layout.columnGap) >= 6 && px(layout.columnGap) <= 12) use(parent, 'grid', { columnGap: '10px' })
    for (const node of items) {
      const compact = node.offsetHeight < 110
      const radius = theme.getPropertyValue(compact ? '--dsw-radius-lg' : '--dsw-radius-xl').trim()
      if (radius) use(node, compact ? 'compact' : 'tile', { borderTopLeftRadius: radius })
    }
  }
}

function inputParts(host: HTMLElement, use: Use): void {
  const bar = host.closest('[data-composer-card],[data-slot="conversation.composer.bar"]')
  if (!bar) return
  const refs = [...bar.querySelectorAll<HTMLElement>(REFERENCE + ' button')].filter(b =>
    b.offsetHeight >= 20 && b.offsetHeight <= 36 && b.offsetWidth > b.offsetHeight &&
    b.closest('[data-plugin]')?.matches(REFERENCE))
  const ref = host.parentElement?.matches('[data-slot="conversation.input.right"]') ? refs.at(-1) : refs[0]
  if (!ref) return
  const s = getComputedStyle(ref)
  const icon = ref.querySelector('svg')?.getBoundingClientRect().width
  if (![s.fontSize, s.borderTopLeftRadius, s.columnGap].every(v => /^\d+(\.\d+)?px$/.test(v))) return
  const metrics = { height: ref.offsetHeight + 'px', borderTopLeftRadius: s.borderTopLeftRadius,
    fontSize: s.fontSize, columnGap: s.columnGap }
  const vars: Record<string,string> = { height: metrics.height, radius: metrics.borderTopLeftRadius,
    font: metrics.fontSize, gap: metrics.columnGap }
  if (icon && icon >= 12 && icon <= 20) vars.icon = icon + 'px'
  for (const node of host.querySelectorAll<HTMLElement>('button,[role="button"]')) {
    if (node.closest('[data-plugin]') !== host || node.closest(PROTECTED) ||
        node.querySelector('input,select,textarea,[contenteditable],canvas,img,video,[data-plugin],[aria-live],[data-enhc-native]') ||
        node.matches('[type="submit"],[aria-invalid="true"]') || node.offsetHeight < 16 || node.offsetHeight > 44 ||
        node.offsetWidth <= node.offsetHeight || node.offsetWidth > 200) continue
    let ancestor = node.parentElement
    while (ancestor && ancestor !== host && !ancestor.matches('button,[role="button"],[popover]') &&
           !/absolute|fixed/.test(getComputedStyle(ancestor).position)) ancestor = ancestor.parentElement
    const style = getComputedStyle(node)
    if (ancestor !== host || !/^(inline-)?(flex|block|grid)$/.test(style.display) ||
        /absolute|fixed/.test(style.position) || style.backgroundImage !== 'none') continue
    // A single small, square glyph is safe to size. Leave logos and multi-icon
    // controls (such as a label plus chevron) alone, including their fill.
    const glyphs = node.querySelectorAll('svg')
    const glyph = glyphs[0]?.getBoundingClientRect()
    const ownVars = { ...vars }
    if (glyphs.length !== 1 || !glyph || glyph.width !== glyph.height || glyph.width < 10 ||
        glyph.width > 20 || glyphs[0].querySelector('image,linearGradient,radialGradient,title')) delete ownVars.icon
    use(node, 'trigger', metrics, ownVars)
  }
}

/** One sample per role and metric. No draft, page or label text is read. */
export function mountPluginSurfaces(config: Compatibility): () => void {
  let active = new Map<HTMLElement, Match>()
  const originals = new WeakMap<HTMLElement, Metrics>()
  const clear = (node: HTMLElement, match: Match): void => {
    if (node.getAttribute(MARK) === match.kind) node.removeAttribute(MARK)
    for (const [key, value] of Object.entries(match.vars ?? {})) {
      const prop = '--enhc-trigger-' + key
      if (node.style.getPropertyValue(prop) === value) node.style.removeProperty(prop)
    }
  }
  const scan = (): void => {
    const next = new Map<HTMLElement, Match>()
    for (const host of document.querySelectorAll<HTMLElement>(TARGET)) {
      const id = ownerId(host.dataset.plugin)
      if (!id || host.closest(PROTECTED)) continue
      const main = host.matches(MAIN)
      const parts = new Set<Part>()
      const diffs = new Map<string, Finding>()
      const use: Use = (node, kind, metrics, vars) => {
        if (!active.has(node) && node.hasAttribute(MARK)) return
        const part = kind
        parts.add(part)
        const sample = originals.get(node) ?? {}
        const style = getComputedStyle(node)
        for (const metric of Object.keys(metrics) as Metric[]) {
          const before = sample[metric] ??= style[metric]
          const target = metrics[metric]!
          if (before !== target) diffs.set(part + metric, { part, metric, before, target })
        }
        originals.set(node, sample)
        if (permits(config.effective(id), part) && (active.has(node) || !vars ||
            Object.keys(vars).every(key => !node.style.getPropertyValue('--enhc-trigger-' + key)))) {
          next.set(node, { kind, vars })
        }
      }
      if (main) pageParts(host, use)
      else inputParts(host, use)
      if (parts.size) config.inspect(id, { parts: [...parts], missingIntro: false,
        differences: [...diffs.values()] }, main ? 'main' : 'composer')
    }
    for (const [node, match] of active) {
      const replacement = next.get(node)
      if (!replacement || match.vars?.icon && !replacement.vars?.icon) clear(node, match)
    }
    for (const [node, match] of next) {
      if (node.getAttribute(MARK) !== match.kind) node.setAttribute(MARK, match.kind)
      for (const [key, value] of Object.entries(match.vars ?? {})) {
        const prop = '--enhc-trigger-' + key
        if (node.style.getPropertyValue(prop) !== value) node.style.setProperty(prop, value)
      }
    }
    active = next
  }
  let frame = 0
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; scan() })
  }
  const observer = new MutationObserver(records => {
    for (const r of records) {
      if (!(r.target instanceof Element) || r.target.closest('[contenteditable]')) continue
      if (r.target.closest(WATCH) || r.type === 'attributes' && (r.target === document.body ||
          r.target.matches('[data-slot="main"],[data-slot-item]') || r.target.querySelector(TARGET))) return schedule()
      for (const n of [...r.addedNodes, ...r.removedNodes]) {
        if (n instanceof Element && (n.matches(WATCH) || n.querySelector(WATCH))) return schedule()
      }
    }
  })
  observer.observe(document.body, { subtree: true, childList: true, attributes: true,
    attributeFilter: ['data-plugin','data-enhc-native','hidden','inert','data-ds-dark-theme'] })
  window.addEventListener('resize',schedule)
  const stop = config.subscribe(scan)
  scan()
  return () => {
    stop()
    observer.disconnect()
    window.removeEventListener('resize',schedule)
    cancelAnimationFrame(frame)
    for (const [node, match] of active) clear(node, match)
    active.clear()
  }
}
