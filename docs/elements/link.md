---
outline: deep
---

<script setup>
import LinkBase from './link/LinkBase.vue'
import LinkStatus from './link/LinkStatus.vue'
import LinkLine from './link/LinkLine.vue'
import LinkSize from './link/LinkSize.vue'
import LinkIcon from './link/LinkIcon.vue'
</script>

# Link 链接

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::


## CSS样式

全部`link`样式代码：

::: details  查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./link/link.css#link-all [link.css]
:::

## 基础链接

css样式可以作用在`<a>`、`<span>`或`<div>`标签上

<LinkBase></LinkBase>

<!-- ::: details  查看代码 -->
<!-- ::: code-group -->
<<< ./link/LinkBase.vue#link-Base{html} [Base]

<!-- ::: -->


## 链接状态
<LinkStatus></LinkStatus>

<!-- ::: details  查看代码 -->
::: code-group
<<< ./link/LinkStatus.vue#link-Default{html} [Default]
<<< ./link/LinkStatus.vue#link-Hover{html} [Hover]
<<< ./link/LinkStatus.vue#link-Active{html} [Active]
<<< ./link/LinkStatus.vue#link-Disabled{html} [Disabled]

:::


## 链接线条样式
<LinkLine></LinkLine>

<!-- ::: details  查看代码 -->
::: code-group
<<< ./link/LinkLine.vue#link-Underline{html} [Underline]
<<< ./link/LinkLine.vue#link-Default{html} [Default]
<<< ./link/LinkLine.vue#link-ColorUnderline{html} [ColorUnderline]

:::

## 图标链接

使用图标时候，需要用`<span>`标签把文字嵌套住，否则样式出现异常。<br>
图标可以放前面也可以放后面，根据业务自行处理。

<LinkIcon></LinkIcon>

<!-- ::: details  查看代码 -->
<!-- ::: code-group -->
<<< ./link/LinkIcon.vue#link-Icon{3-4,10-11,18-19 html}

<!-- ::: -->


## 链接尺寸
<LinkSize></LinkSize>

<!-- ::: details  查看代码 -->
<!-- ::: code-group -->
<<< ./link/LinkSize.vue#link-Size{html}

<!-- ::: -->
