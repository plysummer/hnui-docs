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
  bar: COLORS.colorPrimary,
  barLight: COLORS.brandLevel1,
  line: COLORS.colorAuxiliaryBlue,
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
      right: '12%',
      bottom: '3%',
      top: '20%',
      containLabel: true
    },
    legend: {
      show: true,
      right: 10,
      top: 0,
      orient: 'horizontal',
      itemWidth: 12,
      itemHeight: 12,
      itemGap: 16,
      textStyle: {
        color: colors.axisLabel,
        fontSize: 12
      },
      data: [
        { name: '图例', icon: 'rect', itemStyle: { color: colors.bar } },
        { name: '图例', icon: 'line', itemStyle: { color: colors.line } }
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
          <span style="display:inline-block;width:4px;height:60px;background:linear-gradient(180deg, ${colors.line} 0%, ${colors.bar} 100%);margin-right:10px;border-radius:2px;"></span>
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
      name: '单位：个',
      nameTextStyle: {
        color: colors.axisLabel,
        fontSize: 12,
        padding: [0, 40, 0, 0]
      },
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
        barWidth: 20,
        data: [28, 35, 42, 30],
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: colors.barLight },
            { offset: 1, color: colors.bar }
          ]),
          borderRadius: [2, 2, 0, 0]
        },
        z: 1
      },
      {
        name: '图例',
        type: 'line',
        data: [48, 42, 35, 45],
        symbol: 'circle',
        symbolSize: 8,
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
            { offset: 0, color: `${COLORS.colorAuxiliaryBlue}4D` },
            { offset: 1, color: `${COLORS.colorAuxiliaryBlue}0D` }
          ])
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
  <ScreenItem title="折柱混合图">
    <!-- #region chart1-mixed-chart -->
    <div ref="chartRef" class="chart"></div>
    <!-- #endregion chart1-mixed-chart -->
  </ScreenItem>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 260px;
}
</style>
