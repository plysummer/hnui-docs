---
outline: deep
---

<script setup>
import LoadingIcon from "./loading/LoadingIcon.vue";
import LoadingText from "./loading/LoadingText.vue";
import LoadingCombined from "./loading/LoadingCombined.vue";
import LoadingSize from "./loading/LoadingSize.vue";
</script>

# Loading 加载中

## CSS样式

全部 `loading` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./loading/loading.css#loading-all [loading.css]
:::

## 仅图标

<LoadingIcon />

::: details 查看代码
<<< ./loading/LoadingIcon.vue#loading-icon{html}
:::

## 仅文字

<LoadingText />

::: details 查看代码
<<< ./loading/LoadingText.vue#loading-text{html}
:::

## 图标和文字

<LoadingCombined />

::: details 查看代码
<<< ./loading/LoadingCombined.vue#loading-combined{html}
:::

## 加载尺寸

<LoadingSize />

::: details 查看代码
::: code-group
<<< ./loading/LoadingSize.vue#loading-size-small{html} [小尺寸]
<<< ./loading/LoadingSize.vue#loading-size-medium{html} [中尺寸]
<<< ./loading/LoadingSize.vue#loading-size-large{html} [大尺寸]
:::
