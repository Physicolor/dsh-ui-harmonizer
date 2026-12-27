/**
 * The PRODUCT's chat-width channel — DSH-owned, not ours.
 *
 * Everything here reads or writes the product's own localStorage key and its
 * `--dsh-chat-user-width` inline property; the bounds mirror the product's own
 * `ConversationRoot` contract. Nothing in this file is plugin-private state.
 */
import type { EnhancerState } from '../core/state-model.ts';
/** The product's width floor (`ConversationRoot`'s CONTENT_MIN). */
export declare const CHAT_WIDTH_MIN = 640;
/** Minimum range of the stepper. The host supports wider columns. */
export declare const CHAT_WIDTH_MAX = 1000;
/**
 * Clamp a width into the product's contract, measured against the live column
 * exactly the way `resolveContentWidth` does.
 * @param width - the wanted transcript width in px.
 * @returns the width the product will actually accept.
 */
export declare function clampChatWidth(width: number): number;
/** Keep both arrows usable after decreasing a wide preference in a small window. */
export declare function stepperLimit(preference: number | null): number;
/**
 * Read the product's persisted chat width.
 * @returns the stored width, or null when unset, unreadable, or not a number.
 */
export declare function readChatWidth(): number | null;
/**
 * Publish a width on the product's channel: the persisted key AND the inline
 * property the CSS axis reads.
 * @param width - explicit user preference, or null to restore host sizing.
 */
export declare function writeChatWidth(width: number | null): void;
/**
 * Adopt the product's persisted chat width INTO a live state object.
 * @param state - the live state object to update in place.
 * @returns true when a stored width was adopted.
 */
export declare function adoptSharedWidth(state: EnhancerState): boolean;
