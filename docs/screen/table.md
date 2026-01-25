# 表格

<script setup>
import BasicTable from './table/BasicTable.vue'
import SelectableTable from './table/SelectableTable.vue'
</script>

大屏数据表格组件，用于展示结构化数据。

## CSS样式

全部 `table` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./table/table.css#table-all [table.css]
:::

## 带选择框表格

支持单选和全选功能，选中行有高亮效果。

<SelectableTable />

::: details 查看代码
<<< ./table/SelectableTable.vue#table-selectable{vue} [带选择框表格]
:::
