'use strict'
// Compare a single preference on the same loaded page. All messages are synthetic.
const { session } = require('./harness-lab.cjs')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const median = list => {
  const sorted = [...list].sort((a,b) => a-b)
  return (sorted[Math.floor((sorted.length-1)/2)] + sorted[Math.floor(sorted.length/2)]) / 2
}

async function compare(page, turns) {
  const client = await page.context().newCDPSession(page)
  await client.send('Performance.enable')
  const state = async () => Object.fromEntries((await client.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]))
  async function trial(open) {
    const button = page.getByRole('button',{name:open?'打开右侧边栏':'收起右侧边栏',exact:true}).first()
    await button.waitFor()
    await page.evaluate(() => document.addEventListener('click', () => {
      const start = performance.now()
      const frames = window.__testIntervals = []
      function step() {
        const at = performance.now() - start
        frames.push(Math.round(at))
        if (at < 565) requestAnimationFrame(step)
      }
      step()
    },{once:true,capture:true}))
    const before = await state()
    await button.click()
    await page.waitForTimeout(850)
    const after = await state()
    const frames = await page.evaluate(() => window.__testIntervals)
    assert.ok(frames?.length >= 2 && frames.at(-1) >= 565,'complete sampling window')
    const gaps = frames.slice(1).map((at,i)=>at-frames[i]).sort((a,b)=>a-b)
    return {
      frames:frames.length, max:gaps.at(-1), p95:gaps[Math.ceil(gaps.length*.95)-1],
      gap50:gaps.filter(g=>g>50).length,
      ...Object.fromEntries(['TaskDuration','ScriptDuration','RecalcStyleDuration','LayoutDuration'].map(name=>[
        name, Math.round((after[name]-before[name])*1000),
      ])),
    }
  }
  async function choose(enabled) {
    await page.getByText('更多',{exact:true}).last().click()
    await page.locator('[role=menuitem]').filter({hasText:/设置/}).first().click()
    const general = page.locator('[role=dialog] nav button').filter({hasText:'通用设置'}).first()
    await general.waitFor()
    await page.waitForTimeout(370)
    await general.click()
    await page.waitForTimeout(230)
    const control = page.getByRole('switch',{name:'长对话按需绘制',exact:true})
    if (await control.getAttribute('aria-checked') !== String(enabled)) await control.click()
    await page.keyboard.press('Escape')
    await page.waitForTimeout(680)
    const marked = await page.locator('[data-enhc-history]').count()
    assert.equal(marked > 0,enabled,'deferred history markers follow the setting')
    return marked
  }
  await trial(true)
  await trial(false)
  const rows = []
  for (const enabled of [false,true,true,false,true,false]) {
    const marked = await choose(enabled)
    rows.push({enabled,marked,open:await trial(true),close:await trial(false)})
  }
  const output = process.env.HARMONIZER_EVIDENCE
  if (output) fs.writeFileSync(path.join(output,'performance-'+turns+'.json'),JSON.stringify(rows,null,2),{flag:'wx'})
  for (const enabled of [false,true]) {
    const group = rows.filter(row=>row.enabled===enabled)
    for (const direction of ['open','close']) {
      const samples = group.map(row=>row[direction])
      const values = key => samples.map(row=>row[key])
      console.log(JSON.stringify({turns,enabled,direction,cycles:samples.length,
        medianMax:median(values('max')), medianP95:median(values('p95')),
        totalOver50:values('gap50').reduce((x,y)=>x+y,0),
        medianRecalcStyle:median(values('RecalcStyleDuration'))}))
    }
  }
  await client.detach()
}

async function run() {
  for (const turns of [24,60]) await session(page=>compare(page,turns),{samples:false,turns})
}
run().catch(e => {console.error(e); process.exitCode=1})
