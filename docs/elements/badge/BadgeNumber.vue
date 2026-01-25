<script setup></script>

<template>
  <div class="docs-demo-items-badge">
    <!-- #region badge-number-button -->
    <div class="hnui-badge">
      <button class="hnui-btn">填充按钮</button>
      <span class="hnui-badge-count">2</span>
    </div>
    <!-- #endregion badge-number-button -->
    <!-- #region badge-number-icon-99 -->
    <div class="hnui-badge">
      <button class="hnui-btn hnui-btn-icon">
        <i class="hnui-icon hnui-icon-mail"></i>
      </button>
      <span class="hnui-badge-count">99</span>
    </div>
    <!-- #endregion badge-number-icon-99 -->
    <!-- #region badge-number-icon-99plus -->
    <div class="hnui-badge">
      <button class="hnui-btn hnui-btn-icon">
        <i class="hnui-icon hnui-icon-mail"></i>
      </button>
      <span class="hnui-badge-count">99+</span>
    </div>
    <!-- #endregion badge-number-icon-99plus -->
  </div>
</template>

<style scoped>
@import './badge.css';
.docs-demo-items-badge {
  display: flex;
  flex-direction: row;
  gap: 24px;
  align-items: center;
}
</style>
