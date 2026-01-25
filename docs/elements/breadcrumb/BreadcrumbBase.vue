<script setup></script>

<template>
  <!-- #region breadcrumb-Base -->
  <nav class="hnui-breadcrumb">
    <div class="hnui-breadcrumb-item">
      <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
    </div>
    <span class="hnui-breadcrumb-separator">
      <i class="hnui-icon hnui-icon-chevron-right"></i>
    </span>
    <div class="hnui-breadcrumb-item">
      <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
    </div>
    <span class="hnui-breadcrumb-separator">
      <i class="hnui-icon hnui-icon-chevron-right"></i>
    </span>
    <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
      <span class="hnui-breadcrumb-link">当前页面</span>
    </div>
  </nav>
  <!-- #endregion breadcrumb-Base -->
</template>

<style scoped>
@import "./breadcrumb.css";
</style>
