<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

const borderStyles = [
  { name: '实线', width: '1px', style: 'solid' },
  { name: '虚线', width: '2px', style: 'dashed' }
];
</script>

<template>
  <ScreenItem title="边框">
    <!-- #region border-styles -->
    <div class="border-table">
      <div class="border-header">
        <div>名称</div>
        <div>粗细</div>
        <div>举例</div>
      </div>
      <div v-for="item in borderStyles" :key="item.name" class="border-row">
        <div class="border-name">{{ item.name }}</div>
        <div class="border-spec">{{ item.width }}</div>
        <div>
          <div
            class="border-example"
            :style="{
              borderTop: `${item.width} ${item.style} var(--hn-color-primary)`
            }"
          ></div>
        </div>
      </div>
    </div>
    <!-- #endregion border-styles -->
  </ScreenItem>
</template>

<style scoped>
@import "./border.css";
</style>
