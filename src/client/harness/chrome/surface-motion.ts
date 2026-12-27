import { ownerId, type Compatibility } from '../../core/harmony/compatibility.ts'

const SELECTOR = '[data-model-menu],[data-menu-material][role="menu"],[role="dialog"][aria-modal="true"]'
const CURRENT = '[role="dialog"] nav button[aria-current="true"]'
const EASING = 'cubic-bezier(.4,0,.2,1)'
const MOTION = 'enhc-surface-motion'
const GHOST = 'data-enhc-exit'
const MARK = 'data-enhc-selection'
type Kind = 'dialog' | 'menu'
type Active = {
  el: HTMLElement, kind: Kind, rect: DOMRect, origin: string, layer: string, start?: Animation,
  owner?: string,
  mask?: { color: string, motion: Animation },
}

/**
 * A menu/dialog can be removed in the click's own React commit. Its exit must
 * never delay the action, retain focus, handle events or reinsert a React node.
 * Import a bounded, inert picture into a detached template; strip IDs, portal
 * hooks, resources, editable fields and event attributes before attaching it.
 */
function exitFace(el: HTMLElement): HTMLElement | null {
  if (el.querySelector('iframe,object,embed,script,video,audio,canvas,[contenteditable],input[type="password"],[data-sensitive]')) return null
  if (el.getElementsByTagName('*').length > 520) return null
  const inertDoc = document.createElement('template').content.ownerDocument
  const face = inertDoc.importNode(el, true)
  face.querySelectorAll('style,link,meta,base,img,image,picture,source,textarea,input,select,form,svg use,template,foreignObject,animate,animateTransform,set').forEach(n => n.remove())
  for (const item of [face, ...face.querySelectorAll('*')]) {
    if (item.localName.includes('-')) return null
    for (const attr of [...item.attributes]) {
      if (/^(class|viewBox|d|x|y|width|height|r|cx|cy|points|rx|ry|stroke-width|stroke-linecap|stroke-linejoin|fill-rule|clip-rule|xmlns)$/i.test(attr.name)) continue
      if (/^(style|fill|stroke)$/i.test(attr.name) && !/url\s*\(|image-set\s*\(/i.test(attr.value)) continue
      item.removeAttribute(attr.name)
    }
  }
  face.inert = true
  face.setAttribute('aria-hidden', 'true')
  face.setAttribute(GHOST, '')
  return face
}

export function mountSurfaceMotion(config: Compatibility): () => void {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const root = document.documentElement
  const enabled = (): boolean => root.classList.contains(MOTION) && !reduced.matches && !!HTMLElement.prototype.animate
  const active = new Map<HTMLElement, Active>()
  const ghosts = new Map<HTMLElement, Animation>()
  let current: HTMLElement | null = null
  let selection: { target: HTMLElement, animation: Animation, delta: number } | undefined

  function clearGhosts(): void {
    for (const [face, effect] of ghosts) { effect.cancel(); face.remove() }
    ghosts.clear()
  }
  function clearSelection(): void {
    if (!selection) return
    selection.target.removeAttribute(MARK)
    selection.animation.cancel()
    selection = undefined
  }
  function followSelection(): void {
    const target = document.querySelector<HTMLElement>(CURRENT)
    if (target === current) return
    const last = current
    current = target
    let offset = 0
    if (selection) {
      const progress = selection.animation.effect?.getComputedTiming().progress ?? 0
      offset = (1 - progress) * selection.delta
    }
    clearSelection()
    if (!enabled() || !target || !last?.isConnected || target.parentElement !== last.parentElement ||
        !target.closest('[role="dialog"]')?.querySelector('[data-slot="settings.section"]') ||
        !target.className.includes('_navCell') || !target.offsetHeight) return
    const delta = last.offsetTop - target.offsetTop + offset
    if (Math.abs(delta) < 1) return
    target.setAttribute(MARK, '')
    // The label & focus ring remain where the host put them. Only the pill moves.
    try {
      const animation = target.animate([{ transform: 'translateY(' + delta + 'px)' }, { transform: 'translateY(0)' }],
        { pseudoElement: '::before', duration: 180, easing: EASING })
      if (!(animation.effect instanceof KeyframeEffect) || animation.effect.pseudoElement !== '::before') {
        animation.cancel()
        target.removeAttribute(MARK)
        return
      }
      animation.id = 'enhc-settings-selection'
      selection = { target, animation, delta }
      animation.onfinish = animation.oncancel = () => {
        if (selection?.animation === animation) { target.removeAttribute(MARK); selection = undefined }
      }
    } catch { target.removeAttribute(MARK) }
  }

  // A host menu is often portalled directly into body. Its trigger still
  // carries the owning slot during the dispatch that requests the portal.
  let triggerOwner: string | undefined
  let triggerNative = false
  let dropOrigin = 0
  const rememberTrigger = (event: Event): void => {
    if (event instanceof KeyboardEvent && !['Enter',' ','ArrowDown','ArrowUp','ContextMenu'].includes(event.key)) return
    if (!(event.target instanceof Element)) return
    const raw = event.target.closest('[data-slot-item][data-plugin]')?.getAttribute('data-plugin')
    triggerOwner = ownerId(raw) || undefined
    triggerNative = !!event.target.closest('[data-enhc-native]')
    clearTimeout(dropOrigin)
    if (triggerOwner || triggerNative) dropOrigin = window.setTimeout(() => {
      triggerOwner = undefined
      triggerNative = false
    }, 0)
  }
  const owns = (el: HTMLElement, origin?: string): boolean => {
    if (el.closest('[data-enhc-native]')) return false
    const raw = el.closest('[data-plugin]')?.getAttribute('data-plugin')
    if (origin && config.effective(origin) === 'native') return false
    if (!raw) {
      // Leave ownerless custom modal shapes alone. Harness' panel and scrim
      // share a fixed overlay and its menus provide a material marker.
      return el.hasAttribute('data-menu-material') || el.hasAttribute('data-model-menu') ||
        !!(el.previousElementSibling?.matches('[class$="_mask"]') && el.parentElement?.matches('[class$="_overlay"]'))
    }
    if (raw.startsWith('@deepseek-ai/') || raw === 'dsh-ui-harmonizer') return true
    return !!ownerId(raw) && config.effective(raw) !== 'native'
  }
  const resize = new ResizeObserver(entries => {
    for (const { target } of entries) {
      const item = active.get(target as HTMLElement)
      if (item && target.isConnected && !item.start && target.clientWidth) item.rect = target.getBoundingClientRect()
    }
  })

  function enter(el: HTMLElement): void {
    if (!enabled() || !el.isConnected || active.has(el) || el.closest('[' + GHOST + ']') ||
        triggerNative || !owns(el, triggerOwner)) return
    const kind: Kind = el.matches('[aria-modal="true"][role="dialog"]') ? 'dialog' : 'menu'
    const cs = getComputedStyle(el)
    if (!el.offsetWidth || !el.offsetHeight || cs.display === 'none' || cs.visibility !== 'visible' ||
        el.hasAttribute('data-menu-phase') ||
        (kind === 'menu' && cs.position !== 'fixed' && cs.position !== 'absolute') ||
        cs.animationName !== 'none' || el.getAnimations().length ||
        (cs.scale && cs.scale !== 'none') || cs.opacity !== '1') return
    const rect = el.getBoundingClientRect()
    const above = el.hasAttribute('data-model-menu') || el.getAttribute('data-anchor-side') === 'top'
    const origin = kind === 'dialog' ? '50% 50%' : above ? '50% 100%' : '50% 0%'
    const item: Active = { el, kind, rect, origin, owner:triggerOwner, layer: cs.zIndex === 'auto' || kind === 'dialog' ? '1000' : cs.zIndex }
    clearGhosts()
    // The host's settings overlay paints its scrim as a separate sibling.
    // Keep its real hit target and lifetime intact. Only fade the paint.
    const mask = el.previousElementSibling
    if (kind === 'dialog' && mask instanceof HTMLElement && mask.matches('[class$="_mask"]') &&
        mask.parentElement?.matches('[class$="_overlay"]') && !mask.getAnimations().length) {
      const style = getComputedStyle(mask)
      const layer = getComputedStyle(mask.parentElement).zIndex
      if (style.opacity === '1' && style.backgroundColor !== 'rgba(0, 0, 0, 0)' && layer !== 'auto') {
        item.layer = layer
        const motion = mask.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: EASING })
        motion.id = 'enhc-scrim-in'
        item.mask = { color: style.backgroundColor, motion }
      }
    }
    const effect = el.animate([
      { opacity: 0, scale: kind === 'dialog' ? '.975' : '.97', transformOrigin: origin },
      { opacity: 1, scale: '1', transformOrigin: origin },
    ], { duration: kind === 'dialog' ? 200 : 160, easing: EASING })
    effect.id = 'enhc-' + kind + '-in'
    item.start = effect
    active.set(el, item)
    resize.observe(el)
    effect.onfinish = () => {
      item.start = undefined
      if (el.isConnected) item.rect = el.getBoundingClientRect()
    }
  }
  function fadeOut(node: HTMLElement, kind: Kind | 'scrim', opacity: number): void {
    node.inert = true
    node.setAttribute('aria-hidden', 'true')
    node.setAttribute(GHOST, '')
    document.body.appendChild(node)
    const scale = kind === 'dialog' ? .975 : kind === 'menu' ? .97 : 1
    const animation = node.animate([
      { opacity, scale: String(scale + (1 - scale) * opacity) }, { opacity: 0, scale: String(scale) },
    ], { duration: (kind === 'menu' ? 120 : 160) * opacity, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' })
    animation.id = 'enhc-' + kind + '-out'
    ghosts.set(node, animation)
    animation.onfinish = animation.oncancel = () => { ghosts.delete(node); node.remove() }
  }
  function leave(item: Active): void {
    const { el, kind, rect, origin, layer } = item
    active.delete(el)
    resize.unobserve(el)
    const opacity = item.start?.effect?.getComputedTiming().progress ?? 1
    item.start?.cancel()
    item.mask?.motion.cancel()
    if (!enabled() || !rect.width || !rect.height || opacity < .1 || document.hidden || el.hasAttribute('data-menu-phase')) return
    if (item.mask) {
      const scrim = document.createElement('div')
      Object.assign(scrim.style, { position: 'fixed', inset: '0', background: item.mask.color,
        zIndex: layer, pointerEvents: 'none' })
      fadeOut(scrim, 'scrim', opacity)
    }
    const face = exitFace(el)
    if (!face) return
    Object.assign(face.style, {
      position: 'fixed', inset: 'auto', top: rect.y + 'px', left: rect.x + 'px',
      boxSizing: 'border-box', width: rect.width + 'px', height: rect.height + 'px',
      minWidth: '0', minHeight: '0', overflow: 'hidden', transform: 'none', transformOrigin: origin,
      margin: '0', zIndex: layer, pointerEvents: 'none', userSelect: 'none',
    })
    fadeOut(face, kind, opacity)
  }
  function reset(): void {
    clearGhosts()
    clearSelection()
    for (const item of active.values()) {
      item.start?.cancel()
      item.mask?.motion.cancel()
    }
    active.clear()
    resize.disconnect()
    current = null
  }
  const changes = new MutationObserver(records => {
    if (!enabled()) { if (active.size || selection || ghosts.size) reset(); return }
    let navigation = false
    const arriving = new Set<HTMLElement>()
    for (const record of records) {
      if (record.type === 'attributes') {
        if (record.attributeName === 'aria-current' && record.target instanceof Element &&
            record.target.closest('[role="dialog"] nav')) navigation = true
        continue
      }
      for (const node of record.addedNodes) {
        if (!(node instanceof HTMLElement) || node.hasAttribute(GHOST) || !node.isConnected) continue
        if (node.matches(SELECTOR)) arriving.add(node)
        if (node.childElementCount) for (const el of node.querySelectorAll<HTMLElement>(SELECTOR)) arriving.add(el)
      }
    }
    for (const item of active.values()) if (!item.el.isConnected) {
      if (item.kind === 'dialog') navigation = true
      leave(item)
    }
    for (const el of arriving) {
      if (el.matches('[role="dialog"]')) navigation = true
      enter(el)
    }
    if (navigation) followSelection()
  })
  changes.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-current'] })
  changes.observe(root, { attributes: true, attributeFilter: ['class'] })
  reduced.addEventListener('change', reset)
  window.addEventListener('resize', clearGhosts)
  document.addEventListener('visibilitychange', clearGhosts)
  const events = ['pointerdown','click','keydown']
  for (const type of events) document.addEventListener(type, rememberTrigger, true)
  const off = config.subscribe(() => {
    // An edit to one plugin should not forget the host dialog that contains
    // this very control. Retire only surfaces that have opted out.
    for (const [el, item] of active) if (!owns(el,item.owner)) {
      item.start?.cancel()
      item.mask?.motion.cancel()
      resize.unobserve(el)
      active.delete(el)
    }
    clearGhosts()
  })
  return () => {
    changes.disconnect()
    reduced.removeEventListener('change', reset)
    window.removeEventListener('resize', clearGhosts)
    document.removeEventListener('visibilitychange', clearGhosts)
    clearTimeout(dropOrigin)
    for (const type of events) document.removeEventListener(type, rememberTrigger, true)
    off()
    reset()
  }
}
