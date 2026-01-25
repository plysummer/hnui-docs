<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './selection.css';

const uncheckedNormal = ref(false);
const uncheckedNormal2 = ref(false);
const checked = ref(true);
const uncheckedDisabled = ref(false);
const checkedDisabled = ref(true);
</script>

<template>
  <ScreenItem title="多选框">
    <!-- #region selection-checkbox -->
    <div class="demo-grid">
      <label class="hn-checkbox">
        <input type="checkbox" v-model="uncheckedNormal" />
        <span class="hn-checkbox-label">未选中项</span>
      </label>
      <label class="hn-checkbox">
        <input type="checkbox" v-model="uncheckedNormal2" />
        <span class="hn-checkbox-label">未选中项</span>
      </label>
      <label class="hn-checkbox">
        <input type="checkbox" v-model="checked" />
        <span class="hn-checkbox-label">选中项</span>
      </label>
      <label class="hn-checkbox">
        <input type="checkbox" v-model="uncheckedDisabled" disabled />
        <span class="hn-checkbox-label">未选失效项</span>
      </label>
      <label class="hn-checkbox">
        <input type="checkbox" v-model="checkedDisabled" disabled />
        <span class="hn-checkbox-label">选中失效项</span>
      </label>
    </div>
    <!-- #endregion selection-checkbox -->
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
