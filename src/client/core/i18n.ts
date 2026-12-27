/**
 * Minimal i18n for dsh-ui-harmonizer — every user-facing string, both languages.
 *
 * Layer: core (infrastructure; it is imported by self/ UI, harness/ reconcilers
 * and core/state-model alike, and depends on nothing but the DOM).
 * Seams: the official language switch as the product publishes it — localStorage
 * key `dsh-language` and `<html lang="…">` — with `navigator.language` as the
 * last-resort fallback. No private plugin classes, no product internals.
 *
 * Every getter re-evaluates on each call so switching Settings → Language
 * takes effect without a page reload. Detection priority:
 *   1. localStorage key 'dsh-language' (written by the official Settings panel)
 *   2. <html lang="…"> attribute (synced by the product when the setting changes)
 *   3. navigator.language (fallback for SSR / private mode)
 */

/** Detect current locale, re-evaluated on every call. */
function detectLocale(): string {
  try {
    const stored = localStorage.getItem('dsh-language')
    if (stored !== null && stored !== '') return stored
  } catch { /* private mode / quota */ }
  try {
    const htmlLang = document.documentElement.lang
    if (htmlLang) return htmlLang
  } catch { /* SSR */ }
  try {
    return navigator.language
  } catch {
    return 'zh-CN'
  }
}

export function isZh(): boolean {
  return detectLocale().startsWith('zh')
}

/* ------------------------------------------------------------------ */
/*  GeneralHeader (Settings → General page header)                     */
/* ------------------------------------------------------------------ */
export function getGeneralTitle(): string {
  return isZh() ? '通用设置' : 'General'
}
export function getGeneralDesc(): string {
  return isZh()
    ? '管理语言、外观、界面与对话行为等基础偏好。'
    : 'Manage language, appearance, interface and chat behavior preferences.'
}

/* ------------------------------------------------------------------ */
/*  SettingsGeneralRow — General, Display and Interaction              */
/* ------------------------------------------------------------------ */
export function getRowWidthTitle(): string {
  return isZh() ? '对话内容宽度' : 'Chat Content Width'
}
export function getRowWidthDesc(): string {
  return isZh()
    ? '与两侧拖拽条同步。窗口变窄时临时缩小，恢复空间后回到你选的宽度。'
    : 'Synced with the drag handles. Narrow windows reduce the width temporarily.'
}

export function getRowSidebarSizeTitle(): string {
  return isZh() ? '工作区字号' : 'Workspace font size'
}
export function getRowSidebarSizeDesc(): string {
  return isZh() ? '调整左栏工作区列表的文字、按钮和图标大小。' : 'Resize text, buttons and icons in the workspace list.'
}

export function getRowFontTitle(): string {
  return isZh() ? '字体' : 'Font'
}
export function getRowFontDesc(): string {
  return isZh()
    ? '选择对话字体。等宽字体也会用于代码块。'
    : 'Choose a chat font. Monospace fonts also apply to code blocks.'
}

/** Second half of the font row: which surfaces the stack applies to. */
export function getScopeTitle(): string {
  return isZh() ? '字体作用范围' : 'Font scope'
}
export function getScopeDesc(): string {
  return isZh()
    ? '选择「整个界面」后，菜单和侧栏也使用所选字体。'
    : 'Choose Whole UI to include menus and sidebars.'
}
export function getScopeContentLabel(): string {
  return isZh() ? '对话正文' : 'Chat only'
}
export function getScopeUiLabel(): string {
  return isZh() ? '整个界面' : 'Whole UI'
}
/** Suffix on a preset the machine does not have installed. */
export function getFontMissingLabel(): string {
  return isZh() ? '未安装' : 'not installed'
}

/** Coordinate the sidebar, transcript and composer on supported renderers. */
export function getRowPanelGlideTitle(): string {
  return isZh() ? '侧栏开合平顺' : 'Smooth Panel Toggle'
}
export function getRowPanelGlideDesc(): string {
  return isZh()
    ? '协调右栏、对话和输入框的移动，避免开合时重复挤压正文。'
    : 'Coordinate the sidebar, transcript and composer to avoid squeezing the content twice.'
}

/* ------------------------------------------------------------------ */
/*  FontSelector presets (state.ts labels)                             */
/* ------------------------------------------------------------------ */
export function getFontLabel(id: string): string {
  const zh = isZh()
  switch (id) {
    case 'default': return zh ? '跟随 Harness' : 'Harness default'
    case 'harmony': return 'HarmonyOS Sans SC'
    case 'yahei': return zh ? '微软雅黑优先' : 'Microsoft YaHei'
    case 'noto': return 'Noto Sans SC'
    case 'serif': return zh ? '衬线（宋体风）' : 'Serif'
    case 'mono': return zh ? '等宽' : 'Monospace'
    case 'courier': return 'Courier New'
    default: return id
  }
}

/* ------------------------------------------------------------------ */
/*  Harmony Doctor settings section                                    */
/* ------------------------------------------------------------------ */
export function getDoctorSectionLabel(): string {
  return isZh() ? 'UI 兼容性' : 'UI Compatibility'
}
export function getDoctorTitle(): string {
  return isZh() ? 'UI 兼容性' : 'UI Compatibility'
}
export function getDoctorDesc(): string {
  return isZh()
    ? '选择哪些区域跟随宿主样式。单独设置的插件优先使用自己的选项。'
    : 'Choose which surfaces follow the host. Individual plugin choices take priority.'
}
export function getDoctorRunLabel(): string {
  return isZh() ? '运行检查' : 'Run check'
}
export function getDoctorExportLabel(): string {
  return isZh() ? '导出 Markdown' : 'Export Markdown'
}
export function getDoctorResetLabel(): string {
  return isZh() ? '清空跨视图记录' : 'Reset cross-view ledger'
}
export function getDoctorRulesLabel(): string {
  return isZh() ? '规则命中' : 'Rule matches'
}
export function getDoctorCouplingsLabel(): string {
  return isZh() ? '跨插件耦合' : 'Foreign couplings'
}
export function getDoctorConflictsLabel(): string {
  return isZh() ? '冲突与冗余' : 'Conflicts / redundancy'
}
export function getDoctorSurfacesLabel(): string {
  return isZh() ? '表面占用' : 'Surfaces'
}
export function getDoctorMaterialLabel(): string {
  return isZh() ? '材质状态' : 'Material'
}

/** Stat label: selectors that matched in no observed view yet. */
export function getDoctorDeadEveryViewLabel(): string {
  return isZh() ? '所有视图均未命中' : 'dead in every view'
}
/** Rules-block subtitle: dead in every view the ledger has seen. */
export function getDoctorDeadInEveryObservedView(): string {
  return isZh() ? '所有已观察视图中均未命中' : 'dead in every observed view'
}
export function getDoctorViewsObservedLabel(): string {
  return isZh() ? '已观察视图' : 'views observed'
}
/** Right-hand column of a row in the dead-in-every-view list. */
export function getDoctorZeroMatchesEveryView(): string {
  return isZh() ? '所有视图中命中 0 次' : '0 matches in every view'
}
/** Right-hand column of a coupling row; `count` is its live match count. */
export function getDoctorMatchCount(count: number): string {
  return isZh() ? `命中 ${count} 处` : `${count} matches`
}
export function getDoctorGlassLabel(): string {
  return isZh() ? '半透明玻璃' : 'glass'
}
export function getDoctorSolidLabel(): string {
  return isZh() ? '实色' : 'solid'
}
/** Note under a list whose rows were capped; `shown` of `total` are rendered. */
export function getDoctorTruncatedNote(shown: number, total: number): string {
  return isZh() ? `仅显示前 ${shown} 条，共 ${total} 条` : `showing first ${shown} of ${total}`
}
/**
 * Note under a list that clipped cell TEXT (not rows) at `limit` characters.
 *
 * Separate from {@link getDoctorTruncatedNote} on purpose: the two cuts used to
 * be silent and inconsistent (cells were sliced in the view layer with no
 * marker at all), so the reader could not tell a short selector from a clipped
 * one. Each cut now names itself.
 */
export function getDoctorTruncatedCellsNote(limit: number): string {
  return isZh() ? `部分单元格已截断至前 ${limit} 个字符（导出的 Markdown 保留全文）` : `some cells truncated to the first ${limit} characters (the Markdown export keeps the full text)`
}

/* ------------------------------------------------------------------ */
/*  index.ts KNOWN_TITLES — intro-prefix → page title fallback         */
/* ------------------------------------------------------------------ */
/** Returns the [introPrefix, title] pairs for the title-fill logic,
 *  keyed by current locale. */
export function getKnownTitles(): ReadonlyArray<readonly [prefix: string, title: string]> {
  if (isZh()) {
    return [['管理侧边卡片', '侧边卡片']]
  }
  return [['Manage side cards', 'Side Cards']]
}
