---
outline: deep
---

<script setup>

if (!import.meta.env.SSR) {
  import('./input/input.js').then((module) => {
    // use code
  })
}

import InputBase from './input/InputBase.vue'
import InputStatus from './input/InputStatus.vue'
import InputIcon from './input/InputIcon.vue'
import InputSize from './input/InputSize.vue'
</script>

# Input 输入框

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::
输入框的边框颜色、基础状态（默认、悬停、聚焦、禁用）都要遵守设计规范；但不同尺寸的输入框，可以自由用于不同的模块，默认以中等尺寸 `300px * 38px` 为基础输入框样式。

## CSS样式

全部`input`样式代码：

::: details  查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./input/input.css#input-all [input.css]
<<< ./input/input.js [input.js]
:::

## 基础输入框

<InputBase></InputBase>

<<< ./input/InputBase.vue#input-Base{html} [Base]

## 基础状态

<InputStatus></InputStatus>

::: code-group
<<< ./input/InputStatus.vue#input-StatusDefault{html} [Default]
<<< ./input/InputStatus.vue#input-StatusHover{html} [Hover]
<<< ./input/InputStatus.vue#input-StatusFocus{html} [Focus]
<<< ./input/InputStatus.vue#input-StatusDisabled{html} [Disabled]
:::

## 图标输入框

<InputIcon></InputIcon>

::: code-group
<<< ./input/InputIcon.vue#input-Icon{html} [Default]
<<< ./input/InputIcon.vue#input-Password{html} [Password]
<<< ./input/InputIcon.vue#input-Tip{html} [Tip]
:::

## 输入框尺寸

<InputSize/>

<<< ./input/InputSize.vue#input-Size{html} [Size]
