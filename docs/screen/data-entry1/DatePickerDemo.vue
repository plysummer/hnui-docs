<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './data-entry.css';

const emptyDate = ref('');
const filledDate = ref('2024-03-26');
</script>

<template>
  <ScreenItem title="日期选择框">
    <!-- #region data-entry-datepicker -->
    <div class="demo-grid">
      <div class="hn-form-item">
        <label class="hn-form-label">未选择</label>
        <div class="date-picker-wrapper">
          <input
            v-model="emptyDate"
            class="hn-date-picker"
            type="date"
            placeholder="开始日期"
          />
        </div>
      </div>
      <div class="hn-form-item">
        <label class="hn-form-label">已选择</label>
        <div class="date-picker-wrapper">
          <input
            v-model="filledDate"
            class="hn-date-picker"
            type="date"
          />
        </div>
      </div>
    </div>
    <!-- #endregion data-entry-datepicker -->
  </ScreenItem>
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
  max-width: 800px;
}

.date-picker-wrapper {
  position: relative;
}

/* 自定义日期选择器颜色方案 */
input[type='date']::-webkit-calendar-picker-indicator {
  filter: invert(0.6) sepia(1) saturate(2) hue-rotate(180deg);
  cursor: pointer;
}
</style>
