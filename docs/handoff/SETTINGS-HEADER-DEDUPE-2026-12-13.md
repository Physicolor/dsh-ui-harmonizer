# SETTINGS-HEADER-DEDUPE-2026-12-13 — 设置 → 通用设置 出现两个「通用设置」标题

车主截图（2026-12-13，DSH 0.3.0-rc.1）：页面顶部一行「通用设置」，下面「常规」分组的
第一张卡片里又出现一次「通用设置」和它的描述。旧构建（0.9.6 及更早）没有这个现象。

## 根因（live panel 实测）

- 0.3.0-rc.1 的通用设置页自带页头：`h2.RmVo8q_title`，位于 `[data-slot='settings.section']`
  顶部、第一张卡片之外，y=212（1760x1100 视口）。
- 本插件从 0.9.0 起在 `settings.general.item` 注册 `GeneralHeader`（order -100），用途是给
  「官方页没有页头」的版本补齐标题+描述。0.3 有了自己的标题后，这份注入落进第一张
  `RmVo8q_card` 内部（`h2.enhc-page-title`，y=297），同一页因此出现两行同样的标题。
- 规范器不参与：`reconciler.findIntro` 会跳过卡片内的描述，通用设置页没有可规范化的
  intro，注入的页头也不归它管——所以只改规范器解决不了。

## 修法

- `harness/settings-header/classes.ts` 新增 `HEADER_MARK_ATTR = 'data-enhc-page-header'`；
  `SettingsPageHeader` 给它的 `h2`/`p` 两个节点都带上该属性。为什么不用类名判断：
  规范器会把**官方**标题也打上 `enhc-page-title`，类名无法回答「这个标题是不是我们渲染的」。
- `self/settings/general-header.tsx`：`useLayoutEffect` 里查当前 `settings.section`，只要存在
  一个**不带该标记**、文本与当前标题相同的 `h1–h6`，就 `return null`。layout effect 的同步
  重渲染发生在 paint 之前，不会先闪一下重复标题再消失。
- 没有官方标题的旧版本（0.1 / 0.2）行为不变：查不到 → 照旧渲染注入的页头。
- 不改规范器、不移动官方节点、不新增包裹层（React 树保持原样）。

## 验收

- 构建：在 `.tmp-build`（同一份 `tsdown.config.ts` + `tsconfig.json`，`node_modules` 走
  junction）里跑 tsdown + tsc，均通过；仓库 `lib/` 未被改写（宿主仍在运行）。
- `scripts/verify/settings-header.cjs`：用 `--bundle <新 client.js>` 把新包**只**替换到
  浏览器收到的合并插件响应里，不写 `lib/`、不重启宿主：
  - 新包 **22/22** 通过：通用设置只有一个 H2（y=212）、卡片第一行是「语言」、其余
    模型 / Agent 预设 / 远程连接 / 组件 / UI 兼容性 / 通知 各恰好一个规范标题、
    Doctor 页头带自身标记、离开再回来仍只有一个标题。
  - 对照组（不替换，用现网旧包）**16/22**，失败项正是「两个通用设置」和「卡片首行不是
    语言」，证明这项检查能抓住该 bug。
- 回退：`git revert` 本提交即可；改动只在两个渲染节点 + 一个判定。

## 部署

- 本次只改 `src/`。桌面端当前加载的仍是 2026-11-12 构建的 `lib/`，要在宿主关闭后
  `pnpm run build` 再重启才会生效（profile 是 junction，指向本仓库）。
- 重启后可去掉 `--bundle` 直接跑 `node scripts/verify/settings-header.cjs`，应 22/22。
