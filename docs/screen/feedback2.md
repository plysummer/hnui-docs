# Feedback 反馈2

<script setup>
import SimpleAlert from './feedback2/SimpleAlert.vue'
import DetailedAlert from './feedback2/DetailedAlert.vue'
</script>

数据大屏警告提示组件规范，包含简洁和详细两种样式的 Alert 组件。

## CSS样式

全部 `alert` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./feedback2/alert.css#alert-all [alert.css]
:::

## 简洁警告提示

用于页面中的即时反馈信息，支持成功、警告、信息、错误四种状态。可配置关闭按钮或操作链接。

<SimpleAlert />

::: details 查看代码
<<< ./feedback2/SimpleAlert.vue#feedback-simple-alert{vue} [简洁警告提示]
:::

## 详细警告提示

带标题和详细描述的警告提示，适用于需要更多说明的场景。同样支持四种状态类型。

<DetailedAlert />

::: details 查看代码
<<< ./feedback2/DetailedAlert.vue#feedback-detailed-alert{vue} [详细警告提示]
:::
