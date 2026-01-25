<script setup></script>

<template>
  <div class="docs-demo-items">
    <!-- #region progress-linear-base -->
    <div class="hnui-progress-linear hnui-progress-linear-inner">
      <div class="hnui-progress-linear-track">
        <div class="hnui-progress-linear-bar" :style="{ width: '80%' }">
          <div class="hnui-progress-linear-inner-text">80%</div>
        </div>
      </div>
    </div>
    <!-- #endregion progress-linear-base -->

    <div style="margin-top: 40px; color: var(--hnui-neutral-color-4)">
      进度0–10%时数字位置出现在目前进度的右边区域
    </div>
    <!-- #region progress-linear-inner -->
    <div
      class="hnui-progress-linear hnui-progress-linear-inner is-low"
      style="margin-top: 16px"
    >
      <div class="hnui-progress-linear-track">
        <div class="hnui-progress-linear-bar" :style="{ width: '10%' }"></div>
        <div class="hnui-progress-linear-inner-text">10%</div>
      </div>
    </div>
    <!-- #endregion progress-linear-inner -->
  </div>
</template>

<style scoped>
@import "./progress.css";
</style>
