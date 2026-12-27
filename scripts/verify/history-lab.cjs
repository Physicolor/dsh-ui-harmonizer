'use strict'
// Long reading continuity. Uses generated conversation turns only.
const { session } = require('./harness-lab.cjs')
const assert = require('node:assert/strict')
const turns = Number(process.env.HARMONIZER_TURNS || 36)
const baseline = process.argv.includes('--baseline')
const note = '隔离测试草稿，不发送。'
const user = '[data-chat-turn][data-chat-flow-kind="user"]'
const outer = '[data-conversation-scroll]'
const card = '[data-composer-card]'

session(async (page, {errors}) => {
  const wait = n => page.waitForTimeout(n)
  const toggle = async on => {
    await page.getByRole('button',{ name:on ? '打开右侧边栏' : '收起右侧边栏', exact:true }).first().click()
    await wait(1120)
  }
  const read = async label => {
    const result = await page.evaluate(({user,outer,card,note}) => {
      const scroll = document.querySelector(outer)
      const box = scroll.getBoundingClientRect()
      const top = box.top
      const bottom = document.querySelector(card).getBoundingClientRect().y
      const visible = [...scroll.querySelectorAll(user)].map(el=>{
        const r = el.getBoundingClientRect()
        return {turn:el.getAttribute('data-chat-turn'),y:Math.round(r.top-top),b:Math.round(r.bottom)}
      }).filter(r=>r.b > top && r.y < bottom-top)
      const quiet = [...scroll.querySelectorAll('[data-enhc-history]')]
      return {
        visible:visible.map(r=>r.turn), y:visible[0]?.y,
        end:Math.round(scroll.scrollHeight-scroll.clientHeight-scroll.scrollTop),
        total:scroll.querySelectorAll(user).length, quiet:quiet.length,
        covered:quiet.some(el=>{ const b=el.getBoundingClientRect(); return b.bottom>top && b.top<bottom }),
        marks:scroll.querySelectorAll('nav button').length,
        draft:[...document.querySelectorAll(card+' textarea,'+card+' [contenteditable=true]')].some(el=>(el.value||el.textContent||'').includes(note)),
      }
    },{user,outer,card,note})
    console.log(label,JSON.stringify(result))
    assert.equal(result.covered,false,'do not defer visible text')
    assert.equal(result.draft,true,'kept the draft')
    return result
  }
  const input = page.locator(card+' textarea:visible,'+card+' [contenteditable=true]:visible').first()
  await input.waitFor({timeout:4000})
  await input.focus()
  await page.keyboard.insertText(note)
  await wait(550)
  const start = await read('tail')
  await toggle(true)
  const open = await read('tail-open')
  await toggle(false)
  const restored = await read('tail-closed')
  if (!baseline) {
    assert.ok(Math.abs(open.end - start.end) <= 3 && Math.abs(restored.end - start.end) <= 3, 'tail following')
    assert.ok(start.quiet>0,'old messages can defer work')
    const dynamic = await page.locator('[data-enhc-history]').first().evaluate(async row=>{
      const input = document.createElement('input')
      input.value = 'unchanged'
      row.append(input)
      await new Promise(resolve=>requestAnimationFrame(resolve))
      const ok = !row.hasAttribute('data-enhc-history') && !row.style.getPropertyValue('--enhc-history-height') &&
        input.isConnected && input.value === 'unchanged'
      input.remove()
      return ok
    })
    assert.ok(dynamic,'late controls immediately reclaim their own layout')
  }
  const focus = page.locator(outer+' '+user).nth(Math.floor(start.total * .39))
  await focus.evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}))
  await wait(730)
  const reading = await read('reading')
  await toggle(true)
  const side = await read('reading-open')
  await toggle(false)
  const back = await read('reading-closed')
  if (!baseline) {
    assert.equal(back.visible[0],reading.visible[0],'same first turn after opening and closing')
    assert.ok(side.visible.includes(reading.visible[0]),'same turn remains visible')
  }
  const marks = page.locator(outer+' nav button')
  if (await marks.count()) {
    const target = marks.nth(Math.min(2,await marks.count()-1))
    await target.click({timeout:3300})
    await wait(960)
    const jumped = await read('navigated')
    assert.ok(jumped.visible.includes('3'),'the third link opens the third turn, including paged history')
  }
  assert.deepEqual(errors,[])
}, { harmonizer:!baseline,widgetsOn:true,samples:false,turns }).catch(e=>{console.error(e);process.exitCode=1})
