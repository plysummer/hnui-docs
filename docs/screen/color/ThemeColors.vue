<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

const themeColors = [
  { name: '品牌色', color: '#439FFF', varName: '--hn-color-primary' }
];

const auxiliaryColors = [
  { name: '海天蓝', color: '#00EEFF', varName: '--hn-color-auxiliary-blue' },
  { name: '炫丽青', color: '#00FFB7', varName: '--hn-color-auxiliary-cyan' },
  { name: '神秘紫', color: '#AA00FF', varName: '--hn-color-auxiliary-purple' }
];

const textColors = [
  { name: '闪亮白', color: '#FFFFFF', varName: '--hn-color-text-white' },
  { name: '朦胧灰', color: '#A3C0E5', varName: '--hn-color-text-gray' }
];

const alertColors = [
  { name: '成功绿', color: '#00FF4D', varName: '--hn-color-success' },
  { name: '超链蓝', color: '#247BFF', varName: '--hn-color-link' },
  { name: '警告黄', color: '#FFC300', varName: '--hn-color-warning' },
  { name: '危险红', color: '#FF1F47', varName: '--hn-color-danger' }
];
</script>

<template>
  <ScreenItem title="主题色">
    <!-- #region theme-colors-primary -->
    <!-- 主题色 -->
    <div class="color-grid">
      <div v-for="item in themeColors" :key="item.color" class="color-item">
        <svg class="color-ring" viewBox="0 0 60 60" :style="{ filter: `drop-shadow(0 0 12px ${item.color})` }">
          <circle
            cx="30"
            cy="30"
            r="22"
            fill="none"
            :stroke="item.color"
            stroke-width="8"
            stroke-linecap="butt"
            stroke-dasharray="104 35"
            stroke-dashoffset="0"
          />
        </svg>
        <div class="color-info">
          <div class="color-name">{{ item.name }}</div>
          <div class="color-value" :style="{ color: item.color }">{{ item.color }}</div>
        </div>
      </div>
    </div>
    <!-- #endregion theme-colors-primary -->
  </ScreenItem>
  <ScreenItem title="辅助色">
    <!-- #region theme-colors-auxiliary -->
    <!-- 辅助色 -->
    <div class="color-grid">
      <div v-for="item in auxiliaryColors" :key="item.color" class="color-item">
        <svg class="color-ring" viewBox="0 0 60 60" :style="{ filter: `drop-shadow(0 0 12px ${item.color})` }">
          <circle
            cx="30"
            cy="30"
            r="22"
            fill="none"
            :stroke="item.color"
            stroke-width="8"
            stroke-linecap="butt"
            stroke-dasharray="104 35"
            stroke-dashoffset="0"
          />
        </svg>
        <div class="color-info">
          <div class="color-name">{{ item.name }}</div>
          <div class="color-value" :style="{ color: item.color }">{{ item.color }}</div>
        </div>
      </div>
    </div>
    <!-- #endregion theme-colors-auxiliary -->
  </ScreenItem>
  <ScreenItem title="文字颜色">
    <!-- #region theme-colors-text -->
    <!-- 文字颜色 -->
    <div class="color-grid">
      <div v-for="item in textColors" :key="item.color" class="color-item">
        <svg class="color-ring" viewBox="0 0 60 60" :style="{ filter: `drop-shadow(0 0 12px ${item.color})` }">
          <circle
            cx="30"
            cy="30"
            r="22"
            fill="none"
            :stroke="item.color"
            stroke-width="8"
            stroke-linecap="butt"
            stroke-dasharray="104 35"
            stroke-dashoffset="0"
          />
        </svg>
        <div class="color-info">
          <div class="color-name">{{ item.name }}</div>
          <div class="color-value" :style="{ color: item.color }">{{ item.color }}</div>
        </div>
      </div>
    </div>
    <!-- #endregion theme-colors-text -->
  </ScreenItem>
  <ScreenItem title="告警颜色">
    <!-- #region theme-colors-alert -->
    <!-- 告警颜色 -->
    <div class="color-grid">
      <div v-for="item in alertColors" :key="item.color" class="color-item">
        <svg class="color-ring" viewBox="0 0 60 60" :style="{ filter: `drop-shadow(0 0 12px ${item.color})` }">
          <circle
            cx="30"
            cy="30"
            r="22"
            fill="none"
            :stroke="item.color"
            stroke-width="8"
            stroke-linecap="butt"
            stroke-dasharray="104 35"
            stroke-dashoffset="0"
          />
        </svg>
        <div class="color-info">
          <div class="color-name">{{ item.name }}</div>
          <div class="color-value" :style="{ color: item.color }">{{ item.color }}</div>
        </div>
      </div>
    </div>
    <!-- #endregion theme-colors-alert -->
  </ScreenItem>
</template>

<style scoped>
@import "./color.css";
</style>
