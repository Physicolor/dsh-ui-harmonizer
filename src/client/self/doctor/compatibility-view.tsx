import * as React from 'react'
import { isZh } from '../../core/i18n.ts'
import { minimumLevel, modes, permits, type Compatibility, type Choice, type Metric, type Mode, type Part } from '../../core/harmony/compatibility.ts'
import { SelectControl } from '../../harness/controls/select-control.tsx'

const labels: Record<Choice, [string, string]> = {
  native: ['保留原样', 'Original'],
  standard: ['标准', 'Standard'],
  enhanced: ['增强', 'Enhanced'],
  inherit: ['跟随默认', 'Use default'],
}
export const names: Record<Part, [string, string]> = {
  stage: ['中栏', 'Page'], tile: ['信息卡片', 'Dashboard cards'],
  compact: ['小型卡片', 'Compact cards'],
  grid: ['卡片组', 'Card grid'], trigger: ['输入栏按钮', 'Composer controls'],
  title: ['页标题', 'Title'], intro: ['简介', 'Introduction'], injected: ['补全标题', 'Added title'],
  decoration: ['标题装饰', 'Title decoration'], card: ['卡片', 'Cards'], row: ['设置行', 'Rows'],
  label: ['标签', 'Labels'], description: ['行说明', 'Descriptions'], icon: ['图标', 'Icons'], action: ['操作按钮', 'Actions'],
}
const metrics: Record<Metric, [string, string]> = {
  backgroundColor: ['背景色', 'Background'], height: ['高度', 'Height'], columnGap: ['间距', 'Gap'],
  fontSize: ['字号', 'Font size'], lineHeight: ['行高', 'Line height'], fontWeight: ['字重', 'Weight'],
  borderTopLeftRadius: ['圆角', 'Corner radius'], paddingInlineStart: ['横向内边距', 'Side padding'],
  paddingBlockStart: ['纵向内边距', 'Vertical padding'], color: ['文字颜色', 'Text color'],
}


function Example({ active, lang }: { active: Mode, lang: number }): React.ReactElement {
  const t = (zh: string, en: string) => lang === 0 ? zh : en
  return <details className="enhc-examples">
    <summary>{t('对比三档效果', 'Compare levels')}</summary>
    <div className="enhc-trio">
      {modes.map(level => <div key={level} data-current={active === level}>
        <div className="enhc-mini" aria-hidden="true" data-enhc-surface={permits(level,'stage') ? 'stage' : undefined}>
          <div data-enhc-surface={permits(level,'grid') ? 'grid' : undefined}>
            {[0,1].map(i => <span key={i} data-enhc-surface={permits(level,'compact') ? 'compact' : undefined}>
              <i/><b/></span>)}
          </div>
        </div>
        <strong>{labels[level][lang]}</strong>
        <p>{level === 'native' ? t('沿用插件外观', 'Plugin styles') : level === 'standard'
          ? t('对齐页面底色', 'Match the page') : t('再对齐卡片与间距', 'Also align cards and gaps')}</p>
      </div>)}
    </div>
    <p>{t('中栏卡片示意。输入栏按钮在标准档已对齐，增强档不会再放大。', 'Illustrative card layout. Composer buttons are already aligned in Standard and stay the same in Enhanced.')}</p>
  </details>
}

export function CompatibilityView({ config, children }: { config: Compatibility, children?: React.ReactNode }): React.ReactElement {
  const [, refresh] = React.useReducer((n: number) => n + 1, 0)
  React.useEffect(() => config.subscribe(refresh), [config])
  React.useEffect(() => config.watchOwners(refresh), [config])
  const lang = isZh() ? 0 : 1
  const t = (zh: string, en: string): string => lang === 0 ? zh : en
  const rows = config.rows()
  const select = (id: string | null, label: string, current: Choice): React.ReactElement => {
    const levels: Choice[] = id === null ? [...modes] : ['inherit', ...modes]
    return React.createElement(SelectControl<Choice>, {
      options: levels.map(key => ({ id: key, label: labels[key][lang] })),
      value: current, ariaLabel: label, onChange: next => config.choose(id, next),
    })
  }
  const main = t('默认协调程度', 'Default compatibility')
  return <section className="enhc-preferences" aria-label={main}>
    <div className="enhc-preference-group">
      <div className="enhc-preference">
        <div><strong>{main}</strong><p>{config.defaultMode === 'native'
          ? t('保留插件原有外观。全局字体和窗口布局单独设置。', 'Keep plugin styles. Global fonts and window layout are separate.')
          : config.defaultMode === 'standard'
            ? t('对齐中栏底色、输入栏按钮和设置文字，保留插件内部排版。', 'Match page backgrounds, composer controls and settings text. Keep the internal layout.')
            : t('在标准基础上，统一成组卡片的圆角和间距、设置行的留白，收起重复装饰。', 'Also align card corners, gaps and settings rows, and hide redundant decoration.')}</p></div>
        {select(null, main, config.defaultMode)}
      </div>
      <Example active={config.defaultMode} lang={lang}/>
    </div>
    {!config.saved && <p role="status">{t('浏览器未能保存。这次选择仅在当前页面生效。', 'Could not save this change. It applies to this page only.')}</p>}
    {children}
    <h3>{t('按插件选择', 'Plugin overrides')}</h3>
    <p>{t('跟随默认的插件目前使用「','Plugins using the default currently follow ')}{labels[config.defaultMode][lang]}{t('」。未采样时，请先打开对应页面。','. Visit a plugin page to sample its styles.')}</p>
    {rows.length === 0 ? <p>{t('尚未识别到社区插件。', 'No community plugins detected yet.')}</p> :
      <div className="enhc-preference-group">{rows.map(({ id, label, choice, inspection, defaultIcon }) => {
        const current = config.effective(id)
        const seen = inspection?.parts ?? []
        const covered = seen.filter(part=>permits(current,part))
        const more = seen.some(part=>minimumLevel(part)==='enhanced')
        return <div key={id} className="enhc-preference" data-enhc-owner={id}>
          <div>
            <strong>{label}</strong>
            {label !== id && <p>{id}</p>}
            {defaultIcon && <p>{t('未登记专用的设置导航图标', 'No custom settings navigation icon registered')}</p>}
            <p>{!inspection ? t('本次尚未采样','Not sampled yet') : !seen.length
              ? t('未找到可安全调整的部件','No safe matches') : current === 'native'
              ? t('已保留原样','Original styles retained') : covered.length
              ? t('协调范围 · ','In scope · ') + covered.map(part=>names[part][lang]).join(t('、',', '))
              : t('当前档位保留原样','Unchanged at this level')}
              {inspection?.missingIntro && t(' · 缺少页面简介', ' · No introduction found')}
            </p>
            {current === 'enhanced' && seen.length > 0 && !more && <p>{t('与标准档相同，没有额外调整。','Same as Standard for these parts.')}</p>}
            {inspection && inspection.differences.length > 0 && <details className="enhc-differences">
              <summary>{t('查看样式差异', 'Compare styles')} · {inspection.differences.length}</summary>
              <p>{t('首次采样 → 参考样式。标注的是生效所需的最低档位。','Original sample → reference. Each line shows the minimum level.')}</p>
              <ul>{inspection.differences.map(d => <li key={d.part + d.metric}>
                {names[d.part][lang]} {metrics[d.metric][lang]}　{d.before} → {d.target} · {labels[minimumLevel(d.part)][lang]}
              </li>)}</ul>
            </details>}
          </div>
          {select(id, label + t('的协调程度', ' compatibility'), choice)}
        </div>
      })}</div>}
  </section>
}
