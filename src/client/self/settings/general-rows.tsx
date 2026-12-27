/**
 * `SettingsGeneralRow` — the "界面定制" block registered in Settings → General.
 *
 * Layer: self (this plugin's own knobs). The row/control shells it composes come
 * from `harness/controls/*`; the labels come from `i18n.ts` so a language switch
 * re-reads them. Every control is a MODULE-LEVEL constant — never defined inline
 * here — so React keeps its identity across renders.
 */

import * as React from 'react'
import type { FontScope } from '../../core/state-model.ts'
import { SettingsRow } from '../../harness/controls/settings-row.tsx'
import { StepperControl } from '../../harness/controls/stepper-control.tsx'
import { SwitchControl } from '../../harness/controls/switch-control.tsx'
import { SelectControl } from '../../harness/controls/select-control.tsx'
import { FontSelector } from './font-selector.tsx'
import type { EnhancerSurfaceProps } from './surface-props.ts'
import { CHAT_WIDTH_MIN, readChatWidth, stepperLimit, writeChatWidth } from '../../harness/chat-width.ts'
import {
  isZh,
  getRowWidthTitle, getRowWidthDesc,
  getRowSidebarSizeTitle, getRowSidebarSizeDesc,
  getRowFontTitle, getRowFontDesc,
  getRowPanelGlideTitle, getRowPanelGlideDesc,
  getScopeTitle, getScopeDesc, getScopeContentLabel, getScopeUiLabel,
} from '../../core/i18n.ts'

function WidthControl({ state, onApply }: Pick<EnhancerSurfaceProps, 'state' | 'onApply'>): React.ReactElement {
  const [chosen, setChosen] = React.useState(readChatWidth)
  const [limit] = React.useState(() => stepperLimit(chosen))
  const measured = document.querySelector<HTMLElement>('[data-chat-flow]')?.offsetWidth
  const fallback = Math.min(limit, Math.max(CHAT_WIDTH_MIN, measured || state.width))
  const auto = isZh() ? '自动' : 'Auto'
  return React.createElement('div', { className: 'enhc-width-choice' },
    React.createElement('button', {
      type: 'button', disabled: chosen === null, 'aria-pressed': chosen === null,
      'aria-label': isZh() ? '恢复自动宽度' : 'Restore automatic width',
      onClick: () => { writeChatWidth(null); setChosen(null); onApply({}) },
    }, auto),
    React.createElement(StepperControl, {
      min: CHAT_WIDTH_MIN, max: limit, step: 4,
      value: chosen ?? fallback, unit: 'px',
      onChange: (width) => { setChosen(width); onApply({ width }) },
    }))
}

export type GeneralGroup = 'general' | 'display' | 'interaction'

/**
 * Render only the groups requested by this extension point.
 * @param props.groups - General also hosts any unavailable groups.
 * @param props.state - the shared enhancer state.
 * @param props.onApply - patch applier (mutates shared state + re-applies CSS).
 * @param props.presets - font preset table handed to the selector.
 * @returns the column of rows.
 */
export function SettingsGeneralRow({ state, onApply, presets, groups }: EnhancerSurfaceProps & {
  groups: GeneralGroup[]
}): React.ReactElement {
  const rows: React.ReactElement[] = []
  if (groups.includes('display')) rows.push(
    React.createElement(SettingsRow, {
      key: 'width',
      title: getRowWidthTitle(),
      desc: getRowWidthDesc(),
      control: React.createElement(WidthControl, { state, onApply }),
    }),
    React.createElement(SettingsRow, {
      key: 'history',
      title: isZh() ? '长对话按需绘制' : 'Defer offscreen history',
      desc: isZh() ? '让浏览器暂缓绘制远处的历史消息，滚动到附近时恢复。'
        : 'Let the browser defer distant messages until they approach the visible area.',
      control: React.createElement(SwitchControl, {
        ariaLabel: isZh() ? '长对话按需绘制' : 'Defer offscreen history',
        checked: state.deferHistory,
        onChange: (v) => { onApply({ deferHistory:v }) },
      }),
    }),
  )
  if (groups.includes('general')) rows.push(
    React.createElement(SettingsRow, {
      key: 'sidebar',
      title: getRowSidebarSizeTitle(),
      desc: getRowSidebarSizeDesc(),
      control: React.createElement(StepperControl, {
        min: 12, max: 20, step: 1, value: state.sidebarSize, unit: 'px',
        onChange: (v) => { onApply({ sidebarSize: v }) },
      }),
    }),
    React.createElement(SettingsRow, {
      key: 'font-family',
      title: getRowFontTitle(),
      desc: getRowFontDesc(),
      control: React.createElement(FontSelector, {
        value: state.fontId,
        presets,
        onChange: (v) => { onApply({ fontId: v }) },
      }),
    }),
    React.createElement(SettingsRow, {
      key: 'font-scope',
      title: getScopeTitle(),
      desc: getScopeDesc(),
      control: React.createElement(SelectControl<FontScope>, {
        options: [
          { id: 'content', label: getScopeContentLabel() },
          { id: 'ui', label: getScopeUiLabel() },
        ],
        value: state.fontScope,
        onChange: (v) => { onApply({ fontScope: v }) },
        ariaLabel: getScopeTitle(),
      }),
    }),
  )
  if (groups.includes('interaction')) rows.push(
    React.createElement(SettingsRow, {
      key: 'surface-motion',
      title: isZh() ? '菜单与窗口动效' : 'Menu and dialog motion',
      desc: isZh() ? '让菜单和窗口平滑开合，选中背景随设置项移动。遵循系统的减少动态效果偏好。'
        : 'Animate menus, dialogs and the settings selection. Respects reduced motion.',
      control: React.createElement(SwitchControl, {
        ariaLabel: isZh() ? '菜单与窗口动效' : 'Menu and dialog motion',
        checked: state.surfaceMotion,
        onChange: (v) => { onApply({ surfaceMotion: v }) },
      }),
    }),
    React.createElement(SettingsRow, {
      key: 'panel-glide',
      title: getRowPanelGlideTitle(),
      desc: getRowPanelGlideDesc(),
      control: React.createElement(SwitchControl, {
        ariaLabel: getRowPanelGlideTitle(),
        checked: state.panelGlide,
        onChange: (v) => { onApply({ panelGlide: v }) },
      }),
    }),
  )
  return React.createElement('div', { style: { display: 'flex', flexDirection: 'column' } }, rows)
}
