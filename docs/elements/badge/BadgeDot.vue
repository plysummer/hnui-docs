<script setup>
import IconUser from "../icon/IconUser.vue";
</script>

<template>
  <div class="docs-demo-items-badge">
    <!-- #region badge-dot-button -->
    <div class="hnui-badge">
      <button class="hnui-btn">填充按钮</button>
      <span class="hnui-badge-dot"></span>
    </div>
    <!-- #endregion badge-dot-button -->
    <!-- #region badge-dot-icon -->
    <div class="hnui-badge">
      <button class="hnui-btn hnui-btn-icon">
        <i class="hnui-icon hnui-icon-mail"></i>
      </button>
      <span class="hnui-badge-dot"></span>
    </div>
    <!-- #endregion badge-dot-icon -->
    <!-- #region badge-dot-text -->
    <div class="hnui-badge">
      <span>解锁新徽章</span>
      <span class="hnui-badge-dot"></span>
    </div>
    <!-- #endregion badge-dot-text -->
    <!-- #region badge-dot-setup -->
    <div class="hnui-badge">
      <IconUser class="hnui-icon"></IconUser>
      <span class="hnui-badge-dot"></span>
    </div>
    <!-- #endregion badge-dot-setup -->
  </div>
</template>

<style scoped>
@import "./badge.css";
.docs-demo-items-badge {
  display: flex;
  flex-direction: row;
  gap: 24px;
  align-items: center;
}
</style>
