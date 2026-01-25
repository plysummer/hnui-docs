# Layout 布局框架

<script setup>
import LayoutDemo from './layout/LayoutDemo.vue'
</script>

数据大屏布局框架规范，定义大屏页面的标准布局结构。

## CSS样式

全部 `layout` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./layout/layout.css#layout-all [layout.css]
:::

## 布局结构

典型的数据大屏采用**三栏布局（左中右）+ 顶部标题**的结构，合理分配不同类型内容的展示区域。

<LayoutDemo />

::: details  查看代码
::: code-group
<<< ./layout/LayoutDemo.vue#Layout{html} [Layout]
:::

