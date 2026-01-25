---
outline: deep
---

<script setup>
import MessageBoxBase from "./message-box/MessageBoxBase.vue";
import MessageBoxIcon from "./message-box/MessageBoxIcon.vue";
import MessageBoxVariant from "./message-box/MessageBoxVariant.vue";
</script>

# MessageBox 弹框

## CSS样式

全部 `message-box` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./message-box/message-box.css#message-box-all [message-box.css]
:::

## 基础对话框

基础的对话框，包含标题、内容文本和操作按钮。

<MessageBoxBase />

::: details 查看代码
<<< ./message-box/MessageBoxBase.vue#message-box-Base{html}
:::

## 有图标对话框

在标题前显示图标，用于增强信息的可识别性。

<MessageBoxIcon />

::: details 查看代码
<<< ./message-box/MessageBoxIcon.vue#message-box-Icon{html}
:::

## 不同主题对话框

支持 info（信息）、warning（警告）、error（错误）、success（成功）四种主题样式。

<MessageBoxVariant />

::: details 查看代码
::: code-group
<<< ./message-box/MessageBoxVariant.vue#message-box-Variant-Info{html} [Info]
<<< ./message-box/MessageBoxVariant.vue#message-box-Variant-Warning{html} [Warning]
<<< ./message-box/MessageBoxVariant.vue#message-box-Variant-Error{html} [Error]
<<< ./message-box/MessageBoxVariant.vue#message-box-Variant-Success{html} [Success]
:::

## 对话框自定义宽度

自定义宽度: `min:480px; max:960px`
