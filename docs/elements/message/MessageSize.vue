<script setup>
import IconWarningCircleFilled from "../icon/IconWarningCircleFilled.vue";
</script>

<template>
  <div class="docs-demo-items">
    <!-- #region message-Size-Default -->
    <div class="hnui-message hnui-message-info">
      <span class="hnui-message-icon">
        <IconWarningCircleFilled />
      </span>
      <span class="hnui-message-content">用于表示普通操作信息提示,可关闭,通常信息较长</span>
    </div>
    <!-- #endregion message-Size-Default -->

    <!-- #region message-Size-Large -->
    <div class="hnui-message hnui-message-info hnui-message-lg">
      <span class="hnui-message-icon">
        <IconWarningCircleFilled />
      </span>
      <span class="hnui-message-content">用于表示普通操作信息提示,可关闭,通常信息较长</span>
      <span class="hnui-message-close">
        <i class="hnui-icon hnui-icon-close"></i>
      </span>
    </div>
    <!-- #endregion message-Size-Large -->
  </div>
</template>

<style scoped>
@import "./message.css";
</style>
