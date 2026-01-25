<script setup>
import { ref, onMounted, onUnmounted, shallowRef } from "vue";
import * as echarts from "echarts";
import { COLORS } from "../vars.js";
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

const chartRef = ref(null);
const chart = shallowRef(null);

// 图表配色
const colors = {
  primary: COLORS.colorPrimary,
  primaryLight: COLORS.brandLevel1,
  primaryLighter: COLORS.gradientBrandStart,
  axisLine: COLORS.textLevel5,
  axisLabel: COLORS.colorTextGray,
  splitLine: COLORS.textLevel5,
  tooltipBg: 'rgba(7, 38, 82, 0.95)',
  tooltipBorder: COLORS.colorPrimary,
  barBg: `${COLORS.colorPrimary}26`
};

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;

  chart.value = echarts.init(chartRef.value);

  const yAxisData = ['标签标签标\n签签名', '标签签名', '签签名', '标签签名', '签标签签名'];
  const seriesData = [280, 220, 180, 260, 200];
  const maxValue = 350;

  const option = {
    backgroundColor: 'transparent',
    grid: {
      left: '3%',
      right: '8%',
      bottom: '3%',
      top: '3%',
      containLabel: true
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: colors.tooltipBg,
      borderColor: colors.tooltipBorder,
      borderWidth: 1,
      padding: [8, 12],
      textStyle: {
        color: '#fff',
        fontSize: 12
      },
      axisPointer: {
        type: 'shadow',
        shadowStyle: {
          color: 'rgba(67, 159, 255, 0.1)'
        }
      },
      formatter: function(params) {
        const item = params[0];
        return `<div style="display:flex;align-items:center;">
          <span style="display:inline-block;width:4px;height:40px;background:linear-gradient(180deg, ${colors.primaryLight} 0%, ${colors.primary} 100%);margin-right:10px;border-radius:2px;"></span>
          <div>
            <div style="color:#fff;font-weight:500;margin-bottom:4px;">我是标题</div>
            <div style="color:${colors.primary};">● ${item.value}</div>
          </div>
        </div>`;
      }
    },
    xAxis: {
      type: 'value',
      min: 0,
      max: maxValue,
      interval: 50,
      axisLine: {
        show: true,
        lineStyle: {
          color: colors.axisLine
        }
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: colors.axisLabel,
        fontSize: 12
      },
      splitLine: {
        show: false
      }
    },
    yAxis: {
      type: 'category',
      data: yAxisData,
      inverse: true,
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: colors.axisLabel,
        fontSize: 12,
        lineHeight: 16
      }
    },
    series: [
      // 背景条
      {
        type: 'bar',
        barWidth: 12,
        barGap: '-100%',
        data: yAxisData.map(() => maxValue),
        itemStyle: {
          color: colors.barBg,
          borderRadius: [0, 2, 2, 0]
        },
        silent: true,
        z: 1
      },
      // 数据条
      {
        type: 'bar',
        barWidth: 12,
        data: seriesData,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: colors.primaryLighter },
            { offset: 1, color: colors.primary }
          ]),
          borderRadius: [0, 2, 2, 0]
        },
        z: 2
      }
    ]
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
  window.addEventListener("resize", handleResize);
});

onUnmounted(() => {
  window.removeEventListener("resize", handleResize);
  if (chart.value) {
    chart.value.dispose();
  }
});
</script>

<template>
  <ScreenItem title="基础条形图">
    <!-- #region chart1-basic-horizontal-bar -->
    <div ref="chartRef" class="chart"></div>
    <!-- #endregion chart1-basic-horizontal-bar -->
  </ScreenItem>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 260px;
}
</style>
