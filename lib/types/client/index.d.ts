/**
 * Browser entry. Install the harmony service, publish the initial preferences,
 * then attach reversible layout, settings and motion adapters. Keep groups
 * usable on earlier Harness versions that only declare settings.general.item.
 */
export type { HarmonyService, HarmonySurface, HarmonySurfaceRole, RailBudget, RailPlacement, RailSide, } from './core/harmony/contract.ts';
import type { Context as ClientContext } from '@deepseek-ai/cordis';
import './styles/index.ts';
/** Required services: the slot registry (React is a platform module). */
export declare const inject: string[];
/**
 * Client plugin body: restore persisted state, apply CSS, register surfaces.
 * @param ctx - client root context.
 */
export declare function apply(ctx: ClientContext): void;
