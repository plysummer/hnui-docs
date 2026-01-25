<script setup>
import { ref, onMounted, onUnmounted, shallowRef } from 'vue';
import * as echarts from 'echarts';
import { COLORS } from '../vars.js';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

const chartRef = ref(null);
const chart = shallowRef(null);

// 图表配色
const colors = {
  primary: COLORS.colorAuxiliaryBlue,
  axisLine: COLORS.textLevel5,
  axisLabel: COLORS.colorTextGray,
  splitLine: COLORS.textLevel5,
  tooltipBg: `rgba(7, 38, 82, 0.95)`,
  tooltipBorder: COLORS.colorAuxiliaryBlue,
};

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;

  chart.value = echarts.init(chartRef.value);

  const option = {
    backgroundColor: 'transparent',
    grid: {
      left: '3%',
      right: '12%',
      bottom: '3%',
      top: '15%',
      containLabel: true,
    },
    legend: {
      show: true,
      right: 10,
      top: 5,
      itemWidth: 12,
      itemHeight: 12,
      textStyle: {
        color: colors.axisLabel,
        fontSize: 12,
      },
      data: ['图例'],
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: colors.tooltipBg,
      borderColor: colors.tooltipBorder,
      borderWidth: 1,
      padding: [8, 12],
      textStyle: {
        color: '#fff',
        fontSize: 12,
      },
      axisPointer: {
        type: 'shadow',
        shadowStyle: {
          color: 'rgba(0, 238, 255, 0.1)',
        },
      },
      formatter: function (params) {
        const item = params[0];
        return `<div style="display:flex;align-items:center;">
          <span style="display:inline-block;width:4px;height:40px;background:${colors.primary};margin-right:10px;border-radius:2px;"></span>
          <div>
            <div style="color:#fff;font-weight:500;margin-bottom:4px;">我是标题</div>
            <div style="color:${colors.primary};">● ${item.value}</div>
          </div>
        </div>`;
      },
    },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6'],
      axisLine: {
        show: true,
        lineStyle: {
          color: colors.axisLine,
        },
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: colors.axisLabel,
        fontSize: 12,
      },
    },
    yAxis: {
      type: 'value',
      min: 10,
      max: 50,
      interval: 10,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: colors.axisLabel,
        fontSize: 12,
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: colors.splitLine,
          type: 'dashed',
        },
      },
    },
    series: [
      {
        name: '图例',
        type: 'bar',
        barWidth: 20,
        data: [35, 45, 32, 28, 42, 38],
        itemStyle: {
          color: colors.primary,
          borderRadius: [2, 2, 0, 0],
        },
        emphasis: {
          itemStyle: {
            color: colors.primary,
          },
        },
      },
    ],
  };

  chart.value.setOption(option);
};

// 处理窗口大小变化
const handleResize = () => {
  if (chart.value) {
    chart.value.resize();
  }
};

onMounted(() => {
  initChart();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  if (chart.value) {
    chart.value.dispose();
  }
});
</script>

<template>
  <ScreenItem title="基础柱状图">
    <!-- #region chart1-basic-bar -->
    <div ref="chartRef" class="chart"></div>
    <!-- #endregion chart1-basic-bar -->
  </ScreenItem>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 260px;
}
</style>
