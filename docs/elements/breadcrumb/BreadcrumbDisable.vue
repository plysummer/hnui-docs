<script setup></script>

<template>
  <!-- #region breadcrumb-Disable -->
  <nav class="hnui-breadcrumb">
    <div class="hnui-breadcrumb-item">
      <span class="hnui-breadcrumb-link hnui-breadcrumb-link">上级页面</span>
    </div>
    <span class="hnui-breadcrumb-separator">
      <i class="hnui-icon hnui-icon-chevron-right"></i>
    </span>
    <div class="hnui-breadcrumb-item">
      <span class="hnui-breadcrumb-link hnui-breadcrumb-link-disabled">上级页面</span>
    </div>
    <span class="hnui-breadcrumb-separator">
      <i class="hnui-icon hnui-icon-chevron-right"></i>
    </span>
    <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
      <span class="hnui-breadcrumb-link">当前页面</span>
    </div>
  </nav>
  <!-- #endregion breadcrumb-Disable -->
</template>

<style scoped>
@import "./breadcrumb.css";
</style>
