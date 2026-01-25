<script setup>
import { ref, onMounted, onUnmounted, shallowRef } from 'vue';
import * as echarts from 'echarts';
import { COLORS } from '../vars.js';
import ChartContainer from '../../components/ChartContainer.vue';

const chartRef = ref(null);
const chart = shallowRef(null);

// 图表配色
const colors = {
  series1: COLORS.colorPrimary,
  series2: COLORS.gradientCyanStart,
  series3: COLORS.colorAuxiliaryCyan,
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
      right: '4%',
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
      data: ['我是标题', '文字 36', '文字 36'],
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
        type: 'line',
        lineStyle: {
          color: colors.tooltipBorder,
          type: 'solid',
        },
      },
    },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      boundaryGap: false,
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
      min: 0,
      max: 1000,
      interval: 200,
      axisLine: {
        show: false,
      },
      axisTick: {
        show: false,
      },
      axisLabel: {
        color: colors.axisLabel,
        fontSize: 12,
        formatter: '{value}.00',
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
        name: '我是标题',
        type: 'line',
        stack: 'Total',
        data: [620, 450, 550, 350, 650, 450, 350, 450, 400, 350, 450, 500],
        smooth: false,
        symbol: 'none',
        lineStyle: {
          color: colors.series1,
          width: 2,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: `rgba(67, 159, 255, 0.6)`,
            },
            {
              offset: 1,
              color: `rgba(67, 159, 255, 0.1)`,
            },
          ]),
        },
        emphasis: {
          focus: 'series',
        },
      },
      {
        name: '文字 36',
        type: 'line',
        stack: 'Total',
        data: [100, 150, 120, 100, 80, 120, 150, 180, 200, 220, 180, 150],
        smooth: false,
        symbol: 'none',
        lineStyle: {
          color: colors.series2,
          width: 2,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: `rgba(0, 212, 255, 0.5)`,
            },
            {
              offset: 1,
              color: `rgba(0, 212, 255, 0.05)`,
            },
          ]),
        },
        emphasis: {
          focus: 'series',
        },
      },
      {
        name: '文字 36',
        type: 'line',
        stack: 'Total',
        data: [50, 80, 100, 80, 50, 80, 100, 120, 100, 80, 100, 120],
        smooth: false,
        symbol: 'none',
        lineStyle: {
          color: colors.series3,
          width: 2,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: `rgba(0, 255, 183, 0.4)`,
            },
            {
              offset: 1,
              color: `rgba(0, 255, 183, 0.05)`,
            },
          ]),
        },
        emphasis: {
          focus: 'series',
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
  <ChartContainer title="堆叠面积图">
    <div ref="chartRef" class="chart"></div>
  </ChartContainer>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 260px;
}
</style>
