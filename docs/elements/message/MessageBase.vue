<script setup>
import IconHelpCircleFilled from "../icon/IconHelpCircleFilled.vue";
import IconWarningCircleFilled from "../icon/IconWarningCircleFilled.vue";
import IconErrorCircleFilled from "../icon/IconErrorCircleFilled.vue";
</script>

<template>
  <div class="docs-demo-items">
    <!-- #region message-Base-Info -->
    <div class="hnui-message hnui-message-info">
      <span class="hnui-message-icon">
        <IconWarningCircleFilled />
      </span>
      <span class="hnui-message-content"
        >用于表示普通操作信息提示,可关闭,通常信息较长</span
      >
    </div>
    <!-- #endregion message-Base-Info -->

    <!-- #region message-Base-Help -->
    <div class="hnui-message hnui-message-help">
      <span class="hnui-message-icon">
        <IconHelpCircleFilled />
      </span>
      <span class="hnui-message-content"
        >用于表示普通操作信息提示,可关闭,通常信息较长</span
      >
    </div>
    <!-- #endregion message-Base-Help -->

    <!-- #region message-Base-Success -->
    <div class="hnui-message hnui-message-success">
      <span class="hnui-message-icon">
        <i class="hnui-icon-check-circle-filled"></i>
      </span>
      <span class="hnui-message-content"
        >用于表示普通操作信息提示,可关闭,通常信息较长</span
      >
    </div>
    <!-- #endregion message-Base-Success -->

    <!-- #region message-Base-Warning -->
    <div class="hnui-message hnui-message-warning">
      <span class="hnui-message-icon">
        <IconWarningCircleFilled />
      </span>
      <span class="hnui-message-content"
        >用于表示普通操作信息提示,可关闭,通常信息较长</span
      >
    </div>
    <!-- #endregion message-Base-Warning -->

    <!-- #region message-Base-Error -->
    <div class="hnui-message hnui-message-error">
      <span class="hnui-message-icon">
        <IconErrorCircleFilled />
      </span>
      <span class="hnui-message-content"
        >用于表示普通操作信息提示,可关闭,通常信息较长</span
      >
    </div>
    <!-- #endregion message-Base-Error -->

    <!-- #region message-Base-Loading -->
    <div class="hnui-message hnui-message-loading">
      <span class="hnui-message-icon">
        <span class="hnui-loading-icon"></span>
      </span>
      <span class="hnui-message-content"
        >用于表示普通操作信息提示,可关闭,通常信息较长</span
      >
    </div>
    <!-- #endregion message-Base-Loading -->
  </div>
</template>

<style scoped>
@import "./message.css";
</style>
