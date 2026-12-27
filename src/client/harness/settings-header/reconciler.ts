/**
 * Align the headings of settings pages owned by Harness. A real heading
 * takes precedence, including on pages such as General with no introduction.
 * Community pages are scoped separately in plugin-parts.ts. The fallback
 * below never promotes a field description into a page introduction.
 */
import { getKnownTitles } from '../../core/i18n.ts'
import { layoutContainer } from '../../core/dom/layout-container.ts'
import { TITLE_CLASS, INTRO_CLASS } from './classes.ts'

/** The official title→description distance: the official section's own `gap`. */
const OFFICIAL_HEAD_GAP = 12

const INTRO_SELECTOR = "p, [class$='_intro'], [class$='_subtitle'], [class$='_sub']"
const NESTED_SCOPE = [
  '[class$="_row"]', '[class$="_rowCard"]', '[class$="_card"]', '[class$="_field"]',
  'form', 'button', '[hidden]', '[aria-live]', '[role="status"]', '[role="alert"]',
  '[data-enhc-native]', '[data-enhc-page-header]',
].join(',')

function pageNode(owner: Element, node: Element): boolean {
  if (node.closest('[data-slot-item]') !== owner || node.closest(NESTED_SCOPE)) return false
  const parent = node.parentElement
  return parent === owner || parent === owner.firstElementChild ||
    !!(parent?.matches('header') && parent.parentElement === owner.firstElementChild)
}
/**
 * A cheap content digest for the header fingerprint.
 *
 * The signature used `title.textContent?.length` and therefore treated a
 * re-worded title of the SAME length as "unchanged": switching Settings →
 * Language left the page showing the previous locale's heading until the user
 * navigated away and back (measured symptom: `Settings` → `设置`, both 8 chars
 * in the nav, page title frozen in the first language). A hash of the TEXT is
 * the smallest fix — same cost class as building the signature string, exact
 * for any content change, and it keeps the fingerprint free of per-mutation
 * `getComputedStyle` work by short-circuiting on the O(1) identity checks
 * first (see the call site).
 * @param text - the title's text content (empty string for a null text node).
 * @returns a 32-bit unsigned digest of the text.
 */
function hashText(text: string): number {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return hash >>> 0
}

/**
 * Everything the reconciler did to one page, so dispose can undo exactly that.
 */
interface Applied {
  /** Nodes that received one of our classes (class removed on dispose). */
  stamped: Element[]
  /** The `<h2>` this plugin injected for a page that had no title. */
  injected: HTMLElement | null
  /** Nodes whose (inline) spacing we set, and which properties. */
  spaced: Array<{ el: HTMLElement, value: string, previous: string, priority: string }>
  /** Last resolved pair, so an unchanged page skips the layout read. */
  title: Element | null
  intro: Element | null
  /** Last applied spacing numbers, so a settled page can be skipped. */
  signature: string
}

/**
 * Applied work per section element. A plain Map (not a WeakMap) because the
 * disposer has to walk it; it stays tiny — one live settings page at a time —
 * and {@link prune} drops the nodes the panel already unmounted.
 */
const applied = new Map<Element, Applied>()

/**
 * Undo everything one page's record holds.
 * @param record - the record to unwind.
 * @param keepInjected - an injected `<h2>` that must survive this pass (it was
 *   just created for the page being normalized, so removing it would undo the
 *   very work being done).
 */
function release(record: Applied, keepInjected: HTMLElement | null = null): void {
  for (const node of record.stamped) node.classList.remove(TITLE_CLASS, INTRO_CLASS)
  for (const { el, previous, priority, value } of record.spaced) {
    if (el.style.marginTop !== value || el.style.getPropertyPriority('margin-top')) continue
    if (previous) el.style.setProperty('margin-top',previous,priority)
    else el.style.removeProperty('margin-top')
  }
  if (record.injected !== null && record.injected !== keepInjected) record.injected.remove()
  record.injected = keepInjected
  record.stamped = []
  record.spaced = []
}

/** Drop records for sections the settings panel has unmounted. */
function prune(): void {
  for (const [section, record] of applied) {
    if (section.isConnected) continue
    release(record)
    applied.delete(section)
  }
}

function findTitle(owner: Element, injected: HTMLElement | null): HTMLElement | null {
  for (const selector of ['h1,h2,[role="heading"][aria-level="1"]', '[class$="_title"],[class$="_heading"]']) {
    for (const node of owner.querySelectorAll<HTMLElement>(selector)) {
      if (node === injected || !pageNode(owner,node) || !node.textContent?.trim()) continue
      if (node.querySelector('h1,h2,button,input,select')) continue
      return node
    }
  }
  return null
}

function findIntro(owner: Element, title: HTMLElement | null): HTMLElement | null {
  for (const node of owner.querySelectorAll<HTMLElement>(INTRO_SELECTOR)) {
    if (!pageNode(owner,node) || !node.textContent?.trim()) continue
    if (node.querySelector('button,input,select,a,svg,[role="status"]')) continue
    if (title && !areSiblings(title,node)) continue
    if (node.matches('p') && node.previousElementSibling && node.previousElementSibling !== title &&
        !node.previousElementSibling.classList.contains(TITLE_CLASS)) continue
    return node
  }
  return null
}
/**
 * Whether the two header nodes share their parent, i.e. the page laid them out
 * as the official skeleton does. Only then can the gap between them be measured
 * and corrected; a page that puts its description somewhere else is left with
 * its own layout.
 * @param title - the title node.
 * @param intro - the description node.
 * @returns true when both are siblings.
 */
function areSiblings(title: Element, intro: Element): boolean {
  return title.parentElement !== null && title.parentElement === intro.parentElement
}

/**
 * The label for a page whose own mark-up has no title: the active settings-nav
 * item (product contract: `aria-current="true"` on exactly one cell), then the
 * known intro-prefix table. Never invents prose — an unresolvable page is left
 * alone.
 * @param intro - the page's description node.
 * @returns the title text, or '' when it cannot be resolved.
 */
function resolveInjectedTitle(intro: Element): string {
  const nav = intro.closest('[role="dialog"]')?.querySelector('nav button[aria-current="true"]')
  const name = nav?.querySelector('[class$="_navLabel"]')?.textContent?.trim() || nav?.textContent?.trim()
  if (name && name.length < 96) return name
  const text = (intro.textContent ?? '').trim()
  const hit = getKnownTitles().find(([prefix]) => text.startsWith(prefix))
  return hit?.[1] ?? ''
}

/**
 * Mark one page's header and give it the official geometry.
 *
 * Idempotent, additive and reversible by construction: existing nodes only lose
 * the classes and inline spacing we added, the injected `<h2>` is ours to remove,
 * and nothing is moved or re-parented (a foreign React tree must never see a
 * wrapper it did not render).
 * @param section - the `settings.section` root.
 */
function normalizeSection(section: Element, owner: Element): void {
  const record: Applied = applied.get(section) ?? { stamped: [], injected: null, spaced: [], title: null, intro: null, signature: '' }
  let title = findTitle(owner,record.injected)
  const intro = findIntro(owner,title)
  if (!title) {
    const other = [...owner.querySelectorAll('h1,h2,[role="heading"]')].some(node =>
      node !== record.injected && pageNode(owner,node))
    const label = !other && intro && resolveInjectedTitle(intro)
    if (!intro?.parentElement || !label) {
      release(record)
      applied.delete(section)
      return
    }
    const heading = record.injected ?? document.createElement('h2')
    if (heading.textContent !== label) heading.textContent = label
    if (heading.parentElement !== intro.parentElement) intro.parentElement.insertBefore(heading,intro)
    record.injected = heading
    title = heading
  }
  const siblings = !!intro && areSiblings(title, intro)
  const container = layoutContainer(title.parentElement)
  // The official distance is the official section's own gap, so the correction
  // is (official − whatever this container contributes). A container that is not
  // a flex/grid box contributes nothing (rowGap reads "normal").
  const containerGap = container === null ? 0 : Number.parseFloat(getComputedStyle(container).rowGap)
  const gapCorrection = Number.isFinite(containerGap) ? OFFICIAL_HEAD_GAP - containerGap : OFFICIAL_HEAD_GAP
  // A container with its own top padding would push the title off the line every
  // other page uses; cancel exactly that much.
  const containerInset = container === null
    ? 0
    : (Number.parseFloat(getComputedStyle(container).paddingTop) || 0)
      + (Number.parseFloat(getComputedStyle(container).borderTopWidth) || 0)
  const signature = `${siblings}|${containerGap}|${containerInset}|${hashText(title.textContent ?? '')}`

  // Nothing about this page moved since the last pass: our classes are already
  // on the same two nodes with the same spacing. The observer fires on every
  // mutation of the app and `getComputedStyle` forces a style recalc — doing it
  // per mutation would tax a streaming conversation for a fact that only changes
  // when the page does.
  if (record.title === title && record.intro === intro && record.signature === signature) return

  // Diff against the previous pass: a node that no longer holds a role (the page
  // re-rendered around it, or an earlier pass guessed wrong) is released — but a
  // title injected in THIS pass is the work itself and has to survive.
  release(record, title === record.injected ? title : null)
  title.classList.add(TITLE_CLASS)
  record.stamped = [title]
  if (intro) {
    intro.classList.add(INTRO_CLASS)
    record.stamped.push(intro)
  }
  record.title = title
  record.intro = intro
  record.signature = signature

  // Restore author-supplied inline spacing, including its original priority.
  const space = (el: HTMLElement, value: number): void => {
    const previous = el.style.getPropertyValue('margin-top')
    const priority = el.style.getPropertyPriority('margin-top')
    el.style.marginTop = value + 'px'
    record.spaced.push({el,previous,priority,value:el.style.marginTop})
  }
  if (siblings && intro && Math.abs(gapCorrection) > .01) space(intro,gapCorrection)
  if (container && owner.contains(container) && !title.previousElementSibling &&
      containerInset > .01 && containerInset <= 24) space(title,-containerInset)
  applied.set(section, record)
}

/**
 * Mount the settings-page header normalizer.
 *
 * Re-scans on DOM/attribute changes (the settings panel renders its section
 * lazily and swaps it on navigation). Ignore changes outside the settings
 * surface, especially timed widgets, panel transitions and streaming text.
 * @returns disposer that removes every class, inline spacing and injected title.
 */
export function mountSettingsPageHeaders(): () => void {
  const scan = (): void => {
    const section = document.querySelector("[data-slot='settings.section']")
    // Attributed community entries have their own reversible policy. Do not
    // run the legacy fallback on them, or on an unidentified nested form.
    const host = section?.querySelector(':scope > [data-slot-item]')
    const module = host?.getAttribute('data-plugin') ?? ''
    if (section && host && module.startsWith('@deepseek-ai/')) normalizeSection(section,host)
    else if (section) {
      const record = applied.get(section)
      if (record) { release(record); applied.delete(section) }
    }
    prune()
  }
  scan()
  // Coalesce: the app mutates constantly (streaming turns, workspace ticks), and
  // one scan per frame is enough for a page header that only changes when the
  // settings page itself does.
  let frame = 0
  const schedule = (): void => {
    if (frame !== 0) return
    frame = window.requestAnimationFrame(() => {
      frame = 0
      scan()
    })
  }
  const sectionSelector = '[data-slot="settings.section"]'
  const observer = new MutationObserver(records => {
    if (frame) return
    for (const record of records) {
      if (record.target instanceof Element &&
          record.target.closest(sectionSelector + ',[role="dialog"] nav')) return schedule()
      if (record.type !== 'childList') continue
      for (const el of [...record.addedNodes, ...record.removedNodes]) {
        if (el instanceof Element && (el.matches(sectionSelector) ||
            (el.childElementCount && el.querySelector(sectionSelector)))) return schedule()
      }
    }
  })
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'aria-current', 'aria-expanded'],
  })
  return () => {
    if (frame !== 0) window.cancelAnimationFrame(frame)
    observer.disconnect()
    for (const [section, record] of applied) {
      release(record)
      applied.delete(section)
    }
  }
}
