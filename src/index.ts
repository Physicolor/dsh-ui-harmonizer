import { fileURLToPath } from 'node:url'
import { readFile } from 'node:fs/promises'

// Structural types let the web client keep working on hosts without skills.
// Cordis owns both the optional injection and the scoped provider's disposer.
interface Scope {
  get(name: 'skills'): { registerProvider?: (factory: () => Provider) => unknown } | undefined
}
interface Provider {
  name: string
  list(): Promise<readonly Candidate[]>
  get(candidate: Candidate, options: { signal?: AbortSignal }): Promise<Definition | undefined>
}
interface Summary {
  name: string
  provider: string
  description: string
  source: 'bundled'
  invocation: { modelInvocable: true, userInvocable: true }
  resourceBase: { kind: 'directory', path: string }
}
type Candidate = Summary & { rank: number, locator: string }
type Definition = Summary & { content: string }
interface Host { inject?: (names: string[], setup: (scope: Scope) => void) => unknown }

/** Expose only a routing summary until DSH requests the guide by name. */
export function apply(ctx: Host): void {
  ctx.inject?.(['skills'], scope => {
    const skills = scope.get('skills')
    if (typeof skills?.registerProvider !== 'function') return
    const dir = new URL('../design/', import.meta.url)
    const guide = new URL('SKILL.md', dir)
    const summary: Summary = {
      name: 'dsh-plugin-design',
      description: '开发或检查 DeepSeek Harness 插件界面时，按需查找插槽、设置行、输入栏、侧栏及 Button、Switch 示例。DSH plugin UI design.',
      source: 'bundled',
      provider: 'dsh-ui-harmonizer',
      invocation: { modelInvocable: true, userInvocable: true },
      resourceBase: { kind: 'directory', path: fileURLToPath(dir).replace(/\\/g, '/') },
    }
    skills.registerProvider(() => ({
      name: summary.provider,
      // Project and user skills win. No writes to user skill directories.
      async list() { return [{ ...summary, rank: 600, locator: summary.name }] },
      async get(candidate, options) {
        if (candidate.name !== summary.name || candidate.locator !== summary.name) return
        const content = await readFile(guide, { encoding: 'utf8', signal: options.signal })
        return { ...summary, content: content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').trim() }
      },
    }))
  })
}
