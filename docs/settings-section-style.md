# Settings sections in DeepSeek Harness

Use a plugin section for related, lasting preferences. An individual application-wide choice can use the corresponding General group. Installation, activation and connection setup belong with plugin details where the host offers a configuration form. See the [placement decisions](plugin-design-guide.md).

## Give a setting a name and a home

1. Supply a compact, recognizable navigation icon and a localized label. Check `settings.section` and `settings.section.icon` in the target host. An icon should identify the function, while the navigation text names it.
2. Show one page heading. Write a short introduction if it clarifies scope, storage or consequences. Keep headings plain. Help buttons, connectivity state and badges that convey meaning should have their own accessible names.
3. Group related, reversible choices in a card. Put the effect of a setting next to its control. Name switches programmatically. Preserve keyboard order, disabled states and error messages.
4. Use the same preference wherever the setting appears. Test Chinese, English, dark appearance, zoom, a narrow dialog and reopening the panel.

## Community reference for the 0.3 layout

General and other built-in sections do not all use the same typography. The values below describe the reference used by Harmonizer for recognized settings content. These are community choices based on the General layout. Read the host’s semantic tokens in the target theme.

| Part | Size / line height | Weight | Treatment |
| --- | --- | --- | --- |
| Page heading | 18 / 28 px | 500 | Primary label. One heading in the page body. |
| Introduction | 13 / 20 px | 400 | Tertiary label. Preserve the writer’s content. |
| Row label | 14 / 22 px | 400 | Primary label. Connect to the control. |
| Description | 12 / 18 px | 400 | Tertiary label. Explain effect or scope. |
| Card | — | — | Themed settings fill and stroke, `--dsw-radius-xl` with a 20 px fallback, 16 px side padding. |
| Row | — | — | 16 px block padding, 8 px between content and control. Allow wrapping when needed. |

Author the page with native primitives where available. Minimal accessible markup for a standalone preference follows. The string catalog supplies both languages.

```tsx
<section aria-labelledby="notes-title">
  <h2 id="notes-title">{t('notes.title')}</h2>
  <p>{t('notes.intro')}</p>
  <div data-settings-card="">
    <div data-settings-row="">
      <div>
        <label htmlFor="notes-enabled">{t('notes.save')}</label>
        <p id="saving-effect" className="setting-description">{t('notes.effect')}</p>
      </div>
      <input id="notes-enabled" type="checkbox" role="switch"
        aria-describedby="saving-effect" checked={enabled}
        onChange={event => setEnabled(event.currentTarget.checked)} />
    </div>
  </div>
</section>
```

## What the runtime may change

Renderer ownership is required. The user can choose **Original**, **Standard** or **Enhanced** per plugin. A per-plugin selection wins over the global setting. To keep an individual subtree unchanged by the generic adapter, add `data-enhc-native`. No author has to depend on Harmonizer.

- Standard aligns recognizable page text, labels and descriptions. A page with a clear navigation label, identifiable settings content and no heading can receive a temporary heading. A later real heading supersedes it. An absent introduction is reported and left for the author.
- Enhanced adds recognized row and card spacing, simple action styles and limited treatment for redundant, noninteractive decoration. Never mark help, state or brand meaning as purely decorative.
- Original releases this adapter’s annotations and disables associated package-specific styles. Shared host typography and layout remain subject to the user’s General settings. Ambiguous pages are left alone.
- The comparison in UI Compatibility samples up to 80 parts on an identified page. It lists one example per part and metric. It stores semantic roles and CSS values in memory. It cannot judge the accuracy of a description, translate arbitrary text, or infer an author’s visual intent.

When testing, switch between two sections with different modes. Verify only one heading, a real label for each control, preserved links and statuses, working keyboard navigation, and restoration after opting out. The repository’s isolated test uses synthetic pages.
