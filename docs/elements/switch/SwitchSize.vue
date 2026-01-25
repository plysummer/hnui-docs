<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="小尺寸">
      <!-- #region switch-Size-sm -->
      <div class="hnui-switch hnui-switch-sm hnui-switch-off"></div>
      <div class="hnui-switch hnui-switch-sm hnui-switch-on"></div>
      <!-- #endregion switch-Size-sm -->
    </DocItem>
    <DocItem label="中尺寸">
      <!-- #region switch-Size -->
      <div class="hnui-switch hnui-switch-off"></div>
      <div class="hnui-switch hnui-switch-on"></div>
      <!-- #endregion switch-Size -->
    </DocItem>
    <DocItem label="大尺寸">
      <!-- #region switch-Size-lg -->
      <div class="hnui-switch hnui-switch-lg hnui-switch-off"></div>
      <div class="hnui-switch hnui-switch-lg hnui-switch-on"></div>
      <!-- #endregion switch-Size-lg -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./switch.css";
</style>
