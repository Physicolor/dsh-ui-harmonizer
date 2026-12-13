/**
 * dsh-ui-harmonizer — Settings page header check (one title per page).
 *
 * Why this exists: DSH 0.3.0-rc.1 gives Settings → General its own `<h2>` inside
 * `settings.section`. The plugin used to inject its header unconditionally (the
 * page had none before), so the release printed 通用设置 twice — once as the
 * page header, once above the first row. This check opens every settings page
 * on the live GUI and asserts that each one renders exactly ONE page title, that
 * the reconciler still stamps the official pages, and that the General card now
 * starts with its first setting row.
 *
 *   node scripts/verify/settings-header.cjs
 *   node scripts/verify/settings-header.cjs --url http://127.0.0.1:60522
 *   node scripts/verify/settings-header.cjs --bundle lib/client.js   # test a build
 *
 * `--bundle` replaces ONLY the harmonizer segment of the combined plugin bundle
 * in the browser, so a freshly built client.js can be verified without writing
 * `lib/` or restarting the desktop host.
 *
 * Exit code 0 = all assertions pass, 1 = at least one failed.
 */
const fs = require('node:fs')
const path = require('node:path')

const { chromePath } = require('../../../dsh-widgets/scripts/lib/chrome.cjs')
const { chromium } = require(path.join('D:/dsh-home/plugins/dsh-widgets/scripts/lib', 'playwright-core.cjs'))

const arg = (name, dflt) => { const i = process.argv.indexOf(name); return i === -1 ? dflt : process.argv[i + 1] }
const URL_ = arg('--url', process.env.DSH_URL || `http://${process.env.DSH_LIVE_AUTHORITY || '127.0.0.1:60522'}`)
const BUNDLE = arg('--bundle', '')
const SHOT = arg('--shot', '')

const results = []
function check(ok, label, detail) {
  results.push({ ok, label, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${detail === undefined ? '' : `  ${JSON.stringify(detail)}`}`)
}

function spliceBundle(text, bundle) {
  const start = 'window.__ModuleLoader__.load({\n\tid: "dsh-ui-harmonizer"'
  const at = text.indexOf(start)
  if (at < 0) throw new Error('harmonizer segment not found in the combined plugin bundle')
  const next = text.indexOf('window.__ModuleLoader__.load({', at + start.length)
  const end = next < 0 ? text.length : next
  return text.slice(0, at) + bundle + '\n;\n' + text.slice(end)
}

/** Read one settings page: titles, our stamps, and the General card's first row. */
const READ_SECTION = () => {
  const dialog = document.querySelector('[role="dialog"]')
  const section = document.querySelector("[data-slot='settings.section']")
  const box = (el) => { const r = el.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)] }
  const inCard = (el) => el.closest("[class$='_card']") !== null
  const titles = dialog
    ? [...dialog.querySelectorAll('h1, h2')].map((n) => ({
      tag: n.tagName, text: (n.textContent || '').trim(), cls: String(n.className).slice(0, 70),
      marked: n.hasAttribute('data-enhc-page-header'), inCard: inCard(n), top: Math.round(n.getBoundingClientRect().top),
    }))
    : []
  const card = dialog && dialog.querySelector("[class$='_card']")
  return {
    hasDialog: dialog !== null,
    titles,
    stamped: dialog ? [...dialog.querySelectorAll('.enhc-page-title')].map((n) => ({ text: (n.textContent || '').trim(), inCard: inCard(n), marked: n.hasAttribute('data-enhc-page-header') })) : [],
    markedCount: dialog ? dialog.querySelectorAll('[data-enhc-page-header]').length : 0,
    cardFirstRow: card ? ((card.innerText || '').split('\n').map((s) => s.trim()).filter(Boolean)[0] ?? null) : null,
    sectionBox: section ? box(section) : null,
  }
}

async function main() {
  const { authCookieFor } = await import('../lib/auth.mjs')
  const bundle = BUNDLE === '' ? null : fs.readFileSync(BUNDLE, 'utf8').replace(/\n\/\/# sourceMappingURL=.*$/u, '\n')
  const { cookie } = authCookieFor({ credentialsPath: 'D:/dsh-home/.credentials.yaml', url: URL_ })
  const browser = await chromium.launch({ executablePath: chromePath(), headless: true })
  const ctx = await browser.newContext({ viewport: { width: 1760, height: 1100 } })
  await ctx.addCookies([cookie])
  const page = await ctx.newPage()

  let spliced = 0
  if (bundle !== null) {
    await page.route('**/plugins/**', async (route) => {
      const url = route.request().url()
      if (!url.includes('dsh-ui-harmonizer/client.js')) return route.continue()
      const res = await route.fetch()
      spliced += 1
      await route.fulfill({ response: res, body: spliceBundle(await res.text(), bundle) })
    })
  }

  await page.goto(URL_, { waitUntil: 'load', timeout: 45000 })
  await page.waitForTimeout(4000)
  // Settings lives behind the account row at the sidebar's foot.
  await page.locator('button').filter({ hasText: '馋嘴猫不吃车仔面' }).first().click()
  await page.waitForTimeout(700)
  await page.locator('[role="menuitem"]').filter({ hasText: /设置/ }).first().click()
  await page.waitForTimeout(1600)
  check(spliced === 1 || bundle === null, bundle === null ? 'live bundle in use' : 'spliced fresh bundle', { spliced })

  const labels = await page.evaluate(() => [...document.querySelectorAll('[role="dialog"] nav button')]
    .map((b) => (b.textContent || '').trim()).filter(Boolean))
  check(labels.length >= 6, 'settings nav read', { labels })

  const pages = {}
  for (const label of labels) {
    await page.locator('[role="dialog"] nav button').filter({ hasText: label }).first().click().catch(() => {})
    await page.waitForTimeout(900)
    pages[label] = await page.evaluate(READ_SECTION)
  }

  // 1. The reported bug: General must render exactly one page title.
  const general = pages['通用设置']
  check(general !== undefined, 'general page reachable')
  if (general) {
    const same = general.titles.filter((t) => t.text === '通用设置')
    check(same.length === 1, 'general: exactly one page title', { titles: general.titles.map((t) => `${t.tag}.${t.cls}@${t.top}`) })
    check(same.length === 1 && same[0].tag === 'H2' && !same[0].inCard, 'general: the title is the native page header', same)
    check(general.stamped.length === 0, 'general: no injected .enhc-page-title', general.stamped)
    check(general.markedCount === 0, 'general: injected header absent', { markedCount: general.markedCount })
    check(general.cardFirstRow === '语言', 'general: card starts with the first setting row', { cardFirstRow: general.cardFirstRow })
  }

  // 2. Every other page keeps its single stamped title (reconciler not broken).
  for (const [label, info] of Object.entries(pages)) {
    if (label === '通用设置' || info.stamped.length === 0) continue
    const sameText = info.titles.filter((t) => t.text === info.stamped[0].text)
    check(info.stamped.length === 1 && sameText.length === 1, `page "${label}": one stamped title`, { stamped: info.stamped, sameText })
    check(info.stamped[0] !== undefined && info.stamped[0].inCard === false, `page "${label}": title outside a card`, info.stamped[0])
  }

  // 3. Our own pages render through the marked recipe.
  const doctor = pages['UI 兼容性']
  check(doctor !== undefined && doctor.markedCount >= 2, 'doctor page: header carries the self mark', doctor && { markedCount: doctor.markedCount })

  // 4. Round trip: leave General and come back; the suppression must hold.
  await page.locator('[role="dialog"] nav button').filter({ hasText: '模型' }).first().click()
  await page.waitForTimeout(700)
  await page.locator('[role="dialog"] nav button').filter({ hasText: '通用设置' }).first().click()
  await page.waitForTimeout(900)
  const again = await page.evaluate(READ_SECTION)
  check(again.titles.filter((t) => t.text === '通用设置').length === 1 && again.stamped.length === 0, 'general round trip: still one title', { titles: again.titles.map((t) => t.text), stamped: again.stamped.length })

  if (SHOT !== '') {
    fs.mkdirSync(path.dirname(SHOT), { recursive: true })
    await page.screenshot({ path: SHOT })
  }
  await browser.close()

  const failed = results.filter((r) => !r.ok)
  console.log(`\n${results.length - failed.length}/${results.length} checks passed`)
  if (failed.length > 0) process.exit(1)
}

main().catch((e) => { console.error('FAILED:', e.stack || e.message); process.exit(1) })
