---
outline: deep
---

<script setup>
if (!import.meta.env.SSR) {
  import('./collapse/collapse.js').then((module) => {
    // use code
  })
}

import CollapseBase from "./collapse/CollapseBase.vue";
import CollapseAccordion from "./collapse/CollapseAccordion.vue";
import CollapseExtra from "./collapse/CollapseExtra.vue";
</script>

# Collapse 折叠面板

可以将较多或较复杂的内容进行分组，分组内容区可以折叠展开或隐藏。

## CSS样式

全部`collapse`样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./collapse/collapse.css#collapse-all [collapse.css]
<<< ./collapse/collapse.js [collapse.js]
:::

## 基础用法

可以同时展开多个面板，面板之间互不影响。

<CollapseBase />

::: details 查看代码
<<< ./collapse/CollapseBase.vue#collapse-Base{html}
:::

## 手风琴折叠面板

手风琴模式下，一次只能展开一个面板。

<CollapseAccordion />

::: details 查看代码
<<< ./collapse/CollapseAccordion.vue#collapse-Accordion{html}
:::

## 带插槽的折叠面板

可以在折叠面板标题右侧自定义额外内容，如添加链接等。

<CollapseExtra />

::: details 查看代码
<<< ./collapse/CollapseExtra.vue#collapse-Extra{html}
:::
