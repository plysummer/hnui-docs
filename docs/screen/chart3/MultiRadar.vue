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
      }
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
      },
      data: ['我是文字 38', '我是文字 36']
    },
    radar: {
      indicator: [
        { name: '类别名', max: 50 },
        { name: '类别名', max: 50 },
        { name: '类别名', max: 50 },
        { name: '类别名', max: 50 },
        { name: '类别名', max: 50 },
        { name: '类别名', max: 50 }
      ],
      center: ['50%', '45%'],
      radius: '55%',
      startAngle: 90,
      splitNumber: 4,
      shape: 'polygon',
      axisName: {
        color: COLORS.colorTextWhite,
        fontSize: 12
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: ['rgba(67, 159, 255, 0.05)', 'transparent']
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(67, 159, 255, 0.3)',
          width: 1
        }
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(67, 159, 255, 0.3)',
          width: 1
        }
      }
    },
    series: [
      {
        name: '多系列雷达图',
        type: 'radar',
        data: [
          {
            value: [42, 38, 35, 30, 28, 25],
            name: '我是文字 38',
            areaStyle: {
              color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                {
                  color: 'rgba(0, 238, 255, 0.4)',
                  offset: 0
                },
                {
                  color: 'rgba(0, 238, 255, 0.1)',
                  offset: 1
                }
              ])
            },
            lineStyle: {
              color: COLORS.colorAuxiliaryBlue,
              width: 2
            },
            itemStyle: {
              color: COLORS.colorAuxiliaryBlue,
              borderWidth: 2
            },
            symbol: 'circle',
            symbolSize: 6
          },
          {
            value: [36, 30, 28, 25, 22, 20],
            name: '我是文字 36',
            areaStyle: {
              color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                {
                  color: 'rgba(0, 255, 183, 0.4)',
                  offset: 0
                },
                {
                  color: 'rgba(0, 255, 183, 0.1)',
                  offset: 1
                }
              ])
            },
            lineStyle: {
              color: COLORS.colorAuxiliaryCyan,
              width: 2
            },
            itemStyle: {
              color: COLORS.colorAuxiliaryCyan,
              borderWidth: 2
            },
            symbol: 'circle',
            symbolSize: 6
          }
        ]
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
  <ScreenItem title="多系列雷达图">
    <!-- #region chart3-multi-radar -->
    <div class="chart3-container">
      <div ref="chartRef" style="width: 100%; height: 100%;"></div>
    </div>
    <!-- #endregion chart3-multi-radar -->
  </ScreenItem>
</template>
