# Border 边框

<script setup>
import BorderStyles from './border/BorderStyles.vue'
import BorderRadius from './border/BorderRadius.vue'
</script>

数据大屏边框规范，定义边框粗细和圆角半径的标准。

## CSS样式

全部 `border` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./border/border.css#border-all [border.css]
:::

## 边框

定义边框的粗细和样式。实线用于实体边界，虚线用于辅助分割。

<BorderStyles />

::: details 查看代码
::: code-group
<<< ./border/BorderStyles.vue#border-styles{html} [边框]
:::

## 圆角

定义边框圆角半径的规范。根据组件大小和视觉需求选择合适的圆角。

<BorderRadius />

::: details 查看代码
::: code-group
<<< ./border/BorderRadius.vue#border-radius{html} [圆角]
:::
