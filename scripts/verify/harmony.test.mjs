// Node 22.18+ runs the original TS without a separate test build.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { allocate, emptySpace } from '../../src/client/core/harmony/rail.ts'
import { createCompatibility, ownerId, permits, SETTINGS_KEY } from '../../src/client/core/harmony/compatibility.ts'
import { createHarmonyRuntime } from '../../src/client/core/harmony/runtime.ts'
import { loadState } from '../../src/client/core/state-store.ts'
import { applyState, disposeDynamicStyle } from '../../src/client/core/apply.ts'
import { stepperLimit, writeChatWidth } from '../../src/client/harness/chat-width.ts'
import { stylesheetOwner } from '../../src/client/harness/chrome/style-keeper.ts'
import { nativeInset, trackExpression, deckExpression, interpolateInsets, projectDeck } from '../../src/client/harness/chrome/panel-inset.ts'

const right = (id, minWidth, props) => ({ role:'right-rail', id, minWidth, ...props })
const handbook = new URL('../../docs/plugin-design-guide.md', import.meta.url)
const decisions = new URL('../../../dsh-design-resources/data/placement.json', import.meta.url)

test('inheritance resolves the level, internal layout requires enhanced', () => {
  const config = createCompatibility({})
  config.choose(null,'standard')
  for (const role of ['stage','trigger','title','intro','label','description']) {
    assert.equal(permits('native',role),false)
    assert.equal(permits('standard',role),true)
    assert.equal(permits('enhanced',role),true)
  }
  for (const role of ['tile','compact','grid','card','row','decoration','action','icon']) {
    assert.equal(permits('standard',role),false)
    assert.equal(permits('enhanced',role),true)
  }
  config.choose('example','native')
  config.choose(null,'enhanced')
  assert.equal(config.effective('example'),'native')
  config.choose('example','inherit')
  assert.equal(config.effective('example'),'enhanced')
})

test('ship a bilingual, standalone design guide with each runtime', () => {
  const text = readFileSync(handbook, 'utf8')
  assert.match(text,/^# 在 DeepSeek Harness 里设计插件/m)
  assert.match(text,/^# Design a plugin for DeepSeek Harness/m)
  assert.ok(text.includes('uiHarmony 1.1'))
  assert.ok(text.includes('settings.section.icon'))
})

test('design decisions match the optional Design Resources checkout', {skip:!existsSync(decisions)}, () => {
  // Only read data. Never execute scripts from a neighbouring checkout.
  const text = readFileSync(handbook, 'utf8')
  const table = JSON.parse(readFileSync(decisions, 'utf8'))
  assert.ok(text.includes(table.scope))
  for (const rule of table.rules) {
    if (rule.point) {
      const {kind,scope,pkg} = rule.declaration
      assert.ok(text.includes('`' + rule.point + '` · ' + [kind,scope,pkg].join(' · ')),rule.point)
    }
    for (const lang of ['zh','en']) for (const part of ['task','place','why','example','avoid','test']) {
      assert.ok(text.includes(rule[lang][part]),rule.id + '.' + lang + '.' + part)
    }
  }
})

const space = { room:360, inset:24, top:52, bottom:720 }
const install = () => {
  const data = new Map()
  const vars = new Map()
  const priorities = new Map()
  const classes = new Set()
  const style = {
    setProperty: (k,v,p='') => { vars.set(k,v);priorities.set(k,p) },
    getPropertyPriority: k => priorities.get(k) ?? '',
    getPropertyValue: k => vars.get(k) ?? '', removeProperty: k => { vars.delete(k);priorities.delete(k) },
  }
  const column = Object.assign(new (globalThis.HTMLElement = class {})(), { offsetWidth:922, style })
  globalThis.localStorage = { getItem:k=>data.get(k) ?? null, setItem:(k,v)=>data.set(k,v), removeItem:k=>data.delete(k) }
  globalThis.document = {
    documentElement:{ style, classList:{ toggle:(k,flag)=>flag?classes.add(k):classes.delete(k), remove:k=>classes.delete(k) }, removeAttribute(){} },
    body: { style }, querySelectorAll:()=>[],
    querySelector:s=>s.includes('data-conversation-content') ? column : null,
  }
  globalThis.getComputedStyle = () => style
  globalThis.MutationObserver = class { observe(){} disconnect(){} }
  globalThis.window = { setInterval:()=>1, clearInterval(){}, matchMedia:()=>({matches:false}) }
  return { data, vars, classes, column }
}

test('registration order does not decide who owns a shared margin', () => {
  const all = [right('large',190,{order:2}),right('small',108,{order:3}),right('preferred',200,{priority:10,preferredWidth:240})]
  const a = allocate(space,all,'right')
  assert.deepEqual(a,allocate(space,[...all].reverse(),'right'))
  assert.deepEqual(a.slots.map(x=>[x.id,x.width,x.inset]),[['preferred',240,24],['large',0,0],['small',108,276]])
  assert.equal(a.budget.state,'partial')
  assert.equal(a.budget.reserved,360)
  assert.equal(a.budget.free,0)
})

test('expand optional content only after every fitting minimum has a grant', () => {
  const requests = [right('a',120,{preferredWidth:260}),right('b',130,{preferredWidth:175})]
  const fit = allocate({...space,room:265},requests,'right')
  assert.deepEqual(fit.slots.map(slot=>slot.width),[123,130])
  assert.equal(fit.budget.state,'open')
  assert.equal(fit.budget.free,0)
  const fractional = allocate({...space,room:262,inset:24.25},requests,'right')
  assert.deepEqual(fractional.slots.map(slot=>slot.width),[260,0])
  assert.equal(fractional.budget.total,261)
  assert.equal(fractional.budget.free,1)
  const reverse = allocate({...space,room:262,inset:24},requests.reverse(),'right')
  assert.deepEqual(reverse.slots.map(slot=>slot.width),[120,130])
})

test('ignore non-participants, floats, invalid limits, and the other side', () => {
  const all = [right('float',200,{occupancy:'float'}),right('note',NaN),right('bad',Infinity),
    {id:'legacy',role:'right-rail',occupies:'400px'}, {id:'left',role:'left-rail',minWidth:80}]
  assert.deepEqual(allocate(space,all,'right').slots,[])
  assert.equal(allocate(space,all,'left').budget.free,280)
  const narrow = allocate({...space,room:79.9},all,'left')
  assert.equal(narrow.budget.state,'none')
  assert.equal(narrow.slots[0].deferred,true)
  assert.equal(allocate({...space,bottom:0},all,'left').budget.total,0)
})

test('bounds, non-overlap and deterministic ties over varying viewport widths', () => {
  const all = [right('y',110),right('x',110),right('z',33,{preferredWidth:45})]
  for (let room=0; room<=660; room++) {
    const {slots,budget} = allocate({...space,room},all,'right')
    assert.equal(slots[0].id,'x')
    assert.ok(budget.free >= 0)
    assert.equal(budget.free + budget.reserved, room)
    let end=space.inset
    for (const slot of slots) if (!slot.deferred) {
      assert.ok(slot.inset>=end)
      end=slot.inset+slot.width
      assert.ok(end<=space.inset+room)
    }
  }
})

test('hot replacements keep the new grant when stale disposers run', () => {
  const { vars } = install()
  let stopped = 0
  const runtime = createHarmonyRuntime(() => () => stopped++)
  const service = runtime.service
  let changes = 0
  service.onChange(()=>changes++)
  const stopOld = service.registerSurface(right('one',100))
  assert.equal(service.effectiveWidth('one'),0)
  runtime.setSpace(emptySpace(),space)
  assert.equal(service.effectiveWidth('one'),100)
  const stopNew = service.registerSurface(right('one',250))
  stopOld()
  assert.equal(service.railBudget().free,110)
  service.railSlots()[0].width=9000
  assert.equal(service.effectiveWidth('one'),250)
  runtime.setSpace(emptySpace(),{...space})
  assert.equal(changes,3)
  stopNew(); stopNew()
  assert.equal(service.railBudget().free,360)
  assert.equal(changes,4)
  service.registerSurface(right('two',200))
  runtime.dispose()
  assert.equal(changes,6)
  assert.equal(service.effectiveWidth('two'),0)
  assert.equal(service.railBudget().total,0)
  service.registerSurface(right('three',100))
  runtime.setSpace(space,space)
  assert.deepEqual(service.surfaces(),[])
  runtime.dispose()
  assert.equal(stopped,1)
  assert.equal(vars.size,0)
})

test('ignore ambiguous identities; respect overrides, inheritance, reload and read-only storage', () => {
  const {data}=install()
  assert.equal(ownerId('@deepseek-ai/dsh-client-ui-layout'),'')
  assert.equal(ownerId('dsh-ui-harmonizer'),'')
  assert.equal(ownerId('x] [data-slot]'),'')
  assert.equal(ownerId('@team/reader/client'),'@team/reader')
  assert.equal(ownerId('@team/client'),'@team/client')
  assert.equal(ownerId('@team/client/client'),'@team/client')
  data.set(SETTINGS_KEY,'{broken')
  const policy=createCompatibility({})
  assert.equal(policy.defaultMode,'standard')
  assert.equal(policy.effective(''),'native')
  policy.choose('@team/reader','native')
  policy.choose(null,'enhanced')
  assert.equal(policy.effective('@team/reader'),'native')
  assert.equal(policy.effective('reader'),'enhanced')
  const fresh=createCompatibility({})
  assert.equal(fresh.effective('@team/reader'),'native')
  fresh.choose('@team/reader','inherit')
  assert.equal(fresh.effective('@team/reader'),'enhanced')
  localStorage.setItem=()=>{throw Error('read-only storage')}
  fresh.choose(null,'native')
  assert.equal(fresh.saved,false)
  assert.equal(fresh.effective('reader'),'native')
})

test('only infer fallback icons from an available icon registry and matching section ids', () => {
  install()
  const sections = [
    {module:'@team/client/client',options:{id:'a',label:()=> 'Reader'}},
    {module:'sample',options:{id:'b',label:()=> { throw Error('inactive') }}},
  ]
  const icons = []
  const registry = createCompatibility({entriesOfSlot: slot => slot === 'settings.section' ? sections :
    slot === 'settings.section.icon' ? icons : []})
  assert.ok(registry.rows().every(row=>!row.defaultIcon))
  icons.push({module:'@team/client/client',options:{id:'a'}})
  const rows = registry.rows()
  assert.equal(rows.find(row=>row.label==='Reader').defaultIcon,false)
  assert.equal(rows.find(row=>row.id==='sample').defaultIcon,true)
  assert.ok(registry.rows(true).every(row=>!row.defaultIcon))
})

test('a saved preference is not proof of a live plugin or a lost stylesheet', () => {
  install()
  let active = true
  let labelReads = 0
  const policy = createCompatibility({ entriesOfSlot: slot => active && slot === 'settings.section'
    ? [{module:'@demo/reader',options:{label:()=>{labelReads++;return 'Reader'}}}] : [] })
  assert.equal(policy.rows(true)[0].id,'@demo/reader')
  assert.equal(labelReads,0)
  assert.equal(policy.rows()[0].label,'Reader')
  const owner = 'reader-style'
  assert.equal(stylesheetOwner(owner,'unrelated',['@demo/reader']),'@demo/reader')
  assert.equal(stylesheetOwner(owner,'@demo/reader/client',['@demo/reader']),'')
  assert.equal(stylesheetOwner(owner,undefined,['@demo/reader']),'')
  assert.equal(stylesheetOwner(owner,'unrelated',['@demo/reader','reader']),'')
  policy.choose('@demo/reader','enhanced')
  active = false
  assert.equal(policy.rows().length,1)
  assert.deepEqual(policy.rows(true),[])
  assert.equal(stylesheetOwner(owner,'unrelated',[]),'')
})

test('native summary follows one grid progress and respects both endpoints', () => {
  const g = {closed:1428,open:659,gutter:7,clearance:32,reserve:348,preference:null}
  assert.equal(nativeInset(g.closed,g),155)
  assert.equal(nativeInset(g.open,g),0)
  assert.equal(nativeInset(1600,g),0)
  assert.equal(nativeInset(1428,{...g, preference:748}),23)
  assert.match(trackExpression(g), /100% - 659px/)
  assert.equal(trackExpression({...g, open:399}), '')
  assert.equal(trackExpression({...g, reserve:NaN}), '')
  assert.equal(trackExpression({...g, closed:658}), '')
  assert.equal(trackExpression({...g, closed:1080,open:1050}), '')
})

test('secondary cards share track progress only with known endpoints', () => {
  const deck = {closed:1428,preference:null,closedInset:310}
  assert.match(deckExpression(deck,659,7),/100% - 659px/)
  assert.equal(deckExpression(deck,1228,7),'')
  assert.equal(deckExpression({...deck,closedInset:undefined},659,7),'')
  assert.match(deckExpression({...deck,open:1228,openInset:240},1228,7),/240px/)
  assert.equal(interpolateInsets(1250,660,Number.NaN,0),'')
  assert.equal(interpolateInsets(920,650,310,0),'')
})

test('target spacing handles no room, one column, summary docking and unknown geometry', () => {
  const layout = {width:310,cell:140,pad:10,reserve:348,clearance:32}
  const deck = {closed:1640,preference:null,closedInset:310,layout}
  assert.equal(projectDeck(deck,785,7),0)
  assert.equal(projectDeck(deck,1025,7),0,'a pinned summary and deck yield together')
  const separate = {...deck,layout:{...layout,reserve:0,clearance:0}}
  assert.equal(projectDeck(separate,1025,7),160,'a standalone deck can use one column')
  assert.equal(projectDeck(deck,1075,7),316)
  assert.equal(projectDeck(deck,1165,7),310)
  assert.equal(projectDeck(separate,1055,7),undefined)
  assert.equal(projectDeck(deck,1125,7),298)
  assert.equal(projectDeck({...deck,closedInset:410},1025,7),undefined)
  assert.equal(projectDeck({...separate,layout:{...separate.layout,cell:230}},1025,7),undefined)
  assert.match(deckExpression({...deck,open:1025,openInset:145},1025,7),/145px/)
})

test('font changes restore the previous theme and leave later owner edits intact', () => {
  const {vars}=install()
  const body=document.body.style
  body.setProperty('--dsw-font-family','Original','important')
  const font = {...loadState(),fontScope:'ui',fontId:'mono'}
  applyState(font)
  assert.notEqual(vars.get('--dsw-font-family'),'Original')
  assert.ok(vars.has('--dsw-font-markdown-code'))
  body.setProperty('--dsh-font-family-code','Owner update')
  applyState({...font,panelGlide:false})
  assert.equal(vars.get('--dsh-font-family-code'),'Owner update')
  applyState({...font,fontId:'default'})
  assert.equal(vars.get('--dsw-font-family'),'Original')
  assert.equal(body.getPropertyPriority('--dsw-font-family'),'important')
  assert.equal(vars.has('--dsw-font-markdown-code'),false)
  disposeDynamicStyle()
  assert.deepEqual([...vars],[['--dsw-font-family','Original'],['--dsh-font-family-code','Owner update']])
})

test('starting or changing a font must never pin or narrow the host width', () => {
  const k='dsh.conversation.contentWidth'
  for (const initial of [null,'968','1120','880']) {
    const {data,vars}=install()
    if(initial) data.set(k,initial)
    const state=loadState()
    applyState(state)
    applyState({...state,sidebarSize:16})
    assert.equal(localStorage.getItem(k),initial)
    assert.equal(vars.has('--dsh-chat-user-width'),false)
    disposeDynamicStyle()
    assert.equal(vars.size,0)
  }
  const {data,vars,column}=install()
  writeChatWidth(968)
  assert.equal(data.get(k),'968')
  assert.equal(vars.get('--dsh-chat-user-width'),'746px')
  assert.equal(stepperLimit(1120),1120)
  column.offsetWidth = 1640
  assert.equal(stepperLimit(null),1464)
  writeChatWidth(1116)
  writeChatWidth(NaN)
  assert.equal(vars.get('--dsh-chat-user-width'),'1116px')
  assert.equal(data.get(k),'1116')
  writeChatWidth(null)
  assert.equal(data.has(k),false)
  assert.equal(vars.has('--dsh-chat-user-width'),false)
})
