<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

const radiusStyles = [
  { name: '无圆角', radius: '0px' },
  { name: '小圆角', radius: '2px' },
  { name: '中圆角', radius: '4px' },
  { name: '大圆角', radius: '8px' }
];
</script>

<template>
  <ScreenItem title="圆角">
    <!-- #region border-radius -->
    <div class="radius-grid">
      <div v-for="item in radiusStyles" :key="item.name" class="radius-item">
        <div class="radius-box" :style="{ borderRadius: item.radius }">
          <div class="radius-label">{{ item.name }}</div>
          <div class="radius-value">{{ item.radius }}</div>
        </div>
      </div>
    </div>
    <!-- #endregion border-radius -->
  </ScreenItem>
</template>

<style scoped>
@import "./border.css";
</style>
