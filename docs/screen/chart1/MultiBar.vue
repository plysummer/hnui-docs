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
  series1: COLORS.colorPrimary,
  series2: COLORS.colorWarning,
  series3: COLORS.colorAuxiliaryCyan,
  series4: COLORS.brandLevel1,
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

  const option = {
    backgroundColor: 'transparent',
    grid: {
      left: '3%',
      right: '18%',
      bottom: '3%',
      top: '15%',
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
        { name: '图例', itemStyle: { color: COLORS.colorPrimary } },
        { name: '图例', itemStyle: { color: COLORS.colorAuxiliaryBlue } },
        { name: '图例', itemStyle: { color: COLORS.colorWarning } },
        { name: '图例', itemStyle: { color: COLORS.brandLevel2 } }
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
          <span style="display:inline-block;width:4px;height:80px;background:linear-gradient(180deg, ${COLORS.colorPrimary} 0%, ${COLORS.colorAuxiliaryBlue} 50%, ${COLORS.colorWarning} 100%);margin-right:10px;border-radius:2px;"></span>
          <div>
            <div style="color:#fff;font-weight:500;margin-bottom:8px;">我是标题</div>`;
        params.forEach(item => {
          content += `<div style="color:${item.color};margin-bottom:2px;">● 我是文字 ${item.value}</div>`;
        });
        content += '</div></div>';
        return content;
      }
    },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4'],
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
      }
    },
    yAxis: {
      type: 'value',
      min: 10,
      max: 50,
      interval: 10,
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: colors.axisLabel,
        fontSize: 12
      },
      splitLine: {
        show: true,
        lineStyle: {
          color: colors.splitLine,
          type: 'dashed'
        }
      }
    },
    series: [
      {
        name: '图例',
        type: 'bar',
        barWidth: 12,
        data: [32, 28, 45, 38],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#7FB2FF' }, // 蓝色浅色
            { offset: 1, color: COLORS.colorPrimary }
          ]),
          borderRadius: [2, 2, 0, 0]
        }
      },
      {
        name: '图例',
        type: 'bar',
        barWidth: 12,
        data: [45, 35, 42, 30],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#80F7FF' }, // 青色浅色
            { offset: 1, color: COLORS.colorAuxiliaryBlue }
          ]),
          borderRadius: [2, 2, 0, 0]
        }
      },
      {
        name: '图例',
        type: 'bar',
        barWidth: 12,
        data: [28, 40, 38, 48],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: COLORS.gradientWarningStart },
            { offset: 1, color: COLORS.colorWarning }
          ]),
          borderRadius: [2, 2, 0, 0]
        }
      },
      {
        name: '图例',
        type: 'bar',
        barWidth: 12,
        data: [38, 32, 35, 42],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#7FB2FF' },
            { offset: 1, color: COLORS.brandLevel2 }
          ]),
          borderRadius: [2, 2, 0, 0]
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
  <ScreenItem title="多柱状图">
    <!-- #region chart1-multi-bar -->
    <div ref="chartRef" class="chart"></div>
    <!-- #endregion chart1-multi-bar -->
  </ScreenItem>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 260px;
}
</style>
