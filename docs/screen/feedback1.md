# Feedback 反馈1

<script setup>
import BasicDialog from './feedback1/BasicDialog.vue'
import ConfirmDialog from './feedback1/ConfirmDialog.vue'
</script>

数据大屏反馈组件规范，包含弹窗和对话框组件，采用纯 HTML+CSS 实现。

## CSS样式

全部 `feedback` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./feedback1/feedback.css#dialog-all [feedback.css]
:::

## 弹窗

基础弹窗组件,用于信息展示和确认操作。具有标题、内容区域、关闭按钮和底部操作按钮。

<BasicDialog />

::: details 查看代码
<<< ./feedback1/BasicDialog.vue#feedback-basic-dialog{vue} [弹窗]
:::

## 对话框

带有警告图标的确认对话框,用于重要操作确认。在标题前显示警告图标。

<ConfirmDialog />

::: details 查看代码
<<< ./feedback1/ConfirmDialog.vue#feedback-confirm-dialog{vue} [对话框]
:::
