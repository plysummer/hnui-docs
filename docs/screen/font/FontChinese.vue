<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

// 中文字体规范展示
const fontSpecs = [
  {
    size: '28px',
    weight: 'Regular',
    type: '斗鱼追光体',
    usage: '头部标题栏',
    class: 'font-h1',
    sample: '斗鱼追光体',
  },
  {
    size: '16px',
    weight: 'Bold',
    type: '思源黑体',
    usage: '标题',
    class: 'font-h2',
    sample: '思源黑体',
  },
  {
    size: '14px',
    weight: 'Bold',
    type: '思源黑体',
    usage: '小标题、按钮文字',
    class: 'font-h3',
    sample: '思源黑体',
  },
  {
    size: '14px',
    weight: 'Medium',
    type: '思源黑体',
    usage: '正文',
    class: 'font-body',
    sample: '思源黑体',
  },
  {
    size: '12px',
    weight: 'Regular',
    type: '思源黑体',
    usage: '辅助文字',
    class: 'font-caption',
    sample: '思源黑体',
  },
];
</script>

<template>
  <ScreenItem title="字号">
    <!-- #region font-chinese -->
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
          <tr v-for="spec in fontSpecs" :key="spec.size + spec.weight">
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
    <!-- #endregion font-chinese -->
  </ScreenItem>
</template>

<style scoped>
@import './font.css';
</style>
