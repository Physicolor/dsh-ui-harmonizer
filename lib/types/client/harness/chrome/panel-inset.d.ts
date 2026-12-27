/**
 * Pinned summary on the desktop 0.3 frame. Its native 160ms inset transition
 * can continue shrinking the page after the 300ms grid has already arrived.
 * Recover a single, reversible interpolation from the two rest geometries.
 * The browser supplies the current width. No per-frame JS or second clock.
 */
export interface TrackGeometry {
    closed: number;
    open: number;
    gutter: number;
    reserve: number;
    clearance: number;
    preference: number | null;
}
export declare function nativeInset(width: number, geometry: TrackGeometry): number;
export declare function trackExpression(g: TrackGeometry): string;
export declare function interpolateInsets(closed: number, open: number, start: number, end: number): string;
export interface MeasuredDeck {
    closed: number;
    preference: number | null;
    closedInset?: number;
    open?: number;
    openInset?: number;
    /** Validated physical dimensions of a visible, resting deck. */
    layout?: DeckLayout;
}
interface DeckLayout {
    width: number;
    cell: number;
    pad: number;
    reserve: number;
    clearance: number;
}
/** The reserve marker reports the user's pinned intent even when the host
 * undocks its summary. Never re-enable an unpinned card. */
export declare function coverPinnedStack(main: HTMLElement, style: CSSStyleDeclaration, width: number, gutter: number, preference: number | null): boolean;
export declare function measureDeck(deck: HTMLElement, main: HTMLElement, style: CSSStyleDeclaration): DeckLayout | undefined;
/**
 * First opening only. Widgets 1.9.6 reserves 74px for edge controls and a
 * further 24px safety gap, uses cells >=100px and grows by up to two 10px
 * steps. Use the observed shape only where the target is unambiguous.
 * No other plugin's settings or storage are read. A settled sample wins.
 */
export declare function projectDeck(deck: MeasuredDeck, open: number, gutter: number): number | undefined;
/** A measured rest width belongs to this session, window and user width. */
export declare function deckExpression(deck: MeasuredDeck, open: number, gutter: number): string;
export interface TrackRest {
    frame: HTMLElement;
    main: HTMLElement;
    scroll: HTMLElement;
    closed: number;
    open: number;
    gutter: number;
    left: number;
    preference: number | null;
    deck?: MeasuredDeck;
}
export declare function coordinateSummary(rest: TrackRest): string;
export {};
