<script setup>
import { ref, onMounted } from 'vue';
import * as echarts from 'echarts';
import ScreenItem from '../../components/ScreenItem.vue';
import { COLORS } from '../vars.js';
import '../vars.css';
import '../chart3/chart3.css';

const chartRef = ref(null);

onMounted(() => {
  const chart = echarts.init(chartRef.value);

  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(7, 38, 82, 0.95)',
      borderColor: COLORS.colorPrimary,
      borderWidth: 1,
      textStyle: {
        color: COLORS.colorTextWhite,
        fontSize: 14
      },
      formatter: '{b}<br/>{c} 占比{d}%'
    },
    legend: {
      show: false
    },
    series: [
      // 外层环
      {
        name: '外层环',
        type: 'pie',
        radius: ['65%', '75%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: 'outside',
          color: COLORS.colorTextWhite,
          fontSize: 12,
          formatter: '{b}\n{c} 占比{d}%'
        },
        labelLine: {
          show: true,
          length: 10,
          length2: 20,
          lineStyle: {
            color: COLORS.colorTextGray
          }
        },
        data: [
          {
            value: 335,
            name: '我是标题 09',
            itemStyle: {
              color: COLORS.colorPrimary
            }
          },
          {
            value: 310,
            name: '我是标题 09',
            itemStyle: {
              color: COLORS.colorWarning
            }
          },
          {
            value: 234,
            name: '我是标题 09',
            itemStyle: {
              color: COLORS.colorAuxiliaryCyan
            }
          }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 238, 255, 0.5)'
          }
        }
      },
      // 中层环
      {
        name: '中层环',
        type: 'pie',
        radius: ['45%', '55%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: false,
        label: {
          show: false
        },
        labelLine: {
          show: false
        },
        data: [
          {
            value: 335,
            name: '环形 02',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: COLORS.gradientBrandStart },
                { offset: 1, color: COLORS.gradientBrandEnd }
              ])
            }
          },
          {
            value: 310,
            name: '环形 02',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: COLORS.gradientWarningStart },
                { offset: 1, color: COLORS.gradientWarningEnd }
              ])
            }
          },
          {
            value: 234,
            name: '环形 02',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: COLORS.gradientCyanStart },
                { offset: 1, color: COLORS.gradientCyanEnd }
              ])
            }
          }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 238, 255, 0.5)'
          }
        }
      },
      // 内层环
      {
        name: '内层环',
        type: 'pie',
        radius: ['25%', '35%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: false,
        label: {
          show: false
        },
        labelLine: {
          show: false
        },
        data: [
          {
            value: 300,
            name: '环形 03',
            itemStyle: {
              color: COLORS.brandLevel2
            }
          },
          {
            value: 200,
            name: '环形 03',
            itemStyle: {
              color: COLORS.colorWarning
            }
          },
          {
            value: 100,
            name: '环形 03',
            itemStyle: {
              color: COLORS.colorAuxiliaryCyan
            }
          }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 238, 255, 0.5)'
          }
        }
      }
    ]
  };

  chart.setOption(option);

  // 响应式
  window.addEventListener('resize', () => {
    chart.resize();
  });
});
</script>

<template>
  <ScreenItem title="玉珏图">
    <!-- #region chart3-jade-ring -->
    <div class="chart3-container">
      <div ref="chartRef" style="width: 100%; height: 100%;"></div>
    </div>
    <!-- #endregion chart3-jade-ring -->
  </ScreenItem>
</template>
