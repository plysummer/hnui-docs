---
outline: deep
---

<script setup>
import CascaderBase from './cascader/CascaderBase.vue'
import CascaderSize from './cascader/CascaderSize.vue'
import CascaderMultiple from './cascader/CascaderMultiple.vue'
import CascaderStatusUnfilled from './cascader/CascaderStatusUnfilled.vue'
import CascaderStatusFilled from './cascader/CascaderStatusFilled.vue'
import CascaderMenuStatus from './cascader/CascaderMenuStatus.vue'
import CascaderLevels from './cascader/CascaderLevels.vue'
</script>

# Cascader 级联选择器

<!-- ::: danger *UI备注
此模块为须严格遵守设计规范的模块
::: -->
## CSS样式

全部 `cascader` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./cascader/cascader.css#cascader-all [select.css]
:::

## 单选级联选择器
<CascaderBase></CascaderBase>

::: details 查看代码
::: code-group
<<< ./cascader/CascaderBase.vue#cascader-Base{vue}
:::

## 级联选择器大小

<CascaderSize></CascaderSize>

::: details 查看代码
::: code-group
<<< ./cascader/CascaderSize.vue#cascader-Size-Small{vue} [Small]
<<< ./cascader/CascaderSize.vue#cascader-Size-Default{vue} [Default]
<<< ./cascader/CascaderSize.vue#cascader-Size-Large{vue} [Large]
:::

## 多选级联选择器

<CascaderMultiple></CascaderMultiple>

::: details 查看代码
::: code-group
<<< ./cascader/CascaderMultiple.vue#cascader-Multiple{vue}
:::

## 级联选择器输入框状态
<h4>未选择状态</h4>
<br/>

<CascaderStatusUnfilled></CascaderStatusUnfilled>

::: details 查看代码
::: code-group
<<< ./cascader/CascaderStatusUnfilled.vue#cascader-Status-Unfilled-Normal{vue} [Normal]
<<< ./cascader/CascaderStatusUnfilled.vue#cascader-Status-Unfilled-Hover{vue} [Hover]
<<< ./cascader/CascaderStatusUnfilled.vue#cascader-Status-Unfilled-Focus{vue} [Focus]
<<< ./cascader/CascaderStatusUnfilled.vue#cascader-Status-Unfilled-Disabled{vue} [Disabled]
:::

<br/>
<h4>已选择状态</h4>
<br/>

<CascaderStatusFilled></CascaderStatusFilled>

::: details 查看代码
::: code-group
<<< ./cascader/CascaderStatusFilled.vue#cascader-Status-Filled-Normal{vue} [Normal]
<<< ./cascader/CascaderStatusFilled.vue#cascader-Status-Filled-Hover{vue} [Hover]
<<< ./cascader/CascaderStatusFilled.vue#cascader-Status-Filled-Focus{vue} [Focus]
<<< ./cascader/CascaderStatusFilled.vue#cascader-Status-Filled-Disabled{vue} [Disabled]
:::

## 级联选择器菜单项状态

<CascaderMenuStatus></CascaderMenuStatus>

::: details 查看代码
::: code-group
<<< ./cascader/CascaderMenuStatus.vue#cascader-MenuStatus-Normal{vue} [Normal]
<<< ./cascader/CascaderMenuStatus.vue#cascader-MenuStatus-Hover{vue} [Hover]
<<< ./cascader/CascaderMenuStatus.vue#cascader-MenuStatus-Active{vue} [Active]
<<< ./cascader/CascaderMenuStatus.vue#cascader-MenuStatus-Selected{vue} [Selected]
<<< ./cascader/CascaderMenuStatus.vue#cascader-MenuStatus-Disabled{vue} [Disabled]
:::

## 菜单层级数量

<CascaderLevels></CascaderLevels>

::: details 查看代码
::: code-group
<<< ./cascader/CascaderLevels.vue#cascader-Levels-One{vue} [层级一]
<<< ./cascader/CascaderLevels.vue#cascader-Levels-Two{vue} [层级二]
<<< ./cascader/CascaderLevels.vue#cascader-Levels-Three{vue} [层级三]
<<< ./cascader/CascaderLevels.vue#cascader-Levels-Four{vue} [层级四]
:::
