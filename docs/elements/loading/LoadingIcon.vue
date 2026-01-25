<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <DocItem :col="4">
      <!-- #region loading-icon -->
      <div class="hnui-loading">
        <span class="hnui-loading-icon"></span>
      </div>
      <!-- #endregion loading-icon -->
    </DocItem>
  </div>
</template>

<style scoped>
@import './loading.css';
</style>
