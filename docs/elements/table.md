---
outline: deep
---

<script setup>
import TableBase from "./table/TableBase.vue";
import TableSize from "./table/TableSize.vue";
import TableStriped from "./table/TableStriped.vue";
import TableLoading from "./table/TableLoading.vue";
import TableCustomColor from "./table/TableCustomColor.vue";
</script>

# Table 表格

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::

表格常用于展示同类结构下的多种数据,易于组织、对比和分析等,并可对数据进行搜索、筛选、排序等操作。一般包括表头、数据行和表尾三部分

<p style="color: red">表格内容有居中、居左、居右默认使用居左(可以根据自己实际需求进行选择)</p>

## CSS样式

全部 `table` 样式代码:

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./table/table.css#table-all [table.css]
:::

## 基础表格/带下方滚动条

<TableBase />

::: details 查看代码
<<< ./table/TableBase.vue#table-base{html}
:::

### 单元格内容展示

<TableSize />

::: details 查看代码
::: code-group
<<< ./table/TableSize.vue#table-cell-size-lg{html}[大]
<<< ./table/TableSize.vue#table-cell-size{html}[中]
<<< ./table/TableSize.vue#table-cell-size-sm{html}[小]
:::

## 斑马表格/加载/文字不换行

<TableStriped />

::: details 查看代码
<<< ./table/TableStriped.vue#table-striped{html}
:::

<div style="margin-top: 32px;">
  <TableLoading />
</div>

::: details 查看代码(加载状态)
<<< ./table/TableLoading.vue#table-loading{html}
:::

## 色块自定义表格

<TableCustomColor />

::: details 查看代码
<<< ./table/TableCustomColor.vue#table-custom-color{html}
:::

### 表单颜色/选择范围

<img width="600px" src="./image-144.png" alt="颜色色值表" style="margin: 16px 0;"/>

### 高亮色

<img width="100px" src="./image-145.png" alt="高亮色" style="margin: 16px 0;"/>
