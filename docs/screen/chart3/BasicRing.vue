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
        name: '基础环形图',
        type: 'pie',
        radius: ['50%', '70%'],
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
            name: '重点提示',
            itemStyle: {
              color: COLORS.colorWarning
            }
          },
          {
            value: 310,
            name: '环形',
            itemStyle: {
              color: COLORS.colorPrimary
            }
          },
          {
            value: 234,
            name: '环形',
            itemStyle: {
              color: COLORS.colorAuxiliaryCyan
            }
          },
          {
            value: 135,
            name: '环形',
            itemStyle: {
              color: COLORS.colorSuccess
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
  <ScreenItem title="基础环形图">
    <!-- #region chart3-basic-ring -->
    <div class="chart3-container">
      <div ref="chartRef" style="width: 100%; height: 100%;"></div>
    </div>
    <!-- #endregion chart3-basic-ring -->
  </ScreenItem>
</template>
