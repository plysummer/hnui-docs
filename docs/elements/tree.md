---
outline: deep
---

<script setup>
import TreeBase from "./tree/TreeBase.vue";
import TreeCheckable from "./tree/TreeCheckable.vue";
import TreeOperable from "./tree/TreeOperable.vue";
import TreeLine from "./tree/TreeLine.vue";
import TreeStatus from "./tree/TreeStatus.vue";
</script>

# Tree 树结构

## CSS样式

全部 `tree` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./tree/tree.css#tree-all [tree.css]
:::

## 基础树

<TreeBase />

::: details 查看代码
::: code-group
<<< ./tree/TreeBase.vue#tree-base-expanded{html}[展开]
<<< ./tree/TreeBase.vue#tree-base-collapsed{html}[收起]
:::

## 可选择树

<TreeCheckable />

::: details 查看代码
::: code-group
<<< ./tree/TreeCheckable.vue#tree-checkable{html}[已选择]
<<< ./tree/TreeCheckable.vue#tree-checkable-empty{html}[未选择]
:::

## 可功能操作树

<TreeOperable />

::: details 查看代码
<<< ./tree/TreeOperable.vue#tree-operable{html}
:::

## 连接线树

<TreeLine />

::: details 查看代码
<<< ./tree/TreeLine.vue#tree-line{html}
:::

## 树状态

<TreeStatus />

::: details 查看代码
::: code-group
<<< ./tree/TreeStatus.vue#tree-status-normal{html}[normal]
<<< ./tree/TreeStatus.vue#tree-status-hover{html}[hover]
<<< ./tree/TreeStatus.vue#tree-status-active{html}[active]
<<< ./tree/TreeStatus.vue#tree-status-disabled{html}[disabled]
:::
