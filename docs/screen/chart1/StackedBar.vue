<script setup>
import { ref, onMounted, onUnmounted, shallowRef } from "vue";
import * as echarts from "echarts";
import { COLORS } from "../vars.js";
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

const chartRef = ref(null);
const chart = shallowRef(null);

// 图表配色 - 堆叠顺序从下到上: 青、黄、蓝、绿
const colors = {
  series1: COLORS.colorAuxiliaryBlue,   // 青色 #00EEFF
  series2: COLORS.colorWarning,         // 黄色 #FFC300
  series3: COLORS.colorPrimary,         // 蓝色 #439FFF
  series4: COLORS.colorSuccess,         // 绿色 #00FF4D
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
      right: '20%',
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
      itemGap: 12,
      textStyle: {
        color: colors.axisLabel,
        fontSize: 12
      },
      data: [
        { name: '图例', icon: 'rect', itemStyle: { color: colors.series1 } },
        { name: '图例', icon: 'rect', itemStyle: { color: colors.series2 } },
        { name: '图例', icon: 'rect', itemStyle: { color: colors.series3 } },
        { name: '图例', icon: 'rect', itemStyle: { color: colors.series4 } }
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
          <span style="display:inline-block;width:4px;height:90px;background:linear-gradient(180deg, ${colors.series1} 0%, ${colors.series2} 25%, ${colors.series3} 50%, ${colors.series4} 100%);margin-right:10px;border-radius:2px;"></span>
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
      data: ['1', '2', '3', '4', '5'],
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
        stack: 'total',
        barWidth: 24,
        data: [12, 15, 10, 14, 11],
        itemStyle: {
          color: colors.series1
        }
      },
      {
        name: '图例',
        type: 'bar',
        stack: 'total',
        barWidth: 24,
        data: [8, 10, 12, 9, 10],
        itemStyle: {
          color: colors.series2
        }
      },
      {
        name: '图例',
        type: 'bar',
        stack: 'total',
        barWidth: 24,
        data: [10, 8, 15, 12, 14],
        itemStyle: {
          color: colors.series3
        }
      },
      {
        name: '图例',
        type: 'bar',
        stack: 'total',
        barWidth: 24,
        data: [8, 12, 10, 13, 10],
        itemStyle: {
          color: colors.series4,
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
  <ScreenItem title="堆叠柱形图">
    <!-- #region chart1-stacked-bar -->
    <div ref="chartRef" class="chart"></div>
    <!-- #endregion chart1-stacked-bar -->
  </ScreenItem>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 260px;
}
</style>
