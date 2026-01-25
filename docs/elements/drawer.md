---
outline: deep
---

<script setup>
import DrawerRight from './drawer/DrawerRight.vue'
import DrawerLeft from './drawer/DrawerLeft.vue'
import DrawerTop from './drawer/DrawerTop.vue'
import DrawerBottom from './drawer/DrawerBottom.vue'
</script>

# Drawer 抽屉

抽屉常通过单击临近的按钮控件打开，从屏幕边缘滑入的浮层面板，又称半屏弹窗。

## CSS样式

全部 `drawer` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./drawer/drawer.css#drawer-all [drawer.css]
:::

## 抽屉类型

### 右侧抽屉

从右侧边缘滑入的抽屉面板。

<DrawerRight />

::: details 查看代码
<<< ./drawer/DrawerRight.vue#drawer-Right{html}
:::

### 左侧抽屉

从左侧边缘滑入的抽屉面板。

<DrawerLeft />

::: details 查看代码
<<< ./drawer/DrawerLeft.vue#drawer-Left{html}
:::

### 上方抽屉

从上方边缘滑入的抽屉面板。

<DrawerTop />

::: details 查看代码
<<< ./drawer/DrawerTop.vue#drawer-Top{html}
:::

### 下方抽屉

从下方边缘滑入的抽屉面板。

<DrawerBottom />

::: details 查看代码
<<< ./drawer/DrawerBottom.vue#drawer-Bottom{html}
:::
