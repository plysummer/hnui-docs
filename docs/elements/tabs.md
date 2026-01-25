---
outline: deep
---

<script setup>
import TabsBase from './tabs/TabsBase.vue'
import TabsIcon from './tabs/TabsIcon.vue'
import TabsEditable from './tabs/TabsEditable.vue'
import TabsStatus from './tabs/TabsStatus.vue'
import TabsPosition from './tabs/TabsPosition.vue'
import TabsSize from './tabs/TabsSize.vue'
</script>

# Tabs 选项卡

用于承载同一层级下不同页面或类别的组件，方便用户在同一个页面框架下进行快速切换。

## CSS样式

全部 `tabs` 样式代码:

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./tabs/tabs.css#tabs-all{css}
:::

## 默认选项卡

<TabsBase></TabsBase>

::: details 查看代码
<<< ./tabs/TabsBase.vue#tabs-Base{html}
:::

## 图标选项卡

<TabsIcon></TabsIcon>

::: details 查看代码
<<< ./tabs/TabsIcon.vue#tabs-Icon{html}
:::

## 增减选项卡

<TabsEditable></TabsEditable>

::: details 查看代码
<<< ./tabs/TabsEditable.vue#tabs-Editable{html}
:::

## 基础状态

<TabsStatus></TabsStatus>

::: details 查看代码
<<< ./tabs/TabsStatus.vue#tabs-Status{html}
:::

## 不同位置选项卡

<TabsPosition></TabsPosition>

::: details 查看代码
::: code-group
<<< ./tabs/TabsPosition.vue#tabs-Position-Top{html}[top]
<<< ./tabs/TabsPosition.vue#tabs-Position-Left{html}[Left]
:::

## 选项卡尺寸

<TabsSize></TabsSize>

::: details 查看代码
<<< ./tabs/TabsSize.vue#tabs-Size{html}
:::
