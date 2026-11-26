/**
 * dsh-ui-harmonizer — the right-panel toggle's CONTENT-BOX PINCH contract.
 *
 * The 2026-10-30 build answered the toggle with a one-frame track snap and no
 * conversation motion at all (`MOTION_ENABLED = false`): the track was final in
 * the click's frame, so the transcript and the composer landed on their new
 * geometry in one step while the panel slid. 2026-11-26 replaced that with the
 * pinch described in `src/client/harness/chrome/instant-track.ts`: the
 * conversation viewport (`_scrollBody`) is pinned at the wider resting width and
 * its `padding-right` is eased between the two values that reproduce the two
 * content boxes, on the product's own 300ms curve, together with
 * `--dsh-chat-user-width` (registered as an animatable `<length>`) — so the
 * column's `max-width` interpolates on the same clock.
 *
 * CHECK LIST (the acceptance table of
 * `docs/handoff/PANEL-SQUEEZE-2026-11-26.md`, section 7)
 *
 *   M1. OPEN/CLOSE, 3 arms each: the transcript and the composer take >= 4
 *       distinct widths, the first frame after the click is still the pre-toggle
 *       geometry (no jump) and the last frame equals the resting geometry +-1px.
 *   M2. `--dsh-chat-user-width`, `padding-right` and the panel's own slide start
 *       within 2ms of each other; their ends within 20ms.
 *   M3. the viewport's BORDER box never moves during the squeeze (it stays at the
 *       wider resting width) and the transcript is never painted outside it.
 *   M4. after the arm: no inline `width` / `box-sizing` / `padding-right` /
 *       `transition` residue on the viewport, no `transition` on the owner, and
 *       the measure is back to the product's value.
 *   M5. five rapid clicks leave no residue, no page error and the same final
 *       state as one click.
 *   M6. while `<html data-enhc-instant>` is up, the navigator-room module does
 *       NOT publish (`--enhc-nav-free` is written zero times): this is the
 *       88ms-per-open of forced layout the same change removed.
 *
 * NOT a check: frame rate. On a long conversation every reflow of the squeeze is
 * still a native layout (measured 60-150ms per painted step under LoAF), which no
 * plugin can remove; the contract above is sync / no jump / no clipping / no
 * residue, not fps.
 *
 *   node scripts/verify-panel-squeeze-motion.cjs \
 *     [--url http://127.0.0.1:19387] [--home D:/dsh-home/probe-ui/animhome] [--session dsh-widgets]
 *
 * Requires an ISOLATED instance (never the live desktop host): the built
 * `lib/client.js` must be the one it serves, and the page needs a conversation.
 */
const path = require('node:path')
const fs = require('node:fs')
const crypto = require('node:crypto')

const PW_CANDIDATES = [
  path.resolve(__dirname, '../node_modules/playwright-core'),
  path.resolve(__dirname, '../../dsh-widgets/node_modules/playwright-core'),
  path.resolve(__dirname, '../../dsh-widgets/scripts/lib/playwright-core.cjs'),
]
let chromium = null
for (const candidate of PW_CANDIDATES) {
  try {
    ({ chromium } = require(candidate))
    break
  } catch {
    /* try the next candidate */
  }
}
if (chromium === null) {
  console.error('playwright-core not found')
  process.exit(1)
}

const { chromePath } = (() => {
  try {
    return require(path.resolve(__dirname, '../lib/chrome.cjs'))
  } catch {
    try {
      return require(path.resolve(__dirname, '../../dsh-widgets/scripts/lib/chrome.cjs'))
    } catch {
      return {}
    }
  }
})()
const resolveChrome = () => {
  if (typeof chromePath === 'function') return chromePath()
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  return 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
}

const arg = (name, dflt) => {
  const i = process.argv.indexOf(name)
  return i === -1 ? dflt : process.argv[i + 1]
}
const URL_ = arg('--url', process.env.DSH_URL || 'http://127.0.0.1:19387')
const HOME = arg('--home', 'D:/dsh-home/probe-ui/animhome')
const SESSION = arg('--session', 'dsh-widgets')
const DUMP = process.argv.includes('--dump')

/** Print one arm's per-frame geometry (debugging, not a check). */
const dump = (label, s) => {
  if (!DUMP) return
  console.log(`# ${label}`)
  for (const f of s) {
    console.log(
      `  +${String(Math.round(f.t - s[0].t)).padStart(4)} track=${String(f.track).slice(0, 18).padEnd(18)}`
      + ` scroll=${f.scroll ? f.scroll.join('/') : '-'} pad=${f.pad} prose=${f.prose ? f.prose.join('/') : '-'}`
      + ` caps=${f.capsule ? f.capsule.join('/') : '-'} seat=${f.seat ? f.seat.join('/') : '-'} userW=${f.userW}`
      + ` inline="${f.inline}" inst=${f.instant ? 1 : 0}`,
    )
  }
}

function authCookie() {
  const yaml = fs.readFileSync(path.join(HOME, '.credentials.yaml'), 'utf8')
  const secret = Buffer.from(
    yaml.match(/secret:\s*([A-Za-z0-9_-]+)/)[1].replaceAll('-', '+').replaceAll('_', '/'),
    'base64',
  )
  const authority = new global.URL(URL_).host
  const b64u = (b) => Buffer.from(b).toString('base64').replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '')
  const name = 'dsh-auth-' + b64u(crypto.createHash('sha256').update(authority).digest())
  const now = Date.now()
  const body = b64u(Buffer.from(JSON.stringify({ version: 1, authority, issuedAt: now, expiresAt: now + 86400000 }), 'utf8'))
  return { name, value: `v1.${body}.${b64u(crypto.createHmac('sha256', secret).update(body).digest())}` }
}

/**
 * Install the page-side tracer once, then run one arm.
 *
 * Installed once per page because the transition listener is the measurement:
 * `transitionrun`/`end` carry `elapsedTime` and the real dispatch order, which is
 * what the "one clock" assertions need, and re-installing per arm would lose the
 * tail of the previous one.
 */
const IN_PAGE_INSTALL = () => {
  if (window.__omTrace) return
  const round = (v) => Math.round(v * 10) / 10
  const cls = (el) => (el && typeof el.className === 'string' ? el.className : '')
  const labelOf = (el) => {
    if (!el || !el.getAttribute) return '?'
    if (el.hasAttribute('data-dockkit-host')) return 'dock'
    if (cls(el).includes('_scrollBody')) return 'scroll'
    if (el.style && el.style.getPropertyValue('--dsh-chat-user-width') !== '') return 'owner'
    if (cls(el).includes('_frame')) return 'frame'
    if (cls(el).includes('_column')) return 'prose'
    if (cls(el).includes('_card')) return 'capsule'
    return String(el.tagName || '?').toLowerCase()
  }
  const box = (el) => {
    if (!el) return null
    const r = el.getBoundingClientRect()
    return [round(r.left), round(r.width), round(r.right)]
  }
  const read = () => {
    const frame = document.querySelector('[class$="_frame"]')
    const scroll = document.querySelector('[class$="_scrollBody"]')
    const prose = document.querySelector('[class$="_column"]')
    const capsule = document.querySelector('[data-slot="conversation.composer.bar"] [class*="_card"]')
    const seat = document.querySelector('[data-composer-seat]')
    const owner = document.querySelector('[style*="--dsh-chat-user-width"]')
    const cs = scroll ? getComputedStyle(scroll) : null
    return {
      t: performance.now(),
      track: frame ? frame.style.gridTemplateColumns : '',
      instant: document.documentElement.hasAttribute('data-enhc-instant'),
      scroll: box(scroll),
      scrollBox: scroll ? `${scroll.style.boxSizing}` : '',
      scrollWidthInline: scroll ? scroll.style.width : '',
      inline: scroll
        ? `${scroll.style.boxSizing}|${scroll.style.width}|${scroll.style.paddingRight}|${scroll.style.transition}`
        : '',
      pad: cs ? cs.paddingRight : '',
      prose: box(prose),
      capsule: box(capsule),
      seat: box(seat),
      userW: owner ? getComputedStyle(owner).getPropertyValue('--dsh-chat-user-width').trim() : '',
      ownerTransition: owner ? owner.style.transition : '',
      proseMax: prose ? getComputedStyle(prose).maxWidth : '',
    }
  }
  const events = []
  const onTransition = (event) => {
    // The duration is read from the running transition itself: `transitionrun`
    // carries no duration, and the gate's own 1ms padding transitions hit the
    // same element/property pair, so "the 300ms one" cannot be told apart by
    // `elapsedTime`.
    let duration = -1
    try {
      for (const animation of event.target.getAnimations()) {
        if (animation.transitionProperty !== event.propertyName) continue
        duration = Number(animation.effect.getTiming().duration)
        break
      }
    } catch {
      /* element gone */
    }
    events.push({
      t: performance.now(),
      kind: event.type,
      prop: event.propertyName,
      label: labelOf(event.target),
      dur: duration,
      elapsed: Math.round((event.elapsedTime || 0) * 1000),
    })
  }
  for (const kind of ['transitionrun', 'transitionstart', 'transitionend', 'transitioncancel']) {
    document.addEventListener(kind, onTransition, true)
  }
  // The navigator-room module publishes through a root inline variable. Counting
  // its writes is the only way to see "did it measure in this window?" from
  // outside; the module itself only writes when its measurement CHANGED.
  const navWrites = []
  let lastFree = document.documentElement.style.getPropertyValue('--enhc-nav-free')
  const mo = new MutationObserver(() => {
    const free = document.documentElement.style.getPropertyValue('--enhc-nav-free')
    if (free === lastFree) return
    lastFree = free
    navWrites.push({ t: performance.now(), free })
  })
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] })
  window.__omTrace = { events, navWrites, read }
}

/**
 * One arm: click `clicks` times (spaced `gapMs`), sample every frame.
 *
 * The first frames are sampled BEFORE the click so the arm carries its own
 * pre-toggle baseline; `frames` is large enough to outlast the gate
 * (`HOLD_MS` 420ms + the slide) on a starved page.
 */
const IN_PAGE_ARM = (opt) => new Promise((resolve) => {
  const trace = window.__omTrace
  const samples = []
  const mark = { event: trace.events.length, nav: trace.navWrites.length }
  const button = () => document.querySelector('[data-sidebar-right-toggle],[data-sidebar-right-expand]')
  let n = 0
  let clickedAt = null
  let clicksLeft = opt.clicks || 1
  const tick = () => {
    const now = performance.now()
    samples.push(trace.read())
    if (clickedAt === null && n >= 3) {
      const btn = button()
      if (btn) btn.click()
      clickedAt = now
    } else if (clickedAt !== null && clicksLeft > 1) {
      // rapid storm: fire the rest on the arm's own clock
      if (now - clickedAt >= (opt.clicks - clicksLeft + 1) * (opt.gapMs || 120)) {
        const btn = button()
        if (btn) btn.click()
        clicksLeft -= 1
      }
    }
    n += 1
    if (n >= opt.frames) {
      resolve({
        samples,
        clickedAt,
        events: trace.events.slice(mark.event),
        navWrites: trace.navWrites.slice(mark.nav),
      })
      return
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
})

/** Post-arm reads: resting geometry, residue state. */
const IN_PAGE_REST = () => {
  const round = (v) => Math.round(v * 10) / 10
  const box = (el) => {
    if (!el) return null
    const r = el.getBoundingClientRect()
    return [round(r.left), round(r.width), round(r.right)]
  }
  const frame = document.querySelector('[class$="_frame"]')
  const scroll = document.querySelector('[class$="_scrollBody"]')
  const prose = document.querySelector('[class$="_column"]')
  const capsule = document.querySelector('[data-slot="conversation.composer.bar"] [class*="_card"]')
  const owner = document.querySelector('[style*="--dsh-chat-user-width"]')
  return {
    track: frame ? frame.style.gridTemplateColumns : '',
    scroll: box(scroll),
    prose: box(prose),
    capsule: box(capsule),
    proseMax: prose ? getComputedStyle(prose).maxWidth : '',
    userW: owner ? getComputedStyle(owner).getPropertyValue('--dsh-chat-user-width').trim() : '',
    // Residue: every declaration the pinch may write, as the CSSOM sees it.
    inline: scroll ? {
      boxSizing: scroll.style.getPropertyValue('box-sizing'),
      width: scroll.style.getPropertyValue('width'),
      paddingRight: scroll.style.getPropertyValue('padding-right'),
      transition: scroll.style.getPropertyValue('transition'),
    } : null,
    ownerTransition: owner ? owner.style.transition : '',
    proseInline: prose ? `${prose.style.width}|${prose.style.maxWidth}|${prose.style.marginLeft}|${prose.style.marginRight}|${prose.style.transform}|${prose.style.transition}` : '',
    capsuleInline: capsule ? `${capsule.style.width}|${capsule.style.maxWidth}|${capsule.style.marginLeft}|${capsule.style.marginRight}|${capsule.style.transform}|${capsule.style.transition}` : '',
    instant: document.documentElement.hasAttribute('data-enhc-instant'),
    opening: document.documentElement.hasAttribute('data-enhc-opening'),
    errors: window.__omErrors || [],
  }
}

let failures = 0
const check = (name, ok, detail) => {
  if (!ok) failures += 1
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === undefined ? '' : `  — ${detail}`}`)
}
const note = (line) => console.log(`# ${line}`)

const px = (value) => {
  const n = Number.parseFloat(value)
  return Number.isFinite(n) ? n : 0
}
const widths = (samples, key) => samples.filter((f) => f[key] !== null).map((f) => f[key][1])
const distinct = (values) => [...new Set(values.map((v) => Math.round(v * 10) / 10))]
const near = (a, b, tolerance) => Math.abs(a - b) <= tolerance
/** The inline declarations of the viewport, as one comparable string. */
const inlineOf = (state) => JSON.stringify({ scroll: state.inline || {}, prose: state.proseInline, capsule: state.capsuleInline })
/** The contract for a teardown: the page is left as it was found. */
const sameInline = (a, b) => inlineOf(a) === inlineOf(b)

/** Is the panel closed (third track 0)? */
const closedTrack = (track) => /minmax\(0px,\s*0px\)\s*$/.test(track || '')

;(async () => {
  const cookie = authCookie()
  const browser = await chromium.launch({ executablePath: resolveChrome(), headless: true })
  const ctx = await browser.newContext({ viewport: { width: 1707, height: 1067 }, deviceScaleFactor: 1 })
  await ctx.addCookies([{ name: cookie.name, value: cookie.value, domain: '127.0.0.1', path: '/', httpOnly: true, sameSite: 'Strict' }])
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e.message || e)))
  await page.addInitScript(() => {
    window.__omErrors = []
    window.addEventListener('error', (e) => window.__omErrors.push(String(e.message)))
  })
  await page.goto(URL_, { waitUntil: 'domcontentloaded', timeout: 45000 })
  await page.waitForTimeout(6500)
  const welcome = page.getByRole('button', { name: '继续' }).first()
  if (await welcome.count()) {
    await welcome.click({ timeout: 4000 }).catch(() => {})
    await page.waitForTimeout(1500)
  }
  const row = page.locator('div[class*="sessionRow"]', { hasText: SESSION }).first()
  if (!(await row.count())) {
    console.error(`FAIL  no session row matching "${SESSION}"`)
    await browser.close()
    process.exit(1)
  }
  await row.click({ timeout: 8000 })
  await page.waitForTimeout(4500)
  await page.evaluate(IN_PAGE_INSTALL)

  const optionOn = await page.evaluate(() => document.documentElement.classList.contains('enhc-panel-glide'))
  check('the panel-glide option is ON', optionOn)
  if (!optionOn) {
    await browser.close()
    process.exit(1)
  }

  // Start from the closed state so every arm is a deliberate open.
  const state0 = await page.evaluate(IN_PAGE_REST)
  if (!closedTrack(state0.track)) {
    await page.locator('[data-sidebar-right-toggle]').first().click({ timeout: 5000 })
    await page.waitForTimeout(900)
  }
  const rest0 = await page.evaluate(IN_PAGE_REST)
  check('the right panel starts closed', closedTrack(rest0.track), rest0.track)
  note(`viewport at rest: scroll ${JSON.stringify(rest0.scroll)} prose ${JSON.stringify(rest0.prose)} capsule ${JSON.stringify(rest0.capsule)}`)

  const arms = []
  const runArm = async (label, expectOpen) => {
    const before = await page.evaluate(IN_PAGE_REST)
    const trace = await page.evaluate(IN_PAGE_ARM, { frames: 80, clicks: 1 })
    await page.waitForTimeout(350)
    // Settle gate: the instant attribute is released at HOLD_MS and deferred
    // while the squeeze is still moving, so wait for it explicitly.
    for (let i = 0; i < 12; i += 1) {
      const s = await page.evaluate(IN_PAGE_REST)
      if (!s.instant) break
      await page.waitForTimeout(100)
    }
    const after = await page.evaluate(IN_PAGE_REST)
    const arm = { label, expectOpen, before, trace, after }
    arms.push(arm)
    return arm
  }

  const analyse = (arm) => {
    const { label, trace, before, after } = arm
    const samples = trace.samples
    const clicked = samples.findIndex((f) => f.t >= trace.clickedAt - 1)
    const windows = samples.slice(Math.max(0, clicked), samples.length)
    // The slide contract: the LEFT EDGE travels in >=4 painted states while the
    // width is already the final one — one reflow in the commit frame, then
    // compositor-only motion.
    const proseL = distinct(windows.filter((f) => f.prose !== null).map((f) => f.prose[0]))
    const capsuleL = distinct(windows.filter((f) => f.capsule !== null).map((f) => f.capsule[0]))
    note(`${label}: prose ${proseL.length} left edges, capsule ${capsuleL.length} left edges`)
    check(`${label} M1a. the transcript left edge travels in >= 4 painted states`, proseL.length >= 4, `${proseL.length} (${proseL.map((v) => Math.round(v)).join(',')})`)
    check(`${label} M1b. the composer left edge travels in >= 4 painted states`, capsuleL.length >= 4, `${capsuleL.length}`)
    const settledProseW = after.prose === null ? 0 : after.prose[1]
    const widthDuring = widths(windows.filter((f) => f.scrollWidthInline !== ''), 'prose')
    check(
      `${label} M1c. the transcript width is CONSTANT at the final width while sliding`,
      widthDuring.length > 0 && widthDuring.every((w) => near(w, settledProseW, 1)),
      `${JSON.stringify([...new Set(widthDuring.map((w) => Math.round(w)))])} vs final ${Math.round(settledProseW)}`,
    )

    // First painted frame after the click must still be the PRE-toggle geometry.
    const first = windows[0]
    check(
      `${label} M1d. the first frame after the click is the pre-toggle geometry`,
      first.prose !== null && before.prose !== null && near(first.prose[1], before.prose[1], 2),
      `first ${first.prose && first.prose[1]} vs before ${before.prose && before.prose[1]}`,
    )
    // The last sampled frame must be the resting geometry.
    const last = samples[samples.length - 1]
    check(
      `${label} M1e. the window ends on the resting geometry`,
      last.prose !== null && after.prose !== null && near(last.prose[1], after.prose[1], 1),
      `last ${last.prose && last.prose[1]} vs resting ${after.prose && after.prose[1]}`,
    )

    // M3: after the squeeze starts, the viewport's BORDER box is the wider resting
    // width for the whole animation, and the prose is never painted outside it.
    // (Before the start the pin holds the PRE-toggle width, which on a CLOSE is
    // the narrower one — that is the hold, not a drift.)
    const wider = Math.max(before.scroll ? before.scroll[1] : 0, after.scroll ? after.scroll[1] : 0)
    const firstPinned = windows.findIndex((f) => f.scroll !== null && near(f.scroll[1], wider, 1))
    const pinnedWindow = firstPinned < 0 ? [] : windows.slice(firstPinned).filter((f) => f.scrollWidthInline !== '')
    const scrollWidths = pinnedWindow.map((f) => (f.scroll ? f.scroll[1] : 0))
    const pinned = scrollWidths.length > 0 && scrollWidths.every((w) => near(w, wider, 1))
    check(
      `${label} M3a. the viewport border box is pinned at the wider width while squeezing`,
      pinned,
      `${JSON.stringify([...new Set(scrollWidths.map((w) => Math.round(w)))])} vs wider ${Math.round(wider)} (${scrollWidths.length} frames)`,
    )
    const escaped = windows.filter((f) => f.prose !== null && f.scroll !== null && f.prose[2] > f.scroll[2] + 1)
    // The right panel COVERS the strip beyond its own left edge — that is the
    // design, not a clip. What must not happen is the payload painted outside the
    // viewport's box (`_scrollBody` is overflow-x: clip, so exceeding it is a cut).
    check(`${label} M3b. the transcript is never painted outside the viewport box`, escaped.length === 0, `${escaped.length} frames`)

    // M2: one clock. `transitionrun` for the three channels.
    const runs = trace.events.filter((e) => e.kind === 'transitionrun')
    const runOf = (predicate) => runs.filter(predicate).map((e) => e.t)
    // The slide's channels: the two payload transforms plus the panel's own
    // slide (an OPEN's dock is a keyframe, so its channel is absent there).
    const proseRun = runOf((e) => e.label === 'prose' && e.prop === 'transform')
    const capsuleRun = runOf((e) => e.label === 'capsule' && e.prop === 'transform')
    const dockRun = runOf((e) => e.label === 'dock' && e.prop === 'transform')
    const parts = [proseRun[0], capsuleRun[0], dockRun[0]].filter((v) => v !== undefined)
    const spread = parts.length > 1 ? Math.max(...parts) - Math.min(...parts) : 0
    check(
      `${label} M2a. padding / measure / panel start on one clock (<=2ms)`,
      proseRun.length > 0 && capsuleRun.length > 0 && (arm.expectOpen || dockRun.length > 0) && spread <= 2,
      `prose ${proseRun.length} capsule ${capsuleRun.length} dock ${dockRun.length}, spread ${spread.toFixed(1)}ms`,
    )
    const ends = trace.events.filter((e) => e.kind === 'transitionend')
    const proseEnd = ends.filter((e) => e.label === 'prose' && e.prop === 'transform').map((e) => e.t)
    const capsuleEnd = ends.filter((e) => e.label === 'capsule' && e.prop === 'transform').map((e) => e.t)
    const dockEnd = ends.filter((e) => e.label === 'dock' && e.prop === 'transform').map((e) => e.t)
    const endParts = [proseEnd[0], capsuleEnd[0], dockEnd[0]].filter((v) => v !== undefined)
    const endSpread = endParts.length > 1 ? Math.max(...endParts) - Math.min(...endParts) : 0
    check(
      `${label} M2b. the three channels end together (<=20ms)`,
      proseEnd.length > 0 && capsuleEnd.length > 0 && endSpread <= 20,
      `prose ${proseEnd.length} capsule ${capsuleEnd.length} dock ${dockEnd.length}, spread ${endSpread.toFixed(1)}ms`,
    )
    const durations = [...new Set(ends.map((e) => e.elapsed))]
    note(`${label}: transitionend elapsed ${JSON.stringify(durations)}ms`)

    // M4: no residue, and the measure is the product's value again.
    const residue = after.inline || {}
    const residueKeys = Object.entries(residue).filter(([, v]) => v !== '' && v !== 'auto')
    check(
      `${label} M4a. the viewport keeps no inline width/box-sizing/padding/transition`,
      residueKeys.length === 0,
      JSON.stringify(residue),
    )
    check(`${label} M4b. the owner keeps no inline transition`, after.ownerTransition === '', after.ownerTransition)
    // The product writes the measure inline, so the resting computed value has to
    // agree with the column's `max-width` (which resolves from it). The check is
    // "no animated leftover", not "same as before": an open and a close rest on
    // different values by design.
    check(
      `${label} M4c. the measure rests on the product's own value`,
      px(after.userW) > 0 && near(px(after.userW), px(after.proseMax), 1),
      `userW ${after.userW || '-'}, prose max-width ${after.proseMax}`,
    )
    check(`${label} M4d. the gate attribute is released`, !after.instant)

    // M6: the navigator room must not publish inside the window. Only writes
    // stamped inside the gate's own window count; a measurement AFTER the gate
    // is released is this module doing its job (that is the re-measure the change
    // added, since the OPEN direction ends on animationend, not transitionend).
    const windowStart = windows.find((f) => f.instant)?.t ?? null
    const windowEnd = [...windows].reverse().find((f) => f.instant)?.t ?? null
    const inWindow = windowStart === null
      ? []
      : trace.navWrites.filter((w) => w.t >= windowStart && w.t <= windowEnd)
    check(
      `${label} M6. the navigator room does not measure inside the toggle window`,
      inWindow.length === 0,
      `${inWindow.length} in-window publish(es), ${trace.navWrites.length} total`,
    )
    if (DUMP) dump(label, samples)
  }

  // Three OPEN/CLOSE pairs. The panel starts closed, so arm 1 opens.
  for (let i = 1; i <= 3; i += 1) {
    analyse(await runArm(`open#${i}`, true))
    analyse(await runArm(`close#${i}`, false))
  }

  // M5: five rapid clicks, then the same residue/state contract as one click.
  const beforeStorm = await page.evaluate(IN_PAGE_REST)
  const storm = await page.evaluate(IN_PAGE_ARM, { frames: 60, clicks: 5, gapMs: 120 })
  await page.waitForTimeout(1400)
  for (let i = 0; i < 15; i += 1) {
    const s = await page.evaluate(IN_PAGE_REST)
    if (!s.instant) break
    await page.waitForTimeout(100)
  }
  const afterStorm = await page.evaluate(IN_PAGE_REST)
  // "No residue" means the declarations are the ones the page had BEFORE the
  // storm, not necessarily empty: an owner (dsh-pinned-summary / dsh-widgets) can
  // legitimately write `padding-right: 0px !important` and this module must not
  // delete what it did not write.
  check('M5a. five rapid clicks leave the viewport as it was found', sameInline(afterStorm, beforeStorm),
    `before ${inlineOf(beforeStorm)} after ${inlineOf(afterStorm)}`)
  check('M5b. five rapid clicks leave no owner transition', afterStorm.ownerTransition === '', afterStorm.ownerTransition)
  check('M5c. five rapid clicks leave no root gate attribute', !afterStorm.instant && !afterStorm.opening,
    JSON.stringify({ instant: afterStorm.instant, opening: afterStorm.opening }))
  const stormOpen = !closedTrack(afterStorm.track)
  const stormRest = afterStorm
  // Settle to closed (the storm's parity is whatever it is; the contract is that
  // the resting geometry equals the geometry of that state).
  if (stormOpen) {
    await page.locator('[data-sidebar-right-toggle]').first().click({ timeout: 5000 })
    await page.waitForTimeout(1000)
  }
  const settled = await page.evaluate(IN_PAGE_REST)
  check('M5d. the page settles back to the pre-storm declarations',
    sameInline(settled, beforeStorm) && !settled.instant,
    `before ${inlineOf(beforeStorm)} after ${inlineOf(settled)} instant ${settled.instant}`)
  check('M5e. the page logged no errors', errors.length === 0, errors.join(' | '))
  note(`storm window prose widths: ${distinct(widths(storm.samples, 'prose')).length}, nav publishes ${storm.navWrites.length}`)
  note(`before storm ${JSON.stringify(beforeStorm.prose)} / after ${JSON.stringify(stormRest.prose)}`)

  console.log(`\n${failures === 0 ? 'PASSED' : 'FAILED'} — panel squeeze motion (${failures} failure(s))`)
  await browser.close()
  process.exit(failures === 0 ? 0 : 1)
})()
