/**
 * Mount the settings-page header normalizer.
 *
 * Re-scans on DOM/attribute changes (the settings panel renders its section
 * lazily and swaps it on navigation). Ignore changes outside the settings
 * surface, especially timed widgets, panel transitions and streaming text.
 * @returns disposer that removes every class, inline spacing and injected title.
 */
export declare function mountSettingsPageHeaders(): () => void;
