<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './tag.css';
</script>

<template>
  <ScreenItem title="文字按钮">
    <!-- #region tag-text -->
    <div class="button-demo">
    <div class="demo-section">
      <h4 class="demo-title">文字按钮</h4>
      <div class="button-group">
        <button class="hn-button hn-button--text hn-button--small">输入文本</button>
        <span class="size-label">H:24px</span>
      </div>
      <div class="button-group">
        <button class="hn-button hn-button--text hn-button--medium">输入文本</button>
        <span class="size-label">H:28px</span>
      </div>
      <div class="button-group">
        <button class="hn-button hn-button--text hn-button--large">输入文本</button>
        <span class="size-label">H:32px</span>
      </div>
    </div>
  </div>
  <!-- #endregion tag-text -->
  </ScreenItem>
</template>

<style scoped>
.button-demo {
  padding: 24px;
  background: transparent;
}

.demo-section {
  margin-bottom: 32px;
}

.demo-title {
  color: var(--hn-color-text-white);
  font-size: 14px;
  margin-bottom: 16px;
  font-weight: 500;
}

.button-group {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-right: 32px;
  margin-bottom: 12px;
}

.size-label {
  color: var(--hn-text-level-4);
  font-size: 12px;
}
</style>
