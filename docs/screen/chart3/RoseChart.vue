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
      show: true,
      bottom: '5%',
      left: 'center',
      itemWidth: 12,
      itemHeight: 12,
      textStyle: {
        color: COLORS.colorTextWhite,
        fontSize: 12
      }
    },
    series: [
      {
        name: '基础玫瑰图',
        type: 'pie',
        radius: ['20%', '70%'],
        center: ['50%', '45%'],
        roseType: 'area',
        itemStyle: {
          borderRadius: 4
        },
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
            name: '我是标题',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: COLORS.colorPrimary },
                { offset: 1, color: COLORS.brandLevel3 }
              ])
            }
          },
          {
            value: 310,
            name: '我是标题',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: COLORS.colorAuxiliaryBlue },
                { offset: 1, color: COLORS.brandLevel4 }
              ])
            }
          },
          {
            value: 274,
            name: '我是标题',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: COLORS.colorSuccess },
                { offset: 1, color: COLORS.brandLevel5 }
              ])
            }
          },
          {
            value: 235,
            name: '我是标题',
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: COLORS.colorWarning },
                { offset: 1, color: COLORS.brandLevel4 }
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
  <ScreenItem title="基础玫瑰图">
    <!-- #region chart3-rose-chart -->
    <div class="chart3-container">
      <div ref="chartRef" style="width: 100%; height: 100%;"></div>
    </div>
    <!-- #endregion chart3-rose-chart -->
  </ScreenItem>
</template>
