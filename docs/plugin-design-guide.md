# 在 DeepSeek Harness 里设计插件

根据功能意图，先向用户说明推荐位置、理由和会影响选择的条件。需求已明确时沿用现有决定。以下是社区建议，目标宿主的实际能力优先。

DeepSeek Harness community plugin design · desktop 0.3.0-rc.3

## 先看窗口与使用场景

社区兼容层的目标是“拥有通用的检测和兼容能力”。同类插件共享判断规则，具体插件只用作回归样例。先确认渲染器提供的插槽和归属，再根据区域、结构与相邻原生部件判断。没有可靠归属时保留原样。用户可以为单个插件选择“保留原样”，作者也可用 `data-enhc-native` 保护局部界面。

- 分档要能回答“切换了之后，哪一些示范组件会从原本可能不协调的效果修改为了符合整个界面统一语义的效果”。以部件作用范围区分调整权限。默认值只决定没有单独选择的插件使用哪一档。原样不协调该插件，标准对齐公共区域和设置文字，增强允许对内部信息卡组及设置行做进一步协调。页面不包含对应部件时，各档可能显示相同。以真实差异和退出恢复为验收依据。
- 中栏页面按宿主底色判断中性背景。增强档才处理有边界、成组排列的信息卡片。保留图表、状态色、主题、滚动和原有响应式分栏。
- 输入栏优先参考同一输入框的权限或模型控件，保留独立的图标按钮、状态条与浮层。禁止改写编辑器、用户输入和模型标签。形式相近的样例须覆盖未登记插件、不同宿主版本与退出恢复。

- 左栏上部放品牌、新会话和全局入口，中部是工作区和会话，底部有账户、设置与反馈。中栏上方分标题、视图切换与动作，下方是输入框。正文两侧可能有轮次导航、拖动把手或辅助卡片。右侧边栏独立开合。
- 阅读与输入优先。优先复用宿主的会话面板分区。摘要与组件上下叠放只占一次宽度。右栏打开后放得下就共存，放不下时暂时遮住辅助内容。被遮住的控件不能接收指针或键盘输入。收起后恢复原选择。桌宠避开发送、滚动和弹层。
- 先分清一次操作、会话状态、全局偏好和安装配置。再看用户是否需要持续对照正文、是否会离开当前会话。多入口共享同一份状态。下列扩展位置需在目标版本和配置中复核，有些属于可选模块。

## 让所有会话都使用同一种显示偏好

- 通用设置中的一行 · 一项可以单独改回的显示偏好，用户会从应用设置里找。按用途进入显示、交互或通知分组。
- 会话笔记示例 · 统一显示所有会话里笔记引用的行号。
- 优先核对 `settings.general.group.display.item` · list · root · dsh-client-ui-settings-general
- 避免 给一个开关新建一级设置页，或在两个地方保存互不相通的值。
- 验收 检查当前宿主有没有相应分组。旧版可用 settings.general.item。重新打开设置和值应一致。

## 管理一组经常调整的插件偏好

- 设置中的插件分区 · 内容跨会话生效，需要分组、预览或多项相关控制。导航显示插件名和单色图标，页面保留一个标题。
- 会话笔记示例 · 在同一页选择笔记目录、文件名格式和保存方式。
- 优先核对 `settings.section` · list · root · dsh-client-ui-settings-general
- 避免 把安装步骤、长篇文档和状态监控全塞进偏好页。
- 验收 用相同 id 关联 settings.section.icon。在没有图标入口的旧版沿用宿主回退。切换语言和重开后复核。

## 安装、启停或填写首次连接参数

- 插件列表与插件详情 · 这是管理插件本身的任务。优先使用宿主已有的插件详情及配置表单，安装前让人看懂图标、名称和用途。
- 会话笔记示例 · 首次启用会话笔记时，连接已有的笔记服务。
- 优先核对 `plugins.bundle.config` · keyed · root · dsh-client-ui-plugin-manager
- 避免 假设每个插件详情都支持任意控件，或要求用户为改一次连接地址进入会话。
- 验收 按包核对 plugins.bundle.config，按模块核对 plugins.row.config。无专用表单时确认详情是否已复用 settings.section。两处改动应一致。密钥不进简介、截图和日志。

## 只为这条消息改一次选项

- 输入卡附近的选项 · 选项只跟当前输入走。短暂的候选列表可用 conversation.input.overlay，让用户仍能看到光标和已有文字。
- 会话笔记示例 · 仅在下一条消息中附上所选笔记，发送后清除选择。
- 优先核对 `conversation.input.dock` · list · session · dsh-client-ui-conversation
- 避免 把本次选择静默保存为全局默认值。
- 验收 按 Esc 关闭后焦点回到编辑处，草稿、发送键和权限提示仍然可用。

## 确认一次操作，或短暂编辑一项内容

- 居中对话框 · 任务有明确的完成和取消动作，用户只需短暂离开当前操作。复用宿主对话框组件，按内容确定尺寸。
- 会话笔记示例 · 导出前确认笔记标题与保存路径，取消后回到原处。
- 避免 为了一个普通下拉选项打断整个窗口，或用多层模态窗口承载持续工作。
- 验收 初始焦点清楚，按 Esc 可以取消，关闭后焦点回到触发按钮。不要虚构独立窗口 API。

## 一边读对话一边检查文件或预览结果

- 右侧边栏 · 用户主动查看，需要持续操作或对照正文。右栏是独立轨道，开合会改变中栏可用宽度。
- 会话笔记示例 · 打开一份工作区笔记，逐段核对旁边的回答。
- 优先核对 `sidebar.right.pane.tab` · keyed · session · dsh-client-ui-sidebar-right
- 避免 把文件编辑器作为悬浮卡片覆盖输入区，或直接替换 rightbar。
- 验收 核对宿主的标签页注册服务与键。关闭右栏后仍可完成原任务，快速开关不使正文跳变。

## 余光查看会话进度或用量

- 会话摘要或中栏右侧留白 · 短摘要先考虑宿主会话面板。独立组件只能使用有余量的区域，先保护正文、输入和轮次导航。
- 会话笔记示例 · 在会话摘要下方显示已摘录的条数和上次保存时间。
- 优先核对 `conversation.session.panel.section` · list · session · dsh-client-ui-session-panel
- 避免 替换单占的 conversation.chat.aside，或把摘要和下面的组件宽度加两次。
- 验收 右栏打开后有余量就共存，不足时辅助内容让位。关上后恢复先前的选择，隐藏期间不能抢点击。

## 放置不影响任务的桌宠或浮动提示

- 避开交互区域的浮层 · 用角落作候选位置。避开轮次导航、滚动条、输入、发送、菜单和右栏，随窗口变化重新检查。
- 会话笔记示例 · 用可收起的小助手提示笔记已保存，空间不足时让它退场。
- 优先核对 `shell.overlay` · list · root · dsh-client-ui-layout
- 避免 把右下角当成固定私有位置，或为了抢占层级不断加大 z-index。
- 验收 非交互部分让指针穿透。弹窗优先，连续缩窄时移动、收起或隐藏，并保留重新打开的办法。

## 从同一段会话切换到轨迹或分析视图

- 会话视图页签 · 仍是同一份会话数据，查看时允许暂时替代正文。导航保留返回对话的路径。
- 会话笔记示例 · 按轮次浏览本次会话摘录，点引用可回到原消息。
- 优先核对 `conversation.view` · list · session · dsh-client-ui-conversation
- 避免 用会话页签承载一个与当前会话无关的全局工作台。
- 验收 切换后会话身份不变。返回时验证草稿、滚动位置和输入框。

## 独立管理大量记录或长时间编辑

- 左栏入口与中栏整页 · 内容跨会话、无需持续对照聊天，用户明确进入另一项工作。给中栏页面一个稳定的全局入口。
- 会话笔记示例 · 从左栏打开笔记库，跨工作区检索、编辑和归档笔记。
- 优先核对 `main` · keyed · root · dsh-client-ui-layout
- 避免 为了多放几个按钮占用整个中栏，或覆盖 main.conversation。
- 验收 检查 sidebar.panellist 入口和 main 的键是否一致，无会话时能进入，也能原路返回。

## 设计与验收

- 配置图标、名称、准确的中文和英文简介。描述动作与影响范围。设置页只保留一个页标题，说明缺失时不编造用途。使用宿主语义颜色与同类控件的字重、间距和圆角。保留状态、品牌、帮助、模型标识和无障碍名称。
- 复用已有动效。检查菜单与对话框的进出、快速反向、Esc、焦点恢复和减弱动态效果。侧栏拖动时随指针变化，避免正文与输入框各自补一次过渡。
- 兼容层仅处理能确认归属的界面，支持按插件保留原样。无需修改宿主或其他插件源码。uiHarmony 1.1 是可选服务，缺失时保留独立入口，不能假定侧边有可用空间。
- 回复时说明位置、理由、宿主版本和依据、冲突时的退让与恢复。分别列出已通过、失败和未验证的场景，区分示意与真实交互。

---

# Design a plugin for DeepSeek Harness

Start from the task. Explain placement, rationale and conditions that would change the recommendation. Respect decisions the author has already made. These community guidelines are subject to the target host’s actual capabilities.

DeepSeek Harness community plugin design · desktop 0.3.0-rc.3

## Start with the window and task

- Global entry points sit high in the left sidebar, workspaces and conversations in the middle, account and settings at the bottom. The center has a header with title, views and actions, the transcript and the composer. Leave room for turn navigation, grips and cards in its margins. The right sidebar is independent.
- Protect reading and composing first. Prefer a host session panel section. Stacked summary and widgets consume one width. Keep them usable beside an open sidebar when they fit. Otherwise cover auxiliary content temporarily and remove it from pointer and keyboard interaction. Restore prior choices on close. Floating companions must avoid send, scrolling and overlays.
- Distinguish a single action, session state, global preferences and installation configuration. Ask whether the transcript must remain visible and whether the task leaves the conversation. Share state across entry points. Check extension points in the target version and profile. Some modules are optional.

## Set a display preference for every session

- One row in General · Use the group people already visit for a reversible application-wide preference.
- Conversation Notes example · Show line numbers for quoted notes across every conversation.
- Check `settings.general.group.display.item` · list · root · dsh-client-ui-settings-general
- Avoid Adding a whole section for one switch or keeping two independent values.
- Verify Check group availability. Fall back to settings.general.item on older hosts. Reopen and verify the value.

## Manage related plugin preferences

- A section in Settings · Use a section for persistent preferences that need groups, previews or several related controls. Provide a navigation icon and one page title.
- Conversation Notes example · Choose a notes folder, a naming pattern and a save mode on one page.
- Check `settings.section` · list · root · dsh-client-ui-settings-general
- Avoid Mixing installation steps, documentation and monitoring with preferences.
- Verify Match the settings.section.icon id when available. Keep the host fallback on older builds. Switch language and reopen.

## Install, enable or configure a connection

- Plugin list and details · Manage the plugin itself here. Use the host detail page and configuration form when present. Provide a recognizable icon, name and purpose.
- Conversation Notes example · Connect an existing notes service when enabling Conversation Notes.
- Check `plugins.bundle.config` · keyed · root · dsh-client-ui-plugin-manager
- Avoid Assuming every detail view supports arbitrary controls or requiring a chat to change an endpoint.
- Verify Check plugins.bundle.config for a package and plugins.row.config for a row. With no dedicated form, check whether details reuse settings.section. Verify one shared value. Keep secrets out of descriptions and evidence.

## Adjust one outgoing message

- A control near the composer · Bind the choice to this draft. Put transient suggestions in conversation.input.overlay without covering the caret.
- Conversation Notes example · Attach one note to the next message and clear the selection after sending.
- Check `conversation.input.dock` · list · session · dsh-client-ui-conversation
- Avoid Silently turning a one-off choice into a global preference.
- Verify Escape returns focus to editing. Verify the draft, send action and permission prompt remain available.

## Confirm an action or briefly edit one value

- Centered dialog · Use a dialog when an action has a clear finish and cancellation and briefly needs attention. Size the host dialog to its content.
- Conversation Notes example · Confirm the title and destination before exporting a note. Cancel to return.
- Avoid Interrupting the whole window for a small choice or nesting dialogs for ongoing work.
- Verify Check initial focus, Escape and focus return. A visual dialog is not a separate operating-system window API.

## Inspect a file while reading the conversation

- Right sidebar · Use a separate track for detailed, interactive reference work that needs to remain beside the transcript.
- Conversation Notes example · Open a workspace note and compare it with the answer, paragraph by paragraph.
- Check `sidebar.right.pane.tab` · keyed · session · dsh-client-ui-sidebar-right
- Avoid Covering the composer with a floating editor or replacing rightbar.
- Verify Check tab registration and keys. Closing the sidebar must keep the original task usable, including after rapid toggles.

## Glance at progress or usage

- Session summary or right margin · Use the native panel for brief session information. Independent widgets use spare room after the transcript, composer and navigation.
- Conversation Notes example · Show the number of excerpts and the last save time below the session summary.
- Check `conversation.session.panel.section` · list · session · dsh-client-ui-session-panel
- Avoid Replacing conversation.chat.aside or summing vertically stacked widths twice.
- Verify Keep both if they fit. Otherwise yield to the opened sidebar. Restore prior choices and never capture clicks while covered.

## Place a companion or a floating hint

- A non-obstructive overlay · Treat corners as candidates. Recheck navigation, scrollbars, composer, menus and sidebar when the window changes.
- Conversation Notes example · Let a small, dismissible companion signal a saved note and yield when space runs out.
- Check `shell.overlay` · list · root · dsh-client-ui-layout
- Avoid Reserving a corner permanently or escalating z-index.
- Verify Pass pointer input through decoration. Yield to dialogs. Move or hide in a tight window and allow restoration.

## Switch to another view of this conversation

- A conversation tab · It is another representation of the same session. Readers can temporarily replace the transcript and return.
- Conversation Notes example · Browse excerpts from this session by turn and follow a reference back to its message.
- Check `conversation.view` · list · session · dsh-client-ui-conversation
- Avoid Using a conversation tab for a global workspace.
- Verify Keep the session identity. Verify draft, scroll position and composer when returning.

## Manage a collection or work independently

- Sidebar entry and full center stage · Use the center for an independent task with a stable global entry. It should work without an active session.
- Conversation Notes example · Open a notes library from the sidebar to search, edit and archive notes across workspaces.
- Check `main` · keyed · root · dsh-client-ui-layout
- Avoid Taking the whole center for a few buttons or replacing main.conversation.
- Verify Match the sidebar.panellist entry and main key. Test entry without a session and return to the previous view.

## Design and verification

- Supply an icon, display name and accurate Chinese and English descriptions describing actions and scope. Use one page heading. Never invent missing copy. Follow semantic tokens, typography, spacing and corners of peer components. Preserve status, branding, help, model labels and accessible names.
- Reuse existing motion. Verify entry, dismissal, rapid reversal, Escape, focus return and reduced motion. Follow the pointer during resize. Keep the transcript and composer on one transition.
- Scope compatibility to identifiable owners with individual opt-outs. Leave host and third-party code intact. uiHarmony 1.1 is optional. Keep a separate entry point if unavailable and never assume a margin is free.
- Report the chosen location, reason, host version and evidence, fallback and recovery. Separate passed, failed and untested cases. Distinguish diagrams from real interaction.
