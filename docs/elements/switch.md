---
outline: deep
---

<script setup>
import SwitchBase from "./switch/SwitchBase.vue";
import SwitchSize from "./switch/SwitchSize.vue";
import SwitchStatus from "./switch/SwitchStatus.vue";
</script>

<style>
@import url("./switch/switch.css");
</style>

# Switch 开关

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::

## CSS样式

全部`switch`样式代码：
::: details  查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./switch/switch.css#switch-all [switch.css]
:::

## 基础开关

<SwitchBase />

::: details 查看代码
<<< ./switch/SwitchBase.vue#switch-Base{html}
:::

## 开关大小

<SwitchSize />

::: details 查看代码
::: code-group
<<< ./switch/SwitchSize.vue#switch-Size-sm{html}[小尺寸]
<<< ./switch/SwitchSize.vue#switch-Size{html}[中尺寸]
<<< ./switch/SwitchSize.vue#switch-Size-lg{html}[大尺寸]
:::

## 开关状态

<SwitchStatus />

::: details 查看代码
::: code-group
<<< ./switch/SwitchStatus.vue#switch-Status-Default{html}[默认状态]
<<< ./switch/SwitchStatus.vue#switch-Status-Loading{html}[加载状态]
<<< ./switch/SwitchStatus.vue#switch-Status-Disabled{html}[禁用状态]
:::
