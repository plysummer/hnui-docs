# Button/Tag 按钮/标签

<script setup>
import PrimaryButton from './tag/PrimaryButton.vue'
import TextButton from './tag/TextButton.vue'
import SecondaryButton from './tag/SecondaryButton.vue'
import TabsDemo from './tag/TabsDemo.vue'
</script>

数据大屏按钮与标签组件规范，采用纯 CSS 实现。

## CSS样式

全部 `tag` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./tag/tag.css#tag-all [tag.css]
:::

## 主按钮

主要操作按钮，具有明显的视觉强调。支持两种状态（已激活/未激活）和三种尺寸（24px/28px/32px）。

已激活状态具有发光效果，未激活状态为镂空样式。

<PrimaryButton />

::: details 查看代码
<<< ./tag/PrimaryButton.vue#tag-primary{vue} [主按钮]
:::

## 文字按钮

轻量级文字按钮，适用于次要操作或文本链接场景。支持三种尺寸（24px/28px/32px）。

<TextButton />

::: details 查看代码
<<< ./tag/TextButton.vue#tag-text{vue} [文字按钮]
:::

## 次按钮

次要操作按钮，视觉强调程度低于主按钮。支持两种状态（已激活/未激活）和三种尺寸（24px/28px/32px）。

<SecondaryButton />

::: details 查看代码
<<< ./tag/SecondaryButton.vue#tag-secondary{vue} [次按钮]
:::

## 标签页

用于内容区域的分组切换。支持选中、可选、不可选三种状态。

<TabsDemo />

::: details 查看代码
<<< ./tag/TabsDemo.vue#tag-tabs{vue} [标签页]
:::
