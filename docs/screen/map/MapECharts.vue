<script setup>
import { ref, onMounted, onUnmounted, shallowRef } from 'vue';
import * as echarts from 'echarts';
import ScreenItem from '../../components/ScreenItem.vue';

const chartRef = ref(null);
const chart = shallowRef(null);
const selectedCity = ref('');
const isLoading = ref(true);

// 湖南省 GeoJSON 数据 URL（阿里云 DataV）
const HUNAN_GEO_URL =
  'https://geo.datav.aliyun.com/areas_v3/bound/430000_full.json';

// 加载地图数据
const loadMapData = async () => {
  try {
    const response = await fetch(HUNAN_GEO_URL);
    const geoJson = await response.json();

    // 注册地图
    echarts.registerMap('hunan', geoJson);
    isLoading.value = false;

    return geoJson;
  } catch (error) {
    console.error('加载地图数据失败:', error);
    isLoading.value = false;
    return null;
  }
};

// 初始化图表
const initChart = async () => {
  if (!chartRef.value) return;

  const geoJson = await loadMapData();
  if (!geoJson) return;

  chart.value = echarts.init(chartRef.value);

  // 提取城市数据用于地图显示
  const mapData = geoJson.features.map((feature) => ({
    name: feature.properties.name,
    value: Math.random() * 100, // 示例数据
    itemStyle: {
      areaColor: {
        type: 'linear',
        x: 0,
        y: 0,
        x2: 0,
        y2: 1,
        colorStops: [
          { offset: 0, color: '#5b9eea' },
          { offset: 1, color: '#2d5f9a' },
        ],
      },
    },
  }));

  const option = {
    backgroundColor: '#0a1628',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(10, 22, 40, 0.9)',
      borderColor: '#1f78ff',
      borderWidth: 1,
      textStyle: {
        color: '#fff',
      },
      formatter: '{b}',
    },
    geo: [
      // 底层阴影效果（模拟 3D 厚度）
      {
        map: 'hunan',
        roam: false,
        zoom: 1.15,
        center: [111.5, 27.6],
        z: 1,
        silent: true,
        itemStyle: {
          areaColor: '#0d2445',
          borderColor: '#0d2445',
          borderWidth: 8,
          shadowColor: 'rgba(0, 0, 0, 0.5)',
          shadowBlur: 20,
          shadowOffsetX: 10,
          shadowOffsetY: 15,
        },
      },
      // 中层厚度效果
      {
        map: 'hunan',
        roam: false,
        zoom: 1.15,
        center: [111.5, 27.6],
        z: 2,
        silent: true,
        itemStyle: {
          areaColor: '#133864',
          borderColor: '#1a4a80',
          borderWidth: 4,
        },
        layoutCenter: ['50%', '51%'],
        layoutSize: '100%',
      },
      // 顶层主地图
      {
        map: 'hunan',
        roam: false,
        zoom: 1.15,
        center: [111.5, 27.6],
        z: 3,
        label: {
          show: true,
          color: '#fff',
          fontSize: 11,
          fontWeight: 400,
          textShadowColor: 'rgba(0, 0, 0, 0.5)',
          textShadowBlur: 4,
        },
        itemStyle: {
          areaColor: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: '#5b9eea' },
              { offset: 0.5, color: '#3d7fcc' },
              { offset: 1, color: '#2a5d99' },
            ],
          },
          borderColor: '#7ec8ff',
          borderWidth: 1.5,
          shadowColor: 'rgba(100, 180, 255, 0.3)',
          shadowBlur: 10,
        },
        emphasis: {
          label: {
            color: '#fff',
            fontSize: 12,
            fontWeight: 600,
          },
          itemStyle: {
            areaColor: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: '#8fcfff' },
                { offset: 0.5, color: '#5ba8e8' },
                { offset: 1, color: '#3d85c6' },
              ],
            },
            borderColor: '#a0e0ff',
            borderWidth: 2,
            shadowColor: 'rgba(100, 200, 255, 0.6)',
            shadowBlur: 20,
          },
        },
        select: {
          label: {
            color: '#fff',
            fontSize: 12,
            fontWeight: 600,
          },
          itemStyle: {
            areaColor: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: '#a0e5ff' },
                { offset: 0.5, color: '#6cc0f0' },
                { offset: 1, color: '#4a9dd8' },
              ],
            },
            borderColor: '#b0f0ff',
            borderWidth: 2.5,
          },
        },
        selectedMode: 'single',
        data: mapData,
      },
    ],
    series: [
      {
        type: 'effectScatter',
        coordinateSystem: 'geo',
        geoIndex: 2,
        z: 5,
        data: [],
        symbolSize: 12,
        rippleEffect: {
          brushType: 'stroke',
          scale: 4,
        },
        itemStyle: {
          color: '#ffc107',
        },
      },
    ],
  };

  chart.value.setOption(option);

  // 监听点击事件
  chart.value.on('click', (params) => {
    if (params.componentType === 'geo') {
      selectedCity.value = params.name;

      // 获取该城市的中心点
      const feature = geoJson.features.find(
        (f) => f.properties.name === params.name,
      );
      if (feature && feature.properties.center) {
        // 更新选中点的标记
        chart.value.setOption({
          series: [
            {
              data: [
                {
                  name: params.name,
                  value: feature.properties.center,
                },
              ],
            },
          ],
        });
      }
    }
  });
};

// 处理窗口大小变化
const handleResize = () => {
  if (chart.value) {
    chart.value.resize();
  }
};

onMounted(() => {
  initChart();
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  if (chart.value) {
    chart.value.dispose();
  }
});
</script>

<template>
  <ScreenItem title="MAP地图">
    <div class="screen-map-echarts-container">
      <div v-if="isLoading" class="map-loading">
        <span>加载地图数据中...</span>
      </div>
      <div ref="chartRef" class="screen-map-echarts"></div>
      <div v-if="selectedCity" class="map-info">
        <span class="map-label">当前选中：</span>
        <span class="map-value">{{ selectedCity }}</span>
      </div>
    </div>
  </ScreenItem>
</template>

<style scoped>
.screen-map-echarts-container {
  position: relative;
  width: 100%;
  background: #0a1628;
  border-radius: 8px;
  overflow: hidden;
}

.screen-map-echarts {
  width: 100%;
  height: 500px;
}

.map-loading {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #4facff;
  font-size: 14px;
  z-index: 10;
}

.map-info {
  position: absolute;
  top: 16px;
  right: 16px;
  padding: 8px 16px;
  background: rgba(31, 120, 255, 0.2);
  border: 1px solid rgba(31, 120, 255, 0.5);
  border-radius: 4px;
  color: #ffffff;
  font-size: 14px;
}

.map-label {
  color: rgba(255, 255, 255, 0.65);
}

.map-value {
  color: #4facff;
  font-weight: 500;
}
</style>
