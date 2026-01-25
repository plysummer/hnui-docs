<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <DocItem label="小尺寸（弹窗/小卡片）" :col="4">
      <!-- #region loading-size-small -->
      <div class="hnui-loading hnui-loading-small">
        <span class="hnui-loading-icon"></span>
        <span class="hnui-loading-text">加载中...</span>
      </div>
      <!-- #endregion loading-size-small -->
    </DocItem>
    <DocItem label="中尺寸（表格/卡片）" :col="4">
      <!-- #region loading-size-medium -->
      <div class="hnui-loading hnui-loading-medium">
        <span class="hnui-loading-icon"></span>
        <span class="hnui-loading-text">加载中...</span>
      </div>
      <!-- #endregion loading-size-medium -->
    </DocItem>
    <DocItem label="大尺寸（表格/卡片）" :col="4">
      <!-- #region loading-size-large -->
      <div class="hnui-loading hnui-loading-large">
        <span class="hnui-loading-icon"></span>
        <span class="hnui-loading-text">加载中...</span>
      </div>
      <!-- #endregion loading-size-large -->
    </DocItem>
  </div>
</template>

<style scoped>
@import './loading.css';
</style>
