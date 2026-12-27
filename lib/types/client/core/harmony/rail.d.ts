import type { HarmonySurface, RailBudget, RailPlacement, RailSide } from './contract.ts';
export interface Space {
    /** Already excludes host content, edge controls, summary and any legacy deck. */
    room: number;
    inset: number;
    top: number;
    bottom: number;
}
export interface Layout {
    budget: RailBudget;
    slots: RailPlacement[];
}
export declare const emptySpace: () => Space;
/** Admit by minimum width before distributing surplus. No optional expansion
 * can displace a neighbour that would fit. Insets include the actual gaps. */
export declare function allocate(space: Space, all: readonly HarmonySurface[], side: RailSide): Layout;
