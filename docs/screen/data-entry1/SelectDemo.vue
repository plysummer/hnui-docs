<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './data-entry.css';

const emptySelect = ref('');
const activeSelect = ref('option1');
const filledSelect = ref('option1');
</script>

<template>
  <ScreenItem title="选择器">
    <!-- #region data-entry-select -->
    <div class="demo-grid">
      <div class="hn-form-item">
        <label class="hn-form-label">未选择</label>
        <select v-model="emptySelect" class="hn-select">
          <option value="" disabled>请选择</option>
          <option value="option1">选项一</option>
          <option value="option2">选项二</option>
          <option value="option3">选项三</option>
        </select>
      </div>
      <div class="hn-form-item">
        <label class="hn-form-label">选择中</label>
        <select v-model="activeSelect" class="hn-select">
          <option value="option1">选项一</option>
          <option value="option2">选项二</option>
          <option value="option3">选项三</option>
        </select>
      </div>
      <div class="hn-form-item">
        <label class="hn-form-label">已选择</label>
        <select v-model="filledSelect" class="hn-select">
          <option value="option1">选项一</option>
          <option value="option2">选项二</option>
          <option value="option3">选项三</option>
        </select>
      </div>
    </div>
    <!-- #endregion data-entry-select -->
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
