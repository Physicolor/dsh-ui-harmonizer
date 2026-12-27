/** Preferences are keyed by the renderer's module id, never by visible text. */
export const modes = ['native', 'standard', 'enhanced'] as const
export type Mode = typeof modes[number]
export type Choice = Mode | 'inherit'
// A level grants permission to change a kind of surface, irrespective of
// package identity. Inheritance selects the level and grants nothing on its own.
export function minimumLevel(part: Part): 'standard' | 'enhanced' {
  switch (part) {
    case 'stage': case 'trigger': case 'title': case 'intro': case 'injected':
    case 'label': case 'description': return 'standard'
    case 'tile': case 'compact': case 'grid': case 'card': case 'row':
    case 'decoration': case 'icon': case 'action': return 'enhanced'
  }
}
export function permits(mode: Mode, part: Part): boolean {
  return mode === 'enhanced' || (mode === 'standard' && minimumLevel(part) === 'standard')
}
export type Part = 'title' | 'intro' | 'injected' | 'decoration' | 'card' | 'row' | 'label' | 'description' | 'icon' | 'action' | 'stage' | 'tile' | 'compact' | 'grid' | 'trigger'
export type Metric = 'fontSize' | 'fontWeight' | 'lineHeight' | 'paddingBlockStart' | 'paddingInlineStart' | 'borderTopLeftRadius' | 'color' | 'backgroundColor' | 'height' | 'columnGap'
export interface Finding { part: Part, metric: Metric, before: string, target: string }
export type Inspection = { parts: Part[], missingIntro: boolean, differences: Finding[] }
export const SETTINGS_KEY = 'dsh-ui-harmonizer.compatibility.v1'
const valid = (value: unknown): value is Mode => modes.some(mode => mode === value)
export function ownerId(value?: string | null): string {
  if (typeof value !== 'string') return ''
  const name = value.trim()
  const id = /^@[^/]+\/client$/.test(name) ? name : name.replace(/\/client$/, '')
  if (!/^(?:@[\w.-]+\/)?[A-Za-z0-9][\w.-]*$/.test(id) ||
      id === 'dsh-ui-harmonizer' || id.startsWith('@deepseek-ai/') || id.length > 214) return ''
  return id
}

const slotsToInspect = [
  'settings.section', 'settings.section.icon', 'settings.general.item', 'settings.general.group',
  ...['display', 'interaction', 'notifications', 'data', 'updates'].map(part => 'settings.general.group.' + part + '.item'),
  'conversation.session.header.actions', 'conversation.session.header.utilities', 'conversation.session.header.views.actions',
  'conversation.session.panel.section', 'conversation.view', 'conversation.input.overlay', 'conversation.composer.dock',
  'conversation.input.dock', 'conversation.input.left', 'conversation.input.right', 'conversation.input.model.label',
  'plugins.bundle.config', 'plugins.row.config', 'plugins.detail.section', 'plugins.item',
  'sidebar.panellist', 'sidebar.footer.action', 'sidebar.right.pane.tab', 'shell.bottom', 'shell.overlay', 'main',
]

interface Registry {
  entriesOfSlot?(slot: string): readonly { module?: string, options?: { id?: string, label?: string | (() => string) } }[]
  subscribe?(slot: string, listener: () => void): () => void
}

export interface PluginRow {
  id: string
  label: string
  choice: Choice
  inspection?: Inspection
  defaultIcon?: boolean
}
export interface Compatibility {
  defaultMode: Mode
  effective: (id: string) => Mode
  choose: (id: string | null, value: Choice) => void
  subscribe: (fn: () => void) => () => void
  inspect: (id: string, report: Inspection, area?: 'settings' | 'main' | 'composer') => void
  rows: (liveOnly?: boolean) => PluginRow[]
  watchOwners: (listener: () => void) => () => void
  saved: boolean
}

export function createCompatibility(slots: Registry): Compatibility {
  const overrides = new Map<string, Mode>()
  const seen = new Map<string, Map<string, Inspection>>()
  const combined = (id: string): Inspection | undefined => {
    const areas = seen.get(id)
    if (!areas) return
    const samples = [...areas.values()]
    return {
      parts: [...new Set(samples.flatMap(report => report.parts))],
      missingIntro: areas.get('settings')?.missingIntro ?? false,
      differences: samples.flatMap(report => report.differences),
    }
  }
  const listeners = new Set<() => void>()
  let initial: Mode = 'standard'
  try {
    const data = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}')
    if (valid(data?.mode)) initial = data.mode
    for (const [key, value] of Object.entries(data?.overrides ?? {})) {
      const id = ownerId(key)
      if (id && valid(value)) overrides.set(id, value)
    }
  } catch { /* local preferences may be unavailable */ }
  const config: Compatibility = {
    defaultMode: initial, saved: true,
    effective: key => {
      const id = ownerId(key)
      return id ? overrides.get(id) ?? config.defaultMode : 'native'
    },
    choose: (key, value) => {
      if (key === null) {
        if (!valid(value)) return
        config.defaultMode = value
      } else {
        const id = ownerId(key)
        if (!id) return
        if (value === 'inherit') overrides.delete(id)
        else if (valid(value)) overrides.set(id, value)
        else return
      }
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify({ mode: config.defaultMode, overrides: Object.fromEntries(overrides) }))
        config.saved = true
      } catch { config.saved = false }
      for (const listener of listeners) listener()
    },
    subscribe: fn => { listeners.add(fn); return () => { listeners.delete(fn) } },
    // Only semantic roles, no page text, paths, session or workspace identifiers.
    inspect: (key, report, area = 'settings') => {
      const id = ownerId(key)
      if (!id) return
      const areas = seen.get(id) ?? new Map<string, Inspection>()
      areas.set(area, report)
      seen.set(id, areas)
    },
    watchOwners: listener => {
      const stops: (() => void)[] = []
      if (slots.subscribe) for (const key of slotsToInspect) {
        try {
          const stop = slots.subscribe(key, listener)
          if (typeof stop === 'function') stops.push(stop)
        } catch { /* Older slot registries may not support every key. */ }
      }
      return () => { for (const stop of stops) stop() }
    },
    rows: liveOnly => {
      const names = new Map<string, string>()
      const sections = new Map<string, Set<string>>()
      const icons = new Set<string>()
      const add = (key?: string | null, label = ''): void => {
        const id = ownerId(key)
        if (id && !names.has(id)) names.set(id, label.trim().slice(0, 72) || id)
      }
      for (const slot of slotsToInspect) {
        try {
          for (const entry of slots.entriesOfSlot?.(slot) ?? []) {
            const owner = ownerId(entry.module)
            const key = entry.options?.id
            if (!liveOnly && key && slot === 'settings.section.icon') icons.add(key)
            if (!owner) continue
            if (!liveOnly && key && slot === 'settings.section') {
              const group = sections.get(owner) ?? new Set<string>()
              group.add(key)
              sections.set(owner,group)
            }
            let label = ''
            const source = entry.options?.label
            if (!liveOnly && slot === 'settings.section' && source) {
              try {
                const value = typeof source === 'function' ? source() : source
                if (typeof value === 'string') label = value
              } catch { /* a third-party label need not be available outside its own view */ }
            }
            add(entry.module, label)
          }
        } catch { /* older host or absent extension point */ }
      }
      for (const el of document.querySelectorAll('[data-slot-item][data-plugin], [data-slot="main"][data-plugin], style[data-plugin][data-plugin-css]')) {
        add(el.getAttribute('data-plugin'))
      }
      if (!liveOnly) for (const id of [...seen.keys(), ...overrides.keys()]) add(id)
      return [...names].sort(([a], [b]) => a.localeCompare(b)).map(([id, label]) => ({
        id, label, choice: overrides.get(id) ?? 'inherit', inspection: combined(id),
        // Only diagnose missing entries when this build actually exposes the
        // icon registry. Never infer a missing package logo from a nav glyph.
        defaultIcon: icons.size > 0 && [...(sections.get(id) ?? [])].some(key => !icons.has(key)),
      }))
    },
  }
  return config
}

/** An opt-out also switches off the older, package-specific stylesheets.
 * Styles stay owned by this plugin, keeping the loader's unload hooks intact. */
export function mountAdapterPolicy(config: Compatibility): () => void {
  const paused = new Set<HTMLStyleElement>()
  const refresh = (): void => {
    // A stored preference is not evidence that its plugin is still running.
    // In particular a sidebar adapter can contain rules targeting host nodes.
    const known = config.rows(true)
    for (const sheet of document.querySelectorAll<HTMLStyleElement>('style[data-plugin="dsh-ui-harmonizer"][data-enhc-adapter]')) {
      const name = sheet.dataset.enhcAdapter!
      const matches = known.filter(({ id }) => id === name || id.endsWith('/' + name) ||
        (name === 'commandcode-provider' && (id === 'dsh-commandcode-provider' || id.endsWith('/dsh-commandcode-provider'))))
      const disabled = matches.length !== 1 || config.effective(matches[0].id) === 'native'
      if (disabled && !sheet.media) { sheet.media = 'not all'; paused.add(sheet) }
      if (!disabled && paused.delete(sheet) && sheet.media === 'not all') sheet.removeAttribute('media')
    }
  }
  refresh()
  const stop = config.subscribe(refresh)
  const stopOwners = config.watchOwners(refresh)
  const observer = new MutationObserver(changes => {
    if (changes.some(change => [...change.addedNodes, ...change.removedNodes].some(n => n instanceof HTMLStyleElement && n.hasAttribute('data-plugin')))) refresh()
  })
  observer.observe(document.head, { childList: true })
  return () => {
    stop()
    stopOwners()
    observer.disconnect()
    for (const sheet of paused) if (sheet.media === 'not all') sheet.removeAttribute('media')
    paused.clear()
  }
}
