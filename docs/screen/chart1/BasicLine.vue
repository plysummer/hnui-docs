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
  line: COLORS.colorAuxiliaryBlue,
  lineLight: COLORS.colorAuxiliaryCyan,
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
      right: '5%',
      bottom: '3%',
      top: '15%',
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
        type: 'cross',
        lineStyle: {
          color: `${COLORS.colorAuxiliaryBlue}4D`
        },
        crossStyle: {
          color: `${COLORS.colorAuxiliaryBlue}4D`
        }
      },
      formatter: function(params) {
        const item = params[0];
        return `<div style="display:flex;align-items:center;">
          <span style="display:inline-block;width:4px;height:40px;background:linear-gradient(180deg, ${colors.line} 0%, ${colors.lineLight} 100%);margin-right:10px;border-radius:2px;"></span>
          <div>
            <div style="color:#fff;font-weight:500;margin-bottom:4px;">我是标题</div>
            <div style="color:${colors.line};">● 文字 ${item.value}</div>
          </div>
        </div>`;
      }
    },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
      boundaryGap: false,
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
      name: '单位',
      nameTextStyle: {
        color: colors.axisLabel,
        fontSize: 12,
        padding: [0, 40, 0, 0]
      },
      min: 0,
      max: 1000,
      interval: 200,
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      axisLabel: {
        color: colors.axisLabel,
        fontSize: 12,
        formatter: function(value) {
          if (value === 0) return '0';
          return value.toFixed(2);
        }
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
        type: 'line',
        data: [300, 450, 380, 520, 480, 620, 580, 720, 680, 600, 550, 480],
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: {
          color: colors.line,
          width: 2
        },
        itemStyle: {
          color: colors.line,
          borderColor: '#fff',
          borderWidth: 2
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: `${COLORS.colorAuxiliaryBlue}40` },
            { offset: 1, color: `${COLORS.colorAuxiliaryBlue}05` }
          ])
        },
        smooth: false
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
  <ScreenItem title="基础折线图">
    <!-- #region chart1-basic-line -->
    <div ref="chartRef" class="chart"></div>
    <!-- #endregion chart1-basic-line -->
  </ScreenItem>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 260px;
}
</style>
