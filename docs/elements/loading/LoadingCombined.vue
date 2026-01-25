<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <DocItem :col="4">
      <!-- #region loading-combined -->
      <div class="hnui-loading">
        <span class="hnui-loading-icon"></span>
        <span class="hnui-loading-text">加载中...</span>
      </div>
      <!-- #endregion loading-combined -->
    </DocItem>
  </div>
</template>

<style scoped>
@import './loading.css';
</style>
