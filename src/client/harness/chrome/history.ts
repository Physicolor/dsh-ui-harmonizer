/**
 * Let the browser skip distant, completed chat items in the modern renderer.
 * No virtualization, reparenting, transcript reads or scrollTop writes. The
 * estimate is a previous physical measurement of that exact rendered node.
 */
const ROOT = '[data-conversation-content][data-conversation-variant="main"][data-content-phase="active"]'
const OWNER = '[data-slot="conversation.chat.flow"][data-plugin="@deepseek-ai/dsh-client-ui-chat"]'
const LIST = '[data-chat-flow] > ' + OWNER
const ITEM = '[data-chat-turn][data-chat-flow-kind]:not([data-turn-process-hidden])'
const SKIP = [
  '[data-enhc-native]', '[contenteditable]', '[aria-live]', 'input', 'textarea', 'select',
  'iframe', 'video', 'audio', 'canvas', '[role="dialog"]', '[data-approval-key]', '[data-question-key]',
  '[data-slot-item][data-plugin]:not([data-plugin^="@deepseek-ai/"])',
  'details[open]', '[aria-expanded="true"]', '[aria-busy="true"]',
].join(',')
const KINDS = new Set(['user', 'assistant-step', 'turn-process', 'turn-tail'])
const MARK = 'data-enhc-history'
const HEIGHT = '--enhc-history-height'

/** An observer only exists while the preference and the known renderer are active. */
export function mountHistory(): () => void {
  if (typeof IntersectionObserver === 'undefined' || !CSS.supports('content-visibility', 'auto') ||
      !CSS.supports('contain-intrinsic-block-size', 'auto 1px')) return () => {}
  let bound: HTMLElement | null = null
  let viewport: IntersectionObserver | undefined
  let scheduled = 0
  const observed = new Set<HTMLElement>()
  const marked = new Set<HTMLElement>()
  const clear = (el: HTMLElement): void => {
    if (!marked.delete(el)) return
    el.removeAttribute(MARK)
    el.style.removeProperty(HEIGHT)
  }
  const updateItems = (): void => {
    if (!bound || !viewport) return
    // Only direct children of the native flow are eligible. Leave the most
    // recent two turns live even if the user is reading older messages.
    const rows = [...bound.children].filter((el): el is HTMLElement =>
      el instanceof HTMLElement && el.matches(ITEM) && KINDS.has(el.dataset.chatFlowKind ?? ''))
    const recent = new Set<string>()
    for (let i = rows.length - 1; i >= 0 && recent.size < 2; i--) {
      const turn = rows[i].dataset.chatTurn
      if (turn) recent.add(turn)
    }
    const current = new Set(rows.filter(el => el.dataset.chatTurn && !recent.has(el.dataset.chatTurn)))
    for (const el of observed) if (!current.has(el)) {
      viewport.unobserve(el)
      observed.delete(el)
      clear(el)
    }
    for (const el of current) if (!observed.has(el)) {
      viewport.observe(el)
      observed.add(el)
    }
  }
  const children = new MutationObserver(records => {
    let changed = false
    for (const record of records) {
      if (record.target === bound && record.type === 'childList') { changed = true; continue }
      // Older turns can acquire a control after the original measurement.
      // Retire just that estimate, without scanning the streaming reply.
      if (!marked.size || !(record.target instanceof Element)) continue
      const row = record.target.closest<HTMLElement>('[' + MARK + ']')
      if (row && marked.has(row) && (row.matches(SKIP) || row.querySelector(SKIP))) clear(row)
    }
    if (changed) updateItems()
  })
  const reset = (): void => {
    children.disconnect()
    viewport?.disconnect()
    viewport = undefined
    for (const el of marked) clear(el)
    observed.clear()
    bound = null
  }
  const bind = (): void => {
    scheduled = 0
    const root = document.querySelector(ROOT)
    const list = root?.querySelector<HTMLElement>(LIST)
    const scroll = list?.closest('[data-conversation-scroll]')
    if (bound === list) return
    reset()
    if (!list || !scroll) return
    bound = list
    const observer = new IntersectionObserver(entries => {
      if (viewport !== observer) return
      for (const entry of entries) {
        const el = entry.target as HTMLElement
        if (entry.isIntersecting || !el.isConnected || !observed.has(el)) { clear(el); continue }
        const height = entry.boundingClientRect.height
        if (!height || marked.has(el) || el.matches(':focus-within,' + SKIP) || el.querySelector(SKIP) ||
            el.hasAttribute(MARK) || el.style.getPropertyValue(HEIGHT)) continue
        el.style.setProperty(HEIGHT, height + 'px')
        el.setAttribute(MARK, '')
        marked.add(el)
      }
    }, { root: scroll, rootMargin: Math.max(768, innerHeight) + 'px 0px' })
    viewport = observer
    children.observe(list, { subtree:true, childList:true, attributes:true,
      attributeFilter:['data-enhc-native','contenteditable','open','aria-live','aria-busy','aria-expanded','data-plugin'] })
    updateItems()
  }
  // Only rebind if the flow itself is replaced or a session becomes active.
  const tree = new MutationObserver(records => {
    if (scheduled || (bound?.isConnected && bound.closest(ROOT))) return
    if (!bound && !records.some(r => r.type === 'attributes' || [...r.addedNodes].some(el =>
      el instanceof Element && (el.matches(OWNER) || (el.childElementCount && el.querySelector(OWNER)))))) return
    scheduled = requestAnimationFrame(bind)
  })
  tree.observe(document.body, { subtree:true, childList:true, attributes:true, attributeFilter:['data-content-phase'] })
  bind()
  return () => {
    tree.disconnect()
    cancelAnimationFrame(scheduled)
    reset()
  }
}
