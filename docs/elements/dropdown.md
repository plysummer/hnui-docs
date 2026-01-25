---
outline: deep
---

<script setup>
import DropdownBase from "./dropdown/DropdownBase.vue";
import DropdownIcon from "./dropdown/DropdownIcon.vue";
import DropdownMultilevel from "./dropdown/DropdownMultilevel.vue";
import DropdownTheme from "./dropdown/DropdownTheme.vue";
import DropdownStatus from "./dropdown/DropdownStatus.vue";
</script>

# Dropdown 下拉菜单

用于承载过多的操作集合，通过下拉拓展的形式，收纳更多的操作。

## CSS样式

全部`dropdown`样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./dropdown/dropdown.css#dropdown-all [dropdown.css]
:::

## 基础下拉菜单

最基础的下拉菜单，支持多层级嵌套。点击按钮展开下拉面板，鼠标悬停子菜单项可展开下一级。

<DropdownBase />

::: details 查看代码
<<< ./dropdown/DropdownBase.vue#dropdown-Base{html}
:::

## 图标下拉菜单

在菜单项前添加图标，增强视觉识别性。

<DropdownIcon />

::: details 查看代码
<<< ./dropdown/DropdownIcon.vue#dropdown-Icon{html}
:::

## 多层下拉菜单

支持二级、三级子菜单，鼠标悬停时自动展开下一级菜单。

<DropdownMultilevel />

::: details 查看代码
<<< ./dropdown/DropdownMultilevel.vue#dropdown-Multilevel{html}
:::

## 下拉菜单状态

不同选项状态有不同的视觉反馈：Hover（悬浮）、Active（点击）、Select（选中）。

<DropdownStatus />

::: details 查看代码
::: code-group
<<< ./dropdown/DropdownStatus.vue#dropdown-Status-Hover{html} [Hover]
<<< ./dropdown/DropdownStatus.vue#dropdown-Status-Active{html} [Active]
<<< ./dropdown/DropdownStatus.vue#dropdown-Status-Select{html} [Select]
:::

## 不同主题选项

提供默认、错误、成功、警告四种主题色，用于不同的操作提示。

<DropdownTheme />

::: details 查看代码
::: code-group
<<< ./dropdown/DropdownTheme.vue#dropdown-Status-Default{html} [默认]
<<< ./dropdown/DropdownTheme.vue#dropdown-Status-Danger{html} [错误]
<<< ./dropdown/DropdownTheme.vue#dropdown-Status-Success{html} [成功]
<<< ./dropdown/DropdownTheme.vue#dropdown-Status-Warn{html} [警告]
:::
