<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './selection.css';

const selected = ref('option3');
const disabledSelected = ref('option5');
</script>

<template>
  <ScreenItem title="单选框">
    <!-- #region selection-radio -->
    <div class="demo-grid">
      <label class="hn-radio">
        <input type="radio" value="option1" v-model="selected" />
        <span class="hn-radio-label">未选中项</span>
      </label>
      <label class="hn-radio">
        <input type="radio" value="option2" v-model="selected" />
        <span class="hn-radio-label">未选择项</span>
      </label>
      <label class="hn-radio">
        <input type="radio" value="option3" v-model="selected" />
        <span class="hn-radio-label">选中项</span>
      </label>
      <label class="hn-radio">
        <input type="radio" value="option4" v-model="disabledSelected" disabled />
        <span class="hn-radio-label">未选失效项</span>
      </label>
      <label class="hn-radio">
        <input type="radio" value="option5" v-model="disabledSelected" disabled />
        <span class="hn-radio-label">选中失效项</span>
      </label>
    </div>
    <!-- #endregion selection-radio -->
  </ScreenItem>
</template>

<style scoped>
.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 16px;
  max-width: 800px;
}
</style>
