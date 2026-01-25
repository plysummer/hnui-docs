---
outline: deep
---

<script setup>
import AvatarImage from "./avatar/AvatarImage.vue";
import AvatarText from "./avatar/AvatarText.vue";
import AvatarIcon from "./avatar/AvatarIcon.vue";
import AvatarSize from "./avatar/AvatarSize.vue";
import AvatarGroup from "./avatar/AvatarGroup.vue";
import AvatarGroupOrder from "./avatar/AvatarGroupOrder.vue";
</script>

# Avatar 头像

## CSS样式

全部 `avatar` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./avatar/avatar.css#avatar-all [avatar.css]
:::

## 图片头像

<AvatarImage />

::: details 查看代码
::: code-group
<<< ./avatar/AvatarImage.vue#avatar-image-circle{html} [圆形]
<<< ./avatar/AvatarImage.vue#avatar-image-square{html} [方形]
:::

## 字符头像

<AvatarText />

::: details 查看代码
::: code-group
<<< ./avatar/AvatarText.vue#avatar-text-circle{html} [圆形]
<<< ./avatar/AvatarText.vue#avatar-text-square{html} [方形]
:::

## 图标头像

<AvatarIcon />

::: details 查看代码
::: code-group
<<< ./avatar/AvatarIcon.vue#avatar-icon-circle{html} [圆形]
<<< ./avatar/AvatarIcon.vue#avatar-icon-square{html} [方形]
:::

## 头像大小

<AvatarSize />

::: details 查看代码
::: code-group
<<< ./avatar/AvatarSize.vue#avatar-size-small{html} [小]
<<< ./avatar/AvatarSize.vue#avatar-size-medium{html} [中]
<<< ./avatar/AvatarSize.vue#avatar-size-large{html} [大]
:::

## 折叠头像组

<AvatarGroup />

::: details 查看代码
<<< ./avatar/AvatarGroup.vue#avatar-group{html}
:::

## 头像组折叠顺序

<AvatarGroupOrder />

::: details 查看代码
<<< ./avatar/AvatarGroupOrder.vue#avatar-group-order{html}
:::
