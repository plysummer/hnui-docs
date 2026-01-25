<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

const brandLevels = [
  { level: 1, color: '#72B7FF', varName: '--hn-brand-level-1' },
  { level: 2, color: '#439FFF', varName: '--hn-brand-level-2' },
  { level: 3, color: '#1377FF', varName: '--hn-brand-level-3' },
  { level: 4, color: '#133EF1', varName: '--hn-brand-level-4' },
  { level: 5, color: '#000BDA', varName: '--hn-brand-level-5' }
];

const textLevels = [
  { level: 1, color: '#FFFFFF', varName: '--hn-text-level-1' },
  { level: 2, color: '#D8E4F4', varName: '--hn-text-level-2' },
  { level: 3, color: '#A3C0E5', varName: '--hn-text-level-3' },
  { level: 4, color: '#759DCF', varName: '--hn-text-level-4' },
  { level: 5, color: '#426FA9', varName: '--hn-text-level-5' }
];
</script>

<template>
  <div class="level-wrapper">
    <ScreenItem title="品牌梯度色">
      <!-- #region level-colors-brand -->
      <!-- 品牌梯度色 -->
      <div class="level-column">
        <div class="level-stack">
          <div v-for="item in brandLevels" :key="item.level" class="level-row">
            <div class="level-bar" :style="{ backgroundColor: item.color }"></div>
            <div class="level-value" :style="{ color: item.color }">{{ item.color }}</div>
          </div>
        </div>
      </div>
      <!-- #endregion level-colors-brand -->
    </ScreenItem>

    <ScreenItem title="白色梯度色（文字）">
      <!-- #region level-colors-text -->
      <!-- 白色梯度色（文字） -->
      <div class="level-column">
        <div class="level-stack">
          <div v-for="item in textLevels" :key="item.level" class="level-row">
            <div class="level-bar" :style="{ backgroundColor: item.color }"></div>
            <div class="level-value" :style="{ color: item.color }">{{ item.color }}</div>
          </div>
        </div>
      </div>
      <!-- #endregion level-colors-text -->
    </ScreenItem>
  </div>
</template>

<style scoped>
@import "./color.css";
</style>
