import { ownerId, permits, type Compatibility, type Finding, type Metric, type Part } from '../../core/harmony/compatibility.ts'

const OWNER = '[data-slot-item][data-plugin]'
const SECTION = '[data-slot="settings.section"]'
const ITEM = '[data-slot="settings.general.item"],[data-slot^="settings.general.group."][data-slot$=".item"]'
const ACTIONS = '[data-slot="conversation.session.header.utilities"],[data-slot="conversation.session.header.actions"],[data-slot="sidebar.footer.action"],[data-slot="settings.section.icon"]'
const SCOPE = [SECTION, ITEM, ACTIONS].join(',')
const CARD = '[data-settings-card],.settings-card,.card,[class$="_card"],[class$="_rowCard"]'
const ROW = '[data-settings-row],.setting-row,.settings-row,.row,[class$="_row"],[class$="_field"]'
const ISLAND = 'pre,code,canvas,article,figure,[contenteditable],[data-enhc-native],[role="alert"],[role="status"],[role="log"],[role="img"],[aria-live],[hidden],[data-state="error"],[aria-invalid="true"],.error,.success,.warning,[class$="_error"],[class$="_danger"],[class$="_warning"],[data-status]'
const CONTROLS = 'button,[role="button"],input,select,textarea,a[href],[role="switch"],[role="checkbox"],[role="combobox"],[tabindex]'
const MARK = 'data-enhc-part'
const PAGE_TEXT = 'h1,h2,[role="heading"][aria-level="1"],[role="heading"][aria-level="2"],[class$="_title"],.page-title,.settings-title'
const INTRO = '[class$="_intro"],[class$="_subtitle"],[class$="_sub"],.intro,.subtitle,.page-description,p'
const text = (node?: Element | null): string => node?.textContent?.trim() ?? ''
// Settings dialogs are themselves focusable. Stop at the renderer boundary.
const inside = (el: Element, selector: string): boolean => {
  const closest = el.closest(selector)
  return !!closest && !!el.closest(OWNER)?.contains(closest)
}

function pageName(page: Element): string {
  const nav = page.closest('[role="dialog"]')?.querySelector('nav button[aria-current="true"]')
  return text(nav?.querySelector('[class$="_navLabel"]') ?? nav)
}

/** A declaration alone is insufficient to hide an icon. Require redundant
 * decoration, no interaction, and no accessible name or status. */
function decorative(svg: Element): boolean {
  return svg.matches('svg[aria-hidden="true"],svg[role="presentation"],img[alt=""]') &&
    !svg.matches('[aria-label],[aria-labelledby],[title],[tabindex],[onclick]') &&
    !svg.querySelector('title,desc,a,[tabindex],[aria-label],[role="img"],[onclick]') &&
    !inside(svg, CONTROLS + ',' + ISLAND)
}

// Match the General settings surface in 0.3. Inspect before adding a marker.
// Store measured values and roles only, never labels, inputs or page content.
function inspectPart(el: Element, part: Part): Finding[] {
  const typography = {
    title: [18, 28, 500, 'primary'], intro: [13, 20, 400, 'tertiary'],
    label: [14, 22, 400, 'primary'], description: [12, 18, 400, 'tertiary'],
  } as const
  const targets: Partial<Record<Metric, string>> = {}
  if (part === 'title' || part === 'intro' || part === 'label' || part === 'description') {
    const [size, height, weight, token] = typography[part]
    targets.fontSize = size + 'px'
    targets.lineHeight = height + 'px'
    targets.fontWeight = String(weight)
    const color = getComputedStyle(document.body).getPropertyValue('--dsw-alias-label-' + token).trim()
    if (/^#[\da-f]{6}$/i.test(color)) {
      targets.color = 'rgb(' + color.slice(1).match(/../g)!.map(c => parseInt(c, 16)).join(', ') + ')'
    } else if (/^rgba?\([\d., %]+\)$/i.test(color)) targets.color = color
  } else if (part === 'card') {
    const radius = getComputedStyle(document.body).getPropertyValue('--dsw-radius-xl').trim()
    targets.borderTopLeftRadius = /^\d+px$/.test(radius) ? radius : '20px'
    targets.paddingInlineStart = '16px'
  } else if (part === 'row') targets.paddingBlockStart = '16px'
  else return []
  const computed = getComputedStyle(el)
  const differences: Finding[] = []
  for (const metric of Object.keys(targets) as Metric[]) {
    const before = computed[metric]
    const target = targets[metric]!
    if (before !== target) differences.push({ part, metric, before, target })
  }
  return differences
}

/** The renderer provides the boundary. Never infer ownership from a class
 * prefix, from a translated page label or from arbitrary document text. */
export function mountPluginParts(config: Compatibility): () => void {
  let applied = new Map<Element, Part>()
  const headings = new Map<Element, HTMLHeadingElement>()
  const readings = new WeakMap<Element, { part: Part, differences: Finding[] }>()
  const scan = (): void => {
    const next = new Map<Element, Part>()
    const retained = new Set<Element>()
    for (const seat of document.querySelectorAll(SCOPE)) {
      for (const host of seat.querySelectorAll(':scope > ' + OWNER)) {
        const id = ownerId(host.getAttribute('data-plugin'))
        if (!id || host.closest('[data-enhc-native], [hidden]')) continue
        const mode = config.effective(id)
        const found = new Set<Part>()
        const differences = new Map<string, Finding>()
        let readCount = 0
        const safe = (el: Element): boolean => el.closest(OWNER) === host && !el.closest(ISLAND)
        const use = (el: Element, role: Part): void => {
          if (!safe(el)) return
          found.add(role)
          if (seat.matches(SECTION) && readCount++ < 80) {
            let reading = readings.get(el)
            if (!reading || reading.part !== role) {
              reading = { part: role, differences: inspectPart(el, role) }
              readings.set(el, reading)
            }
            for (const change of reading.differences) differences.set(role + change.metric, change)
          }
          if (!permits(mode, role)) return
          if (!applied.has(el) && el.hasAttribute(MARK)) return
          next.set(el, role)
        }
        if (seat.matches(ACTIONS)) {
          for (const button of host.querySelectorAll(':scope > button')) {
            if (button.matches('[aria-pressed],[aria-expanded],[aria-haspopup],[disabled]') || button.querySelector(ISLAND)) continue
            if (text(button)) use(button, 'action')
          }
          for (const icon of host.querySelectorAll(':scope > svg')) {
              if (decorative(icon) && !icon.querySelector('image,linearGradient,radialGradient,mask')) use(icon, 'icon')
          }
          continue
        }
        const page = seat.matches(SECTION)
        const top = (el: Element): boolean => safe(el) && !inside(el, CARD + ',' + ROW + ',fieldset,' + CONTROLS)
        let intro: Element | undefined
        if (page) {
          const container = host.firstElementChild
          // Titles and descriptions belong to this page only. A nested form,
          // help paragraph or a row's leading h3 is not a page heading.
          const nearTop = (el: Element): boolean => el.parentElement === host || el.parentElement === container ||
            !!(el.parentElement?.matches('header,[class$="_titleRow"],.title-row,.page-header') && el.parentElement.parentElement === container)
          const candidates = (selector: string): Element[] => [...host.querySelectorAll(selector)]
            .filter(el => top(el) && nearTop(el) && el !== headings.get(host) && !!text(el))
          const titles = candidates(PAGE_TEXT).filter(el => !el.querySelector(PAGE_TEXT) && !el.querySelector(CONTROLS))
          const title = titles.find(el => el.matches('h1,h2,[role="heading"]')) ?? titles[0]
          intro = candidates(INTRO).find(el => !el.querySelector(CONTROLS + ',svg,' + ISLAND) &&
            (!el.matches('p') || el.previousElementSibling === null || el.previousElementSibling === title ||
             el.previousElementSibling === title?.parentElement || el.previousElementSibling === headings.get(host)))
          if (title) {
            use(title, 'title')
            for (const icon of title.querySelectorAll(':scope > svg,:scope > img')) {
              if (decorative(icon)) use(icon, 'decoration')
            }
            if (title.parentElement?.matches('header,.title-row,[class$="_titleRow"],.page-header')) {
              for (const icon of title.parentElement.querySelectorAll(':scope > svg,:scope > img')) {
                if (decorative(icon)) use(icon, 'decoration')
              }
            }
          } else {
            const label = pageName(host)
            const root = container === headings.get(host) ? container?.nextElementSibling : container
            const control = host.querySelector(CONTROLS)
            const possibleTitle = [...host.querySelectorAll('h1,h2,[role="heading"],.title,header,.heading,[class$="_heading"]')].some(el =>
              el !== headings.get(host) && top(el))
            const mount = intro?.parentElement ?? (root?.matches('div,section,form') && !root.matches(CARD + ',' + ROW)
              && (root.querySelector(ROW) || root.querySelector(CARD)) ? root : null)
            if (label && label.length < 96 && !possibleTitle && mount && safe(mount) &&
                ![...mount.children].some(node => node !== headings.get(host) && text(node) === label) &&
                (intro || (control && safe(control))) && !mount.closest(CARD + ',' + ROW) &&
                (!mount.querySelector('h1,h2') || mount.contains(headings.get(host) ?? null))) {
              found.add('injected')
              if (mode !== 'native') {
                const heading = headings.get(host) ?? document.createElement('h2')
                if (heading.textContent !== label) heading.textContent = label
                if (heading.parentElement !== mount) mount.insertBefore(heading, intro ?? mount.firstChild)
                headings.set(host, heading)
                retained.add(host)
                use(heading, 'injected')
              }
            }
          }
          if (intro) use(intro, 'intro')
        }
        for (const row of host.querySelectorAll(ROW)) {
          if (!safe(row) || !row.querySelector(CONTROLS) || row.matches(CONTROLS) || row.querySelector(ROW)) continue
          const label = row.querySelector('label,[class$="_label"],[class$="_title"],.label,.setting-label')
          if (!label || !text(label) || !safe(label) || label.querySelector(CONTROLS + ',' + ISLAND)) continue
          use(label, 'label')
          const desc = row.querySelector('[class$="_description"],[class$="_desc"],.description,.setting-description')
          if (desc && !desc.querySelector(CONTROLS + ',' + ISLAND)) use(desc, 'description')
          if (!row.querySelector(ISLAND)) {
            use(row, 'row')
            const card = row.closest(CARD)
            if (card && safe(card) && !card.querySelector(ISLAND + ',table,img,video')) use(card, 'card')
          }
        }
        if (page) config.inspect(id, { parts: [...found], missingIntro: !intro, differences: [...differences.values()] })
      }
    }
    for (const [host, heading] of headings) if (!retained.has(host)) {
      heading.remove()
      headings.delete(host)
    }
    for (const [node, role] of applied) {
      if (!next.has(node) && node.getAttribute(MARK) === role) node.removeAttribute(MARK)
    }
    for (const [node, role] of next) if (node.getAttribute(MARK) !== role) node.setAttribute(MARK, role)
    applied = next
  }
  let frame = 0
  const schedule = (): void => {
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; scan() })
  }
  const observer = new MutationObserver(changes => {
    for (const change of changes) {
      if (change.target instanceof Element && change.target.closest(SCOPE + ',[role="dialog"] nav')) return schedule()
      // Do not query the whole document on each token of a streaming reply.
      if (change.type === 'childList') for (const node of [...change.addedNodes, ...change.removedNodes]) {
        if (node instanceof Element && (node.matches(SCOPE) || node.querySelector(SCOPE))) return schedule()
      }
    }
  })
  scan()
  const unsubscribe = config.subscribe(scan)
  observer.observe(document.body, { childList: true, subtree: true, attributes: true,
    attributeFilter: ['data-plugin', 'aria-current', 'data-enhc-native', 'hidden', 'aria-hidden', 'aria-label'] })
  return () => {
    unsubscribe()
    observer.disconnect()
    cancelAnimationFrame(frame)
    for (const heading of headings.values()) heading.remove()
    for (const [node, role] of applied) if (node.getAttribute(MARK) === role) node.removeAttribute(MARK)
    headings.clear()
    applied.clear()
  }
}
