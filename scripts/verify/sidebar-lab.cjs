'use strict'

// With DSH_DESKTOP set, pass --host for the shipped shell only, --widgets
// to add Widgets, or --candidate to compare the same scene with Harmonizer.
const { session } = require('./harness-lab.cjs')
const assert = require('node:assert/strict')
const path = require('node:path')
const candidate = process.argv.includes('--candidate')
const withWidgets = !process.argv.includes('--host')
const boundaries = process.argv.includes('--boundaries')
const pinned = !process.argv.includes('--unpinned')
if (boundaries && (!candidate || !withWidgets || process.env.HARMONIZER_WIDTH))
  throw Error('Use --candidate --boundaries with automatic width')
if (!boundaries && !pinned) throw Error('Use --unpinned with --boundaries')
const turns = Number(process.env.HARMONIZER_TURNS || 4)
const output = process.env.HARMONIZER_EVIDENCE
const mode = boundaries ? (pinned ? 'stack' : 'standalone') :
  candidate ? (withWidgets ? 'candidate' : 'harmonizer') : withWidgets ? 'widgets' : 'host'
const names = ['打开右侧边栏', '收起右侧边栏']

function state() {
  const box = sel => {
    const e = document.querySelector(sel)
    if (!e) return null
    const r = e.getBoundingClientRect()
    const px = r.x + r.width / 2, py = r.y + r.height / 2
    return { x: Math.round(r.left), w: Math.round(r.width), y: Math.round(r.y), b: Math.round(r.bottom),
      hit: e.contains(document.elementFromPoint(px, py)) }
  }
  const flow = box('[data-chat-flow]')
  const card = box('[data-composer-card]')
  const panel = box('[data-session-panel]')
  const side = box('[class$="_rightbarCol"]')
  const tile = box('.dsx-stats-rail .dsx-stats-card-slot')
  const root = document.documentElement
  return { flow, card, side, tile, panel, shared: root.hasAttribute('data-enhc-rail-shared'),
    covered: !!document.querySelector('.dsx-stats-drawer[inert]'),
    paired: !!document.querySelector('[data-enhc-stack-covered]'),
    pinned: !!document.querySelector('[data-session-panel-probe][data-session-panel-reserve]'),
    padding:parseFloat(getComputedStyle(document.querySelector('[data-conversation-scroll]')).paddingInlineEnd),
    deckPreference: JSON.parse(localStorage.getItem('harness-widgets.state'))?.railOpen,
    width: localStorage.getItem('dsh.conversation.contentWidth'),
    stale: ['data-enhc-instant','data-enhc-opening','data-enhc-squeeze','data-enhc-summary-track']
      .filter(a => document.querySelector('[' + a + ']')),
    slot: document.querySelector('[data-chat-flow]')?.className,
    composer: document.querySelector('[data-composer-card]')?.className }
}

function beginTrace() {
  document.addEventListener('click', trace, { once:true, capture:true })
  function trace() {
    const frames = []
    window.__panelFrames = frames
    const start = performance.now()
    const get = sel => document.querySelector(sel)
    const flow = get('[data-chat-flow]')
    const composer = get('[data-composer-card]')
    const center = el => {
      const b = el.getBoundingClientRect()
      return b.x + b.width / 2
    }
    const tick = () => {
      const now = performance.now()
      const dock = get('[data-sidebar-right-panel] [data-dockkit-host="dock"]')
      const b = dock?.getBoundingClientRect()
      frames.push([Math.round(now - start), center(flow), center(composer), b?.left ?? innerWidth,
        flow.getBoundingClientRect().width, composer.getBoundingClientRect().width,
        document.documentElement.hasAttribute('data-enhc-instant') ? 1 : 0,
        get('[data-conversation-scroll]')?.getAttribute('data-enhc-summary-track') || ''])
      if (now - start < 560) requestAnimationFrame(tick)
    }
    tick()
  }
}

function metrics(rows) {
  const timeline = rows.filter((r, i) => i === 0 || r[0] > rows[i-1][0])
  const gaps = timeline.slice(1).map((r,i) => r[0]-timeline[i][0]).sort((a,b) => a-b)
  const max = col => Math.round(Math.max(...rows.map((r,i) => i ? Math.abs(r[col]-rows[i-1][col]) : 0)))
  const travel = col => rows.at(-1)[col] - rows[0][col]
  const progress = (row,col) => (row[col] - rows[0][col]) / travel(col)
  const phase = Math.abs(travel(1)) > 10 && Math.abs(travel(3)) > 10
    ? Math.round(100*Math.max(...rows.map(r=>Math.abs(progress(r,1)-progress(r,3))))) : null
  return {
    frames: rows.length, p95: gaps[Math.max(0, Math.ceil(gaps.length*.95)-1)], max: gaps.at(-1),
    gap50: gaps.filter(t => t > 50).length,
    maxStep: [max(1), max(2), max(3)],
    skew: Math.round(Math.max(...rows.map(r => Math.abs(r[1]-r[2])))),
    minWidth: Math.round(Math.min(...rows.map(r => r[4]))),
    phase, backtrack: Math.round(Math.max(0,...rows.slice(1).map((r,i)=>(rows[i][1]-r[1])*Math.sign(travel(1))))),
    track: rows.find(r=>r[7])?.[7] || '',
    active: rows.filter(r => r[6]).length,
  }
}

session(async (page, { errors }) => {
  const logs = []
  const canFocusDeck = () => page.evaluate(() => {
    const button = document.querySelector('.dsx-stats-drawer .dsx-stats-card-corner')
    if (!button) return null
    button.focus({preventScroll:true})
    const success = document.activeElement === button
    if (success) button.blur()
    return success
  })
  const read = async key => {
    if (boundaries) await page.waitForFunction(()=>!document.querySelector(
      '[data-enhc-summary-track],[data-animating][class$="_frame"]'),undefined,{timeout:1700})
    const r = await page.evaluate(state)
    logs.push({ key, ...r })
    console.log(key, JSON.stringify(r))
    assert.ok(r.card?.hit && r.flow?.w > 0 && r.card.w > 0 && r.flow.x >= 0)
    assert.ok(Math.abs(r.flow.x + r.flow.w / 2 - r.card.x - r.card.w / 2) < 2, 'composer alignment ' + key)
    assert.equal(r.width, process.env.HARMONIZER_WIDTH || null, 'preserve host preference')
    if (withWidgets) assert.equal(r.deckPreference,true,'keep the user’s deck preference')
    assert.deepEqual(r.stale, [])
    return r
  }
  const press = async (open, label) => {
    const button = page.getByRole('button', { name: names[open ? 0 : 1], exact: true }).first()
    await button.waitFor({ state:'visible' })
    // Launch the trace on the actual click, not on Playwright actionability waits.
    await page.evaluate(beginTrace)
    await button.click()
    await page.waitForTimeout(810)
    const rows = await page.evaluate(() => window.__panelFrames)
    const scores = metrics(rows)
    console.log(mode, turns, label, JSON.stringify(scores))
    logs.push({ key:label, scores, rows })
    assert.ok(scores.minWidth > 0 && rows.every(r => r[5] > 0), 'both surfaces remain present')
    if (candidate) {
      assert.ok(scores.skew < 2, 'flow and composer stay aligned throughout ' + label)
      const endpoints = Math.min(rows[0][4], rows.at(-1)[4])
      assert.ok(scores.minWidth >= endpoints - 2, 'no transient double squeeze during ' + label)
    }
    return scores
  }
  try {
    if (boundaries) {
      // Opening first at 1366 gives the 0.3.0-rc.3 shell a 615px panel.
      // Keep the same panel while crossing one-column and summary thresholds.
      const cases = pinned ? [1366,1536,1680,1780,1820,1880,1920,1950,1970,1980,2020,2060,2180,2380,2560,2880]
        : [1366,1680,1920,2060,2560]
      for (const width of cases) {
        await page.setViewportSize({width,height:968})
        await page.waitForTimeout(760)
        const initial = await read('closed-'+width)
        assert.ok(initial.tile?.hit && !initial.shared && !initial.paired)
        assert.equal(initial.pinned,pinned)
        const start = await press(true,'open-'+width)
        const opened = await read('opened-'+width)
        assert.equal(opened.pinned,pinned,'preserve pinned intent')
        assert.ok(opened.side?.hit && opened.side.w>0)
        // Derive fit from the actual panel. The shell can choose a different
        // starting width when display density or the bundled version changes.
        const room = opened.side.x - 280
        const fits = room >= (pinned ? 1075 : 925)
        assert.equal(opened.shared,fits,'sharing at '+width)
        assert.equal(opened.covered,!fits)
        assert.equal(opened.paired,pinned&&!fits)
        assert.equal(!!opened.tile?.hit,fits)
        assert.equal(!!opened.panel?.hit,pinned&&fits)
        if (fits) {
          assert.ok(opened.tile.x>opened.card.x+opened.card.w)
          assert.ok(opened.tile.x+opened.tile.w<=opened.side.x)
          if (pinned) assert.ok(opened.tile.y>opened.panel.b)
        } else {
          assert.ok(opened.padding<1,'covered deck must release the transcript')
          assert.equal(await canFocusDeck(),false)
        }
        const end = await press(false,'close-'+width)
        const restored = await read('restored-'+width)
        assert.ok(restored.tile?.hit && !restored.shared && !restored.covered && !restored.paired)
        assert.equal(!!restored.panel?.hit,pinned)
        assert.ok(Math.abs(restored.flow.w - initial.flow.w)<2)
        for (const trace of [start,end]) {
          assert.ok(trace.phase!==null && trace.phase<=3,'follow dock progress at '+width)
          assert.ok(trace.backtrack<=3,'no reverse movement at '+width)
        }
        console.log('PASS',mode,width,'main',room,'coexists',fits,'phase',start.phase,end.phase)
      }
      assert.deepEqual(errors,[])
      return
    }
    const initial = await read('closed')
    if (withWidgets) assert.ok(initial.panel?.hit && initial.tile?.hit && initial.tile.y > initial.panel.b)
    await press(true, 'cold')
    const open = await read('normal')
    assert.ok(open.side.w > 0 && !open.tile?.hit && !open.panel?.hit, 'narrow: file panel covers auxiliaries')
    if (withWidgets && candidate) {
      assert.ok(open.covered)
      assert.equal(await canFocusDeck(),false,'covered controls cannot take focus')
      if (output) await page.screenshot({path:path.join(output, mode + '-narrow-' + turns + '.png')})
    }
    await press(false, 'close')
    await press(true, 'warm')
    if (process.env.HARMONIZER_PERF) {
      for (let i = 1; i <= 3; i++) { await press(false,'close'+i); await press(true,'open'+i) }
    }
    await page.setViewportSize({width:2600,height:1019})
    await page.waitForTimeout(1150)
    const wide = await read('wide')
    if (output) await page.screenshot({path:path.join(output, mode + '-wide-' + turns + '.png')})
    if (withWidgets && candidate) {
      assert.ok(wide.shared && wide.tile?.hit && wide.panel?.hit, 'wide: both surfaces remain interactive')
      assert.equal(await canFocusDeck(),true,'wide layout restores keyboard access')
      assert.ok(wide.tile.y > wide.panel.b && wide.tile.x > wide.card.x + wide.card.w)
      assert.ok(wide.tile.x + wide.tile.w <= wide.side.x, 'tile before file panel')
      if (process.env.HARMONIZER_INTERACTION) {
        // The settings tile is intentionally hidden until hover/focus. Check
        // its actual keyboard action instead of assuming tabIndex is enough.
        await page.locator('.dsx-stats-drawer .dsx-stats-card-corner').first().focus()
        const add = page.locator('.dsx-stats-drawer .dsx-stats-add').first()
        await add.waitFor({state:'visible',timeout:2500})
        await page.keyboard.press('Tab')
        assert.ok(await add.evaluate(el=>document.activeElement===el))
        await page.keyboard.press('Enter')
        await page.locator('[role="dialog"] [data-slot="settings.section"] [data-plugin="dsh-widgets"]').first().waitFor({timeout:4000})
        await page.keyboard.press('Escape')
        await page.waitForTimeout(370)
      }
    }
    await press(false, 'wide-close')
    const restored = await read('restored')
    if (withWidgets) assert.ok(restored.tile.hit && restored.panel.hit && !restored.shared)
    if (candidate && process.env.HARMONIZER_INTERACTION) {
      await page.setViewportSize({width:1708,height:1019})
      await page.waitForTimeout(750)
      await press(true,'before-drag')
      const before = await read('handle-start')
      const handle = page.locator('[data-side="rightbar"][class$="_handle"]')
      const box = await handle.boundingBox()
      assert.ok(box)
      const x = Math.round(box.x + box.width / 2)
      await page.mouse.move(x,400)
      await page.mouse.down()
      const drag = []
      for (const delta of [16, 40, 90, 145, 200, 260, 216, 152, 88, 40]) {
        await page.mouse.move(x + delta,400)
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
        const cur = await page.evaluate(state)
        drag.push([delta, cur.side.x, cur.flow.w, cur.card.w])
        assert.ok(cur.flow.w > 0 && cur.card.w > 0)
        assert.ok(Math.abs(cur.flow.x + cur.flow.w/2 - cur.card.x - cur.card.w/2) <= 2,'alignment during drag')
      }
      await page.mouse.up()
      await page.waitForTimeout(840)
      logs.push({key:'drag',drag})
      console.log('drag',JSON.stringify(drag))
      assert.ok(Math.max(...drag.map(r=>r[1])) > before.side.x + 220)
      assert.ok(Math.abs((await read('handle-end')).side.x - before.side.x - 40) < 3,'follow pointer')
      // Reversal in the middle of a transition, with the actual shell controls.
      for (const open of [false,true,false,true,false]) {
        const b = page.getByRole('button',{name:names[open ? 0 : 1],exact:true}).first()
        await b.waitFor({state:'attached',timeout:3200})
        await b.evaluate(el=>el.click())
        await page.waitForTimeout(85)
      }
      await page.waitForTimeout(1050)
      const rapid = await read('reversed')
      assert.ok(!rapid.side.w && !rapid.covered && !rapid.shared)
      if (withWidgets) assert.ok(rapid.tile?.hit && rapid.panel?.hit)
      await page.emulateMedia({reducedMotion:'reduce'})
      await page.waitForTimeout(210)
      assert.equal(await page.locator('html.enhc-panel-glide').count(),0)
      await page.getByRole('button',{name:names[0],exact:true}).first().click()
      await page.waitForTimeout(910)
      const reduced = await read('reduced')
      assert.ok(reduced.side.w > 0)
      assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.id.startsWith('enhc-')).length),0)
      console.log('PASS drag, rapid reversal and reduced motion')
    }
    assert.deepEqual(errors, [])
  } finally {
    if (output) require('node:fs').writeFileSync(path.join(output, mode + '-frames-' + turns + '.json'), JSON.stringify(logs))
  }
}, { harmonizer:candidate, widgetsOn:withWidgets, samples:false, turns, pinned,
  preference:Number(process.env.HARMONIZER_WIDTH) || null }).catch(e => { console.error(e); process.exitCode = 1 })
