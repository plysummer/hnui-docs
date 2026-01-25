# 环形图与雷达图

<script setup>
import BasicRing from './chart3/BasicRing.vue'
import JadeRing from './chart3/JadeRing.vue'
import RoseChart from './chart3/RoseChart.vue'
import BasicPie from './chart3/BasicPie.vue'
import BasicRadar from './chart3/BasicRadar.vue'
import MultiRadar from './chart3/MultiRadar.vue'
import Radar3D from './chart3/Radar3D.vue'
</script>

数据大屏环形图、饼图与雷达图组件规范，基于 ECharts 实现。

## CSS样式

全部 `chart3` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./chart3/chart3.css#chart3-all [chart3.css]
:::

## 环形图

### 基础环形图

标准环形图，适用于展示数据占比关系。内外半径比为 5:7，无标签和图例。

<BasicRing />

::: details 查看代码
<<< ./chart3/BasicRing.vue#chart3-basic-ring{vue} [基础环形图]
:::

### 玉珏图

多层同心环形图，适用于展示多层级数据关系。包含外层（带标签）、中层（渐变色）、内层三个环。

<JadeRing />

::: details 查看代码
<<< ./chart3/JadeRing.vue#chart3-jade-ring{vue} [玉珏图]
:::

### 基础玫瑰图

南丁格尔玫瑰图，适用于展示数据大小差异。通过半径大小区分数值，带外部标签和图例。

<RoseChart />

::: details 查看代码
<<< ./chart3/RoseChart.vue#chart3-rose-chart{vue} [基础玫瑰图]
:::

## 饼图

### 基础饼图

标准饼图，适用于展示数据占比。支持中心标签和外部标签两种样式。

<BasicPie />

::: details 查看代码
<<< ./chart3/BasicPie.vue#chart3-basic-pie{vue} [基础饼图]
:::

## 雷达图

### 基础雷达图

单系列雷达图，适用于展示多维度数据特征。具有渐变填充区域和发光效果。

<BasicRadar />

::: details 查看代码
<<< ./chart3/BasicRadar.vue#chart3-basic-radar{vue} [基础雷达图]
:::

### 多系列雷达图

多系列对比雷达图，适用于多组数据的多维度对比。带图例和分区背景。

<MultiRadar />

::: details 查看代码
<<< ./chart3/MultiRadar.vue#chart3-multi-radar{vue} [多系列雷达图]
:::

### 3D 效果雷达图

圆形雷达图，具有 3D 视觉效果。通过阴影和发光增强立体感，适用于单数据展示。

<Radar3D />

::: details 查看代码
<<< ./chart3/Radar3D.vue#chart3-radar-3d{vue} [3D效果雷达图]
:::
