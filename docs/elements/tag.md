---
outline: deep
---

<script setup>
import TagBase from './tag/TagBase.vue'
import TagIcon from './tag/TagIcon.vue'
import TagClosable from './tag/TagClosable.vue'
import TagCheckable from './tag/TagCheckable.vue'
import TagSize from './tag/TagSize.vue'
import TagVariant from './tag/TagVariant.vue'
</script>

# Tag 标签

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::

## CSS样式

全部`tag`样式代码：

::: details  查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./tag/tag.css#tag-all [tag.css]
:::

## 基础标签

<TagBase></TagBase>

<<< ./tag/TagBase.vue#tag-Base{html} [Base]

## 图标标签

<TagIcon></TagIcon>

<<< ./tag/TagIcon.vue#tag-Icon{html} [Icon]

## 可删除或添加标签

<TagClosable></TagClosable>

<<< ./tag/TagClosable.vue#tag-Closable{html} [Closable]

## 可选标签

<TagCheckable></TagCheckable>

<<< ./tag/TagCheckable.vue#tag-Checkable{html} [Checkable]

## 标签尺寸

<TagSize></TagSize>

<<< ./tag/TagSize.vue#tag-Size{html} [Size]

## 不同主题

<TagVariant></TagVariant>

::: code-group
<<< ./tag/TagVariant.vue#tag-Variant-dark{html} [Dark]
<<< ./tag/TagVariant.vue#tag-Variant-light{html} [Light]
<<< ./tag/TagVariant.vue#tag-Variant-outline{html} [Outline]
<<< ./tag/TagVariant.vue#tag-Variant-light-outline{html} [Light-Outline]
:::
