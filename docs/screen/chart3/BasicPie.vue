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
      {
        name: '基础饼图',
        type: 'pie',
        radius: '60%',
        center: ['30%', '50%'],
        label: {
          show: false
        },
        labelLine: {
          show: false
        },
        data: [
          {
            value: 13,
            name: '数据 13',
            itemStyle: {
              color: COLORS.colorAuxiliaryBlue
            },
            label: {
              show: true,
              position: 'center',
              fontSize: 32,
              fontWeight: 'bold',
              color: COLORS.colorTextWhite,
              formatter: '{c}'
            }
          },
          {
            value: 12,
            name: '数据 12',
            itemStyle: {
              color: COLORS.colorPrimary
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
      {
        name: '基础饼图',
        type: 'pie',
        radius: '60%',
        center: ['70%', '50%'],
        label: {
          show: false
        },
        labelLine: {
          show: false
        },
        data: [
          {
            value: 13,
            name: '数据 13',
            itemStyle: {
              color: COLORS.colorAuxiliaryBlue
            },
            label: {
              show: true,
              position: 'center',
              fontSize: 32,
              fontWeight: 'bold',
              color: COLORS.colorTextWhite,
              formatter: '{c}'
            }
          },
          {
            value: 12,
            name: '数据 12',
            itemStyle: {
              color: COLORS.colorPrimary
            }
          },
          {
            value: 14,
            name: '数据 14',
            itemStyle: {
              color: COLORS.colorWarning
            },
            label: {
              show: true,
              position: 'outside',
              fontSize: 12,
              color: COLORS.colorTextWhite,
              formatter: '{b}\n{c} 占比{d}%'
            },
            labelLine: {
              show: true,
              length: 10,
              length2: 20,
              lineStyle: {
                color: COLORS.colorTextGray
              }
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
  <ScreenItem title="基础饼图">
    <!-- #region chart3-basic-pie -->
    <div class="chart3-container">
      <div ref="chartRef" style="width: 100%; height: 100%;"></div>
    </div>
    <!-- #endregion chart3-basic-pie -->
  </ScreenItem>
</template>
