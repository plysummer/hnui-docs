---
outline: deep
---

<script setup>
import PaginationBase from "./pagination/PaginationBase.vue";
import PaginationTotal from "./pagination/PaginationTotal.vue";
import PaginationJumper from "./pagination/PaginationJumper.vue";
import PaginationSizeDefault from "./pagination/PaginationSizeDefault.vue";
import PaginationSizeSmall from "./pagination/PaginationSizeSmall.vue";
</script>

# Pagination 分页

## CSS样式

全部 `pagination` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./pagination/pagination.css#pagination-all [pagination.css]
:::

## 基础分页

<PaginationBase />

::: details 查看代码
<<< ./pagination/PaginationBase.vue#pagination-base{html}
:::

## 带数据总量显示的分页

<PaginationTotal />

::: details 查看代码
<<< ./pagination/PaginationTotal.vue#pagination-total{html}
:::

## 带快速跳转的分页

<PaginationJumper />

::: details 查看代码
<<< ./pagination/PaginationJumper.vue#pagination-jumper{html}
:::

## 默认尺寸

<PaginationSizeDefault />

::: details 查看代码
<<< ./pagination/PaginationSizeDefault.vue#pagination-size-default{html}
:::

## 小尺寸

<PaginationSizeSmall />

::: details 查看代码
::: code-group
<<< ./pagination/PaginationSizeSmall.vue#pagination-size-small{html}
<<< ./pagination/PaginationSizeSmall.vue#pagination-size-small-compact{html}
:::
