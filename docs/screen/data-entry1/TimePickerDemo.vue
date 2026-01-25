<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './data-entry.css';

const emptyTime = ref('');
const filledTime = ref('09:41:36');
</script>

<template>
  <ScreenItem title="时间选择框">
    <!-- #region data-entry-timepicker -->
    <div class="demo-grid">
      <div class="hn-form-item">
        <label class="hn-form-label">未选择</label>
        <div class="time-picker-wrapper">
          <input
            v-model="emptyTime"
            class="hn-time-picker"
            type="time"
            step="1"
            placeholder="选择时间"
          />
        </div>
      </div>
      <div class="hn-form-item">
        <label class="hn-form-label">已择</label>
        <div class="time-picker-wrapper">
          <input
            v-model="filledTime"
            class="hn-time-picker"
            type="time"
            step="1"
          />
        </div>
      </div>
    </div>
    <!-- #endregion data-entry-timepicker -->
  </ScreenItem>
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
  max-width: 800px;
}

.time-picker-wrapper {
  position: relative;
}

/* 自定义时间选择器颜色方案 */
input[type='time']::-webkit-calendar-picker-indicator {
  filter: invert(0.6) sepia(1) saturate(2) hue-rotate(180deg);
  cursor: pointer;
}
</style>
