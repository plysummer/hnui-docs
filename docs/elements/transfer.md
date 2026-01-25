---
outline: deep
---

<script setup>
import TransferBase from './transfer/TransferBase.vue'
import TransferSearch from './transfer/TransferSearch.vue'
import TransferTree from './transfer/TransferTree.vue'
import TransferSize from './transfer/TransferSize.vue'
import TransferStatus from './transfer/TransferStatus.vue'
</script>

# Transfer 穿梭框

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::

## CSS样式

全部`transfer`样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./transfer/transfer.css#transfer-all [transfer.css]
:::

## 默认状态

Transfer 穿梭框的基础用法，双栏布局展示数据的左右穿梭。

<DocItem>
  <TransferBase />
</DocItem>

::: details 查看代码
<<< ./transfer/TransferBase.vue#transfer-Base{3-56 html}
:::

## 带搜索框

在面板顶部添加搜索框，支持对列表项进行过滤搜索。

<DocItem>
  <TransferSearch />
</DocItem>

::: details 查看代码
<<< ./transfer/TransferSearch.vue#transfer-Search{3-74 html}
:::

## 结合树结构使用

当数据具有层级关系时，可以使用树形穿梭框展示。支持展开/折叠树节点。

<DocItem>
  <TransferTree />
</DocItem>

::: details 查看代码
<<< ./transfer/TransferTree.vue#transfer-Tree{3-76 html}
:::

## 外框尺寸变化

当数据量较大时，可以通过添加分页功能来优化展示效果。

<DocItem>
  <TransferSize />
</DocItem>

::: details 查看代码
<<< ./transfer/TransferSize.vue#transfer-Size{3-91 html}
:::

## 穿梭框状态

Transfer 穿梭框的交互状态包括：Normal（正常）、Hover（悬停）、Focus（选中）、Disabled（禁用）。

<TransferStatus />

::: details 查看代码
::: code-group
<<< ./transfer/TransferStatus.vue#transfer-Status-Normal{html} [Normal]
<<< ./transfer/TransferStatus.vue#transfer-Status-Hover{html} [Hover]
<<< ./transfer/TransferStatus.vue#transfer-Status-Focus{html} [Focus]
<<< ./transfer/TransferStatus.vue#transfer-Status-Disabled{html} [Disabled]
:::
