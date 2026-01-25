---
outline: deep
---

<script setup>
import TimelineBase from './timeline/TimelineBase.vue'
import TimelineCustom from './timeline/TimelineCustom.vue'
import TimelineTheme from './timeline/TimelineTheme.vue'
import TimelineHorizontal from './timeline/TimelineHorizontal.vue'
import TimelineAlign from './timeline/TimelineAlign.vue'
</script>

# Timeline 时间轴

用于时间轴展示

## CSS样式

全部 `timeline` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./timeline/timeline.css#timeline-all [timeline.css]
:::

## 基础用法

垂直方向的时间轴支持正序和倒序两种排列方式。

<TimelineBase />

::: details 查看代码
::: code-group
<<< ./timeline/TimelineBase.vue#timeline-Base-Normal{html} [正序排列]
<<< ./timeline/TimelineBase.vue#timeline-Base-Reverse{html} [倒序排列]
:::

## 自定义节点

可以通过自定义图标来个性化时间轴节点。

<TimelineCustom />

::: details 查看代码
<<< ./timeline/TimelineCustom.vue#timeline-Custom{html}
:::

## 不同主题节点

支持通过主题类名设置不同颜色的时间轴节点，包括品牌色、成功、警告、危险、信息等。

<TimelineTheme />

::: details 查看代码
<<< ./timeline/TimelineTheme.vue#timeline-Theme{html}
:::

## 水平方向的时间轴

时间轴可以水平方向展示。

<TimelineHorizontal />

::: details 查看代码
<<< ./timeline/TimelineHorizontal.vue#timeline-Horizontal{html}
:::

## 不同内容的对齐方式

水平时间轴支持内容交替显示在时间轴上方和下方。

<TimelineAlign />

::: details 查看代码
<<< ./timeline/TimelineAlign.vue#timeline-Align{html}
:::
