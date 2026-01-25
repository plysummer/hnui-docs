---
outline: deep
---

<script setup>
import SelectBase from './select/SelectBase.vue'
import SelectStatus from './select/SelectStatus.vue'
import SelectStatusActive from './select/SelectStatusActive.vue'
import SelectMultiple from './select/SelectMultiple.vue'
import SelectSize from './select/SelectSize.vue'
import SelectDivider from './select/SelectDivider.vue'
import SelectGroup from './select/SelectGroup.vue'
import SelectOptions from './select/SelectOptions.vue'
</script>

# Select 选择器

<!-- ::: danger *UI备注
此模块为须严格遵守设计规范的模块
::: -->

下拉选择器，用于从一组选项中选择一个或多个值。

## CSS样式

全部 `select` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./select/select.css#select-all [select.css]
:::

## 单选选择器

<p>默认高：32px 宽：260px</p>

<SelectBase></SelectBase>

::: details 查看代码
::: code-group
<<< ./select/SelectBase.vue#select-Base{html}
:::

## 选择器输入框状态

选择器的不同交互状态：Default（默认）、Hover（悬停）、Focus（聚焦）、Disabled（禁用）。

<br/>
<h4>未选择的状态:</h4>
<br/>

<SelectStatus></SelectStatus>

::: details 查看代码
::: code-group
<<< ./select/SelectStatus.vue#select-Status-Default{html} [Default]
<<< ./select/SelectStatus.vue#select-Status-Hover{html} [Hover]
<<< ./select/SelectStatus.vue#select-Status-Focus{html} [Focus]
<<< ./select/SelectStatus.vue#select-Status-Disabled{html} [Disabled]
:::

<br/>
<h4>已选择的状态:</h4>
<br/>

<SelectStatusActive></SelectStatusActive>
::: details 查看代码
::: code-group
<<< ./select/SelectStatusActive.vue#select-Status-Default{vue} [Default]
<<< ./select/SelectStatusActive.vue#select-Status-Hover{vue} [Hover]
<<< ./select/SelectStatusActive.vue#select-Status-Focus{vue} [Focus]
<<< ./select/SelectStatusActive.vue#select-Status-Disabled{vue} [Disabled]
:::

## 多选选择器

通过多选模式，可以同时选择多个选项，已选中的选项会以标签形式显示在输入框中。

<SelectMultiple></SelectMultiple>

::: details 查看代码
::: code-group
<<< ./select/SelectMultiple.vue#select-Multiple{vue}
:::

## 选择器大小

选择器提供三种尺寸：Small（24px）、Default（32px）、Large（40px）。

<SelectSize></SelectSize>

::: details 查看代码
::: code-group
<<< ./select/SelectSize.vue#select-Size-Small{vue} [Small]
<<< ./select/SelectSize.vue#select-Size-Default{vue} [Default]
<<< ./select/SelectSize.vue#select-Size-Large{vue} [Large]
:::

## 分割线选择器

在选项之间添加分割线，用于区分不同类型的选项。

<SelectDivider></SelectDivider>

::: details 查看代码
::: code-group
<<< ./select/SelectDivider.vue#select-Divider{vue}
:::

## 分组选择器

使用分组标题将选项进行分类展示，便于用户快速找到目标选项。

<SelectGroup></SelectGroup>

::: details 查看代码
::: code-group
<<< ./select/SelectGroup.vue#select-Group{vue}
:::

## 选择器选项状态

选择器选项不同交互状态：Default（默认）、Hover（悬停）、Selected（选中）、Disabled（禁用）。


<SelectOptions></SelectOptions>

::: details 查看代码
::: code-group
<<< ./select/SelectOptions.vue#select-Options-Default{html} [Default]
<<< ./select/SelectOptions.vue#select-Options-Hover{html} [Hover]
<<< ./select/SelectOptions.vue#select-Options-Selected{html} [Focus]
<<< ./select/SelectOptions.vue#select-Options-Disabled{html} [Disabled]
:::
