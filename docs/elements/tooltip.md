---
outline: deep
---

<script setup>
import TooltipType from "./tooltip/TooltipType.vue";
import TooltipTheme from "./tooltip/TooltipTheme.vue";
import TooltipPosition from "./tooltip/TooltipPosition.vue";
</script>

# Tooltip 文字提示

用于文字提示的气泡框。

## CSS样式

全部 `tooltip` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./tooltip/tooltip.css#tooltip-all [tooltip.css]
<<< ./tooltip/tooltip.js [tooltip.js]
:::

## 类型

<TooltipType />

::: details 查看代码
::: code-group
<<< ./tooltip/TooltipType.vue#tooltip-type-arrow{html} [带箭头]
<<< ./tooltip/TooltipType.vue#tooltip-type-no-arrow{html} [不带箭头]
<<< ./tooltip/TooltipType.vue#tooltip-type-cursor{html} [跟随鼠标]
:::

## 主题

<TooltipTheme />

::: details 查看代码
::: code-group
<<< ./tooltip/TooltipTheme.vue#tooltip-theme-default{html} [默认]
<<< ./tooltip/TooltipTheme.vue#tooltip-theme-brand{html} [品牌色]
<<< ./tooltip/TooltipTheme.vue#tooltip-theme-success{html} [成功色]
<<< ./tooltip/TooltipTheme.vue#tooltip-theme-warning{html} [警告色]
<<< ./tooltip/TooltipTheme.vue#tooltip-theme-danger{html} [危险色]
<<< ./tooltip/TooltipTheme.vue#tooltip-theme-light{html} [亮色]
:::

## 文字提示位置

<TooltipPosition />

::: details 查看代码
::: code-group
<<< ./tooltip/TooltipPosition.vue#tooltip-position-top-left{html} [顶部-左]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-top{html} [顶部-中]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-top-right{html} [顶部-右]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-bottom-left{html} [底部-左]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-bottom{html} [底部-中]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-bottom-right{html} [底部-右]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-left-top{html} [左侧-上]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-left{html} [左侧-中]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-left-bottom{html} [左侧-下]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-right-top{html} [右侧-上]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-right{html} [右侧-中]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-right-bottom{html} [右侧-下]
<<< ./tooltip/TooltipPosition.vue#tooltip-position-cursor{html} [跟随鼠标]
:::
