<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="默认">
      <!-- #region switch-Status-Default -->
      <div class="hnui-switch hnui-switch-off"></div>
      <div class="hnui-switch hnui-switch-on"></div>
      <!-- #endregion switch-Status-Default -->
    </DocItem>
    <DocItem label="加载状态">
      <!-- #region switch-Status-Loading -->
      <div class="hnui-switch hnui-switch-off hnui-switch-loading">
        <div class="hnui-switch-loading-icon">
          <svg class="hnui-switch-loading-spinner" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 8 2 A 6 6 0 0 1 14 8" stroke="#1F78FF" stroke-width="2.5" stroke-linecap="round" fill="none" />
          </svg>
        </div>
      </div>
      <div class="hnui-switch hnui-switch-on hnui-switch-loading">
        <div class="hnui-switch-loading-icon">
          <svg class="hnui-switch-loading-spinner" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 8 2 A 6 6 0 0 1 14 8" stroke="#1F78FF" stroke-width="2.5" stroke-linecap="round" fill="none" />
          </svg>
        </div>
      </div>
      <!-- #endregion switch-Status-Loading -->
    </DocItem>
    <DocItem label="禁用状态">
      <!-- #region switch-Status-Disabled -->
      <div class="hnui-switch hnui-switch-off hnui-switch-disabled"></div>
      <div class="hnui-switch hnui-switch-on hnui-switch-disabled"></div>
      <!-- #endregion switch-Status-Disabled -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./switch.css";
</style>
