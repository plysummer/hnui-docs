<script setup></script>

<template>
  <!-- #region breadcrumb-Icon -->
  <nav class="hnui-breadcrumb">
    <div class="hnui-breadcrumb-item">
      <a href="javascript:;" class="hnui-breadcrumb-link">
        <i class="hnui-icon hnui-icon-bullet-point"></i>
        上级页面
      </a>
    </div>
    <span class="hnui-breadcrumb-separator">
      <i class="hnui-icon hnui-icon-chevron-right"></i>
    </span>
    <div class="hnui-breadcrumb-item">
      <a href="javascript:;" class="hnui-breadcrumb-link">
        <i class="hnui-icon hnui-icon-bullet-point"></i>
        上级页面
      </a>
    </div>
    <span class="hnui-breadcrumb-separator">
      <i class="hnui-icon hnui-icon-chevron-right"></i>
    </span>
    <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
      <span class="hnui-breadcrumb-link">
        <i class="hnui-icon hnui-icon-bullet-point"></i>
        当前页面
      </span>
    </div>
  </nav>
  <!-- #endregion breadcrumb-Icon -->
</template>

<style scoped>
@import "./breadcrumb.css";
</style>
