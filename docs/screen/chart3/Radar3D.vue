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
      show: false
    },
    radar: {
      indicator: [
        { name: '周日', max: 50 },
        { name: '周一', max: 50 },
        { name: '周二', max: 50 },
        { name: '周三', max: 50 },
        { name: '周四', max: 50 },
        { name: '周五', max: 50 },
        { name: '周六', max: 50 }
      ],
      center: ['50%', '50%'],
      radius: '60%',
      startAngle: 90,
      splitNumber: 4,
      shape: 'circle',
      axisName: {
        color: COLORS.colorTextWhite,
        fontSize: 12
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: [
            'rgba(67, 159, 255, 0.08)',
            'rgba(67, 159, 255, 0.05)',
            'rgba(67, 159, 255, 0.02)',
            'transparent'
          ]
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(67, 159, 255, 0.4)',
          width: 1,
          type: 'solid'
        }
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(67, 159, 255, 0.4)',
          width: 1
        }
      }
    },
    series: [
      {
        name: '3D雷达图',
        type: 'radar',
        data: [
          {
            value: [40, 35, 30, 38, 42, 36, 32],
            name: '数据',
            areaStyle: {
              color: new echarts.graphic.RadialGradient(0.5, 0.5, 1, [
                {
                  color: 'rgba(255, 31, 71, 0.5)',
                  offset: 0
                },
                {
                  color: 'rgba(255, 31, 71, 0.1)',
                  offset: 0.5
                },
                {
                  color: 'rgba(255, 31, 71, 0)',
                  offset: 1
                }
              ])
            },
            lineStyle: {
              color: COLORS.colorDanger,
              width: 2,
              shadowColor: 'rgba(255, 31, 71, 0.5)',
              shadowBlur: 10
            },
            itemStyle: {
              color: COLORS.colorDanger,
              borderWidth: 3,
              borderColor: '#fff',
              shadowColor: 'rgba(255, 31, 71, 0.5)',
              shadowBlur: 10
            },
            symbol: 'circle',
            symbolSize: 8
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
  <ScreenItem title="3D效果雷达图">
    <!-- #region chart3-radar-3d -->
    <div class="chart3-container">
      <div ref="chartRef" style="width: 100%; height: 100%;"></div>
    </div>
    <!-- #endregion chart3-radar-3d -->
  </ScreenItem>
</template>
