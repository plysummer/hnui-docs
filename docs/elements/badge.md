---
outline: deep
---

<script setup>
import BadgeDot from "./badge/BadgeDot.vue";
import BadgeNumber from "./badge/BadgeNumber.vue";
import BadgeCustom from "./badge/BadgeCustom.vue";
import BadgeShape from "./badge/BadgeShape.vue";
import BadgeSize from "./badge/BadgeSize.vue";
</script>

# Badge 徽标

## CSS样式

全部 `badge` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./badge/badge.css#badge-all [badge.css]
:::

## 红点样式徽标数

<BadgeDot />

::: details 查看代码
::: code-group
<<< ./badge/BadgeDot.vue#badge-dot-button{html} [按钮]
<<< ./badge/BadgeDot.vue#badge-dot-icon{html} [图标]
<<< ./badge/BadgeDot.vue#badge-dot-text{html} [文本]
<<< ./badge/BadgeDot.vue#badge-dot-setup{html} [设置图标]
:::

## 红点样式徽标数

<BadgeNumber />

::: details 查看代码
::: code-group
<<< ./badge/BadgeNumber.vue#badge-number-button{html} [数字2]
<<< ./badge/BadgeNumber.vue#badge-number-icon-99{html} [数字99]
<<< ./badge/BadgeNumber.vue#badge-number-icon-99plus{html} [数字99+]
:::

## 自定义徽标

<BadgeCustom />

::: details 查看代码
<<< ./badge/BadgeCustom.vue#badge-custom-new{html}
:::

## 徽标样式

<BadgeShape />

::: details 查看代码
::: code-group
<<< ./badge/BadgeShape.vue#badge-shape-circle{html} [圆形]
<<< ./badge/BadgeShape.vue#badge-shape-square{html} [方形]
:::

## 徽标大小

<BadgeSize />

::: details 查看代码
::: code-group
<<< ./badge/BadgeSize.vue#badge-size-default-circle{html} [默认-圆形]
<<< ./badge/BadgeSize.vue#badge-size-default-square{html} [默认-方形]
<<< ./badge/BadgeSize.vue#badge-size-small-circle{html} [小尺寸-圆形]
<<< ./badge/BadgeSize.vue#badge-size-small-square{html} [小尺寸-方形]
:::
