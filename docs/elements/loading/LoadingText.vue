<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <DocItem :col="4">
      <!-- #region loading-text -->
      <div class="hnui-loading">
        <span class="hnui-loading-text">加载中...</span>
      </div>
      <!-- #endregion loading-text -->
    </DocItem>
  </div>
</template>

<style scoped>
@import './loading.css';
</style>
