# 面积图样式

<script setup>
import BasicArea from './chart2/BasicArea.vue'
import StackedArea from './chart2/StackedArea.vue'
import SmoothArea from './chart2/SmoothArea.vue'
</script>

数据大屏面积图组件规范，基于 ECharts 实现。

## 基础面积图

单系列面积图，适用于展示数据随时间的变化趋势及量级。

<BasicArea />

## 堆叠面积图

多系列堆叠面积图，适用于展示各部分占整体的比例关系和变化趋势。

<StackedArea />

## 平滑面积图

曲线平滑的面积图，适用于展示连续性数据的流畅变化趋势。

<SmoothArea />
