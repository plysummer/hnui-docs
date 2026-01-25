# Chart 图表样式

<script setup>
import BasicBar from './chart1/BasicBar.vue'
import MultiBar from './chart1/MultiBar.vue'
import StackedBar from './chart1/StackedBar.vue'
import MixedChart from './chart1/MixedChart.vue'
import BasicHorizontalBar from './chart1/BasicHorizontalBar.vue'
import StackedHorizontalBar from './chart1/StackedHorizontalBar.vue'
import BasicLine from './chart1/BasicLine.vue'
</script>

数据大屏图表组件规范，基于 ECharts 实现。

## CSS样式

全部 `chart1` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./chart1/chart1.css#chart1-all [chart1.css]
:::

## 柱状图

### 基础柱状图

单系列柱状图，适用于展示单一数据维度的对比。

<BasicBar />

::: details 查看代码
<<< ./chart1/BasicBar.vue#chart1-basic-bar{vue} [基础柱状图]
:::

### 多柱状图

多系列并排柱状图，适用于多维度数据对比。

<MultiBar />

::: details 查看代码
<<< ./chart1/MultiBar.vue#chart1-multi-bar{vue} [多柱状图]
:::

### 堆叠柱形图

多系列堆叠柱状图，适用于展示各部分占整体的比例关系。

<StackedBar />

::: details 查看代码
<<< ./chart1/StackedBar.vue#chart1-stacked-bar{vue} [堆叠柱形图]
:::

### 折柱混合图

柱状图与折线图的组合，适用于展示不同量级的数据对比。

<MixedChart />

::: details 查看代码
<<< ./chart1/MixedChart.vue#chart1-mixed-chart{vue} [折柱混合图]
:::

## 条形图

### 基础条形图

水平方向的柱状图，适用于标签文字较长的场景。

<BasicHorizontalBar />

::: details 查看代码
<<< ./chart1/BasicHorizontalBar.vue#chart1-basic-horizontal-bar{vue} [基础条形图]
:::

### 堆叠条形图

水平方向的堆叠柱状图，光标悬浮时颜色透明度变为 80%。

<StackedHorizontalBar />

::: details 查看代码
<<< ./chart1/StackedHorizontalBar.vue#chart1-stacked-horizontal-bar{vue} [堆叠条形图]
:::

## 折线图

### 基础折线图

基础折线图，适用于展示数据随时间变化的趋势。

<BasicLine />

::: details 查看代码
<<< ./chart1/BasicLine.vue#chart1-basic-line{vue} [基础折线图]
:::
