<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './tag.css';
</script>

<template>
  <ScreenItem title="次按钮">
    <!-- #region tag-secondary -->
    <div class="button-demo">
    <div class="demo-section">
      <h4 class="demo-title">已激活</h4>
      <div class="button-group">
        <button class="hn-button hn-button--secondary is-active hn-button--small">已激活</button>
        <span class="size-label">H:24px</span>
      </div>
      <div class="button-group">
        <button class="hn-button hn-button--secondary is-active hn-button--medium">已激活</button>
        <span class="size-label">H:28px</span>
      </div>
      <div class="button-group">
        <button class="hn-button hn-button--secondary is-active hn-button--large">已激活</button>
        <span class="size-label">H:32px</span>
      </div>
    </div>

    <div class="demo-section">
      <h4 class="demo-title">未激活</h4>
      <div class="button-group">
        <button class="hn-button hn-button--secondary hn-button--small">未激活</button>
        <span class="size-label">H:24px</span>
      </div>
      <div class="button-group">
        <button class="hn-button hn-button--secondary hn-button--medium">未激活</button>
        <span class="size-label">H:28px</span>
      </div>
      <div class="button-group">
        <button class="hn-button hn-button--secondary hn-button--large">未激活</button>
        <span class="size-label">H:32px</span>
      </div>
    </div>
  </div>
  <!-- #endregion tag-secondary -->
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
