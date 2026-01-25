<script setup>
import { ref, onMounted, onUnmounted, shallowRef } from 'vue';
import * as echarts from 'echarts';
import { COLORS } from '../vars.js';
import ChartContainer from '../../components/ChartContainer.vue';

const chartRef = ref(null);
const chart = shallowRef(null);

// 图表配色
const colors = {
  primary: COLORS.colorAuxiliaryCyan,
  axisLine: COLORS.textLevel5,
  axisLabel: COLORS.colorTextGray,
  splitLine: COLORS.textLevel5,
  tooltipBg: `rgba(7, 38, 82, 0.95)`,
  tooltipBorder: COLORS.colorAuxiliaryCyan,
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
      data: ['我是标题'],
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
          color: colors.primary,
          type: 'solid',
        },
      },
      formatter: function (params) {
        const item = params[0];
        return `<div style="display:flex;align-items:center;">
          <span style="display:inline-block;width:4px;height:40px;background:${colors.primary};margin-right:10px;border-radius:2px;"></span>
          <div>
            <div style="color:#fff;font-weight:500;margin-bottom:4px;">我是标题</div>
            <div style="color:${colors.primary};">文字 ${item.value}</div>
          </div>
        </div>`;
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
        data: [700, 450, 650, 700, 750, 600, 650, 750, 600, 250, 650, 700],
        smooth: true,
        symbol: 'none',
        lineStyle: {
          color: colors.primary,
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
  <ChartContainer title="平滑面积图">
    <div ref="chartRef" class="chart"></div>
  </ChartContainer>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 260px;
}
</style>
