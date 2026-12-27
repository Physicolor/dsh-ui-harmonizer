# Isolated UI checks

Run `npm test` on Node 22.18 or later for the allocation, policy, lifecycle and width-preference tests. They load the TypeScript source directly and do not need a running Harness instance.

## Web integration

For the optional provider check, set `DSH_TEST_RUNTIME` to an isolated directory containing the official DSH, Cordis and tool-skill packages. Build first, then use the host's Node to run `node scripts/verify/design-skill.mjs`. This exercises the actual catalog and skill tool, with synthetic session events, an in-memory tool registry and no external requests. Set `HARMONIZER_TEST_ENTRY` to the absolute extracted package entry to check the npm artifact instead.

These tests use the Web CLI bundled with a local Desktop installation. They create a new temporary DSH home, copy only the selected client bundles, seed a local workspace with synthetic completed turns, launch Chromium, and shut both down on completion. They never attach to a running user session. Browser requests to non-loopback services are blocked. Use an installation and build that you trust.

The lab targets Desktop 0.3.0-rc.3, Node with Zstd support, the Chinese locale and the existing Playwright/Chromium helpers in a sibling `dsh-widgets` checkout. Set `DSH_WIDGETS_PACKAGE` to that checkout if it is elsewhere. `HARMONIZER_PACKAGE` can point to a staged build instead of this checkout. Run builds and browser checks serially under any applicable machine resource limits.

```sh
npm run build
# Set DSH_DESKTOP to the absolute path of DeepSeek Harness.exe in the environment.
npm run test:compatibility
npm run test:surfaces
npm run test:sidebar
npm run test:boundaries
npm run test:history
npm run test:dispose
node scripts/verify/history-lab.cjs --baseline
npm run test:performance
node scripts/verify/sidebar-lab.cjs --host
node scripts/verify/sidebar-lab.cjs --widgets
node scripts/verify/sidebar-lab.cjs --host --candidate
```

- `test:compatibility` opens the real settings UI with two synthetic community pages. It covers service discovery, native groups, heading replacement, icon registration, per-plugin preferences, sample readings, focusable help, status colors, provider labels, menus, dialogs, scrims, rapid dismissal, explicit switches and reduced motion.
- `test:surfaces` creates synthetic renderer boundaries with generated owner names alongside an actual host editor. It checks draft restoration, a replacement header, local geometry, merged readings, nested menus, explicit opt-outs, missing ownership, colored backgrounds, removal and disposal. It never loads a user's chat.
- `test:dispose` obtains a reference to the temporary Harmonizer fiber in the isolated profile and calls its Cordis disposer. It checks that temporary controls, service, layout estimates and root properties go away and that Widgets, chat and the sidebar still work. It does not uninstall a package.
- `test:history` seeds 36 turns by default. It inserts an unsent draft and checks tail following, reading the middle of the thread, opening and closing the sidebar and using the turn navigator. The host can load earlier turns on demand. Compare the visible turn IDs and offsets with the same command using `--baseline` for Widgets alone.
- `test:performance` opens two isolated sessions of 24 and 60 turns. After a warmup, it tests six pairs of sidebar toggles in the same page in off/on/on/off/on/off order. It only changes deferred drawing through the real switch. The browser samples callbacks for about 565 ms and reports time spent recalculating styles over the whole trial. This comparison does not instrument geometry.
- `test:sidebar` compares visible geometry and hit targets with Widgets present. The two baseline commands run the same scene with just Harness and with Widgets alone. Use `--host --candidate` for Harmonizer without Widgets.
- `test:boundaries` runs 16 window sizes with the summary pinned and 5 with it unpinned. Treat the numeric fit expectations as measurements of this fixture and host build. Other versions may use different reserves. Covered controls should stop accepting keyboard focus, and a hidden deck should leave no reservation.
- With an empty evidence directory and Playwright's FFmpeg installed, `npm run test:record` saves four local WebM recordings with separate event-time files. Optional scene names are `before`, `after`, `wide` and `interaction`. The raw clips include startup. Capture overhead can affect pacing, so run frame tests separately.
- Set `HARMONIZER_INTERACTION=1` for pointer drag, rapid reversal and reduced-motion checks. Set `HARMONIZER_TURNS` for a longer transcript and `HARMONIZER_WIDTH` for an explicit host width. Use the default viewport first. Extreme widths can intentionally change the expected coexistence state.
- `HARMONIZER_PERF=1` adds three warm open/close pairs. `HARMONIZER_EVIDENCE` points at a **new, empty** directory for optional captures. Use separate directories for runs with different preferences. Files are local and may contain the synthetic workspace path.
- Geometry samples use animation-frame callbacks from click to about 560 ms. Each row records elapsed milliseconds, flow center, composer center, dock left, flow width, composer width, the legacy instant flag and the active inset strategy. The reported gaps are browser callback intervals. They include scheduling delays and measurement overhead. They cannot establish display refresh, GPU frame rate or a guarantee on another machine.
- `phase` compares transcript and dock progress as a percentage of each element's own travel. `skew` measures the largest distance between flow and composer centers. `backtrack` measures the largest single reverse movement. The latter two measurements are in CSS pixels. `gap50` counts intervals over 50 ms. Results are rounded and only cover sampled frames.

Recheck the packaged desktop window, large streams, custom themes and third-party pages on their own merits. A successful synthetic run cannot replace acceptance in those environments.
