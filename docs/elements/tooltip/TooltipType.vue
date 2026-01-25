<script setup>
import { onMounted } from 'vue';
import DocItem from "../../components/DocItem.vue";

onMounted(() => {
  // 动态加载 tooltip.js
  if (!document.getElementById('tooltip-js')) {
    const script = document.createElement('script');
    script.id = 'tooltip-js';
    script.src = '/elements/tooltip/tooltip.js';
    document.head.appendChild(script);
  }
});
</script>

<template>
  <div class="docs-demo-items">
    <DocItem label="带箭头的文字提示">
      <!-- #region tooltip-type-arrow -->
      <div class="hnui-tooltip hnui-tooltip-top">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-type-arrow -->
    </DocItem>

    <DocItem label="不带箭头的文字提示">
      <!-- #region tooltip-type-no-arrow -->
      <div class="hnui-tooltip hnui-tooltip-top hnui-tooltip-no-arrow">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-type-no-arrow -->
    </DocItem>

    <DocItem label="跟随鼠标的文字提示">
      <!-- #region tooltip-type-cursor -->
      <div
        class="hnui-tooltip hnui-tooltip-cursor hnui-tooltip-no-arrow"
        style="display: inline-block; padding: 20px; border: 1px dashed var(--hnui-border-color); border-radius: 6px;"
      >
        <span style="cursor: pointer;">Move your mouse here</span>
        <div class="hnui-tooltip-content">
          跟随鼠标移动
        </div>
      </div>
      <!-- #endregion tooltip-type-cursor -->
    </DocItem>
  </div>
</template>

<style scoped>
@import './tooltip.css';
</style>
