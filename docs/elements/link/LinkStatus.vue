<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Default">
      <!-- #region link-Default -->
      <a href="javascript:;" class="hnui-link hnui-link-primary">主要链接</a>
      <span class="hnui-link hnui-link-success">成功链接</span>
      <div class="hnui-link hnui-link-warning">警告链接</div>
      <a href="javascript:;" class="hnui-link hnui-link-danger">危险链接</a>
      <a href="javascript:;" class="hnui-link hnui-link-info">信息链接</a>
      <!-- #endregion link-Default -->
    </DocItem>
    <DocItem label="Hover">
      <!-- #region link-Hover -->
      <a href="javascript:;" class="hnui-link hnui-link-primary hover">主要链接</a>
      <span class="hnui-link hnui-link-success hover">成功链接</span>
      <div class="hnui-link hnui-link-warning hover">警告链接</div>
      <a href="javascript:;" class="hnui-link hnui-link-danger hover">危险链接</a>
      <a href="javascript:;" class="hnui-link hnui-link-info hover">信息链接</a>
      <!-- #endregion link-Hover -->
    </DocItem>
    <DocItem label="Active">
      <!-- #region link-Active -->
      <a href="javascript:;" class="hnui-link hnui-link-primary active">主要链接</a>
      <span class="hnui-link hnui-link-success active">成功链接</span>
      <div class="hnui-link hnui-link-warning active">警告链接</div>
      <a href="javascript:;" class="hnui-link hnui-link-danger active">危险链接</a>
      <a href="javascript:;" class="hnui-link hnui-link-info active">信息链接</a>
      <!-- #endregion link-Active -->
    </DocItem>
    <DocItem label="Disabled">
      <!-- #region link-Disabled -->
      <a href="javascript:;" class="hnui-link hnui-link-primary disabled">主要链接</a>
      <span class="hnui-link hnui-link-success disabled">成功链接</span>
      <div class="hnui-link hnui-link-warning disabled">警告链接</div>
      <a href="javascript:;" class="hnui-link hnui-link-danger disabled">危险链接</a>
      <a href="javascript:;" class="hnui-link hnui-link-info disabled">信息链接</a>
      <!-- #endregion link-Disabled -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./link.css";
</style>
