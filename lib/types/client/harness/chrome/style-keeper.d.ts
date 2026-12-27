/**
 * Third-party stylesheet keeper — restores a hand-injected `<style>` the loader stole.
 *
 * Layer: harness/chrome (DOM behaviour aimed at the DSH client-module loader, i.e.
 * the shell's own runtime, not any one plugin). Seams: the loader's own tag
 * attributes `data-plugin` / `data-plugin-css` plus the element id a hand-injected
 * sheet carries; no third-party private class names.
 *
 * WHY THIS EXISTS (measured, 2026-09-30)
 *
 * The product's client-module loader inventories injected styles per plugin:
 *
 *   const claimStyles = (id) => {
 *     // preset-emitted tags arrive pre-tagged with data-plugin; any untagged tag
 *     // is claimed for the materializing plugin (HMR bookkeeping).
 *     for (const el of document.querySelectorAll("style:not([data-plugin])"))
 *       el.setAttribute("data-plugin", id);
 *     ...
 *   };
 *   const removeOwnedStyles = (id) => {
 *     for (const el of document.querySelectorAll("style[data-plugin]"))
 *       if (el.getAttribute("data-plugin") === id) el.remove();
 *   };
 *
 * `claimStyles` runs after EVERY module factory materializes and claims every
 * untagged `<style>` in the document — not only the ones that factory just
 * added. A plugin that injects its stylesheet by hand in `apply()` (no bundler
 * preset, so no `data-plugin` attribute) is therefore adopted by whichever
 * plugin materializes next, and `removeOwnedStyles` deletes it the moment that
 * adopter reloads, unloads or is pruned by a graph update. Because such plugins
 * inject idempotently (`if (document.getElementById(ID)) return` inside
 * `apply()`, which only runs once), the loss is permanent for the session: the
 * settings page keeps rendering as unstyled HTML until a full page reload.
 *
 * Observed symptom: dsh-notification's 通知 page rendered as a raw text dump in
 * the desktop app (no cards, no badges, default browser buttons) while the same
 * bundle rendered correctly against the same markup in a web probe — and
 * `#dsh-notification-style` was simply absent from the document.
 *
 * WHAT IT DOES
 *
 * Only repair an attributed, hand-injected tag of a still-active plugin when
 * the loader marked it as belonging to a DIFFERENT module. An ordinary style
 * removal, a theme change, HMR or a user disabling a plugin must stay removed.
 * A simple name shared by two publishers cannot establish ownership.
 */
import type { Compatibility } from '../../core/harmony/compatibility.ts';
export declare function stylesheetOwner(id: string, claimant: string | undefined, live: readonly string[]): string;
export declare function mountStyleKeeper(config: Compatibility): () => void;
