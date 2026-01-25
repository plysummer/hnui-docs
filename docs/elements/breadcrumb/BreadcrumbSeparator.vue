<script setup></script>

<template>
  <!-- #region breadcrumb-Separator -->
  <nav class="hnui-breadcrumb">
    <div class="hnui-breadcrumb-item">
      <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
    </div>
    <span class="hnui-breadcrumb-separator">/</span>
    <div class="hnui-breadcrumb-item">
      <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
    </div>
    <span class="hnui-breadcrumb-separator">/</span>
    <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
      <span class="hnui-breadcrumb-link">当前页面</span>
    </div>
  </nav>
  <!-- #endregion breadcrumb-Separator -->
</template>

<style scoped>
@import "./breadcrumb.css";
</style>
