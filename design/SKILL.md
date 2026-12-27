---
name: dsh-plugin-design
description: 开发或检查 DeepSeek Harness 社区插件界面时，查找宿主插槽、组件、交互和验收要求。
---

# DSH 插件界面开发

先确认目标 DSH 版本、用户做的操作及相邻原生控件。以下文件均相对本技能目录，只读当前任务需要的条目。宿主声明和实际页面优先于旧版示例。

| 任务 | 先读 | 可复用材料 |
| --- | --- | --- |
| 设置项、设置分区 | guides/20-pattern-settings.md | components/controls/Switch/SPEC.md、index.tsx、switch.module.css |
| 当次输入的动作 | guides/22-pattern-composer.md | components/controls/Button/SPEC.md、index.tsx、button.module.css |
| 持续查看当前会话 | guides/21-pattern-sidebar-panel.md | guides/32-header-controls.md |
| 颜色、键盘和交付 | spec/30-tokens.md | spec/60-accessibility.md、spec/70-checklist.md |

优先复用宿主已导出的原生控件。需要本地实现时同时查阅相应目录下的组件代码和样式，保留许可。输入栏的文字按钮参考同一行的权限或模型选择器，不要把所有控件固定成 32px。不要改写编辑器、草稿和提供方标签。只扩展有明确归属的插槽，组件移除后应能恢复原布局。

给出所选插槽和依据。测试真实入口、浅深色、窄窗口、键盘访问、开关和卸载。注明已测版本、未验证项和所用资料的相对路径。

示例见 EXAMPLE.md。资料来自 Physicolor/dsh-design-resources 的 MIT 许可快照 ebea66e。来源与更新见 SOURCE.md。
