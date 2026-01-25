<script setup>
</script>

<template>
  <div class="docs-demo-items">
    <!-- #region progress-circle -->
    <div class="hnui-progress-circle" :style="{ width: 120 + 'px', height: 120 + 'px' }">
      <svg class="hnui-progress-circle-svg" :width="120" :height="120">
        <circle
          class="hnui-progress-circle-track"
          :cx="120 / 2"
          :cy="120 / 2"
          :r="(120 - 8) / 2"
        />
        <circle
          class="hnui-progress-circle-bar"
          :cx="120 / 2"
          :cy="120 / 2"
          :r="(120 - 8) / 2"
          :stroke-dasharray="2 * Math.PI * ((120 - 8) / 2)"
          :stroke-dashoffset="2 * Math.PI * ((120 - 8) / 2) - (30 / 100) * 2 * Math.PI * ((120 - 8) / 2)"
        />
      </svg>
      <div class="hnui-progress-circle-content">30%</div>
    </div>
    <!-- #endregion progress-circle -->
  </div>
</template>

<style scoped>
@import "./progress.css";
</style>
