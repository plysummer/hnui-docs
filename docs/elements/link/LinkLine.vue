<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Underline" LabelWidth="100px">
      <!-- #region link-Underline -->
      <a href="javascript:;" class="hnui-link hnui-link-primary hover-underline">主要链接</a>
      <span class="hnui-link hnui-link-success hover-underline">成功链接</span>
      <div class="hnui-link hnui-link-warning hover-underline">警告链接</div>
      <a href="javascript:;" class="hnui-link hnui-link-danger hover-underline">危险链接</a>
      <a href="javascript:;" class="hnui-link hnui-link-info hover-underline">信息链接</a>
      <!-- #endregion link-Underline -->
    </DocItem>
    <DocItem label="Default" LabelWidth="100px">
      <!-- #region link-Default -->
      <a href="javascript:;" class="hnui-link hnui-link-primary">主要链接</a>
      <span class="hnui-link hnui-link-success">成功链接</span>
      <div class="hnui-link hnui-link-warning">警告链接</div>
      <a href="javascript:;" class="hnui-link hnui-link-danger">危险链接</a>
      <a href="javascript:;" class="hnui-link hnui-link-info">信息链接</a>
      <!-- #endregion link-Default -->
    </DocItem>
    <DocItem label="ColorUnderline" LabelWidth="100px">
      <!-- #region link-ColorUnderline -->
      <a href="javascript:;" class="hnui-link hnui-link-primary hover-color-underline">主要链接</a>
      <span class="hnui-link hnui-link-success hover-color-underline">成功链接</span>
      <div class="hnui-link hnui-link-warning hover-color-underline">警告链接</div>
      <a href="javascript:;" class="hnui-link hnui-link-danger hover-color-underline">危险链接</a>
      <a href="javascript:;" class="hnui-link hnui-link-info hover-color-underline">信息链接</a>
      <!-- #endregion link-ColorUnderline -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./link.css";
</style>
