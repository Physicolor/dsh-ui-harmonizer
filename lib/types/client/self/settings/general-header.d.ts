/**
 * `GeneralHeader` — the header block registered first on Settings → General.
 *
 * Layer: self (our own page copy), rendered through the harness header recipe
 * so it is structurally identical to every other page's header.
 */
import * as React from 'react';
/**
 * The General settings page header block (title + description), registered
 * first in General.
 *
 * Rendered by {@link SettingsPageHeader}, the plugin's single header recipe: the
 * same two sibling nodes (`h2.enhc-page-title` + `p.enhc-page-intro`) that the
 * reconciler puts on every other settings page, and the same skeleton the
 * official pages ship. It used to be an inline-styled div column of its own — a
 * second implementation of the official header numbers that no stylesheet rule
 * could reach.
 *
 * DSH 0.3.0-rc.1 gives the General page its own `<h2>` above the first group,
 * inside the same `settings.section`. Injecting our copy there then printed the
 * page title TWICE — once as the page header and once between "常规" and the
 * first row (measured on the live panel: `h2.RmVo8q_title` at y=212 and
 * `h2.enhc-page-title` at y=297, both reading 通用设置). A page that already
 * titles itself must keep exactly one header, so this component steps aside
 * when it can see one that we did not render. Older builds without a native
 * title keep the injected header, which is why the check is structural rather
 * than a version constant.
 * @returns the official two-node header, or null when the page ships its own.
 */
export declare function GeneralHeader(): React.ReactElement | null;
