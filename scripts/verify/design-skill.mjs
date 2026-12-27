/** Directly exercise the official skill registry + model-facing loader with
 * local messages and a disposable Cordis root. No model or live DSH account. */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const host = createRequire(resolve(process.env.DSH_TEST_RUNTIME, 'package.json'))
const load = name => import(pathToFileURL(host.resolve('@deepseek-ai/'+name)).href)
const { Context } = await load('cordis')
const { SkillRegistry } = await load('dsh-skill')
const { apply: attachTool } = await load('dsh-tool-skill')
const entry = process.env.HARMONIZER_TEST_ENTRY ? pathToFileURL(resolve(process.env.HARMONIZER_TEST_ENTRY)) : new URL('../../lib/index.js',import.meta.url)
const plugin = await import(entry.href)
const ctx = new Context()
const service = await ctx.plugin(SkillRegistry)
const skills = ctx.get('skills')
const name = 'dsh-plugin-design'
const listed = async () => (await skills.list()).filter(skill=>skill.name===name)
assert.equal((await listed()).length,0)
const pause = () => new Promise(r=>setTimeout(r,35))
const first = await ctx.plugin(plugin)
await pause()
assert.equal((await listed()).length,1)
const hooks = []
let loader
attachTool({
  skills,
  get: () => undefined,
  workingDirectory: { host:()=>undefined, ensure:async()=>process.cwd() },
  tools: { register(t){ if(t.name==='skill') loader=t }, get:key=>key==='skill'?loader:undefined },
  on: (event,fn) => { if(event==='agent/pre-step') hooks.push(fn) },
})
const signal = new AbortController().signal
const agent = {session:{surface:{nodes:[]},seq:0}}
const submit = async text => {
  const messages=[{role:'user',source:{kind:'user'},content:[{type:'text',text}]}]
  const chain = hooks.reduceRight((next,fn)=>()=>fn({agent,signal,messages},next),async()=>({kind:'continue',messages}))
  return (await chain()).messages
}
const plain=await submit('test')
const catalog=plain.find(x=>x.source.kind==='skill-catalog')
assert.ok(catalog.content[0].text.includes(name))
assert.ok(!catalog.content[0].text.includes('guides/22-pattern-composer.md'))
assert.ok(!plain.some(x=>x.source.kind==='skill-invocation'))
const explicit=await submit('/'+name+' Add a compact composer action')
const loaded=explicit.find(x=>x.source.kind==='skill-invocation')
assert.ok(loaded.content[0].text.includes('guides/22-pattern-composer.md'))
const skill=await loader.execute({name},{signal})
assert.equal(skill.provider,'dsh-ui-harmonizer')
assert.ok(skill.content.includes('components/controls/Button/SPEC.md'))
const files = ['guides/22-pattern-composer.md','components/controls/Button/SPEC.md','components/controls/Button/index.tsx','components/controls/Button/button.module.css','LICENSE']
const [guide,spec,component,css,license]=await Promise.all(files.map(f=>readFile(resolve(skill.resourceBase.path,f),'utf8')))
assert.match(guide,/conversation\.input\.left/)
assert.match(spec,/28px/)
assert.match(component,/ButtonVariant/)
assert.match(css,/--dsw-radius-sm/)
assert.match(license,/MIT License/)
console.log('PASS catalog, explicit invocation and skill tool',name,skill.content.length,files.length)
await first.dispose()
assert.equal((await listed()).length,0)
assert.equal(await skills.get(name),undefined)
const replacement=await ctx.plugin(await import(entry.href+'?upgrade'))
await pause()
assert.equal((await listed()).length,1)
const preferred=skills.register({name,source:'runtime',description:'fixture',content:'user-owned'})
assert.equal((await skills.get(name)).content,'user-owned')
await replacement.dispose()
assert.equal((await skills.get(name)).content,'user-owned')
preferred()
assert.equal((await listed()).length,0)
await service.dispose()
const unsupported=new Context()
const webOnly=await unsupported.plugin(plugin)
await webOnly.dispose()
console.log('PASS disable, re-register, higher-priority override, uninstall and missing service')
