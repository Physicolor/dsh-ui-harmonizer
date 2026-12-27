# 示例 · 为当次输入提供提示

参考 [输入区扩展](guides/22-pattern-composer.md) 与 [Button 规格](components/controls/Button/SPEC.md)。把紧凑按钮放在 `conversation.input.left`，把提示与按钮一起卸载。保持编辑器、模型选择及发送控件独立。下例使用随包的 Button 源码和同目录 CSS Module，宿主已经提供同等控件时优先使用宿主导出。

```tsx
import * as React from 'react'
import { Button } from './components/controls/Button/index'

function Hint() {
  const [open, setOpen] = React.useState(false)
  return <div style={{display:'inline-flex', position:'relative'}}>
    <Button size="sm" aria-expanded={open}
      onClick={() => setOpen(!open)}
      onKeyDown={event => { if (event.key === 'Escape') setOpen(false) }}>
      输入提示
    </Button>
    {open && <span role="status" style={{
      position:'absolute', bottom:'100%', left:0, padding:'8px 12px',
      background:'var(--dsw-alias-bg-layer-2)', color:'var(--dsw-alias-label-primary)',
      border:'1px solid var(--dsw-alias-border-l2)', borderRadius:'var(--dsw-radius-md)',
      width:'max-content', maxWidth:'min(220px, 55vw)'
    }}>可用 @ 引用文件</span>}
  </div>
}

export const inject = ['slots']
export function apply(ctx) {
  ctx.slots.inject('conversation.input.left', () => ctx.slots.register({
    name:'conversation.input.left', id:'design-example-hint', order:20,
  }, Hint))
}
```

这是最小交互示例。正式浮层应使用目标宿主提供的定位和焦点管理能力。验证鼠标打开、Escape 关闭、键盘再打开及草稿原样保留。
