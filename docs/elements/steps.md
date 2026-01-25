---
outline: deep
---

<script setup>
import StepsHorizontal from './steps/StepsHorizontal.vue'
import StepsHorizontalIcon from './steps/StepsHorizontalIcon.vue'
import StepsVertical from './steps/StepsVertical.vue'
import StepsVerticalIcon from './steps/StepsVerticalIcon.vue'
</script>

# Steps 步骤条

引导用户按照流程完成任务的导航条。用于将任务分解为若干步骤，清晰展示当前进度和状态。

## CSS 代码

全部 `steps` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./steps/steps.css#steps-all [steps.css]
:::

## 水平步骤条

### 基础用法

带序号的水平步骤条，展示三种状态：已完成（finish）、进行中（process）、等待中（wait）。

<StepsHorizontal />

::: details 查看代码
<<< ./steps/StepsHorizontal.vue#steps-Horizontal{3-42 html}
:::

### 自定义图标

可以使用自定义图标替代序号。

<StepsHorizontalIcon />

::: details 查看代码
<<< ./steps/StepsHorizontalIcon.vue#steps-HorizontalIcon{3-42 html}
:::

## 垂直步骤条

### 基础用法

带序号的垂直步骤条，适用于空间较窄的场景。

<StepsVertical />

::: details 查看代码
<<< ./steps/StepsVertical.vue#steps-Vertical{3-42 html}
:::

### 自定义图标

垂直步骤条也支持自定义图标。

<StepsVerticalIcon />

::: details 查看代码
<<< ./steps/StepsVerticalIcon.vue#steps-VerticalIcon{3-42 html}
:::
