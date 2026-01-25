<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './selection.css';

const sourceItems = ref([
  { id: 1, label: '未选中项', checked: false, disabled: false },
  { id: 2, label: '选中项', checked: true, disabled: false },
  { id: 3, label: '未选失效项', checked: false, disabled: true },
  { id: 4, label: '选中失效项', checked: true, disabled: true },
  { id: 5, label: '未选中项', checked: false, disabled: false },
  { id: 6, label: '未选中项', checked: false, disabled: false }
]);

const targetItems = ref([
  { id: 7, label: '未选中项', checked: false, disabled: false },
  { id: 8, label: '未选中项', checked: false, disabled: false }
]);

const moveToTarget = () => {
  const checkedItems = sourceItems.value.filter((item) => item.checked);
  if (checkedItems.length === 0) return;

  targetItems.value.push(...checkedItems.map((item) => ({ ...item, checked: false })));
  sourceItems.value = sourceItems.value.filter((item) => !item.checked);
};

const moveToSource = () => {
  const checkedItems = targetItems.value.filter((item) => item.checked);
  if (checkedItems.length === 0) return;

  sourceItems.value.push(...checkedItems.map((item) => ({ ...item, checked: false })));
  targetItems.value = targetItems.value.filter((item) => !item.checked);
};
</script>

<template>
  <ScreenItem title="穿梭框">
    <!-- #region selection-transfer -->
    <div class="hn-transfer">
      <!-- 源列表 -->
      <div class="hn-transfer-panel">
        <div class="hn-transfer-header">源列表</div>
        <div class="hn-transfer-body">
          <label v-for="item in sourceItems" :key="item.id" class="hn-transfer-item hn-checkbox">
            <input type="checkbox" v-model="item.checked" :disabled="item.disabled" />
            <span class="hn-checkbox-label">{{ item.label }}</span>
          </label>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="hn-transfer-operations">
        <button class="hn-transfer-button" @click="moveToTarget" title="移至右侧">→</button>
        <button class="hn-transfer-button" @click="moveToSource" title="移至左侧">←</button>
      </div>

      <!-- 目标列表 -->
      <div class="hn-transfer-panel">
        <div class="hn-transfer-header">目的列表</div>
        <div class="hn-transfer-body">
          <label v-for="item in targetItems" :key="item.id" class="hn-transfer-item hn-checkbox">
            <input type="checkbox" v-model="item.checked" :disabled="item.disabled" />
            <span class="hn-checkbox-label">{{ item.label }}</span>
          </label>
        </div>
      </div>
    </div>
    <!-- #endregion selection-transfer -->
  </ScreenItem>
</template>

<style scoped>
/* TransferDemo 特定样式 */
</style>
