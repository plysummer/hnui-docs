<script setup>
import { ref, onMounted, onUnmounted, shallowRef } from "vue";
import * as echarts from "echarts";
import { COLORS } from "../vars.js";
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

const chartRef = ref(null);
const chart = shallowRef(null);

// 图表配色 - 蓝、青、黄
const colors = {
  series1: COLORS.colorPrimary,
  series1Light: COLORS.brandLevel1,
  series2: COLORS.colorAuxiliaryBlue,
  series2Light: '#80F7FF', // 青色浅色
  series3: COLORS.colorWarning,
  series3Light: COLORS.gradientWarningStart,
  axisLine: COLORS.textLevel5,
  axisLabel: COLORS.colorTextGray,
  splitLine: COLORS.textLevel5,
  tooltipBg: 'rgba(7, 38, 82, 0.95)',
  tooltipBorder: COLORS.colorAuxiliaryBlue
};

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;

  chart.value = echarts.init(chartRef.value);

  const yAxisData = ['标签标签标\n签签名', '标签签名', '签签名', '标签签名', '签标签签名'];

  const option = {
    backgroundColor: 'transparent',
    grid: {
      left: '3%',
      right: '8%',
      bottom: '3%',
      top: '18%',
      containLabel: true
    },
    legend: {
      show: true,
      right: 10,
      top: 5,
      orient: 'horizontal',
      itemWidth: 12,
      itemHeight: 12,
      itemGap: 16,
      textStyle: {
        color: colors.axisLabel,
        fontSize: 12
      },
      data: [
        { name: '系列1', itemStyle: { color: colors.series1 } },
        { name: '系列2', itemStyle: { color: colors.series2 } },
        { name: '系列3', itemStyle: { color: colors.series3 } }
      ]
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
          color: 'rgba(0, 238, 255, 0.1)'
        }
      },
      formatter: function(params) {
        let content = `<div style="display:flex;align-items:flex-start;">
          <span style="display:inline-block;width:4px;height:60px;background:linear-gradient(180deg, ${colors.series1} 0%, ${colors.series2} 50%, ${colors.series3} 100%);margin-right:10px;border-radius:2px;"></span>
          <div>
            <div style="color:#fff;font-weight:500;margin-bottom:8px;">我是标题</div>`;
        params.forEach(item => {
          content += `<div style="color:${item.color};margin-bottom:2px;">● ${item.value}</div>`;
        });
        content += '</div></div>';
        return content;
      }
    },
    xAxis: {
      type: 'value',
      min: 0,
      max: 350,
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
      {
        name: '系列1',
        type: 'bar',
        stack: 'total',
        barWidth: 12,
        data: [150, 120, 100, 140, 130],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: colors.series1Light },
            { offset: 1, color: colors.series1 }
          ])
        },
        emphasis: {
          itemStyle: {
            opacity: 0.8
          }
        }
      },
      {
        name: '系列2',
        type: 'bar',
        stack: 'total',
        barWidth: 12,
        data: [80, 100, 120, 90, 110],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: colors.series2Light },
            { offset: 1, color: colors.series2 }
          ])
        },
        emphasis: {
          itemStyle: {
            opacity: 0.8
          }
        }
      },
      {
        name: '系列3',
        type: 'bar',
        stack: 'total',
        barWidth: 12,
        data: [60, 80, 70, 90, 75],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: colors.series3Light },
            { offset: 1, color: colors.series3 }
          ]),
          borderRadius: [0, 2, 2, 0]
        },
        emphasis: {
          itemStyle: {
            opacity: 0.8
          }
        }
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
  <ScreenItem title="堆叠条形图">
    <!-- #region chart1-stacked-horizontal-bar -->
    <div ref="chartRef" class="chart"></div>
    <!-- #endregion chart1-stacked-horizontal-bar -->
  </ScreenItem>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 260px;
}
</style>
