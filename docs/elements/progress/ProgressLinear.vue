<script setup>
</script>

<template>
  <div class="docs-demo-items">
    <!-- #region progress-linear -->
    <div class="hnui-progress-linear">
      <div class="hnui-progress-linear-track">
        <div
          class="hnui-progress-linear-bar"
          :style="{ width: 80 + '%' }"
        ></div>
      </div>
      <div class="hnui-progress-linear-text">80%</div>
    </div>
    <!-- #endregion progress-linear -->
  </div>
</template>

<style scoped>
@import "./progress.css";
</style>
