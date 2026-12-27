/** Preferences are keyed by the renderer's module id, never by visible text. */
export declare const modes: readonly ["native", "standard", "enhanced"];
export type Mode = typeof modes[number];
export type Choice = Mode | 'inherit';
export declare function minimumLevel(part: Part): 'standard' | 'enhanced';
export declare function permits(mode: Mode, part: Part): boolean;
export type Part = 'title' | 'intro' | 'injected' | 'decoration' | 'card' | 'row' | 'label' | 'description' | 'icon' | 'action' | 'stage' | 'tile' | 'compact' | 'grid' | 'trigger';
export type Metric = 'fontSize' | 'fontWeight' | 'lineHeight' | 'paddingBlockStart' | 'paddingInlineStart' | 'borderTopLeftRadius' | 'color' | 'backgroundColor' | 'height' | 'columnGap';
export interface Finding {
    part: Part;
    metric: Metric;
    before: string;
    target: string;
}
export type Inspection = {
    parts: Part[];
    missingIntro: boolean;
    differences: Finding[];
};
export declare const SETTINGS_KEY = "dsh-ui-harmonizer.compatibility.v1";
export declare function ownerId(value?: string | null): string;
interface Registry {
    entriesOfSlot?(slot: string): readonly {
        module?: string;
        options?: {
            id?: string;
            label?: string | (() => string);
        };
    }[];
    subscribe?(slot: string, listener: () => void): () => void;
}
export interface PluginRow {
    id: string;
    label: string;
    choice: Choice;
    inspection?: Inspection;
    defaultIcon?: boolean;
}
export interface Compatibility {
    defaultMode: Mode;
    effective: (id: string) => Mode;
    choose: (id: string | null, value: Choice) => void;
    subscribe: (fn: () => void) => () => void;
    inspect: (id: string, report: Inspection, area?: 'settings' | 'main' | 'composer') => void;
    rows: (liveOnly?: boolean) => PluginRow[];
    watchOwners: (listener: () => void) => () => void;
    saved: boolean;
}
export declare function createCompatibility(slots: Registry): Compatibility;
/** An opt-out also switches off the older, package-specific stylesheets.
 * Styles stay owned by this plugin, keeping the loader's unload hooks intact. */
export declare function mountAdapterPolicy(config: Compatibility): () => void;
export {};
