/**
 * Harmony Doctor — the settings page.
 *
 * Layer: self (this plugin's own page inside `settings.section`). It runs the
 * audit engine on demand and renders the result inline, with a Markdown export
 * for a README table or an upstream issue. The audit ledger and plugin
 * preferences are separate. Both live locally with no model calls.
 */
import * as React from 'react';
import type { HarmonyService } from '../../core/harmony/contract.ts';
import { type Compatibility } from '../../core/harmony/compatibility.ts';
/** Props handed to the page by the slot registration. */
export interface DoctorViewProps {
    service: HarmonyService;
    compatibility: Compatibility;
}
/**
 * The audit page: a run/export/reset bar over the last report.
 * @param props.service - the harmony service the engine audits against.
 * @returns the page element.
 */
export declare function DoctorView({ service, compatibility }: DoctorViewProps): React.ReactElement;
