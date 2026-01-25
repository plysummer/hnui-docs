---
outline: deep
---

<script setup>
import NotificationBase from "./notification/NotificationBase.vue";
import NotificationIcon from "./notification/NotificationIcon.vue";
import NotificationAction from "./notification/NotificationAction.vue";
import NotificationClosable from "./notification/NotificationClosable.vue";
import NotificationType from "./notification/NotificationType.vue";
import NotificationParallel1 from "./notification/NotificationParallel1.vue";
import NotificationParallel2 from "./notification/NotificationParallel2.vue";
</script>

# Notification 消息通知

轻量级的全局消息提示和确认机制，出现和消失时需要有缓动动画。

基础消息通知，可手动关闭也可自动退出。

带图标的消息通知提供两种情况:普通消息通知和重要消息通知(如:系统错误等)。带有操作的消息通知为用户提供下一步行动点，在消息提示框中进行简要快捷的交互

## CSS样式

全部 `notification` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./notification/notification.css#notification-all [notification.css]
:::

## 基础消息通知

最简洁的消息通知形式，只包含标题和描述文字。

<NotificationBase />

::: details 查看代码
<<< ./notification/NotificationBase.vue#notification-Base{html}
:::

## 带图标消息通知

左侧带有彩色圆形图标，用于区分消息类型。

<NotificationIcon />

::: details 查看代码
<<< ./notification/NotificationIcon.vue#notification-Icon{html}
:::

## 带操作消息通知

底部包含操作按钮，为用户提供下一步行动点。

<NotificationAction />

::: details 查看代码
<<< ./notification/NotificationAction.vue#notification-Action{html}
:::

## 可关闭消息通知

右上角带有关闭按钮，用户可以手动关闭通知。

<NotificationClosable />

::: details 查看代码
<<< ./notification/NotificationClosable.vue#notification-Closable{html}
:::

## 并列出现状态

多个通知可以并排展示，适用于同时展示不同类型或状态的通知消息。

<NotificationParallel1 />

::: details 查看代码
<<< ./notification/NotificationParallel1.vue#notification-Parallel-1{html}
:::

## 并列出现状态

宽度固定400px，最多支持3行字

<NotificationParallel2 />

::: details 查看代码
<<< ./notification/NotificationParallel2.vue#notification-Parallel-2{html}
:::

## 提示主题

支持四种消息类型：默认（蓝色）、成功（绿色）、警告（橙色）、错误（红色）。

<NotificationType />

::: details 查看代码
::: code-group
<<< ./notification/NotificationType.vue#notification-Type-Info{html} [Info]
<<< ./notification/NotificationType.vue#notification-Type-Success{html} [Success]
<<< ./notification/NotificationType.vue#notification-Type-Warning{html} [Warning]
<<< ./notification/NotificationType.vue#notification-Type-Error{html} [Error]
:::
