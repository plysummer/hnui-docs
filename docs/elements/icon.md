---
outline: deep
---
<script setup>
import Icon from './icon/Icon.vue'
import IconBrowse from './icon/IconBrowse.vue'
import IconBrowseOff from './icon/IconBrowseOff.vue'
import IconLock from './icon/IconLock.vue'
import IconUser from './icon/IconUser.vue'
import IconErrorCircleFilled from './icon/IconErrorCircleFilled.vue'
import IconWarningCircleFilled from './icon/IconWarningCircleFilled.vue'
</script>

# Icon 图标

全部`icon`样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./icon/icon.css#icon-all [icon.css]
:::

以 `16*16px` 的尺寸作为图标绘制的统一栅格尺寸，在栅格内绘制时应尽量对齐像素点，
<Icon></Icon>
<!-- ::: details  查看代码 -->
<!-- ::: code-group -->
<<< ./icon/Icon.vue#icon{html} [icon]
<!-- ::: -->

<!-- ![alt text](image-146.png) -->
