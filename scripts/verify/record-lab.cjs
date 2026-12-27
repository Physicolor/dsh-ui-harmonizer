'use strict'
// Record only an isolated, synthetic UI. Do not use the video to time frames.
const { session } = require('./harness-lab.cjs')
const path = require('node:path')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const dir = process.env.HARMONIZER_EVIDENCE
if (!dir || !fs.statSync(dir).isDirectory()) throw Error('Set HARMONIZER_EVIDENCE to a new directory')

async function record(name) {
  const menu = name === 'interaction'
  const wide = name === 'wide'
  const videoFile = path.join(dir,name+'.webm')
  const times = {}
  await session(async (page,{elapsed}) => {
    const pause = n => page.waitForTimeout(n)
    const mark = key => {times[key] = elapsed()}
    const button = label => page.getByRole('button',{name:label,exact:true}).first()
    const visit = async label => {
      await page.locator('[role=dialog] nav button').filter({hasText:label}).first().click()
      await pause(650)
    }
    const dismiss = async () => {await page.keyboard.press('Escape');await pause(430)}
    await pause(350)
    mark('start')
    if (menu) {
      await pause(780)
      const model = page.locator('[data-composer-card] button[aria-haspopup="menu"]').first()
      mark('model')
      await model.click()
      await page.locator('[data-model-menu]').waitFor({state:'visible'})
      await pause(690)
      await dismiss()
      mark('footer')
      await page.getByText('更多',{exact:true}).last().click()
      await pause(690)
      mark('settings')
      await page.locator('[role=menuitem]').filter({hasText:/设置/}).first().click()
      await page.locator('[role=dialog] nav button').first().waitFor()
      await pause(1020)
      mark('selection')
      await visit('模型')
      await visit('Agent 预设')
      await visit('组件')
      await visit('UI 兼容性')
      await pause(760)
      const choice = async value => {
        await button('阅读样例的协调程度').click()
        await pause(620)
        await page.locator('[role=menu]').getByText(value,{exact:true}).first().click()
        await pause(540)
        await visit('阅读样例')
        await pause(770)
      }
      mark('enhanced')
      await choice('增强')
      assert.equal(await page.locator('[data-lab-decoration]').isVisible(),false)
      await visit('UI 兼容性')
      mark('native')
      await choice('保留原样')
      assert.equal(await page.locator('[data-lab-decoration]').isVisible(),true)
      mark('dismiss')
      await dismiss()
      await pause(580)
    } else {
      const open = button('打开右侧边栏')
      const close = button('收起右侧边栏')
      await open.hover()
      await pause(850)
      mark('open')
      await open.click()
      await pause(1430)
      if (name !== 'before') {
        assert.equal(await page.locator('html[data-enhc-rail-shared]').count(),wide?1:0)
        assert.equal(await page.locator('.dsx-stats-drawer[inert]').count(),wide?0:1)
      }
      await close.hover()
      await pause(200)
      mark('close')
      await close.click()
      await pause(1590)
      assert.equal(await page.locator('.dsx-stats-drawer[inert]').count(),0)
      await pause(350)
    }
    mark('end')
  },{samples:menu, harmonizer:name!=='before', width:wide?2600:1708, height:1020, turns:4, videoFile})
  fs.writeFileSync(path.join(dir,name+'-marks.json'),JSON.stringify(times,null,2),{flag:'wx'})
  console.log('PASS recording',name,JSON.stringify(times))
}

async function run() {
  for (const name of ['before','after','wide','interaction']) {
    if (process.argv.length===2 || process.argv.slice(2).includes(name)) await record(name)
  }
}
run().catch(e=>{console.error(e);process.exitCode=1})
