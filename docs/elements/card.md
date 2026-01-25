---
outline: deep
---

<script setup>
import CardHeaderDivider from './card/CardHeaderDivider.vue'
import CardHeaderCover from './card/CardHeaderCover.vue'
import CardHeaderSubtitle from './card/CardHeaderSubtitle.vue'
import CardFooter from './card/CardFooter.vue'
import CardHeaderFooter from './card/CardHeaderFooter.vue'
import CardSimple from './card/CardSimple.vue'
import CardStatus from './card/CardStatus.vue'
</script>

# Card 卡片

最基础的卡片容器,可承载文字、列表、图片、段落,常用于后台概览页面。

## CSS样式

全部 `card` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./card/card.css#card-all [card.css]
:::

## 带 Header 的卡片

### 带分割线

<CardHeaderDivider />

::: details 查看代码
::: code-group
<<< ./card/CardHeaderDivider.vue#card-HeaderDivider-Basic{html} [基础]
<<< ./card/CardHeaderDivider.vue#card-HeaderDivider-Cover{html} [带封面]
:::

### 带头像内容

<CardHeaderCover />

::: details 查看代码
<<< ./card/CardHeaderCover.vue#card-HeaderCover-Avatar{html}
:::

### 带副标题描述文案

<CardHeaderSubtitle />

::: details 查看代码
::: code-group
<<< ./card/CardHeaderSubtitle.vue#card-HeaderSubtitle-Compact{html} [紧凑版]
<<< ./card/CardHeaderSubtitle.vue#card-HeaderSubtitle-Wide{html} [宽版]
:::

## 带 Footer 的卡片

<CardFooter />

::: details 查看代码
::: code-group
<<< ./card/CardFooter.vue#card-Footer-Actions{html} [操作内容]
<<< ./card/CardFooter.vue#card-Footer-Info{html} [展示内容]
:::

## 带 Header 带 Footer 的卡片

<CardHeaderFooter />

::: details 查看代码
<<< ./card/CardHeaderFooter.vue#card-HeaderFooter-Avatar{html}
:::

## 极简卡片

<CardSimple />

::: details 查看代码
::: code-group
<<< ./card/CardSimple.vue#card-Simple-Bordered{html} [有边框]
<<< ./card/CardSimple.vue#card-Simple-Borderless{html} [无边框]
:::

## 状态

<CardStatus />

::: details 查看代码
::: code-group
<<< ./card/CardStatus.vue#card-Status-Normal{html} [normal]
<<< ./card/CardStatus.vue#card-Status-Hover{html} [hover]
:::
