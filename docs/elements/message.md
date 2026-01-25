---
outline: deep
---

<script setup>
import MessageBase from "./message/MessageBase.vue";
import MessageClosable from "./message/MessageClosable.vue";
import MessageSize from "./message/MessageSize.vue";
</script>

# Message 全局提示
使用简洁文字描述操作反馈。常规全局提示包含:普通信息、成功信息、警示信息、错误信息、帮助信息和加载中。

## CSS样式

全部 `message` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./message/message.css#message-all [message.css]
:::

## 常规全局提示

包含 6 种消息类型：信息、帮助、成功、警告、错误、加载中。

<MessageBase />

::: details 查看代码
::: code-group
<<< ./message/MessageBase.vue#message-Base-Info{html} [Info]
<<< ./message/MessageBase.vue#message-Base-Help{html} [Help]
<<< ./message/MessageBase.vue#message-Base-Success{html} [Success]
<<< ./message/MessageBase.vue#message-Base-Warning{html} [Warning]
<<< ./message/MessageBase.vue#message-Base-Error{html} [Error]
<<< ./message/MessageBase.vue#message-Base-Loading{html} [Loading]
:::

## 带关闭按钮全局提示

所有类型的消息都支持添加关闭按钮，用户可以手动关闭消息。

<MessageClosable />

::: details 查看代码
::: code-group
<<< ./message/MessageClosable.vue#message-Closable-Info{html} [Info]
<<< ./message/MessageClosable.vue#message-Closable-Help{html} [Help]
<<< ./message/MessageClosable.vue#message-Closable-Success{html} [Success]
<<< ./message/MessageClosable.vue#message-Closable-Warning{html} [Warning]
<<< ./message/MessageClosable.vue#message-Closable-Error{html} [Error]
<<< ./message/MessageClosable.vue#message-Closable-Loading{html} [Loading]
:::

## 大小

消息提示支持两种尺寸：默认尺寸和大尺寸。

<MessageSize />

::: details 查看代码
::: code-group
<<< ./message/MessageSize.vue#message-Size-Default{html} [默认尺寸]
<<< ./message/MessageSize.vue#message-Size-Large{html} [大尺寸]
:::