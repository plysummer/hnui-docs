<script setup></script>

<template>
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <!-- #region breadcrumb-Size-Small -->
    <nav class="hnui-breadcrumb hnui-breadcrumb-sm">
      <div class="hnui-breadcrumb-item">
        <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
      </div>
      <span class="hnui-breadcrumb-separator">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </span>
      <div class="hnui-breadcrumb-item">
        <a href="javascript:;" class="hnui-breadcrumb-link">面包屑文案超长示例</a>
      </div>
      <span class="hnui-breadcrumb-separator">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </span>
      <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
        <span class="hnui-breadcrumb-link">当前页面</span>
      </div>
    </nav>
    <!-- #endregion breadcrumb-Size-Small -->

    <!-- #region breadcrumb-Size-Default -->
    <nav class="hnui-breadcrumb">
      <div class="hnui-breadcrumb-item">
        <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
      </div>
      <span class="hnui-breadcrumb-separator">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </span>
      <div class="hnui-breadcrumb-item">
        <a href="javascript:;" class="hnui-breadcrumb-link">面包屑文案超长示例</a>
      </div>
      <span class="hnui-breadcrumb-separator">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </span>
      <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
        <span class="hnui-breadcrumb-link">当前页面</span>
      </div>
    </nav>
    <!-- #endregion breadcrumb-Size-Default -->

    <!-- #region breadcrumb-Size-Large -->
    <nav class="hnui-breadcrumb hnui-breadcrumb-lg">
      <div class="hnui-breadcrumb-item">
        <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
      </div>
      <span class="hnui-breadcrumb-separator">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </span>
      <div class="hnui-breadcrumb-item">
        <a href="javascript:;" class="hnui-breadcrumb-link">面包屑文案超长示例</a>
      </div>
      <span class="hnui-breadcrumb-separator">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </span>
      <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
        <span class="hnui-breadcrumb-link">当前页面</span>
      </div>
    </nav>
    <!-- #endregion breadcrumb-Size-Large -->
  </div>
</template>

<style scoped>
@import "./breadcrumb.css";
</style>
