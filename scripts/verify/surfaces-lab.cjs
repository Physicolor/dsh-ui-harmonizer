'use strict'
// Only the disposable Harmonizer exposes its compatibility object. Simulate
// renderer boundaries with arbitrary ids, plus an actual host Lexical editor.
const { session } = require('./harness-lab.cjs')
const assert = require('node:assert/strict')

session(async page => {
  const wait = () => page.waitForTimeout(280)
  const editor = page.locator('[data-composer-card] [contenteditable=true]').first()
  await editor.click()
  const draft = '先帮我看看为何现在用codex max'
  await page.keyboard.insertText(draft)
  await wait()
  assert.equal(await editor.textContent(),draft)
  await page.waitForTimeout(1000)
  await page.reload({waitUntil:'domcontentloaded',timeout:30000})
  await page.waitForFunction(text => [...document.querySelectorAll('[data-composer-card] [contenteditable=true]')]
    .some(e => e.textContent === text),draft,{timeout:20000})
  assert.equal(await editor.textContent(),draft)
  await page.locator('[data-slot="conversation.input.permission"] button').first().waitFor()
  const reference = await page.evaluate(() => {
    const native = document.querySelector('[data-slot="conversation.input.permission"] button')
    const left = document.querySelector('[data-slot="conversation.input.left"]')
    const id = 'example-' + crypto.randomUUID()
    const item = document.createElement('div')
    item.dataset.plugin = id
    item.dataset.slotItem = ''
    item.style.display = 'contents'
    item.innerHTML = '<button style="display:inline-flex;height:35px;border-radius:22px;gap:9px;font-size:15px" aria-pressed="false">Sample entry</button>' +
      '<div role="menu"><button style="display:inline-flex;height:35px">Nested menu</button></div>' +
      '<button data-enhc-native style="display:inline-flex;height:32px">Unchanged</button>'
    left.append(item)
    const test = document.createElement('div')
    test.style.cssText = 'position:fixed;top:70px;left:10px;width:480px;height:300px;z-index:2'
    const tile = '<section style="background:var(--dsw-alias-bg-base);padding:8px;border:1px solid silver;border-radius:6px;height:125px">Sample</section>'
    test.innerHTML = '<div data-slot="main" style="display:contents"><section style="height:100%;background:rgb(241,243,245)">' +
      '<h1>Test</h1><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' + tile.repeat(2) +
      '</div><div role="status" style="background:orange">Active</div></section></div>'
    test.firstChild.dataset.plugin = id
    document.body.append(test)
    const replacement = document.createElement('div')
    replacement.dataset.slot = 'conversation.session.header'
    replacement.dataset.plugin = id
    replacement.innerHTML = '<div class="mock_titleRow"><div class="mock_titleCluster"><nav class="mock_crumbs">Example</nav><div class="mock_headerActions"></div></div><div class="mock_headerUtilities"></div></div>' +
      '<div class="mock_tabs"><div role="tablist" data-conversation-tabs></div></div>'
    document.body.prepend(replacement)
    window.sample = { id, test, item, replacement }
    return [native.offsetHeight, getComputedStyle(native).borderRadius, getComputedStyle(native).fontSize]
  })
  const read = () => page.evaluate(() => {
    const {item,test,id} = window.sample
    const button = item.querySelector('button')
    const css = getComputedStyle(button)
    return {
      trigger: [button.offsetHeight,css.borderRadius,css.fontSize],
      marks: [...test.querySelectorAll('[data-enhc-surface]')].map(e=>e.dataset.enhcSurface),
      actions: item.querySelectorAll('[data-enhc-surface]').length,
      active: button.getAttribute('aria-pressed'),
      changed: item.querySelectorAll('[style*="--enhc-trigger-"]').length,
      roles: window.labConfig.rows().find(e=>e.id===id)?.inspection?.parts,
      touched: document.querySelectorAll('[contenteditable] [data-enhc-surface], [data-slot="conversation.input.permission"] [data-enhc-surface]').length,
    }
  })
  await wait()
  const standard = await read()
  assert.deepEqual(standard.trigger,reference)
  assert.deepEqual(standard.marks,['stage'])
  assert.equal(standard.actions,1)
  assert.ok(await page.evaluate(()=>window.sample.replacement.querySelector(':scope > .mock_tabs')!==null))
  assert.equal(standard.touched,0)
  assert.deepEqual(standard.roles.sort(),['grid','stage','tile','trigger'])
  await page.evaluate(()=>window.labConfig.choose(window.sample.id,'enhanced'))
  await wait()
  const enhanced = await read()
  assert.deepEqual(enhanced.marks,['stage','grid','tile','tile'])
  assert.deepEqual(enhanced.trigger, standard.trigger)
  await page.evaluate(()=> {
    const {item,id}=window.sample
    item.firstChild.setAttribute('aria-pressed','true')
    window.labConfig.choose(id,'native')
  })
  await wait()
  const original = await read()
  assert.deepEqual(original.trigger,[35,'22px','15px'])
  assert.equal(original.active,'true')
  assert.equal(original.actions+original.changed+original.marks.length,0)
  await page.evaluate(()=> {
    const {item,test,id}=window.sample
    window.labConfig.choose(id,'inherit')
    item.removeAttribute('data-plugin')
    test.firstChild.dataset.plugin = '@deepseek-ai/synthetic'
  })
  await wait()
  const protectedState = await read()
  assert.equal(protectedState.actions+protectedState.changed+protectedState.marks.length,0)
  await page.evaluate(()=>{
    const {item,test}=window.sample
    item.dataset.plugin='another-unknown'
    test.firstChild.dataset.plugin='another-unknown'
    test.firstChild.firstChild.style.background='rgb(65,118,230)'
    test.firstChild.firstChild.querySelector('div').setAttribute('data-enhc-native','')
  })
  await wait()
  const accent = await read()
  assert.equal(accent.actions,1)
  assert.equal(accent.marks.length,0)
  await page.evaluate(()=>window.labDispose())
  await wait()
  const disposed = await read()
  assert.equal(disposed.actions+disposed.changed+disposed.marks.length,0)
  assert.equal(await editor.textContent(),draft)
  console.log('PASS unknown renderers, mixed slots, opt-out, status, ownership, disposal and draft')
}, {widgetsOn:false,samples:false,pinned:false,turns:3,
  instrument: source=>source.replace('const compatibility = createCompatibility(ctx.slots);',
    'const compatibility = window.labConfig = createCompatibility(ctx.slots); window.labDispose=()=>ctx.fiber.uid>0 && ctx.fiber.dispose();')
}).catch(e=>{console.error(e);process.exitCode=1})
