---
outline: deep
---

<script setup>
import ButtonBase from './button/ButtonBase.vue'
import ButtonStatus from './button/ButtonStatus.vue'
import ButtonSize from './button/ButtonSize.vue'
import ButtonIcon from './button/ButtonIcon.vue'
import ButtonShape from './button/ButtonShape.vue'
</script>

# Button 按钮

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::

常用的操作按钮：

1. 次按钮：常规按钮，用于非主要动作。如果不确定选择哪种按钮，次按钮永远是最安全的选择。
2. 主按钮：突出“完成”、“推荐”类操作；一个按钮区最多使用一个主按钮。
3. 文字按钮：弱化的按钮，采用更轻量的按钮样式，可用于需大面积展示按钮场景，例如表格组件中的操作列。
4. 图标按钮：图标提供视觉线索，避免逐字阅读按钮文案，更高效地使用界面。
5. 在按钮中添加图标：用于对按钮含义补充解释，提高按钮识别效率。
6. <span style="color: red">宽度可更具实际情况调节。</span>

## CSS样式

全部`button`样式代码：

::: details  查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./button/button.css#button-all [button.css]
:::

## 基础按钮

css样式可以作用在`<button>`、`<a>`或`<div>`标签上，<span style="color: red">高40PX  左右间距24PX（左右间距可以调节）   </span>

<ButtonBase></ButtonBase>

<!-- ::: details  查看代码 -->
<!-- ::: code-group -->
<<< ./button/ButtonBase.vue#button-Base{html} [Base]

<!-- ::: -->

## 按钮状态

<ButtonStatus></ButtonStatus>

<!-- ::: details  查看代码 -->
::: code-group
<<< ./button/ButtonStatus.vue#button-Default{html} [Default]
<<< ./button/ButtonStatus.vue#button-Hover{html} [Hover]
<<< ./button/ButtonStatus.vue#button-Active{html} [Active]
<<< ./button/ButtonStatus.vue#button-Disabled{html} [Disabled]

:::

## 按钮尺寸

<ButtonSize></ButtonSize>

<!-- ::: details  查看代码 -->
::: code-group
<<< ./button/ButtonSize.vue#button-Size-Small{html} [Small]
<<< ./button/ButtonSize.vue#button-Size-Default{html} [Default]
<<< ./button/ButtonSize.vue#button-Size-Large{html} [Large]

:::

## 图标按钮

图标和文字都有的时候，需要用`<span>`标签把文字嵌套住，否则样式出现异常。

<ButtonIcon></ButtonIcon>

<!-- ::: details  查看代码 -->
<!-- ::: code-group -->
<<< ./button/ButtonIcon.vue#button-Icon{3-4,10-11,17-18 html}

<!-- ::: -->

## 按钮形状

<ButtonShape></ButtonShape>

<!-- ::: details  查看代码 -->
<!-- ::: code-group -->
<<< ./button/ButtonShape.vue#button-Shape{html}

<!-- ::: -->
