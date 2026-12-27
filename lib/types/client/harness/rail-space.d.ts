import type { HarmonyRuntime } from '../core/harmony/runtime.ts';
import type { Compatibility } from '../core/harmony/compatibility.ts';
/**
 * Read both visible boundaries after Harness has laid out its three tracks.
 * Native summary and Widgets share one vertical stack. Never add their widths,
 * assign another padding, edit their switches, or grant space on other views.
 */
export declare function mountRailSpace(runtime: HarmonyRuntime, config: Compatibility): () => void;
