<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

// 数值/英文字体规范展示
const fontSpecs = [
  {
    size: '32px',
    weight: 'Bold',
    type: 'D-DIN',
    usage: '数值',
    class: 'font-num-lg',
    sample: '1,234,567',
  },
  {
    size: '16/14/12px',
    weight: 'Bold',
    type: 'D-DIN',
    usage: '数值、英文',
    class: 'font-num-md',
    sample: '123.45%',
  },
];
</script>

<template>
  <ScreenItem title="数值英文字号">
    <!-- #region font-number -->
    <div class="font-showcase">
      <table class="font-table">
        <thead>
          <tr>
            <th>Size</th>
            <th>Font weight</th>
            <th>Type</th>
            <th>适用范围</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="spec in fontSpecs" :key="spec.size">
            <td>{{ spec.size }}</td>
            <td>{{ spec.weight }}</td>
            <td>
              <span :class="spec.class">{{ spec.sample }}</span>
            </td>
            <td>{{ spec.usage }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- #endregion font-number -->
  </ScreenItem>
</template>

<style scoped>
@import './font.css';
</style>
