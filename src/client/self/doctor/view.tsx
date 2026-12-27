/**
 * Harmony Doctor — the settings page.
 *
 * Layer: self (this plugin's own page inside `settings.section`). It runs the
 * audit engine on demand and renders the result inline, with a Markdown export
 * for a README table or an upstream issue. The audit ledger and plugin
 * preferences are separate. Both live locally with no model calls.
 */

import * as React from 'react'
import { reportToMarkdown, resetLedger, runDoctor, type DoctorReport } from './engine.ts'
import type { HarmonyService } from '../../core/harmony/contract.ts'
import { SettingsPageHeader } from '../../harness/settings-header/recipe.tsx'
import { currentView } from './view-context.ts'
import * as Primitives from '@deepseek-ai/dsh-client-ui-primitives'
import { RowList } from './parts.tsx'
import { CompatibilityView, names } from './compatibility-view.tsx'
import { permits, type Compatibility, type Mode, type Part } from '../../core/harmony/compatibility.ts'
import {
  isZh, getDoctorTitle, getDoctorDesc, getDoctorRunLabel, getDoctorExportLabel,
  getDoctorResetLabel, getDoctorMatchCount, getDoctorGlassLabel, getDoctorSolidLabel,
} from '../../core/i18n.ts'

/** Props handed to the page by the slot registration. */
export interface DoctorViewProps {
  service: HarmonyService
  compatibility: Compatibility
}

/**
 * The audit page: a run/export/reset bar over the last report.
 * @param props.service - the harmony service the engine audits against.
 * @returns the page element.
 */
export function DoctorView({ service, compatibility }: DoctorViewProps): React.ReactElement {
  const zh = isZh()
  const t = (cn: string, en: string) => zh ? cn : en
  type Sample = { id: string, mode: Mode, parts: Part[] }
  const [report, setReport] = React.useState<(DoctorReport & { samples: Sample[] }) | null>(null)

  const run = (): void => {
    // `runDoctor` returns synchronously, so there is no in-flight state to
    // render: no busy flag, no disabled button, no interim label.
    const samples = compatibility.rows().flatMap(row => {
      if (!row.inspection) return []
      return [{ id: row.id, mode: compatibility.effective(row.id), parts: row.inspection.parts }]
    })
    setReport({ ...runDoctor({ view: currentView(), service }), samples })
  }

  const exportMd = (): void => {
    if (report === null) return
    // Only module ids and roles. No page content or user-facing labels.
    const text = reportToMarkdown(report) + '\n\n## Sampled plugin parts\n' +
      report.samples.map(row => '- ' + row.id + ' (' + row.mode + ') · ' + row.parts.join(', ')).join('\n')
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `harmony-doctor-${report.view}-${Date.now()}.md`
    // Firefox/Safari only act on a synthetic click while the anchor is in the
    // document, and revoking the object URL in the same task can truncate the
    // download to 0 bytes — so append first, clean up on the next frame.
    document.body.append(anchor)
    anchor.click()
    requestAnimationFrame(() => {
      anchor.remove()
      URL.revokeObjectURL(url)
    })
  }

  const reset = (): void => {
    resetLedger()
    setReport(null)
  }


  const risks = report?.conflicts.filter(r => r.verdict === 'someone-else-wins') ?? []
  const unchanged = report?.conflicts.filter(r => r.verdict === 'redundant') ?? []
  const multiple = (report?.rules.viewsSeen.length ?? 0) > 1
  const details = report ? [
    { title: t('可能被覆盖的样式', 'Possible overrides'), rows: risks.map(r=>({ left:r.target, right:r.property + ' · ' + r.ours + ' → ' + r.winner })) },
    { title: t('本次采样的插件与范围', 'Sampled plugins and scope'), rows: report.samples.map(row=>{
      const scope = row.parts.filter(part=>permits(row.mode,part))
      return { left: row.id, right: row.mode === 'native' ? t('保留原样','Original') :
        scope.map(part=>names[part][zh?0:1]).join(zh?'、':', ') || t('暂无适用调整','No eligible parts') }
    }) },
    { title: t('开关样式后数值相同', 'Unchanged properties'), rows: unchanged.map(r=>({ left:r.target, right:r.property + ' · ' + r.winner })) },
    { title: multiple ? t('在 ' + report.rules.viewsSeen.length + ' 个视图中都未命中', 'Unseen across ' + report.rules.viewsSeen.length + ' views') :
        t('当前页面未命中的规则', 'Unmatched on this page'),
      rows: (multiple ? report.rules.deadInEveryView : report.rules.deadRowsInThisView).map(r=>({ left:r.selector, right:r.media || 'CSS' })) },
    { title: t('其他插件相关规则', 'Cross-plugin rules'), rows: report.couplings.map(r=>({ left:r.selector, right:r.plugin + ' · ' + getDoctorMatchCount(r.matches) })) },
    { title: t('插槽与界面区域', 'Slots and surfaces'), rows: report.surfaces.map(r=>({ left:r.name, right:[r.kind, r.detail, r.count > 1 ? '×' + r.count : ''].filter(Boolean).join(' · ') })) },
  ] : []
  return <div className="enhc-doctor">
    <SettingsPageHeader title={getDoctorTitle()} intro={getDoctorDesc()}/>
    <CompatibilityView config={compatibility}>
      <h3>{t('兼容性检查','Compatibility check')}</h3>
      <section className="enhc-panel enhc-check">
        <div className="enhc-line">
          <div className="enhc-summary" role="status">
            <span className="enhc-sign" data-tone={!report?'info':risks.length?'warn':'ok'} aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.65" fill="none" strokeLinecap="round" strokeLinejoin="round">
                {!report ? <><circle cx="8.5" cy="8.5" r="5.75"/><path d="m13 13 4.25 4.25"/></> :
                  <><circle cx="10" cy="10" r="7.5"/><path d={risks.length?'M10 6v5m0 3v.2':'M6.6 10.1l2.2 2.3 4.8-5'}/></>}
              </svg>
            </span>
            <div><strong>{!report?t('检查当前页面','Check this page'):risks.length
              ?t('有 '+risks.length+' 处样式需要复核',risks.length+' styles to review')
              :t('当前页面未发现明显冲突','No obvious conflicts on this page')}</strong>
              <p>{!report?t('检查样式覆盖和插件占用的区域。仅在本机运行。','Inspect styles and occupied areas locally.')
                : t('设置页 · ','Settings · ') + new Date(report.at).toLocaleTimeString(zh?'zh-CN':'en',{hour:'2-digit',minute:'2-digit'}) +
                  ' · ' + (report.material.glassAware?getDoctorGlassLabel():getDoctorSolidLabel())}</p></div>
          </div>
          <Action primary={!report} onClick={run}>{getDoctorRunLabel()}</Action>
        </div>
        {report && <>
          <div className="enhc-counts">
            {[[t('当前命中规则','Matched rules'),report.rules.matchedInThisView + ' / ' + report.rules.totalSelectors],
              [t('已采样插件','Plugins sampled'),report.samples.length],
              [t('需复核','To review'),risks.length]].map(([key,value])=><div key={key}><strong>{value}</strong><p>{key}</p></div>)}
          </div>
          <p className="enhc-hint">{risks.length
            ?t('展开复核项，找到对应区域。可将相关插件切到「保留原样」再对照。','Review the affected areas. Switch a plugin to Original to compare.')
            :t('当前只统计可查询的样式。未命中的规则也可能属于其他页面，可展开查看具体范围。','Only queryable selectors are counted. Unmatched rules may belong to other pages.')}</p>
          <div className="enhc-check-details">
            {details.map(({title,rows},i)=><details key={title} open={i===0&&rows.length>0}>
              <summary><span>{title}</span><span>{rows.length}</span></summary>
              <RowList title={title} rows={rows} empty={t('没有记录','No entries')}/>
            </details>)}
          </div>
          <div className="enhc-line enhc-actions">
            <Action onClick={exportMd}>{getDoctorExportLabel()}</Action>
            <button className="enhc-text-action" type="button" onClick={reset}>{getDoctorResetLabel()}</button>
          </div>
        </>}
      </section>
    </CompatibilityView>
    <DesignGuide/>
  </div>
}

function Action({primary,onClick,children}: {primary?:boolean, onClick:()=>void,children:React.ReactNode}):React.ReactElement {
  const Control = (Primitives as unknown as {Button?:React.ElementType}).Button
  if (Control) return <Control type="button" size="sm" variant={primary?'primary':'outline'} onClick={onClick}>{children}</Control>
  return <button type="button" className="enhc-fallback-button" onClick={onClick}>{children}</button>
}

function DesignGuide():React.ReactElement {
  const [copied, setCopied] = React.useState<'ready'|'ok'|'manual'>('ready')
  const t=(cn:string,en:string)=>isZh()?cn:en
  const command='/dsh-plugin-design'
  const prompt=command+' '+t('请先阅读相关设计指引，再为我的插件选择合适的插槽和原生控件，并说明如何验证。','Read the relevant guide, select suitable slots and native controls for my plugin, and explain how to verify them.')
  const copy=async () => {
    try { await navigator.clipboard.writeText(prompt); setCopied('ok') }
    catch { setCopied('manual') }
  }
  return <section className="enhc-resources">
    <h3>{t('插件开发','Plugin development')}</h3>
    <div className="enhc-panel">
      <div className="enhc-line">
        <div><strong>DSH Design Resources</strong>
          <p>{t('将指引复制到新会话，让 AI 按需查阅插槽、控件源码和验收清单。','Copy the prompt into a new chat to look up slots, component source and checks.')}</p></div>
        <Action onClick={copy}>{copied==='ok'?t('已复制','Copied'):t('复制给 AI','Copy prompt')}</Action>
      </div>
      {copied==='manual' && <textarea aria-label={t('手动复制指引','Copy prompt manually')} readOnly value={prompt} onFocus={e=>e.target.select()}/>}
      <details><summary>{t('使用方式与来源','Usage and source')}</summary>
        <p><code>{command}</code> · {t('在支持技能的宿主中随插件登记。只复制，不自动发送。旧版可直接读取包内的 design/SKILL.md。','Registered where supported. Nothing is sent automatically. Earlier hosts can read design/SKILL.md in the package.')}</p>
        <p><a href="https://github.com/Physicolor/dsh-design-resources/tree/ebea66e8d4bfe57413ac11ee9f2e14013debbcb0" target="_blank" rel="noopener noreferrer">Physicolor · ebea66e</a> · MIT · {t('随插件更新，卸载时移除登记。','Updated with the plugin and unregistered on removal.')}</p>
      </details>
    </div>
  </section>
}
