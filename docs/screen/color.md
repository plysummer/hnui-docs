# Color 颜色定义

<script setup>
import ThemeColors from './color/ThemeColors.vue'
import GradientColors from './color/GradientColors.vue'
import LevelColors from './color/LevelColors.vue'
import BackgroundColors from './color/BackgroundColors.vue'
</script>

数据大屏颜色定义规范。所有颜色变量已定义在 `vars.css` 和 `vars.js` 中。

## CSS样式

全部 `color` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./color/color.css#color-all [color.css]
:::

## 主题色、辅助色、文字颜色和告警颜色

定义了品牌主色、三种辅助色、两种文字颜色和四种告警颜色。

<ThemeColors />

::: details 查看代码
::: code-group
<<< ./color/ThemeColors.vue#theme-colors-primary{html} [主题色]
<<< ./color/ThemeColors.vue#theme-colors-auxiliary{html} [辅助色]
<<< ./color/ThemeColors.vue#theme-colors-text{html} [文字颜色]
<<< ./color/ThemeColors.vue#theme-colors-alert{html} [告警颜色]
:::

## 渐变色

8 种预定义渐变色，适用于各类数据可视化场景。

<GradientColors />

::: details 查看代码
::: code-group
<<< ./color/GradientColors.vue#gradient-colors{html} [模板]
:::

## 品牌梯度色与文字梯度色

品牌梯度色和文字梯度色各提供 5 个层级，用于不同强调程度的视觉表达。
1-3中梯度颜色追求对比度可以跳格用色。
<LevelColors />

::: details 查看代码
::: code-group
<<< ./color/LevelColors.vue#level-colors-brand{html} [品牌梯度色]
<<< ./color/LevelColors.vue#level-colors-text{html} [文字梯度色]
:::

## 背景色

径向渐变背景色，从中心到边缘逐渐变暗，营造沉浸式大屏视觉效果。

<BackgroundColors />

::: details 查看代码
::: code-group
<<< ./color/BackgroundColors.vue#background-colors{html} [模板]
:::
