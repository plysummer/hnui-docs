<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

const gradients = [
  { name: '品牌色渐变01', from: '#A1CFFF', to: '#439FFF', varName: '--hn-gradient-brand' },
  { name: '蓝色渐变02', from: '#7FB2FF', to: '#0066FF', varName: '--hn-gradient-blue' },
  { name: '红色渐变03', from: '#E98197', to: '#E98197', varName: '--hn-gradient-red' },
  { name: '蓝青色渐变04', from: '#00D4FF', to: '#00FFB7', varName: '--hn-gradient-cyan' },
  { name: '警告渐变05', from: '#FFE799', to: '#FFC300', varName: '--hn-gradient-warning' },
  { name: '绿色渐变06', from: '#8CF7B7', to: '#00FF4D', varName: '--hn-gradient-green' },
  { name: '白色渐变07', from: '#FFFFFF', to: '#A3C0E5', varName: '--hn-gradient-white' },
  { name: '紫色渐变08', from: '#D47FFF', to: '#AA00FF', varName: '--hn-gradient-purple' }
];
</script>

<template>
  <ScreenItem>
    <!-- #region gradient-colors -->
    <div class="gradient-grid">
      <div v-for="item in gradients" :key="item.name" class="gradient-item">
        <div class="gradient-name">{{ item.name }}</div>
        <div
          class="gradient-bar"
          :style="{ background: `linear-gradient(90deg, ${item.from} 0%, ${item.to} 100%)` }"
        ></div>
        <div class="gradient-values">
          <span class="gradient-value" :style="{ color: item.from }">{{ item.from }}</span>
          <span class="gradient-value" :style="{ color: item.to }">{{ item.to }}</span>
        </div>
      </div>
    </div>
    <!-- #endregion gradient-colors -->
  </ScreenItem>
</template>

<style scoped>
@import "./color.css";
</style>
