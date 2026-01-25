---
outline: deep
---

<script setup>
import BreadcrumbBase from "./breadcrumb/BreadcrumbBase.vue";
import BreadcrumbIcon from "./breadcrumb/BreadcrumbIcon.vue";
import BreadcrumbSeparator from "./breadcrumb/BreadcrumbSeparator.vue";
import BreadcrumbDropdown from "./breadcrumb/BreadcrumbDropdown.vue";
import BreadcrumbHover from "./breadcrumb/BreadcrumbHover.vue";
import BreadcrumbDropdownHover from "./breadcrumb/BreadcrumbDropdownHover.vue";
import BreadcrumbDisable from "./breadcrumb/BreadcrumbDisable.vue";
import BreadcrumbStatus from "./breadcrumb/BreadcrumbStatus.vue";
import BreadcrumbSize from "./breadcrumb/BreadcrumbSize.vue";
</script>

# Breadcrumb 面包屑

显示当前页面在系统层级结构的位置,并能返回之前任意层级的页面。

## CSS样式

全部`breadcrumb`样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./breadcrumb/breadcrumb.css#breadcrumb-all [breadcrumb.css]
:::

## 基础面包屑

最简单的用法，使用默认的右箭头分隔符。

<BreadcrumbBase />

::: details 查看代码
<<< ./breadcrumb/BreadcrumbBase.vue#breadcrumb-Base{html}
:::

## 带图标面包屑

在面包屑项前添加图标。

<BreadcrumbIcon />

::: details 查看代码
<<< ./breadcrumb/BreadcrumbIcon.vue#breadcrumb-Icon{html}
:::

## 自定义分隔符的面包屑

可以使用任意字符作为分隔符，如斜杠 `/`。

<BreadcrumbSeparator />

::: details 查看代码
<<< ./breadcrumb/BreadcrumbSeparator.vue#breadcrumb-Separator{html}
:::

## 带下拉的面包屑

面包屑项可以展开下拉菜单，展示更多层级选项。

<BreadcrumbDropdown />

::: details 查看代码
<<< ./breadcrumb/BreadcrumbDropdown.vue#breadcrumb-Dropdown{html}
:::

## 基础面包屑 hover 态

鼠标悬停在可点击的面包屑项上时，文字颜色变为品牌蓝色。

<BreadcrumbHover />

::: details 查看代码
<<< ./breadcrumb/BreadcrumbHover.vue#breadcrumb-Hover{html}
:::

## 带下拉的面包屑 hover 态

鼠标悬停在带下拉菜单的面包屑项上时，文字颜色变为品牌蓝色，并展开下拉菜单。

<BreadcrumbDropdownHover />

::: details 查看代码
<<< ./breadcrumb/BreadcrumbDropdownHover.vue#breadcrumb-DropdownHover{html}
:::

## 基础面包屑 disable 态

禁用状态的面包屑项不可点击，文字颜色为浅灰色。

<BreadcrumbDisable />

::: details 查看代码
<<< ./breadcrumb/BreadcrumbDisable.vue#breadcrumb-Disable{html}
:::

## 面包屑状态

面包屑有四种状态：Default（默认）、Current（当前页）、Hover（悬停）、Disable（禁用）。

<BreadcrumbStatus />

::: details 查看代码
::: code-group
<<< ./breadcrumb/BreadcrumbStatus.vue#breadcrumb-Status-Default{html} [Default]
<<< ./breadcrumb/BreadcrumbStatus.vue#breadcrumb-Status-Current{html} [Current]
<<< ./breadcrumb/BreadcrumbStatus.vue#breadcrumb-Status-Hover{html} [Hover]
<<< ./breadcrumb/BreadcrumbStatus.vue#breadcrumb-Status-Disable{html} [Disable]
:::

## 面包屑大小

提供三种尺寸：小、默认、大。

<BreadcrumbSize />

::: details 查看代码
::: code-group
<<< ./breadcrumb/BreadcrumbSize.vue#breadcrumb-Size-Small{html} [Small]
<<< ./breadcrumb/BreadcrumbSize.vue#breadcrumb-Size-Default{html} [Default]
<<< ./breadcrumb/BreadcrumbSize.vue#breadcrumb-Size-Large{html} [Large]
:::
