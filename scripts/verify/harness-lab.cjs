'use strict'

// One disposable DSH 0.3 web profile, synthetic completed turns, no account.
// Use the installed version of the host. Never connect to a running user's UI.
// Start/stop and Zstd fixture follow dsh-widgets/scripts/lib/rail-lab.cjs.
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const { spawn } = require('node:child_process')
const { randomUUID } = require('node:crypto')
const zlib = require('node:zlib')
const root = path.resolve(__dirname, '../..')
const widgets = path.resolve(process.env.DSH_WIDGETS_PACKAGE || path.join(root, '../dsh-widgets'))
const desktop = process.env.DSH_DESKTOP
const pkg = process.env.HARMONIZER_PACKAGE || root

function seed(home, cwd, turns) {
  const id = 'session-' + randomUUID()
  const createdAt = Date.now() - turns * 9000
  const header = { type: 'session', version: 4, id, createdAt, cwd, isSeeded: false, delegationDepth: 0, agentPreset: 'standard' }
  const rows = []
  const push = (type, data, append = false) => rows.push({
    type, seq: rows.length, time: createdAt + rows.length * 1000, data, ...(append && { surfaceOp: 'append' }),
  })
  const msg = (role, source, text) => ({ role, id: randomUUID(), source, content: [{ type: 'text', text }] })
  for (let turn = 1; turn <= turns; turn++) {
    const source = { kind: 'user' }
    push('turn/start', { turn, trigger: { kind: 'message', source } })
    push('user/message', msg('user', source, '隔离样例 ' + turn + ' · 怎样设计一个会话辅助面板？'), true)
    push('step/start', { turn, step: 1 })
    const answer = '先确认内容属于当前会话。在窗口变窄、切换视图或打开侧栏之后，仍然要能读到正文、编辑并发送消息。\n\n' +
      '| 区域 | 用途 |\n| --- | --- |\n| 对话 | 阅读与输入 |\n| 辅助区域 | 查看进度 |'
    push('assistant/message', { turn, step: 1, stream: [],
      message: msg('assistant', { kind: 'model', provider: 'fixture', model: 'local' }, answer),
      usage: { inputTokens: 1200, cacheReadTokens: 1000, outputTokens: 256, cacheWriteTokens: 0 },
    }, true)
    push('step/end', { turn, step: 1 })
    push('turn/end', { turn, reason: { kind: 'completed' } })
  }
  const key = cwd.replace(/[\\/:]+/g, '-').replace(/[^a-zA-Z0-9._-]/g, c =>
    '~' + c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')).replace(/^-+/, '').slice(0, 251)
  const dir = path.join(home, 'sessions', '--' + key + '--', id)
  fs.mkdirSync(dir, { recursive: true })
  const block = data => zlib.zstdCompressSync(Buffer.from(data.map(row => JSON.stringify(row)).join('\n') + '\n'),
    { params: { [zlib.constants.ZSTD_c_checksumFlag]: 1 } })
  fs.writeFileSync(path.join(dir, 'session.v4.jsonl.zstd'), Buffer.concat([block([header]), block(rows)]))
  const uuid = randomUUID()
  fs.mkdirSync(path.join(home, 'storages'))
  fs.writeFileSync(path.join(home, 'storages/workspace.json'), JSON.stringify({
    unit: { name: 'workspace', version: 2 },
    global: { initialized: true, workspaceIds: [uuid], archivedSessionIds: [], pinnedSessionIds: [], defaultWorkspaceId: uuid },
    tables: { workspaces: { [uuid]: { path: cwd, title: 'Harness Lab', sessionIds: [id],
      createdAt: new Date(createdAt).toISOString(), updatedAt: new Date().toISOString() } } },
  }))
  return id
}

// A third-party page with deliberate design differences, and a different
// publisher without a title. Neither requires an adapter or a real account.
function sampleClient(ctx, React, bare) {
  const h = React.createElement
  if (!bare) window.labHarmony = () => ctx.get('uiHarmony')
  const name = bare ? '日历样例' : '阅读样例'
  const graphic = (attrs = {}) => h('svg', { width: 18, height: 18, viewBox: '0 0 18 18', ...attrs },
    h('circle', { cx: 9, cy: 9, r: 8, fill: '#d76b18' }))
  const page = () => h('div', { 'data-lab-settings': name, style: { display: 'flex', flexDirection: 'column', gap: 24 } },
    !bare && h('div', { className: 'sample_titleRow', style: { display: 'flex', alignItems: 'center', gap: 12 } },
      graphic({ 'aria-hidden': 'true', 'data-lab-decoration': '' }),
      h('h2', { style: { margin: 0, fontSize: 28, color: '#8b419e' } }, name),
      h('button', { 'aria-label': '查看帮助' }, graphic())),
    !bare && h('p', { style: { margin: 0, fontSize: 17 } }, '自定义阅读偏好。仅供隔离测试。'),
    h('div', { className: 'sample_card', style: { borderRadius: 28, background: '#ffeeec', padding: '0px 23px' } },
      h('div', { className: 'sample_row', style: { display: 'flex', paddingBlock: 26, gap: 22, alignItems: 'center' } },
        h('div', { style: { flex: 1 } },
          h('label', { htmlFor: 'lab-switch', className: 'sample_label', style: { fontSize: 19 } }, '显示时间'),
          h('p', { className: 'sample_description', style: { fontSize: 15 } }, '在消息旁边显示当前时间')),
        h('input', { type: 'checkbox', id: 'lab-switch' }))),
    h('div', { role: 'status', style: { color: '#bf2222' } }, graphic({ role: 'img', 'aria-label': '离线' }), '离线'))
  ctx.slots.inject('settings.section', () => ctx.slots.register({
    name: 'settings.section', id: bare ? 'lab-calendar' : 'lab-reader', order: bare ? 84 : 83, label: () => name,
  }, page))
}

function stage(web, { harmonizer, widgetsOn, samples }) {
  const bundles = ['@deepseek-ai/dsh-base', '@deepseek-ai/dsh-web-app']
  const dependencies = {}
  for (const [name, dir, include] of [['dsh-ui-harmonizer', pkg, harmonizer], ['dsh-widgets', widgets, widgetsOn]]) {
    if (!include) continue
    const config = JSON.parse(fs.readFileSync(path.join(dir, 'package.json')))
    if (config.name !== name) throw Error('Unexpected package ' + name)
    const dest = path.join(web, 'node_modules', name)
    fs.mkdirSync(path.join(dest, 'lib'), { recursive: true })
    for (const file of ['package.json','lib/index.js','lib/client.js','cordis.patch.yml','icon.svg','locale']) {
      fs.cpSync(path.join(dir, file), path.join(dest, file), { recursive: true })
    }
    if (name === 'dsh-ui-harmonizer' && fs.existsSync(path.join(dir, 'design'))) {
      fs.cpSync(path.join(dir, 'design'), path.join(dest, 'design'), { recursive:true })
    }
    bundles.push(name)
    dependencies[name] = config.version
  }
  if (samples) for (const bare of [false, true]) {
    const name = bare ? 'sample-calendar' : 'sample-reader'
    const dir = path.join(web, 'node_modules', name)
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({
      name, version: '0.0.0', type: 'module', private: true,
      exports: { '.': './host.js', './client':'./client.js', './package.json':'./package.json', './cordis.patch.yml':'./cordis.patch.yml' },
      dsh: { bundle: { patch:'./cordis.patch.yml' }, client: { platform:'web' } },
    }))
    fs.writeFileSync(path.join(dir, 'host.js'), 'export function apply() {}\n')
    fs.writeFileSync(path.join(dir, 'cordis.patch.yml'), '- insert:\n    - id: ' + name + '\n      name: ' + name + '\n')
    fs.writeFileSync(path.join(dir, 'client.js'), 'window.__ModuleLoader__.load({id:"' + name + '",factory: require => ({' +
      'inject:["slots"],apply:ctx=>(' + sampleClient.toString() + ')(ctx,require("react"),' + bare + ')})});\n')
    bundles.push(name)
    dependencies[name] = '0.0.0'
  }
  fs.mkdirSync(web, { recursive: true })
  fs.writeFileSync(path.join(web, 'package.json'), JSON.stringify({
    name: 'dsh-profile-web', private: true, dependencies, dsh: { profile: { bundles } },
  }))
  for (const file of ['cordis.yml', 'cordis.patch.yml']) fs.writeFileSync(path.join(web, file), '[]\n')
}

async function session(callback, { harmonizer = true, widgetsOn = true, samples = true, turns = 4, width = 1708, height = 1019, preference = null, pinned = true, instrument = null, videoFile = null } = {}) {
  if (!desktop || !fs.existsSync(desktop)) throw Error('Set DSH_DESKTOP to the installed Harness executable')
  if (videoFile && fs.existsSync(videoFile)) throw Error('Use a new recording destination')
  const { chromium } = require(path.join(widgets, 'scripts/lib/playwright-core.cjs'))
  const { chromePath } = require(path.join(widgets, 'scripts/lib/chrome.cjs'))
  const temp = path.resolve(os.tmpdir())
  const home = fs.mkdtempSync(path.join(temp, 'dsh-harmonizer-lab-'))
  const cwd = path.join(home, 'demo')
  let host, browser
  try {
    fs.mkdirSync(cwd)
    const id = seed(home, cwd, turns)
    stage(path.join(home,'profiles/web'), { harmonizer, widgetsOn, samples })
    if (harmonizer && instrument) {
      // Experiments can only transform the disposable copy of our own bundle.
      const file = path.join(home,'profiles/web/node_modules/dsh-ui-harmonizer/lib/client.js')
      fs.writeFileSync(file, instrument(fs.readFileSync(file, 'utf8')))
    }
    const env = { DSH_HOME: home, DSH_PROFILE: 'web', DSH_NO_TELEMETRY: '1', NO_COLOR: '1', ELECTRON_RUN_AS_NODE: '1' }
    for (const k of ['PATH','HOME','TEMP','TMP','SystemRoot','WINDIR','USERPROFILE','LOCALAPPDATA','APPDATA','ComSpec','PATHEXT','LANG']) {
      if (process.env[k]) env[k] = process.env[k]
    }
    host = spawn(desktop, ['--expose-internals', path.join(path.dirname(desktop), 'resources/app.asar/dsh/node_modules/@deepseek-ai/dsh-desktop-host/lib/cli.js'),
      'web', '--no-open', '--host', '127.0.0.1', '--port', '0'], { cwd, env, windowsHide: true, stdio: ['ignore','pipe','pipe'] })
    const url = await new Promise((accept, reject) => {
      let log = ''
      const timer = setTimeout(() => reject(Error('Isolated server did not start within 40s')), 40000)
      const read = chunk => {
        log = (log + chunk).slice(-4096)
        const found = log.match(/http:\/\/127\.0\.0\.1:\d+\/\?token=[^\s]+(?=\s)/)
        if (found) { clearTimeout(timer); accept(found[0]) }
      }
      host.stdout.on('data',read)
      host.stderr.on('data',read)
      host.once('error', e => { clearTimeout(timer); reject(e) })
      host.once('exit', code => { clearTimeout(timer); reject(Error('Isolated server exited ' + code)) })
    })
    browser = await chromium.launch({ executablePath: chromePath(), headless: true })
    const ctx = await browser.newContext({ locale:'zh-CN', viewport:{ width, height },
      ...(videoFile ? {recordVideo:{dir:path.join(home,'recordings'),size:{width,height}}} : {}) })
    await ctx.route('**/*', route => {
      const u = new URL(route.request().url())
      if (u.origin !== new URL(url).origin) return route.abort()
      if (/^\/api\/(widgets-state|commandcode|opencode|github|host\/overview|deepseek-balance|sysinfo)/.test(u.pathname)) {
        return route.fulfill({ json: {} })
      }
      return route.continue()
    })
    await ctx.addInitScript(({ id, preference, pinned }) => {
      if (localStorage.getItem('harness-widgets.state')) return
      const installed = ['counts','cache','trajectory','clock','context','tokens'].map(k => k + '@2x2')
      localStorage.setItem('harness-widgets.state', JSON.stringify({ installed, order: installed,
        columns: 2, cardSide: 120, panelPadding: 10, railOpen: true, wholeCards: true, realTime: true, magnify: 1.05 }))
      localStorage.setItem('harness-widgets.state.savedAt', String(Date.now()))
      localStorage.setItem('dsh.sessions.current', JSON.stringify({sessionId:id}))
      localStorage.setItem('dsh.sessionPanel.pinned', String(pinned))
      if (preference) localStorage.setItem('dsh.conversation.contentWidth', String(preference))
    }, { id, preference, pinned })
    const page = await ctx.newPage()
    const epoch = Date.now()
    const errors = []
    page.on('pageerror', e => errors.push(e.message.slice(0, 220)))
    page.on('console', m => { if (/did not activate|Uncaught|Maximum update depth/.test(m.text())) errors.push(m.text().replace(/token=[^\s]+/g, 'token=…').slice(0,220)) })
    page.setDefaultTimeout(6000)
    await page.goto(url, { waitUntil:'domcontentloaded', timeout:30000 }).catch(e => { throw Error('Isolated navigation failed ' + e.name) })
    await page.locator('[data-chat-flow] table').first().waitFor({state:'attached',timeout:18000}).catch(async err => {
      const status = await page.evaluate(() => ({
        workspace: document.body.innerText.includes('Harness Lab'),
        session: document.body.innerText.includes('隔离样例'),
        chat: !!document.querySelector('[data-chat-flow]'), slots: document.querySelectorAll('[data-slot]').length,
        diagnostic: document.body.innerText.replace(/token=[^\s]+/g, 'token=…').slice(0, 330),
      }))
      console.error(status, errors.slice(0, 5))
      throw err
    })
    await page.waitForTimeout(1100)
    const visible = text => page.getByText(text, { exact:true }).filter({ visible:true }).first()
    if (await visible('继续').isVisible()) { await visible('继续').click(); await page.waitForTimeout(600) }
    if (await visible('添加 API Key').isVisible()) await page.getByRole('button',{name:'关闭',exact:true}).last().click()
    await page.waitForTimeout(480)
    await callback(page, { errors, visible, elapsed: () => Date.now() - epoch })
    if (errors.length) throw Error(errors.join('\n'))
    if (videoFile) {
      const video = page.video()
      await ctx.close()
      await video.saveAs(videoFile)
    }
  } finally {
    try { await browser?.close() } finally {
      if (host?.pid && host.exitCode === null && host.signalCode === null) {
        await new Promise(resolve => { host.once('exit', resolve); host.kill() })
      }
      if (path.dirname(home) !== temp || !path.basename(home).startsWith('dsh-harmonizer-lab-')) throw Error('Invalid lab path')
      fs.rmSync(home, { recursive:true, force:true, maxRetries:8, retryDelay:300 })
    }
  }
}
module.exports = { session }
