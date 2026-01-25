---
outline: deep
---

<script setup>
import AlertBase from './alert/AlertBase.vue'
import AlertIcon from './alert/AlertIcon.vue'
import AlertClosable from './alert/AlertClosable.vue'
</script>

# Alert 警告

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::

用于展示重要信息和提示用户。支持四种类型（Info、Success、Warning、Danger）。

## CSS样式

全部`alert`样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./alert/alert.css#alert-all [alert.css]
:::

## 基础警告

<AlertBase></AlertBase>

<<< ./alert/AlertBase.vue#alert-Base{html} [Base]

## 带图标警告

<AlertIcon></AlertIcon>

<<< ./alert/AlertIcon.vue#alert-Icon{html} [Icon]

## 带关闭操作的警告

<AlertClosable></AlertClosable>

<<< ./alert/AlertClosable.vue#alert-Closable{html} [Closable]
