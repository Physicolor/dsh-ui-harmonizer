'use strict'
// Exercise actual Cordis disposers in the temporary profile. Only our own
// disposable bundle gains an extra reference to its non-root plugin fiber.
const { session } = require('./harness-lab.cjs')
const assert = require('node:assert/strict')

session(async(page)=>{
 const pause=t=>page.waitForTimeout(t)
 const visit = async name => {
   await page.locator('[role=dialog] nav button').filter({hasText:name}).first().click()
   await pause(290)
 }
 await page.getByText('更多',{exact:true}).last().click()
 await page.locator('[role=menuitem]').filter({hasText:'设置'}).first().click()
 await page.locator('[role=dialog] nav button').first().waitFor()
 await pause(300)
 await visit('日历样例')
 const counts=()=>page.evaluate(()=>{
    const root=document.documentElement
    let contract
    try {contract=window.labHarmony()?.version||''} catch {contract='unavailable'}
    return {
      api:contract,
      prefs:[...root.style].filter(s=>/^--enh(c|ancer)-/.test(s)),
      classes:[...root.classList].filter(s=>s.startsWith('enhc-')),
      injected:document.querySelectorAll('[data-lab-settings] h2').length,
      marks:document.querySelectorAll('[data-enhc-part],[data-enhc-selection],[data-enhc-exit],[data-enhc-history],[data-enhc-stack-covered],[data-enhc-summary-track]').length,
      owners:document.querySelectorAll('[data-slot-item][data-plugin="dsh-ui-harmonizer"]').length,
      nav:document.querySelectorAll('[role=dialog] nav button').length,
      widgets:!!document.querySelector('.dsx-stats-rail'),
      input:!!document.querySelector('[data-composer-card]'),
    }
 })
 const before=await counts()
 assert.equal(before.api,'1.1')
 assert.equal(before.injected,1)
 assert.ok(before.marks>0)
 const meta=await page.evaluate(()=>window.labStopOwn(false))
 console.log('fiber',meta)
 assert.ok(meta.uid>0)
 await page.evaluate(()=>window.labStopOwn(true))
 await pause(490)
 const after=await counts()
 console.log('unloaded',JSON.stringify(after))
 assert.ok(after.api===''||after.api==='unavailable')
 assert.equal(after.injected,0)
 assert.equal(after.marks,0)
 assert.equal(after.owners,0)
 assert.ok(after.widgets&&after.input&&after.nav===before.nav-1)
 assert.deepEqual(after.classes,[])
 assert.deepEqual(after.prefs,[])
 await visit('组件')
 await page.keyboard.press('Escape')
 await pause(390)
 await page.getByRole('button',{name:'打开右侧边栏',exact:true}).first().click()
 await pause(850)
 await page.getByRole('button',{name:'收起右侧边栏',exact:true}).first().click()
 await pause(850)
 console.log('PASS dispose and continued host interaction')
},{turns:14,samples:true,instrument:source=>source.replace('function apply(ctx) {','function apply(ctx) { window.labStopOwn=(go)=>go&&ctx.fiber?.uid>0 ? ctx.fiber.dispose() : {name:ctx.fiber?.name,uid:ctx.fiber?.uid};')}).catch(e=>{console.error(e);process.exitCode=1})
