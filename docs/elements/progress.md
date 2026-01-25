---
outline: deep
---

<script setup>
import ProgressLinear from './progress/ProgressLinear.vue'
import ProgressLinearInner from './progress/ProgressLinearInner.vue'
import ProgressCircle from './progress/ProgressCircle.vue'
import ProgressCircleStatus from './progress/ProgressCircleStatus.vue'
import ProgressLinearStatus from './progress/ProgressLinearStatus.vue'
import ProgressLinearInnerStatus from './progress/ProgressLinearInnerStatus.vue'
</script>

<style>
@import url("./progress/progress.css");
</style>

# Progress 进度条

<!-- ::: danger *UI备注
此模块为须严格遵守设计规范的模块
::: -->

## CSS样式

全部 `progress` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./progress/progress.css#progress-all [progress.css]
:::

## 线性进度条

线性进度条用于展示操作进度，百分比文字显示在进度条右侧。

<ProgressLinear />

::: details 查看代码
<<< ./progress/ProgressLinear.vue#progress-linear{html}
:::

## 线性进度条（百分比内显）

进度条百分比可以显示在进度条内部。当进度 0-10% 时，数字位置出现在当前进度的右边区域。

<ProgressLinearInner />

::: details 查看代码
::: code-group
<<< ./progress/ProgressLinearInner.vue#progress-linear-inner-base{html}
<<< ./progress/ProgressLinearInner.vue#progress-linear-inner-low{html}
:::

## 环形进度条

环形进度条以圆形方式展示操作进度，百分比文字显示在中心。

<ProgressCircle />

::: details 查看代码
<<< ./progress/ProgressCircle.vue#progress-circle{html}
:::

## 进度条状态

### 环形进度条状态

环形进度条支持多种状态：进行中、完成、中断、错误。完成状态显示 ✓ 图标，中断状态显示 ! 图标，错误状态显示 ✕ 图标。

<ProgressCircleStatus />

::: details 查看代码
::: code-group
<<< ./progress/ProgressCircleStatus.vue#progress-circle-status-ing{html}[进行中]
<<< ./progress/ProgressCircleStatus.vue#progress-circle-status-finished{html}[已完成]
<<< ./progress/ProgressCircleStatus.vue#progress-circle-status-pause{html}[中断]
<<< ./progress/ProgressCircleStatus.vue#progress-circle-status-errror{html}[错误]
:::

### 线性进度条状态

线性进度条同样支持多种状态，完成、中断、错误状态会在进度条右侧显示对应的状态图标。

<ProgressLinearStatus />

::: details 查看代码
::: code-group
<<< ./progress/ProgressLinearStatus.vue#progress-linear-status-ing{html}[进行中]
<<< ./progress/ProgressLinearStatus.vue#progress-linear-status-finished{html}[已完成]
<<< ./progress/ProgressLinearStatus.vue#progress-linear-status-pause{html}[中断]
<<< ./progress/ProgressLinearStatus.vue#progress-linear-status-error{html}[错误]
:::

### 线形进度条（百分比内显）

内显百分比的线性进度条状态变体，完成、中断、错误状态会在右侧显示状态图标。

<ProgressLinearInnerStatus />

::: details 查看代码
::: code-group
<<< ./progress/ProgressLinearInnerStatus.vue#progress-linear-inner-status-ing{html}[进行中]
<<< ./progress/ProgressLinearInnerStatus.vue#progress-linear-inner-status-finished{html}[已完成]
<<< ./progress/ProgressLinearInnerStatus.vue#progress-linear-inner-status-pause{html}[中断]
<<< ./progress/ProgressLinearInnerStatus.vue#progress-linear-inner-status-error{html}[错误]
:::
