<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './data-entry.css';

const emptyInput = ref('');
const filledInput = ref('示例文字');
</script>

<template>
  <ScreenItem title="输入框">
    <!-- #region data-entry-input -->
    <div class="demo-grid">
      <div class="hn-form-item">
        <label class="hn-form-label">未输入</label>
        <input
          v-model="emptyInput"
          class="hn-input"
          type="text"
          placeholder="请输入"
        />
      </div>
      <div class="hn-form-item">
        <label class="hn-form-label">已输入</label>
        <input
          v-model="filledInput"
          class="hn-input"
          type="text"
        />
      </div>
    </div>
    <!-- #endregion data-entry-input -->
  </ScreenItem>
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
  max-width: 800px;
}
</style>
