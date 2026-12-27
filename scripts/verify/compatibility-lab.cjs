'use strict'
const { session } = require('./harness-lab.cjs')
const assert = require('node:assert/strict')
const path = require('node:path')

session(async (page, { errors }) => {
  const wait = n => page.waitForTimeout(n)
  const dialog = '[role="dialog"][aria-modal="true"]'
  const example = '[data-lab-settings]'
  const snap = async name => {
    if (process.env.HARMONIZER_EVIDENCE) await page.screenshot({ path: path.join(process.env.HARMONIZER_EVIDENCE, name + '.png') })
  }
  const nav = name => page.locator(dialog + ' nav button').filter({ hasText: name }).first()
  const go = async name => { await nav(name).click(); await wait(285) }
  const open = async () => {
    await page.getByText('更多',{exact:true}).last().click()
    await page.locator('[role="menuitem"]').filter({ hasText: /设置/ }).first().click()
    await nav('通用设置').waitFor()
    await wait(330)
  }
  const choice = async (name, target) => {
    const trigger = page.getByRole('button',{name,exact:true})
    await trigger.click()
    const item = page.locator('[role="menu"]').getByText(target,{exact:true}).first()
    await item.click()
    await wait(270)
    assert.equal((await trigger.innerText()).trim(),target)
  }
  const sample = () => page.locator(example).evaluate(e => {
    const css = s => getComputedStyle(e.querySelector(s))
    return { title: css('h2').fontSize, radius: css('.sample_card').borderTopLeftRadius,
      decoration: css('svg[data-lab-decoration]').display, help: css('button svg').display,
      status: css('[role="status"]').color, label: css('label').fontSize, titleWeight: css('h2').fontWeight,
      top: css('.sample_row').paddingTop, marks: e.querySelectorAll('[data-enhc-part]').length }
  })
  await page.evaluate(() => {
    window.__labMotion = []
    const run = Element.prototype.animate
    Element.prototype.animate = function (...args) {
      const anim = run.apply(this, args)
      queueMicrotask(() => {
        if (anim.id.startsWith('enhc-')) window.__labMotion.push({
          name: anim.id, duration: anim.effect.getTiming().duration,
          aria: this.getAttribute('aria-hidden'), inert: this.inert, active: this === document.activeElement,
        })
      })
      return anim
    }
  })
  const probe = await page.evaluate(async () => {
    const service = window.labHarmony()
    const free = service?.railBudget().free
    const off = service?.registerSurface({ id:'sample-reader:hint', role:'right-rail', minWidth:30, preferredWidth:60 })
    const width = service?.effectiveWidth('sample-reader:hint')
    off?.()
    const el = document.createElement('button')
    el.title = el.textContent = 'Fixture (CC) high'
    el.setAttribute('aria-label', el.title)
    document.querySelector('[data-composer-card]').append(el)
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const texts = [el.title, el.textContent, el.getAttribute('aria-label')]
    el.remove()
    return { version:service?.version, width, free, back:service?.railBudget().free, texts }
  })
  assert.equal(probe.version,'1.1')
  assert.equal(probe.free, probe.back)
  assert.equal(probe.width, probe.free >= 30 ? Math.min(probe.free,60) : 0)
  assert.deepEqual(probe.texts, Array(3).fill('Fixture (CC) high'))
  console.log('PASS consumer registration and provider label',probe.width,probe.free)
  const styleProbe = await page.evaluate(async () => {
    const tag = (id,claimant) => {
      const node = document.createElement('style')
      node.id = id
      node.dataset.plugin = claimant
      node.textContent = '.lab-check { color: inherit }'
      document.head.append(node)
      node.remove()
    }
    tag('sample-reader-style','unrelated-module')
    tag('sample-calendar-style','sample-calendar')
    tag('foreign-style','unrelated-module')
    await new Promise(resolve => setTimeout(resolve,640))
    const states = ['sample-reader-style','sample-calendar-style','foreign-style'].map(id=>!!document.getElementById(id))
    return { states, dormant:document.querySelectorAll('style[data-enhc-adapter="dsh-better-sidebar"]:not([media="not all"])').length }
  })
  assert.deepEqual(styleProbe,{states:[true,false,false],dormant:0})
  const model = page.locator('[data-composer-card] button[aria-haspopup="menu"]').first()
  await model.click()
  await page.locator('[data-model-menu]').waitFor({ state:'visible' })
  await wait(260)
  await page.keyboard.press('Escape')
  await wait(240)
  assert.equal(await page.locator('[data-model-menu]').count(), 0)
  await open()
  assert.equal(await page.locator('[data-slot="settings.section"] h2').count(), 1)
  assert.equal(await page.evaluate(() => localStorage.getItem('dsh.conversation.contentWidth')), null)
  const titleTop = () => page.locator('[data-slot="settings.section"] h2').evaluate(el =>
    el.getBoundingClientRect().top - el.closest('[role=dialog]').getBoundingClientRect().top)
  const generalTop = await titleTop()
  assert.equal(await page.locator('[data-slot="settings.section"] .enhc-page-intro').count(), 0,
    'General has a native heading with no separate introduction')
  for (const entry of ['模型','Agent 预设','远程连接','UI 兼容性','通用设置']) {
    await go(entry)
    assert.ok(Math.abs(await titleTop() - generalTop) < 1,'common heading start for ' + entry)
  }
  await snap('general')
  const stepper = page.locator('.enhc-width-choice')
  assert.equal(await stepper.count(),1)
  assert.equal(await stepper.evaluate(e=>e.closest('[data-slot]').dataset.slot),'settings.general.group.display.item')
  await stepper.getByRole('button',{name:'+4 px',exact:true}).click()
  const saved = await page.evaluate(() => localStorage.getItem('dsh.conversation.contentWidth'))
  assert.ok(Number(saved) > 640)
  await stepper.getByRole('button',{name:'恢复自动宽度'}).click()
  assert.equal(await page.evaluate(() => localStorage.getItem('dsh.conversation.contentWidth')), null)
  console.log('PASS general header, width, reset')
  const motionControl = page.getByRole('switch',{name:'菜单与窗口动效',exact:true})
  const glideControl = page.getByRole('switch',{name:'侧栏开合平顺',exact:true})
  assert.equal(await motionControl.getAttribute('aria-checked'),'true')
  assert.equal(await glideControl.getAttribute('aria-checked'),'true')
  assert.equal(await glideControl.evaluate(e=>e.closest('[data-slot]').dataset.slot),'settings.general.group.interaction.item')
  await go('阅读样例')
  const standard = await sample()
  console.log('standard', standard)
  assert.equal(standard.title, '18px')
  assert.notEqual(standard.decoration, 'none')
  assert.equal(standard.radius, '28px')
  await go('日历样例')
  assert.equal(await page.locator(example + ' h2').count(), 1)
  assert.equal(await page.locator(example + ' [data-enhc-part="intro"]').count(), 0)
  await page.locator(example).evaluate(el => {
    const title = document.createElement('h2')
    title.textContent = '加载后的真实标题'
    el.prepend(title)
  })
  await wait(100)
  assert.deepEqual(await page.locator(example + ' h2').allTextContents(),['加载后的真实标题'])
  await page.locator(example).evaluate(el => { el.setAttribute('data-enhc-native','') })
  await wait(100)
  assert.equal(await page.locator(example + ' [data-enhc-part]').count(),0)
  await go('组件')
  assert.equal(await page.locator('[data-slot="settings.section"] [data-enhc-part="title"]').count(), 1)
  await go('UI 兼容性')
  assert.match(await page.locator('[data-enhc-owner="sample-reader"]').innerText(), /未登记专用的设置导航图标/)
  assert.doesNotMatch(await page.locator('[data-enhc-owner="dsh-widgets"]').innerText(), /未登记专用的设置导航图标/)
  const diff = page.locator('[data-enhc-owner="sample-reader"] details')
  await diff.locator('summary').click()
  assert.match(await diff.innerText(), /28px\s*→\s*18px/)
  await diff.locator('summary').click()
  assert.equal(await nav('UI 兼容性').locator('[data-slot="settings.section.icon"] [data-plugin="dsh-ui-harmonizer"] svg').count(), 1, 'registered icon')
  await snap('compatibility')
  const chooseReader = target => choice('阅读样例的协调程度', target)
  await chooseReader('增强')
  await go('阅读样例')
  const enhanced = await sample()
  console.log('enhanced', enhanced)
  await snap('enhanced')
  assert.equal(enhanced.radius,'20px')
  assert.equal(enhanced.decoration, 'none')
  assert.notEqual(enhanced.help, 'none')
  assert.equal(enhanced.status, 'rgb(191, 34, 34)')
  assert.equal(enhanced.top,'16px')
  await page.locator('#lab-switch').check()
  assert.ok(await page.locator('#lab-switch').isChecked())
  await go('UI 兼容性')
  await chooseReader('保留原样')
  assert.equal(await page.locator('#sample-reader-style').count(),0,'drop repair on individual opt-out')
  await choice('默认协调程度','增强')
  await choice('组件的协调程度','保留原样')
  assert.ok(await page.locator('style[data-enhc-adapter="dsh-widgets"][media="not all"]').count())
  await go('阅读样例')
  const original = await sample()
  await snap('original')
  console.log('original', original)
  assert.equal(original.marks, 0)
  assert.equal(original.title, '28px')
  assert.equal(original.radius,'28px')
  assert.notEqual(original.decoration,'none')
  const unchanged = await page.getByRole('button',{name:'查看帮助'}).evaluate(async button => {
    const portal = document.createElement('div')
    portal.setAttribute('role','menu')
    portal.setAttribute('data-menu-material','translucent')
    portal.style.cssText='position:fixed;width:110px;height:100px'
    const detached = document.createElement('div')
    detached.setAttribute('role','dialog')
    detached.setAttribute('aria-modal','true')
    detached.style.cssText='position:fixed;width:150px;height:120px'
    const before = window.__labMotion.length
    button.addEventListener('click',()=>document.body.append(portal),{once:true})
    button.click()
    await new Promise(r=>setTimeout(r,50))
    document.body.append(detached)
    await new Promise(r=>setTimeout(r,50))
    portal.remove()
    detached.remove()
    await new Promise(r=>setTimeout(r,100))
    return before === window.__labMotion.length
  })
  assert.equal(unchanged,true,'respect a native portal and an unidentified dialog')
  await go('组件')
  assert.equal(await page.locator('[data-slot="settings.section"] [data-enhc-part]').count(), 0)
  await go('UI 兼容性')
  await choice('组件的协调程度','跟随默认')
  assert.equal(await page.locator('style[data-enhc-adapter="dsh-widgets"][media="not all"]').count(), 0)
  const pref = await page.evaluate(() => JSON.parse(localStorage.getItem('dsh-ui-harmonizer.compatibility.v1')))
  assert.deepEqual(pref, {mode:'enhanced',overrides:{'sample-reader':'native'}})
  console.log('PASS per-plugin original, enhanced, inherit, scoped styles, intact actions')
  await page.keyboard.press('Escape')
  await wait(290)
  const seen = await page.evaluate(() => window.__labMotion)
  console.log('motion', [...new Set(seen.map(m => m.name + ' ' + m.duration))])
  assert.ok(seen.some(m => m.name === 'enhc-menu-in'))
  assert.ok(seen.some(m => m.name === 'enhc-dialog-in'))
  assert.ok(seen.some(m => m.name === 'enhc-settings-selection'))
  assert.ok(seen.some(m => m.name === 'enhc-menu-out'))
  assert.ok(seen.some(m => m.name === 'enhc-dialog-out'))
  assert.ok(seen.some(m => m.name === 'enhc-scrim-in'))
  assert.ok(seen.some(m => m.name === 'enhc-scrim-out'))
  assert.ok(seen.filter(m=>m.name.endsWith('-out')).every(m => m.inert && m.aria === 'true' && !m.active))
  assert.equal(await page.locator('[data-enhc-exit],[data-enhc-selection]').count(), 0)
  // A rapid second open must never leave the old content above the real one.
  await model.click()
  await page.keyboard.press('Escape')
  await model.click()
  await wait(65)
  assert.equal(await page.locator('[data-enhc-exit]').count(),0)
  await page.keyboard.press('Escape')
  await wait(230)
  await open()
  await go('通用设置')
  await motionControl.click()
  await glideControl.click()
  await wait(120)
  assert.equal(await page.locator('html.enhc-surface-motion,html.enhc-panel-glide').count(),0)
  const before = await page.evaluate(() => window.__labMotion.length)
  await go('模型')
  await go('通用设置')
  assert.equal(await page.evaluate(() => window.__labMotion.length), before)
  await motionControl.click()
  await glideControl.click()
  await page.keyboard.press('Escape')
  await wait(300)
  await page.emulateMedia({ reducedMotion:'reduce' })
  await wait(100)
  const reducedCount = await page.evaluate(()=>window.__labMotion.length)
  await open()
  await go('模型')
  await go('通用设置')
  await page.keyboard.press('Escape')
  await wait(240)
  assert.equal(await page.evaluate(() => window.__labMotion.length), reducedCount)
  assert.equal(await page.locator('html.enhc-panel-glide').count(), 0)
  await page.setViewportSize({width:3100,height:1019})
  await wait(870)
  const allocation = () => page.evaluate(() => {
    const service = window.labHarmony()
    const bounds = sel => document.querySelector(sel)?.getBoundingClientRect()
    const room = service.railBudget()
    const nearest = Math.max(...['[data-chat-flow]','[data-composer-card]','[data-width-handle][data-side="right"]']
      .map(sel=>bounds(sel)?.right ?? 0))
    return { changes:window.labChanges, room, nearest, summary:bounds('[data-session-panel]')?.left ?? innerWidth,
      slots:service.railSlots().map(s=>({id:s.id, w:s.width, end:innerWidth-s.inset, start:innerWidth-s.inset-s.width})) }
  })
  await page.evaluate(() => {
    window.labChanges = 0
    const service = window.labHarmony()
    window.labStops = [service.onChange(()=>window.labChanges++),
      service.registerSurface({ id:'lab-notes',role:'right-rail',minWidth:130,preferredWidth:180 }),
      service.registerSurface({ id:'lab-time',role:'right-rail',minWidth:120,preferredWidth:160,priority:1 })]
  })
  const large = await allocation()
  assert.deepEqual(large.slots.map(s=>[s.id,s.w]),[['lab-time',160],['lab-notes',180]])
  assert.ok(large.slots[0].end <= large.summary && large.slots[1].start >= large.nearest)
  assert.equal(large.slots[0].start-large.slots[1].end,12)
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.evaluate(()=>{
    const service = window.labHarmony()
    window.labTransient = []
    window.labStops.push(service.onChange(()=>{
      if(document.querySelector('[data-animating][class$="_frame"]'))
        window.labTransient.push(service.railSlots().map(s=>s.width))
    }))
  })
  for (const name of ['打开右侧边栏','收起右侧边栏']) {
    await page.getByRole('button',{name,exact:true}).first().click()
    await wait(920)
  }
  const transitions = await page.evaluate(()=>window.labTransient)
  assert.ok(transitions.length >= 1 && transitions.every(widths=>widths.every(w=>w===0)),'suspend stale fixed positions during motion')
  assert.deepEqual((await allocation()).slots,large.slots,'restore both declarations after closing')
  await page.setViewportSize({width:1708,height:1019})
  await wait(920)
  const small = await allocation()
  assert.deepEqual(small.slots.map(s=>s.w),[0,0])
  assert.ok(small.changes>large.changes)
  await page.evaluate(()=>window.labStops.forEach(stop=>stop()))
  console.log('PASS two registered surfaces yield at narrow width',large.room.total,small.room.total)
  await open()
  await go('通用设置')
  // This size collapses the text-labelled left menu to an icon strip.
  // Resize the open dialog to exercise the same controls in the narrow layout.
  await page.setViewportSize({width:940,height:710})
  await wait(590)
  const ink = () => page.evaluate(()=>getComputedStyle(document.body).getPropertyValue('--dsw-alias-label-primary'))
  await page.getByRole('button',{name:'浅色',exact:true}).click()
  await wait(290)
  const light = await ink()
  await page.getByRole('button',{name:'深色',exact:true}).click()
  await wait(290)
  assert.notEqual(await ink(),light)
  await page.getByRole('button',{name:'中文',exact:true}).click()
  await page.locator('[role="menu"]').getByText('English',{exact:true}).first().click()
  // Locale assets load asynchronously. Wait for the rendered document and
  // its actual translated control instead of relying on network timing.
  await page.waitForFunction(()=>document.documentElement.lang==='en')
  await page.getByRole('switch',{name:'Menu and dialog motion',exact:true}).waitFor({state:'attached'})
  assert.equal(await page.locator('[data-slot="settings.section"] h2').count(),1)
  assert.equal(await page.getByRole('switch',{name:'Menu and dialog motion'}).count(),1)
  await snap('general-en-dark')
  await go('UI Compatibility')
  await page.getByRole('button',{name:'Default compatibility',exact:true}).waitFor({state:'visible'})
  assert.equal(await page.getByRole('button',{name:'Default compatibility'}).count(),1)
  assert.ok(await page.locator('.enhc-preference').evaluateAll(rows=>rows.every(el=>el.scrollWidth<=el.clientWidth+2)))
  await snap('compatibility-en-dark')
  await page.getByRole('button',{name:'Run check',exact:true}).click()
  const [file] = await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Export Markdown'}).click()])
  const report = require('node:fs').readFileSync(await file.path(),'utf8')
  assert.ok(report.includes('- contract: 1.1'))
  assert.ok(report.includes('- url: ' + new URL(page.url()).origin + '\n'))
  assert.doesNotMatch(report,/token=|dsh-harmonizer-lab-|隔离样例/)
  await page.keyboard.press('Escape')
  await wait(350)
  // The collapsed sidebar exposes the account menu by its accessible name.
  const account = page.getByRole('button',{name:'Account menu',exact:true})
  await account.click()
  await page.getByRole('menuitem').filter({hasText:'Settings'}).first().click()
  await page.locator('[role=dialog] nav button').first().waitFor()
  await go('General')
  await page.getByRole('button',{name:'English',exact:true}).click()
  await page.locator('[role=menu]').getByText('中文',{exact:true}).first().click()
  await page.waitForFunction(()=>document.documentElement.lang.startsWith('zh'))
  await motionControl.waitFor({state:'attached'})
  assert.equal(await page.getByRole('switch',{name:'Menu and dialog motion'}).count(),0)
  console.log('PASS English, dark theme and diagnostic export')
  assert.deepEqual(errors, [])
  console.log('PASS exit is inert, no residue, reduced motion')
}).catch(e => { console.error(e); process.exitCode = 1 })
