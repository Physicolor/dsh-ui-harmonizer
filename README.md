---
description: "One interface language for the Harness, plus per-plugin reconciliation and a read-only compatibility audit."
---

<p align="right"><b>English</b> · <a href="README.zh-CN.md">简体中文</a></p>

<p align="center">
  <img src="docs/icon/app-icon-dark.svg" alt="dsh-ui-harmonizer" width="104" height="104">
</p>

<h1 align="center">DSH UI Harmonizer</h1>

<p align="center">
  <strong>UI harmonizer for DeepSeek Harness.</strong><br>
  Normalizes the official UI · reconciles every plugin · settings auto-normalizer · UI customization (width, fonts, panel glide)
</p>

<p align="center">
  <img src="https://img.shields.io/npm/v/dsh-ui-harmonizer?style=flat&label=latest%20release&color=4D6BFE" alt="Latest release">
  <img src="https://img.shields.io/npm/dt/dsh-ui-harmonizer?style=flat&label=total%20downloads&color=4D6BFE" alt="Total downloads">
  <a href="https://github.com/Physicolor/dsh-ui-harmonizer/stargazers"><img src="https://img.shields.io/github/stars/Physicolor/dsh-ui-harmonizer?style=flat&label=%E2%98%85&color=08C" alt="GitHub stars"></a>
  <img src="https://img.shields.io/badge/license-MIT-2EA44F?style=flat" alt="MIT License">
  <img src="https://img.shields.io/badge/DSH%200.1.x-4493F8?style=flat-square" alt="Supported: DeepSeek Harness 0.1.x">
</p>

---
<p align="center">
  <sub>Part of <b>DSH Design System</b> — this repository is the runtime half.<br>
  The spec it enforces lives at <a href="https://physicolor.github.io/dsh-design-resources/">Physicolor/dsh-design-resources</a>.</sub>
</p>

> **TL;DR:** You installed a bunch of DSH plugins but the UI looks inconsistent? DSH UI Harmonizer uses **CSS overrides + runtime DOM coordination** to bring them back to the official design language — **non-destructive, fully reversible, zero model cost**.

DSH UI Harmonizer is a **client-only DSH bundle plugin**. It adds no model tools and modifies no session logs — it adjusts the UI purely through official slots (`settings.section` / `settings.general.item`) and the `--dsw-*` semantic token system.

---

## Features

### 🎨 Official UI Normalization

| Capability | Detail |
| --- | --- |
| Single-line header | Moves the conversation / trajectory selector into the title row; the header collapses to one line |
| Button capsule family | Session log, widgets, and toggle buttons unified into 32px capsules |
| Right-rail flush rounded rect | better-sidebar panel overlay layout; the header stays put |
| Unified settings header | Title 18/600 + description 13px + hairline divider |
| Native-title tooltips | Raw `title` attributes render as the official dark tooltip bubble instead of the OS-native popup |
| Turn navigator (轮次导航) reveals when it fits | The product hides it from a container query on its own slot, whose width is the conversation scroll box's content width — so any plugin's `padding-right` reservation on that box, or the right sidebar, switches the navigator off while the transcript still has room beside it. The free strip on each side is measured and published as `data-nav-room` + `--enhc-nav-free`; the navigator is re-allowed whenever it is at least 56px wide there, and keeps the product's own behaviour when it is not |

### ♻️ Plugin Visual Reconciliation

| Target | Approach |
| --- | --- |
| `dsh-better-sidebar` | Capsule-ize toggle buttons, unify panel backgrounds, coordinate layout, smooth transitions |
| `dsh-widgets` | Matching stat capsule family, header utilities alignment |
| `dsh-context` | Keep the 组件 rail alive under its 上下文 dashboard: the composer seat dsh-context hides is the seat the rail is mounted in, so the seat is restored clipped and zero-height while the rail is on. Its 上下文洞察 dashboard (`shell.overlay`) gets the frame back: the outlet's z-20 stacking context is raised above the z-21 header while the backdrop is up (the mask used to leave the header, and the widgets' body-portaled hover magnifier, painting over the modal), the polychrome `ContextIcon` resolves to `currentColor` in both chrome seats, and the active pills stop painting the dark theme's near-white primary fill inside the dashboard. The dashboard then wears the Settings window itself: `--dsw-radius-panel` corners, `bg-layer-2` fill, `--dsw-elevation-prominent` shadow and no border, the dialog title row (`22px` top / `24px` side inset, `16px/24px 500` title, 28px round close seat), the content column starting `54px` down at a `24px` inset, and the official card recipe (`20px` radius, `12px 14px` padding, `10px` card-list gap) on its tiles — see `docs/dialog-window-style.md` |
| `@omdsh-dev/dsh-genui` | `render_ui` panels & tool cards: width follows the conversation content width (`--enhancer-content-width`, e.g. 840px) instead of inflating across the whole seat; fold bar long-title shrink fix with unified 11px/16px padding; 16px side-padding standard for full-width blocks (`banner`/`steps`, no box expansion); width guardrails for svg/pre/canvas/img/mermaid |
| Third-party settings pages | Auto-fill headings, drop redundant icons, normalize spacing |

### 🧹 Settings Auto-Normalizer ⭐

When any third-party plugin adds a page to `settings.section` that doesn't follow the official spec, this plugin auto-corrects it:

| Auto-check | Fix |
| --- | --- |
| Missing page title | Injects an 18/600 title (from the nav label or a known mapping) |
| Redundant icon beside the title | Removes the title-row logo, keeps plain text |
| Title/description too tight | Unifies to 4px spacing + hairline divider |
| Inconsistent type/size | Title 18/600, description 13/20 + `border-bottom` |

### 🎛️ UI Customization

The "UI Customization" block under Settings → General: chat width, markdown font size, workspace scale, UI font stack and smooth panel toggle all adjust live. "Smooth panel toggle" (default on) makes the right sidebar's open/close stop re-laying out the whole frame every frame: the center track snaps to its final value and the motion is re-added as covers on the transcript column and the composer capsule, which do not force layout. Turning it off restores the original eased track.

---

## Architecture

The plugin is organised by **target**, not by file type. It exists to harmonize two
different things at once — (a) the DSH shell itself and (b) whichever community
plugins happen to be installed next to it — so every source file belongs to exactly
one of four layers:

| Layer | Answers | Examples |
| --- | --- | --- |
| `core/` | infrastructure true regardless of DSH or any plugin | state model + persistence, the Harmony Contract, i18n, DOM/React helpers |
| `harness/` | normalizations and repairs aimed at the **DSH shell** | official control-recipe mirrors, the settings-header reconciler, the chat-width channel, the frame's column-track transition, menu width, the stylesheet keeper, native-title tooltips, the rounded center card, the turn navigator's room probe |
| `plugins/<package>/` | adaptations written for **one** community plugin | `commandcode-provider` text normalisation, `dsh-widgets` rail squeeze + handle re-anchor, `dsh-better-sidebar` panels, `dsh-genui` width hygiene |
| `self/` | the plugin's **own** UI | Settings → General rows, the font selector, the Harmony Doctor page |

Stylesheets follow the same split: 30 `.module.css` fragments with a single entry
(`src/client/styles/index.ts`) whose **import order is the cascade order**.

The rest of the contract is unchanged:

- **Zero model cost**: the host (node) half is a no-op; all changes happen in the browser half;
- **Official design tokens**: all styles use the `--dsw-*` semantic tokens and follow light/dark themes automatically;
- **Two injection channels**: static rules (CSS Modules) + dynamic `<style data-plugin>` tags;
- **Reversible cleanup**: every `ctx.effect` returns a disposer, so stopping the plugin leaves no residue — including DOM nodes it relocated and third-party strings it rewrote;
- **Slot integration**: `settings.general.item` / `settings.section` / `shell.overlay`.

Guards live in `scripts/`: `tools/css-baseline.mjs` (byte-invariant of the compiled
stylesheet), `verify-frame-track.cjs` (column-track animation + panel glide),
`verify-rapid-toggle.cjs` (the glide's re-entrancy: overlapping toggles must leave
no inline style, no running cover and no rail drift), `verify/settings-page.cjs`
(Settings → General signals), `probes/harness/*` (selector and network triage).

---

## Installation

```sh
# via npm (plugin market)
dsh plugin --profile web add dsh-ui-harmonizer

# local development (link)
dsh plugin --profile web add link:D:/dsh-home/plugins/harness-ui-enhancer
```

After installing, **hard-refresh the browser** (Ctrl+Shift+R); the "UI Customization" block appears under Settings → General.

---

## Development

```sh
pnpm install
pnpm run build      # tsdown builds lib/
pnpm run check      # typecheck + build
```

- `peerDependencies`: `@deepseek-ai/dsh-client-ui-slots`, `dsh-client-runtime` (provided by the DSH web profile);
- A pure client plugin: `cordis.patch.yml` inserts the `ui-enhancer` row; the browser half is declared by `dsh.client`;
- **Must sync after changes**: `npx tsdown` rebuild → sync into `profiles/web/node_modules/dsh-ui-harmonizer/lib/` → hard-refresh the browser.

---

## Compatibility

- DeepSeek Harness `0.1.0-rc.6` and compatible later releases through the `0.3.x` line (`engines.dsh` `>=0.1.0-rc.6 <0.4.0-0`); the `0.3.0-rc.1` client surfaces this plugin touches — slots, `Menu`/`Tooltip` primitives, React 19 — were audited against the release's upgrade guides, and the declarations now admit it instead of refusing it;
- Integrates via official slots, coexisting with better-sidebar, dsh-widgets, dshmarket, etc. by slot order;
- Known reconciliation targets: `dsh-better-sidebar`, `dsh-widgets`, `dsh-context`, `dsh-notification`, `dshmarket`;
- Right-side reservations (the pinned summary's `--dps-right-space`, the widgets rail's claim) are settled in the toggle's own task, so the panel's track and the reservation never squeeze the conversation twice — see the changelog entry on the reservation riding the snap. `dsh-pinned-summary` publishes its reservation in the toggle's own microtask from its side;
- The page fully restores to defaults after uninstall/disable — no residue.

---

## Roadmap

- **Phase 1 · Official UI Normalization** (in progress): keep fixing unfinished parts of the official UI;
- **Phase 2 · Plugin compatibility coordinator** (in progress): detect and fix layout/style conflicts between plugins;
- **Phase 3 · Unified visual style** (in progress): an optional style layer — the "rounded card" is live (wrapped-header model), plus title-tooltip unification; next: spacing density, more radius/animation unification;
  - *Liquid Glass exploration*: normalization's end goal is lowering cognitive cost — unified headings and tooltips remove the micro-fatigue of switching between styles; a material layer goes further, using one consistent physical metaphor to signal elevation and interactivity so the whole page reads as a single mental model. Scope: pure CSS/token experiments on top of semantic aliases — an opt-in switch, at most a couple of large backdrop surfaces (GPU budget), honoring reduced-transparency/reduced-motion, falling back to today's solid fills where unsupported, never touching plugin sources, and only shipping if readability measurably survives it;
- **Phase 4 · Ecosystem**: crystallize into an extensible rule-registration mechanism.

---

## Changelog

### v0.9.7 — one page title in Settings → General (folds in the never-published panel glide)

Owner's screenshot, 2026-12-13, on DSH 0.3.0-rc.1: "通用设置" printed twice — once as the page header, then again between "常规" and the first row.

- Root cause: 0.3.0-rc.1 renders the General page's own `h2` (`RmVo8q_title`, y=212) at the top of `settings.section`, outside the first card. `GeneralHeader` (registered first in `settings.general.item` since 0.9.0 to complete pages that shipped no header) then landed inside that card (`h2.enhc-page-title`, y=297) with the same text.
- Fix: the header recipe marks its own two nodes with `data-enhc-page-header`; `GeneralHeader` checks in a layout effect (before paint) whether the section already carries a heading it did not render, and returns nothing when it does. Builds without a native title keep the injected header; the reconciler, the official DOM and every other page are untouched. See `docs/handoff/SETTINGS-HEADER-DEDUPE-2026-12-13.md`.
- Verification: `scripts/verify/settings-header.cjs` — with the fresh bundle spliced into the live page (no `lib/` write, no restart) **22/22** checks pass: one H2 on General, the card starts at 语言, exactly one stamped title on every other page, round trip stable. The same check against the installed bundle scores **16/22**, failing exactly the duplicate-title assertions.
- Also in this release (never published since 0.9.6): the right-panel toggle pins the content box and glides to the final width instead of the per-frame FLIP, and the navigator stops measuring inside the toggle window (`harness/chrome/instant-track.ts`); `engines.dsh` admits the 0.3 line. See `docs/handoff/PANEL-SQUEEZE-2026-11-26.md`.

### v0.9.6 — the session tab's underline spans its label again (folds in the never-published 0.9.4 / 0.9.5)

Owner's screenshot, 2026-11-12: the 对话 tab's blue bar was a stub and the label sat above the mode badge.

- 🔧 The bar is the PRODUCT's `::after` (`left: 10px; right: 10px; bottom: -1px; height: 2px`): it spans the label only because the button carries 10px of horizontal padding on each side. Our old rule wrote `padding: 5px 0` on `[class*='_tab']`, which cost both halves at once — the bar collapsed to `26 − 20 = 6px`, and because `_tabLabel` also contains `_tab`, the label got its own 5px on top of the button's and the glyphs sat 6px high (measured 11–28 against the badge's 17–33).
- ✅ Now: label `padding: 0`; button `padding: 0 10px 3px; margin: 0 -10px; height: auto; align-self: center; top: 2px`. Measured at 1707x1067: bar **6px → 26px** (the label's width), glyphs **16.5–33.5** against the badge's 17–33 (both centred on 25), header still 50px. The `-10px` top margin went with the strip's own `margin-top: 10px` that this plugin removes; the horizontal half stays, so the label keeps its x.
- 🧭 Also in this release (0.9.4 / 0.9.5, never published on their own): the **turn navigator** decides from its own measured room instead of the product's `@container (width <= 900px)` query, which any `padding-right` on `[data-conversation-scroll]` switches off 1:1 (`harness/turn-navigator-room.ts`); the **frame track** rework (`harness/chrome/instant-track.ts`, `frame-column-transition.module.css`); **fonts** — DSH 0.2.1 moved `--dsw-font-family` into a `body{}` rule, so the whole-UI scope now writes `<body>` and publishes `--dsh-font-family-text` as well (`harness/fonts.ts`); **sidebar footer action entries stack** instead of splitting one row in half — 用量中心's label was being clipped to "用量中" (`harness/sidebar-chrome.module.css`).
- 📄 `scripts/tools/css-baseline.mjs` re-pinned; measurements in `docs/MEASUREMENTS.md`; the tab fix written up in `docs/handoff/TAB-INLINE-FIX-2026-11-12.md`.

### v0.9.3 — the right-panel toggle truly glides, and is never cut by the sidebar

Two rounds of owner feedback: first "on open the conversation is painted flush against the sidebar,
clipped, and only then translated", then "the motion is gone entirely, it just jumps".

- 🔍 The real constraint: a toggle changes the transcript's WIDTH (748 ↔ 588), while the clip it is
  painted inside (the conversation scroll body, then `xz4KEq_root`) shrinks in the SAME commit
  (measured 1707x1067: track 1427→659, clip 1425→657). A box that is only translated therefore runs
  outside the clip; re-wrapping every frame is unaffordable (p90 **53.8ms per frame** on a 2.9k-node
  conversation, ~4x that on long threads).
- ✅ What ships: inside that one commit the clip's width is pinned to `max(before, after)`, both
  payload boxes (transcript column, composer capsule) are pinned to their PRE-toggle measure and
  put back on their pre-toggle left edge, and eased to the landing left edge on the product's own
  300ms `cubic-bezier(.4,0,.2,1)`. All pins drop on the frame the ease ends — the left edge IS the
  landing edge, so the landing does not jump and only the right edge takes the new measure.
- 🎯 The landing edge is not read from the commit frame: on a CLOSE the product's responsive
  `max-width` (640 open / 748 closed) resolves one frame after the track widens, so aiming there
  produced a visible right-then-back overshoot (312 → 520 → 466). Rest geometry is cached per state
  (`inline track + reservation`), with the commit-frame reading and a 100ms residual pass as the
  fallback.
- 🧪 New `scripts/verify-panel-motion.cjs` asserts, frame by frame: it glides, the first carried
  frame starts on its own left edge, no sampled frame paints outside the clip, it lands exactly, no
  inline style survives, the rail does not move. This run: 17 intermediate lefts over 154px on open,
  5 on close, 0px outside the clip, landings 312/588 and 466/748. `verify-frame-track` and
  `verify-panel-squeeze` all PASS; `verify-rapid-toggle` keeps only its pre-existing 40px rail drift.
- 📄 Mechanism, measurements and a file map: `docs/handoff/RIGHT-PANEL-LANDING-2026-10-30.md`

### v0.9.0 — one interface language for the Harness, and a layout per target

**Refactor — every source file now belongs to exactly one layer**

- The plugin is organised by TARGET: `core/` (infrastructure true regardless of DSH or any plugin), `harness/` (normalizations aimed at the DSH shell), `plugins/<package>/` (adaptations written for one community plugin), `self/` (this plugin's own UI). `src/client/` now holds nothing but `index.ts` and `services.d.ts`.
- The 1253-line stylesheet is split into `.module.css` fragments (29 today — the plugin-reconciliation sheets for dsh-widgets / dsh-context, including its Settings-window shell, were appended after the split) behind ONE entry (`src/client/styles/index.ts`) whose **import order is the cascade order**; the split itself was proven byte-identical to the original, and `scripts/tools/css-baseline.mjs` now pins the compiled result.
- `npx tsc --noEmit` went from **52 errors to 0**, and `build` runs `tsc` so `lib/types/` really exists (it was advertised in `files` but never emitted).

**Fixed — dead and wrong selectors, found by an adversarial pass over the live DOM**

- The dropdown-menu recipe had **never applied**: `[role='menu'] [class^='_list_']` is both a descendant and a prefix match, while the product puts `role` and the list class on the SAME element with the list class not first (`_surface… _list_4ub78_7 …`). Measured with a menu open — descendant 0, prefix 0, contains 1. Fixed to `[role='menu'][class*='_list_']`; list / item / icon / label rules now land (padding 4px, min-width 218px, item min-height 40px).
- Sidebar rows that carry a modifier class (`_brand _wide`) silently stopped matching `[class$='_brand']`; the anchors now read "the class list CONTAINS a `_brand` item".
- The brand wordmark is no longer resized at all — 0.2 renders it as TWO svgs (whale + HARNESS badge), so one `svg { width:182px }` stretched the whale 7.6×.
- `menu-anchor` must not treat the shell's settings button (`aria-haspopup="dialog"`, `aria-expanded` true for as long as the dialog is open) as a menu trigger — it was force-sizing the product's own popups to a sidebar row.
- The Doctor's `deadInThisView` was declared twice (a count and a row array), so its Markdown export printed `[object Object]`; a dead `market-hash` rule and a misattributed `data-dsh-*` coupling are gone.

**Fixed — the frame's column track actually animates on DSH 0.2**

- 0.2 moved the AppFrame's `transition: grid-template-columns` behind `[data-animating]`, which React sets in a layout effect on the same commit that writes the new track — the before-change style therefore carries no transition, so none ever ran and the conversation column SNAPPED. Measured: 1640px → 776px in one frame, no transition events, `data-animating` cleared by the component's own 600ms fallback timer.
- The stylesheet now keeps the transition on the frame permanently (the product's own `[data-dragging]` / `[data-rightbar-instant]` rules still win), and `frame-track.ts` owns the one exclusion the product implements in JS — a window resize.

**Fixed — lifecycle**

- The two DOM relocations (session tabs, bottom-workbench toggle) put their nodes back on dispose; the center card's unconditional 1Hz `setInterval` is gone (ResizeObserver + resize + transition events already cover it); the settings-header fingerprint hashes TEXT instead of its length (equal-length rewrites used to freeze the title).

### Unreleased — the right-side reservation rides the snap (the eased-track squeeze is gone)

**Fixed — the middle column stuttered and started late while the sidebar itself was smooth**

- 🔍 Root cause (measured 2026-10-21, live GUI, 1707×1067, the report's session, a 300px `--dps-right-space`): the previous build answered the 2026-10-20 collapse by **easing the frame's track** whenever a reservation existed ("one clock"), and a `grid-template-columns` ease is a LAYOUT property on the AppFrame — every frame of the 300ms re-laid out the whole frame. The reservation still lagged the commit (`padding-right` 300 → 287 at +144ms, 231 at +178ms, 73 at +249ms, 0 at +418ms), the transcript's width held at 748px until +249ms and then stepped to 588px, and only **5 frames** were painted in that 400ms window. The panel slides on its own compositor transform, so it looked smooth while the conversation stuttered and arrived late — exactly the report.
- ✅ One path, on the compositor. The track snaps again on every toggle; the reservation is settled **in the same task** (the instant gate also flattens `[data-composer-seat]`'s `right`, but **the settle observes/settles only `_frame` and `_scrollBody`, not the seat**: dsh-widgets rewrites the seat's inline `right` from its own transition callback, so `finish()`ing it feeds an endless settle pulse — see the next entry; the seat's 1 ms gate settles itself. `settleTransitions` still runs in bounded passes so the track's `transitionrun` → dsh-widgets' claim → padding chain all lands before paint, and one microtask hop catches `dsh-pinned-summary`'s own publisher), and the visible motion is carried by the covers (compositor `transform` on the transcript, `left` on the composer, `width` on the header). If a third-party owner ever misses the task, the open direction holds `padding-right` at 0 and probes it per frame inside a rAF, so no frame can paint the collapse.
- 📈 Measured after (same page, same session): the reservation reaches `0` on the **track's own frame** (frame 4 == frame 4, and the new fallback hold reports "not needed" — the owners publish in the toggle's task), the transcript's width lands in two values (`748 → 588`) at the snap, and its position glides `466 → 427 → 400 → 341 → … → 312`. The panel's own slide, the transcript cover, the composer cover and the header cover share one `startTime` (spread **0ms**; the sample count varies with frame delivery) and all run 300ms on `cubic-bezier(0.4, 0, 0.2, 1)`. `verify-panel-squeeze.cjs` also asserts the close mirror and a 9-click storm with no residue.
- ⚖️ Trade, stated: a gradual width is only possible by re-laying out the frame on every frame, so the width now lands in the commit frame and only the position glides (the owner chose this). In a session whose text is wider than the open column, that means one text re-wrap at the snap instead of a per-frame reflow. Frame-gap numbers under load are in `docs/MEASUREMENTS.md`; the probe now runs the eased-track arm on the same page as the A/B baseline and fails on any painted collapse frame.
- 🔁 The close direction now holds the reservation it remembers (the last non-zero value seen before the panel took the track) for the length of its glide. Without it a late owner left the content box at the full track width, so the cover glided to the no-reservation centre (~616px) and the conversation jumped back to ~466px when the owner finally published — "it slides right into the middle, then snaps back".
- 🎨 The open direction no longer shows a bare strip where the panel is about to be. The column is allocated at its final width in the first frame while the dock slides in; the strip between them now carries the panel's own surface (read from the dock, removed with the toggle), so it reads as the panel rather than as a grey hole.

**Fixed — toggling the right panel could lock the whole renderer (2026-10-21)**

- 🔍 The owner's desktop reproduced it deterministically: with the widget rail open (28 cards) and the panel's 文件 tab populated, a toggle left the page unresponsive on one frame, with only a compositor animation still moving and the cursor still a hand. The renderer pegged one core and grew to ~1.5 GB. The same sequence reproduced 3/3 in a separate Chromium; CDP paused inside `settleTransitions` (the `settleAll` MutationObserver callback), which logged **7.2 s self time** in the stall window.
- 🧠 Cause: the previous entry added the **composer seat** to `settleHosts` and observed its `style`. The seat's inline `right` is written by dsh-widgets from its own transition callback, so `finish()`ing its 1 ms gate woke dsh-widgets again, whose next write came back as a new observer delivery — an endless settle pulse. Each delivery's four `getAnimations()/finish()` passes also forced style and layout, locking the main thread.
- ✅ Fix: the settle now covers only `_frame` and `_scrollBody`; `settleAll()` is re-entrancy guarded; each toggle's settle rounds are capped at 6, after which the observer disconnects and the remaining 1 ms transitions settle themselves. The seat's gate stays in the stylesheet, it is simply no longer `finish()`ed from JS — the verified pre-change behaviour.
- 🧪 Verification: **3/3 stalls before** (close step), **6/6 clean after** in the same full state (`panel 768 / tabs ["文件"] / cards 28`); `verify-panel-squeeze.cjs` all PASS; new `scripts/verify-panel-freeze.cjs` is the hard-timeout guard. Details in `docs/handoff/PANEL-FREEZE-2026-10-21.md`.

### v0.9.1 — smooth panel toggle, header badge fit, one settings-header skeleton; the rounded card removed

Published as a **patch at the owner's call**: it carries new behaviour, which semver would normally
file as a minor. It also removes an optional visual layer that 0.9.0 shipped, so the changelog entry for
it is written as a removal rather than as a silent disappearance.

**Removed — the center-column rounded card**

- 🗑️ The "Rounded Card" switch (Settings → General → UI Customization) is gone, with its `shell.overlay` cover, its stylesheet and its state field. Reason: it was a *visual* opinion rather than a normalization — it added a corner radius and a shadow the product does not have, and it owned a second surface inside the center column that every other co-tenant had to route around. What remains in that block is the part that removes a defect instead of adding a look: chat width, font stack and panel glide. The removal is residue-free by construction — the root class is no longer written, and `disposeDynamicStyle` still clears `enhc-center-card-on` so a page running an older build of the plugin during a hot update cannot keep a card that nothing paints. The persisted `card` key is dropped when state is read, so a profile that had it on does not carry a field nothing owns.
- 🧭 The Doctor's surface inventory consequently lists one declared surface instead of two. Historical changelog entries below still mention the card; they describe the releases they belong to and are left as written.

**New — the right sidebar's open/close stops re-laying out the whole frame ("Smooth Panel Toggle", default on)**

- 🔍 Measured first: the product eases `grid-template-columns` on `_frame`, and that is a **layout** property — the center track travels 1427px → 659px over 300ms, re-laying out the entire frame on every frame of it (the product's own `ResizeObserver` wakes 27 times, against 10 for a left-panel toggle) while the compositor and GPU threads idle. Per-frame capture named more than one offender: besides the track, `_scrollBody`'s `padding-right` eases over 300ms and `_widthHandle`'s `left`/`right` ease over 300ms too. The transcript column is centered by `scrollBody width − padding-right`, so when the track has arrived and the padding has not, the column transiently flies out — measured +261px of overshoot on close, and +54px still left when only the track is pinned.
- ✅ `src/client/harness/chrome/instant-track.ts` takes the right-panel button's click in the capture phase: it writes `data-enhc-instant` on `<html>`, pins `_frame` and `_scrollBody` to a 1ms transition, then **finishes** every transition the gate created from the mutation microtask of the product's own track write — so the track lands in one frame while `transitionrun`/`transitionstart`/`transitionend` all still fire. It is an attribute rather than a class because the theme observer watches `<html>`'s `class` and rebuilding the material costs ~7ms per write (measurement in the handoff); `transition-duration: none` is wrong for the same reason `0s` is — a transition that never starts emits no events at all, and dsh-widgets' rail yield reads that beat.
- 🧷 The motion is re-added as covers that do **not** force layout — `transform` on the transcript column and `left` on the composer capsule. A cover must **track** the layout, never **predict** it: the keyframe's `from` is the displacement read in the same frame the cover is armed, and a `ResizeObserver` re-seats it after layout and before paint while it runs (a fixed keyframe overshoots by construction whenever its `from` comes from a transient — the close direction's first readable seed is +358px against a 304px corridor). Measured on four arms, **no frame paints outside the `[312, 616]` corridor** and neither endpoint is ever returned to, which is the "flash then translate" report.
- 🚫 Nothing transforms the composer or any of its ancestors: `dsh-widgets` keeps three `position: fixed` nodes (`dsx-stats-drawer`/`-zoom`/`-rail`) inside those ancestors, and a `transform` rewrites their containing block and drags the rail into the viewport (measured: rail 1247 → 412.4). `left` is a layout property that creates no containing block, so the rail's drift reads **0px** in every sample.
- 🔁 Re-entrancy is conserved: the driver gives every click a generation token and an older `step` bails as soon as it is stale. Before the fix, 9 clicks at 130ms left `transform: translateX(-230px)` and `left: -230px` behind permanently (the orphan cover adopted the newer click's inline style as the "original" and then "restored" it); after the fix three storms (9×130ms / 15×60ms / 5×400ms) pass every check with no residue.
- 🔒 The gate is released only when nothing is still moving (`getAnimations()` on the dock plus each cover's own `busy()`), capped at `HOLD_MS + 400ms`. Releasing on the click's clock cut the open slide at `currentTime 254.7/300` with no `animationend` at all, snapping the dock from `translateX(10.35px)` to `none` — the residual difference between the release and the panel's own `animationend` is now ≈10ms.
- 📊 Cost and gain (one built artifact, the only variable being `enhc-panel-glide` on `<html>`, 9 toggles each): long-task blocking **285.2ms → 205.7ms (−28%)**, long tasks 58 → 43; the price is about +8ms of layout and +23 `LayoutCount` per toggle, with `TaskDuration`/`ScriptDuration` essentially unchanged. Treat these as directional only: the later 15-toggle pair on one build disagreed between its own two arms, so only the isolated mechanism measurements (a class write vs an attribute write on `<html>`; `getComputedStyle` inside the track's `transitionrun`) are used as causal evidence.
- 🎛️ The Setting → General → UI Customization row "Smooth Panel Toggle" applies live, defaults on, and leaves no residue (`apply.ts` owns the root class, `disposeDynamicStyle` also drops `data-enhc-instant`).
- 🧪 Guards: `scripts/verify-frame-track.cjs` (12 checks: snap on open and close, the three transition events, a cover on the transcript column, zero rail drift, and a viewport change that neither eases nor misses `enhc-window-resizing`) plus `scripts/verify-rapid-toggle.cjs` (28 checks: the re-entrancy contract above, plus both gates must have been released). The rapid-toggle guard also tells **whose** rail drift it is: a drift with the rail's `right` still at the anchor is the swallowed-rail race in `dsh-widgets` itself (2/30 storms with this plugin inert, 1/60 with it live), so the check passes only on that signature and fails on a drift with the rail already claiming `0px` — which would be our residue.

**New — the top bar glides with the panel, and its badges retire before the title is crushed**

- 🔍 Measured first: the transcript column glided while the header **snapped in the click's own commit**. Per-frame sampling of a toggle showed `_headerUtilities` and the tab strip never moving at all after the snap, against the transcript's 509.1 → 312 ease. The header cannot be covered the way the column is — its left edge is pinned to the left column and its **right** edge is the panel's, so its geometry is a *width*, not an offset, and a relative offset cannot stretch the title column (covering the hosts that have no `position: fixed` descendant left the title truncating instantly). Measured: setting `header.style.width` back to its closed value while the panel is open reproduces the closed header exactly — `280,1427,50`, title column 212px, strip `867.5,139,26`, against the open state's `280,659,78` / 41.5px / `697,87,58`.
- ✅ `instant-track.ts` grew a `width` mode next to `left` and `transform`, sharing one driver, reseat and release path, and arms it on the header from a width read in the same capture-phase click. Measured on the three-badge reference session (1707×1067): **12 distinct painted widths, 1427 → 659** on open (18 in the first run) and 22 on close, first frame at the closed width. Everything inside follows for free — title, badges, tab strip, right-hand buttons — so no per-host covers and **no `transform`** on any header node.
- 🐛 The other half of the report was wrapping, and the badges were not the cause: the strip is relocated into the 30px title row and arrives with the product's `flex: 0 1 auto` + `min-width: auto`, so the cluster's shrink squeezed the strip until its capsule labels wrapped — strip 26 → 58px and the header 50 → 78px. One declaration, `flex: none`, holds the strip at its content width and moves the whole deficit onto `_crumbs`, which the product already ships with `min-width: 0; overflow: hidden`. Measured `139x26` and a 50px header in **all ten arms** (1707/1440/1280/1152/1024 × open/closed) and on **every frame of two live toggles** (57 and 69 sampled frames).
- ✅ `harness/header-fit.ts` spends the badges in the order asked for — 标准模式 → 智能体团队 → 子智能体, any badge it cannot name last — until `_crumbs` clears a 160px legibility floor, with 24px of hysteresis so a threshold cannot flip-flop. Measured on the reference session with the panel open: title **0px → 165px** with two of three badges retired; the rung is monotone through the open (0 of 56 frame pairs went backwards) and closing restores all three plus the title's full 212px.
- 🧷 Badge identity is attribute-based, never text: the visible strings are runtime locale lookups (∅ occurrences in the app archive, escaped or not) and the module classes are build-hashed — `aria-haspopup="tree"` for the subagent catalog, `data-team-action` for the team action, a bare `span` for the preset label. The fit reads `_crumbs.clientWidth` after applying a candidate rung rather than computing from badge widths, because those widths are not constants: the product's own `@container` rules zero the 标准模式 label below a 540px row and the 智能体团队 label below 480px, and the background counter's width follows the job count.
- 🧪 Guard: `scripts/verify-header-fit.cjs` (14 checks — the closed baseline and the ladder's badge set, the glide's distinct widths and its starting value, **zero wrapping frames through a live toggle**, a monotone rung, the settled prefix + floor, full restore on close, size at four widths in both panel states, no residue attribute, no page errors).

**Refactor — the settings page header is ONE skeleton with ONE geometry, on every page**

- 🔍 Measured first (`scripts/probes/settings/probe-header-geometry.mjs`, all eight pages that have a header): the title's viewport position was already identical everywhere (`titleTopFromDialog = 54`), but the title→description distance was not — 4px on this plugin's own pages, 12px on the official ones, **0px** on Command Code (its container is block flow, so no gap at all and the description touched the title) and 16px on 侧边卡片. The official value, read with this plugin's stylesheets temporarily disabled: **12px on models / agent presets / bundled plugins** — the section container's own `gap`. The \"official 4px\" the older docs claimed was this plugin's own compression, and it is retracted.
- ✅ `src/client/settings-page.ts` now produces exactly the skeleton a page needs and nothing more: `h2.enhc-page-title` + `p.enhc-page-intro` as siblings. This plugin's own pages render it through `SettingsPageHeader`, foreign pages get the pair stamped on their real nodes, and the head wrapper is gone — so a DevTools inspection shows the same two-node header shape on every page, official or third-party.
- 📐 The spacing is no longer a stylesheet constant: the reconciler measures the container that actually lays the header out (walking up through `display: contents` slot outlets) and writes the correction onto the description (`margin-top = 12px − container gap`), plus a compensating negative `margin-top` on the title when a container contributes its own `padding-top`/`border-top`. After the fix every page reads **title y=134, intro y=172, gap=12px** while the containers still differ (4 / none / 12 / 16 / 2px).
- 🔒 Nothing is moved or re-parented (a foreign React tree never sees a wrapper it did not render), a page that already conforms is left exactly as authored, and the reconciler's diff releases a node — and its inline spacing — the moment a page re-renders around it.

**Fixed — the sidebar account popup was narrower than the row it hangs from**

- 🐛 The account menu (设置 / 意见反馈 / 退出登录) painted at the product Menu's content width (218–360px) under a sidebar row that is the full 256px — a visible seam between the popup and its trigger.
- ✅ `src/client/menu-anchor.ts` pins a portalled menu opened from the settings-launcher seat to its trigger row's width (`box-sizing: border-box`), scoped to that seat: the composer's model/permission pickers and every other menu keep their own recipe.

**Fixed — a third-party settings page rendered completely unstyled (loader claim-pass bug)**

- 🔍 Root cause found in the product's client-module loader, not in the plugins: `claimStyles(id)` runs after **every** module factory materializes and adopts **every untagged `<style>` in the document** for that plugin (`style:not([data-plugin])`), while `removeOwnedStyles(id)` deletes every `style[data-plugin=id]` when that adopter reloads, unloads or is pruned. A plugin that hand-injects its stylesheet once in `apply()` (dsh-notification: `#dsh-notification-style`) therefore loses it permanently for the session — measured live: the 通知 page rendered as a raw text dump (no cards, no badges, default buttons) and `#dsh-notification-style` was simply absent.
- ✅ `src/client/style-keeper.ts` snapshots hand-injected stylesheets (`data-plugin-css` is the discriminator: bundler-emitted tags are the loader's own and stay untouched) and restores one that disappears, after a grace period that lets a legitimately hot-reloaded owner re-inject first. A restored sheet keeps its authored attributes — the thief's `data-plugin` claim is dropped.
- 📊 Probe (live page, loader semantics reproduced): baseline 38 rules + card `1px/12px/flex` → after the theft no sheet and `0px/0px/block` → after the grace period 38 rules and the card styled again; 9/9 checks pass.

**Cleanup**

- 🧽 Repaired 48 mojibake characters in `enhancer.module.css` comments (an old PowerShell `Get-Content -Raw`/`Set-Content` round trip had re-encoded the file as GBK: `—` → `鈥?`, `×` → `脳`, one Chinese phrase destroyed). Comment-only damage — the build was never affected — rewritten as UTF-8 by a Node script, never through a shell.

### v0.9.0 — repositioned: from CSS patch to UI contract layer + compatibility auditor

**New — Harmony Contract (cross-plugin UI contract)**

- 🧭 Publishes negotiation variables on `<html>` that any plugin or theme can read without depending on this one: `--enhc-contract` (revision), `--enhc-surface-solid`, `--enhc-glass-aware`, `--enhc-solid-fill`, `--enhc-content-width`, `--enhc-sidebar-scale`.
- 🔌 Provides `ctx.get('uiHarmony')` using the product's own `ctx.reflect.provide` idiom (the same one behind `ctx.sidebarRight`): neighbours **declare** what they occupy with `registerSurface({ id, role, occupies, widthVariable, transition, tokens, opaque })` instead of being measured by guesswork. This plugin only arbitrates and reports; it declares its own surface too (the Settings → General rows and the UI Compatibility page).
- 🪟 **Material awareness** derived from the semantic tokens themselves (alpha of `--dsw-alias-bg-base` / `-layer-1` / `--dsw-specific-sidebar-fill`), never from plugin identity. Under a glass theme `--enhc-solid-fill` becomes `transparent`, so the header/panels stop painting an unblurred opaque rectangle over the glass. **Measured by simulation** (no third-party theme installed): overriding `--dsw-alias-bg-base` to `rgba(255,255,255,0.45)` flips `--enhc-glass-aware` 0 to 1, `--enhc-surface-solid` 1 to 0, `--enhc-solid-fill` to `transparent`, and the session header `background-color` from `rgb(255,255,255)` to `rgba(0, 0, 0, 0)`; removing the override restores all four.

**New — Harmony Doctor (local read-only compatibility audit)**

- 🩺 Settings → **UI Compatibility**: one click runs four checks, zero network, zero model calls, exports a Markdown report.
- 🕳️ **Dead-rule ledger**: every one of the plugin's own selectors is match-counted, and a selector counts as dead only when it matched nothing in **every view observed** — the ledger persists per view, so the verdict sharpens as the user moves around. Measured over six probe views (hero, settings, session, doctor, glass on, glass off): of 149 selectors, **64 match in at least one view and 85 match in none of the observed views**.
- 🔗 **Foreign coupling health**: selectors that still read another plugin's private hashed class or undocumented `data-*` host, with live match counts (**39 couplings reported automatically**, a batch of them now matching 0 because better-sidebar 0.19.1 removed the classes).
- ⚖️ **Conflict / redundancy verdicts**: inline self-check (what we wrote must read back) plus a redundancy test (temporarily disable all our sheets and re-read the computed value; unchanged means the rule achieves nothing).
- 🗂️ **Surface inventory**: every `data-slot`, cross-plugin `data-*`, published contract variable and declared surface, with consumers and counts.

**Fixed — the font setting never took effect**

- 🔍 **Root cause**: the 12 `--dsw-font-markdown-*` tokens were written into a `<style>` tag at head index **4**, while the official theme's `gradient-shadow-text.css` (declaring the same tokens on `body{}`) sits at index **24**. Identical selector and specificity, so the later official rule wins — **all four font presets read back byte-identical token values**, and CDP reported `Segoe UI + Microsoft YaHei` for every one of them. The picker was never broken and the fonts were never missing (HarmonyOS Sans SC, Microsoft YaHei, Noto Sans SC, Georgia, SimSun, Consolas and Courier New all resolve on this machine).
- ✅ **Fix**: the family is applied as **inline custom properties** on `<body>` / `<html>` (order-independent, removed exactly on dispose), and the token sizes now reference the product's own `--dsh-content-font-size` / `--dsh-content-font-delta` instead of hardcoded px.
- 🎯 Measured after the fix: `serif` → token `Georgia...`, CDP renders `Georgia` (10 glyphs) + `SimSun` (4); `yahei` with scope **Whole UI** → UI elements render `Microsoft YaHei`; `default` → no override left at all.
- 🧩 **Coverage closed**: the plugin now writes **all 12** `--dsw-font-markdown-*` tokens DSH 0.1.5 actually consumes, including the three the old code missed — `-table-head`, `-code-block-small`, `-code-font-family`. The other 90 declarations are never consumed; leaving them alone is free. Code blocks follow a monospace pick and stay on the product's code stack under a prose pick.
- ➕ New **font scope** (chat prose / whole UI) and a **missing-font hint** (two-baseline canvas width-diff; `document.fonts.check` returns true for unknown families and is unusable here).

**Removed / simplified (absorbed by DSH 0.1.5 or already dead)**

- 🗑️ The **`html.enhc-panel-open` seat mechanism** and the whole better-sidebar toggle-cluster seat are gone. Measured: better-sidebar 0.19.1's 192-key CSS-module map has **no** `toggleCluster` / `panelHidden` / `panelResize`, and it no longer publishes `--dsh-sidebar-width` (it publishes `--dsh-title-bar-strip` / `--dsh-sidebar-height`). Keeping the code was worse than dead: `panelOpen` was permanently `true`, so the "compact floating seat" became the default shape — the design running backwards, silently.
- 🗑️ Dropped the `[data-input-scroll]` and user-bubble font-size overrides: the product already sizes both from `--dsh-content-font-size`, and our overrides froze the official row on those two surfaces (measured line-height `21px` to `24px` after removal).
- 🗑️ The content-size row itself is retired in favour of the product's `FontSizeRow` (12-17px, `ui-theme` namespace): this plugin now consumes that channel instead of racing it for the same tokens. **Kept** because the product has nothing equivalent: the chat-width row, and the font family + scope (the product's `--dsw-font-family` is a fixed `:root` value with no user setting).
- 🧹 The rounded center-column card is now material-variable driven (`--enhc-solid-fill`) so glass themes keep their surface.

**Reproduce**

- Rendered-level probe: `node scripts/probes/plugin-eco/probe-harmony.mjs http://127.0.0.1:19387 out.json` (`scripts/lib/auth.mjs` mints a browser-session cookie from the persisted secret, so it passes the UI gate without the one-time launch token and without disturbing the running session).
- Every number, method and caveat: `docs/MEASUREMENTS.md`.

### v0.8.4 (unreleased, pending acceptance)

**Compatibility — DSH 0.1.5 client-structure alignment:**

- 🧭 Center-column lookup rewritten (the one hard break): 0.1.5 moved the conversation from the root child slot `conversation` to a keyed `main` entry declaring `main.conversation`, and both anchors render with `display:contents`, so the old `slot.parentElement` returned an unmeasurable wrapper. `findCenterColumn()` now accepts either anchor and resolves the real column with `closest('[class$="_centerCol"]')`; the parent walk stays as a fallback. The rounded-card CSS `:has()` guard accepts both spellings.
- 🔌 Types and packaging follow the official layout: `@deepseek-ai/dsh-client-runtime` was retired in 0.1.5, so the client context type comes from `@deepseek-ai/cordis` and the package was dropped from peer/dev dependencies and the tsdown platform table.
- 🔍 Audit conclusion (everything else survived, no code change): `conversation.session.header > header`, `_titleCluster` / `_headerActions` / `_tabs` / `_viewArea` / `_composerSeat`, the sidebar family, the settings quartet and the menu primitives all still exist; `_flowItem` / `_bubble` moved to the new `dsh-client-ui-chat` package with new hashes, which suffix selectors ignore.
- ✅ Measured: in a 0.1.5-rc.2 isolated instance (own DSH_HOME, own profile, port 3081) the rounded-card overlay geometry is correct under `main.conversation` (`left=56px / width=694px`), with no uncaught exception and no slot error.
- 🎛️ Top bar (2026-09-13): the conversation/trajectory tabs go back to the official underline style (the custom capsule overlay is deleted, and the `margin-top:10px` that made the tabs sit low inside the title row is zeroed); the header's right-side reserved band for a floating better-sidebar cluster is removed, because 0.19 registers its controls into the product's own header seat and no longer publishes that variable.
- 📌 Known follow-ups: `_flowItem` hash changes are cosmetic only; the `.nArs4W_*` rules (better-sidebar 0.14 class names) were already dead under 0.19.1 and have since been removed in 0.9.0.

### v0.8.3 (unreleased, pending acceptance)

**Perf — the sidebar squeeze keeps its smooth progressive glide at full frame rate (companion to dsh-widgets v1.2.3):**

- Root cause of the panel-toggle jank: the three squeezed surfaces (conversation `viewArea`, `composerSeat`, header) animate `margin-right: var(--dsh-sidebar-width)` over 0.3s — a per-frame reflow of the WHOLE conversation DOM — which on long sessions (thousands of nodes) dropped to 20–31% dropped frames and visibly desynced from the compositor-driven widget rail and panel slide.
- Fix: keep the progressive margin animation exactly as-is (left edge pinned, right edge gliding, text reflowing progressively — no "jump to final width, then slide" compromise) and make each per-frame reflow cheap instead: every conversation turn/step (`*_flowItem`) now gets `content-visibility: auto` + `contain-intrinsic-size: auto 120px`, so off-screen items skip layout entirely and each animation frame reflows only the handful of visible items. `auto` lets the browser remember each item's last rendered height, so scrollbar height stays stable; browsers without support simply ignore the rule.
- Measured (playwright + local Edge, widget rail open, heavy sessions, panel open/close window): dropped frames **20–31% → 11.5% (rail fix) → 0%**; viewArea LEFT edge drift during the animation: **0 px** (always aligned); rail↔conversation right-edge offset constant (std 0.01 px — perfect lockstep); scrollHeight after a jump-to-bottom: 0% shift (intrinsic sizes converge); once warm, the largest single-frame step is ~89 px — a mid-curve frame under headless software rendering, smaller on real GPUs. Known one-off: the FIRST panel open after a page load still has one large step (better-sidebar's first panel render long-task, unrelated to this change).
- Self-contained verification: `scripts/archive/dead-probes/verify-glide.cjs` (`npm i -D playwright-core && node scripts/archive/dead-probes/verify-glide.cjs [session]`).

### v0.8.2 — released

**Feature (i18n — Chinese/English locale adaptation):**
- All hardcoded Chinese UI strings in Settings → General now adapt to the browser locale: page header title/description, five setting row titles/descriptions, and font preset labels all render in English when the locale is not `zh-*`.
- New `src/client/i18n.ts` module centralizes every user-facing string; language detection is **responsive** — re-evaluated on every render call, so switching Settings → Language takes effect immediately without a page reload.
- Detection priority: `localStorage('dsh-language')` (written by the official Settings panel) → `<html lang="...">` attribute → `navigator.language` fallback.
- The `KNOWN_TITLES` fallback table (used by the settings-section title-inject logic for third-party pages without a heading) is now locale-aware, matching both Chinese and English intro prefixes, and re-evaluated on each call so language switches take effect for injected titles too.
- No visual or behavioral change in Chinese locales; English locales now see fully translated labels instead of a mix of Chinese and English.

### v0.8.1 — released (2026-08-27)

**Fix (cross-plugin width hygiene — @omdsh-dev/dsh-genui render_ui panels & tool cards):**
- **Root cause** — the fold bar's `.panelToggle` title span (long nowrap text such as "opencode-go Multi-key Mini Pool — Final Architecture") is a flex child missing `min-width:0`; flex default `min-width:auto` refuses to shrink, so the title's max-content width inflates the fold bar and the whole panel beyond the conversation column. Harmonizer adds a hash-agnostic `flex: 1 1 0%; min-width: 0` shrink baseline (so ellipsis engages) and caps the panel/fold bar width; the same family is covered for `.toolFallbackMeta` (tool fallback long meta) and `.tlTime` (timeline long timestamps). Pure CSS overrides, zero modification of dsh-genui source; the rules survive upstream CSS-module rebuilds (class-substring matching).
- **Final baseline (user acceptance criteria, settled)** — panel/tool width follows the **conversation content width**, i.e. the harmonizer chat column max-width slider's `--enhancer-content-width` (currently 840px), matching the official `Md3f7G_column` conversation-content column — not the input box and not the outer composer seat. Final rule: `[data-genui-panel]{ display:block; width:100% !important; max-width: var(--enhancer-content-width, 748px) !important; margin:10px auto 2px !important; contain:inline-size; box-sizing:border-box }` — adapts live to the chat-width slider and centers horizontally in the conversation column. The earlier "measured input-box width via `--enhc-message-maxw`" approach was dropped (baseline drift). Lesson: `width:auto` + `margin:auto` triggers shrink-to-fit on a flex cross axis and collapses the panel into a vertical sliver (regression); always pair an explicit `width:100%` with a max-width instead.
- **Horizontal spacing for full-width blocks** — `banner` reuses the fold bar's width format: content width with 16px side insets (text starts at the same x as the panelToggle title), never a negative-margin box expansion (which pushed padding past the card edge), in every container (panel body / inline / tool card); `steps` gets 16px side padding inside padding-less inline/tool-card containers; svg/pre/canvas/img/mermaid are all width-guarded; block components (callout/card/list) keep their own shape untouched.

### v0.8.0 — released

**Feature (native-title tooltip harmonizer):**
- Any element that only carries the raw HTML `title` attribute (the model selector trigger, assorted product controls) used to pop the OS-native tooltip and break the visual language kept by every surface routed through the official Tooltip primitive. Hover/focus is now intercepted: the title is lifted for the interaction and re-rendered as the official bubble — `--dsw-alias-tooltip-bg` chip, padding 3px 7px, radius 8px, 13px/20px type, 50vw width cap, 500ms hover delay, immediate on keyboard focus, placed 8px below the anchor (flips above when clipped), clamped to a 12px viewport margin, z-index 100 popup band.
- Rollback safety: an ancestor carrying `data-enhc-no-tooltip` opts a subtree out; the lifted attribute is restored verbatim on leave/blur/plugin stop (if the app rewrote the title mid-hover, its newer value wins); the fade-in respects reduced motion.

**Fix (toggle cluster seat):**
- The floating better-sidebar toggle cluster got an opaque seat in `bg-base`. Default (panel closed): a whole-height block spanning the session header band (top 0 → 56px), so buttons/seat/header read as one flush right edge and widgets-rail cards can no longer show through. While a better-sidebar right panel is open (`html.enhc-panel-open`, kept in sync by the client half) the seat collapses back to a compact floating chip, because the panel's top edge deliberately sits below the page top and a tall seat would jut into it.

**Fix (rounded card wraps the session header):**
- The AppFrame's shell.overlay outlet is itself a z-20 stacking context, so the card chrome painted inside it can never out-draw the z-21 session header. Zero-pixel split-paint model (no white slab anywhere): the HEADER draws the card's top edge as an INSET box-shadow hairline (a real border-top grew the header by 1px and misaligned it against out-of-flow controls) plus the 18px top-left radius, while the overlay box demotes to a pure shadow caster spanning header + content with a custom left/top-emphasized recipe — official lv3 offsets down-right and its tight contact halo painted a stray edge line along the window. Routes without a session header fall back to the classic self-drawn card. Hover/active fills ride above the seat; the seat carries a continuation of the header's top line so the edge reads unbroken across the full card width.

### v0.7.1 (folded into v0.8.0)
**Fix (better-sidebar Files tab strip):**
- 📏 Tabs now FILL the 44px tab bar: the previous fixed `height: 36px` broke better-sidebar's native `align-items: stretch` chain, leaving ~8px of dead space at the strip's bottom. Reverted to `height: auto` + explicit `align-self: stretch` — the 14px label and icons stay vertically centered inside the taller strip.
- ↔️ The open right panel's tab strip now reserves 90px on its right end (was 72px): the toggle cluster got bigger (two 32px capsules + 6px gap at `right: 12px` = 82px total), so the old seat let the rightmost tab / + button slide under the capsules. 90px = 82px cluster + 8px breathing room. The bottom panel's 40px seat is untouched.
- 🧭 The session header's shared right margin bumped 82px → 90px to match the wider cluster (covers both the collapsed corner seat and the open-panel `max()` path).

**Fix (dark-mode active-state glyphs):**
- ⚪ The active "Chat" tab now renders WHITE glyphs on the DeepSeek brand-blue fill in dark mode. It had used `--dsw-alias-label-primary-inverted`, which resolves to a near-black bluish-800 on dark themes — black text on the blue fill.
- ⚪ The activated "Components" capsule keeps its own shipped pair (`state-business-primary` + `#fff`): an earlier override in this plugin had replaced that white with the same near-black token (dark-mode only). That override is dropped, so both buttons read as blue fill + white glyphs in light AND dark themes, matching the official nav-cell pattern.

### v0.7.0
**Meta — renamed package to `dsh-ui-harmonizer`:**
- 📦 npm package renamed `harness-ui-enhancer` → `dsh-ui-harmonizer` (dsh- prefix + "harmonizer" naming matches the ecosystem norm and search; old package deprecated, redirects here).
- 🎯 Positioning: "UI harmonizer for DeepSeek Harness" — normalize/reconcile/unify the UI into the official design language (not just polish).
- 🔀 GitHub repo renamed `Physicolor/harness-ui-enhancer` → `Physicolor/dsh-ui-harmonizer` (old URL auto-redirects; stars/issues preserved).
- ♻️ Install: `dsh plugin --profile web add dsh-ui-harmonizer`. No data impact (client-only plugin, no persisted keys).

### v0.6.3
**Meta:**
- 🏷️ Added npm `keywords` (deepseek-harness / dsh / cordis / plugin / web-ui / ui-enhancement) so the package shows up in npm search; no code change.
- 🪧 GitHub repo topics expanded (deepseek-harness, cordis, cordis-plugin, browser-extension, web-ui, ui-enhancement, plugins).

### v0.6.2
**Fix:**
- 🧱 The session header now has an opaque card surface (`--dsw-alias-bg-base`) and sits one step above the shell's overlay layer (`z-index: 21`, still below better-sidebar's panels at 40 and modals): the dsh-widgets rail and its magnify overlay slide UNDER the header's white rectangle instead of visually stacking onto the header buttons. Header rules stay in the enhancer (the widgets plugin no longer touches official elements).

### v0.6.1
**Fix:**
- 🧩 The big empty gap between the chat/input and the right sidebar when it opens: fixed the double-squeeze on the conversation's `margin-right`. The `#root` neutralization previously cleared only `margin-right`, leaving better-sidebar's `width: calc(100% - var(--dsh-sidebar-width))` active — the width squeeze first narrowed the column to the panel's left edge, then the viewArea/composerSeat margin squeezed a second time, pushing the conversation one full panel-width short of the panel. Added `width: 100%` to fully neutralize `#root`, so the inner margin is now the single, correct squeeze (the chat's right edge meets the panel's left edge, minus the 8px scrollbar gutter).

### v0.6.0
**Removed:**
- 🗑️ Removed MCP server management and task automation — these weren't "UI polish" concerns, so they were removed wholesale (the host-half API routes are gone; the plugin is a pure client with zero host logic). The MCP / automation buttons no longer appear at the bottom-left.

**New:**
- 🃏 Rounded card: the conversation area renders as a card with a rounded top-left corner and a drop shadow (Settings → General → UI Customization → rounded card). No source changes: a transparent `shell.overlay` cover (top border + top-left radius + `--dsw-shadow-lv3` shadow); the shadow bleeds left into the sidebar (card thickness), the top moves down 1px for the shadow gap; right/bottom are natural window edges with no drawn border; the left edge borrows the sidebar's own `border-right`; a `ResizeObserver` tracks the center column so it follows sidebar drags / collapse / details-column changes; the content's top-left is masked round by the center column's own `border-radius`; pure CSS gating (`html.enhc-center-card-on`), togglable and residue-free.

**Fix:**
- 🎚️ Live feedback for the customization toggles: the rounded-card switch uses a local mirrored state so the thumb slides and the swatch flips instantly, without waiting for a re-render.

### v0.4.1
- 🎯 better-sidebar toggle buttons relocated into the header utilities area (CSS floating alignment);
- 📐 header shares width via `max()`: gives 80px to the toggle cluster when the sidebar is closed, follows the sidebar width when open;
- 🎬 smooth transition on the header's `margin-right`;
- 📏 better-sidebar tab bar raised to 44px with proportionally scaled internals;
- 🔧 updated better-sidebar hash prefix `W-zNGW` → `nArs4W`;
- 📐 panel top positioned at `top: 6px`.

### v0.4.0
- 🔌 MCP server management panel;
- ⏰ task automation scheduling (periodic / interval / one-shot);
- 💬 prompt input reuses the chat style;
- 🎨 dialog blur + smooth animation;
- Improved: MCP/automation dialogs drop the left nav; one-shot runs pick a future time.

### v0.3.0
- Settings auto-normalizer launched;
- better-sidebar / dsh-widgets visual coordination;
- single-line header;
- light/dark adaptivity.

### v0.2.0
- Adjustable chat width, font size, UI font;
- workspace font scaling.

### v0.1.0
- Initial release.

---

## License

[MIT](LICENSE)
