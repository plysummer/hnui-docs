<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <DocItem label="默认尺寸">
      <!-- #region tabs-Size -->
      <div class="hnui-tabs-container">
        <div class="hnui-tabs hnui-tabs-horizontal">
          <ul class="hnui-tabs-nav">
            <li class="hnui-tabs-item">默认选项</li>
            <li class="hnui-tabs-item hnui-tabs-item-active">默认选项</li>
            <li class="hnui-tabs-item">默认选项</li>
            <li class="hnui-tabs-item">默认选项</li>
            <li class="hnui-tabs-item">默认选项</li>
          </ul>
        </div>
        <div class="hnui-tabs-content">
          <!-- 内容区域 -->
        </div>
      </div>
      <!-- #endregion tabs-Size -->
    </DocItem>
    <DocItem label="大尺寸">
      <!-- #region tabs-Size -->
      <div class="hnui-tabs-container">
        <div class="hnui-tabs hnui-tabs-horizontal hnui-tabs-lg">
          <ul class="hnui-tabs-nav">
            <li class="hnui-tabs-item">默认选项</li>
            <li class="hnui-tabs-item hnui-tabs-item-active">默认选项</li>
            <li class="hnui-tabs-item">默认选项</li>
            <li class="hnui-tabs-item">默认选项</li>
            <li class="hnui-tabs-item">默认选项</li>
          </ul>
        </div>
        <div class="hnui-tabs-content">
          <!-- 内容区域 -->
        </div>
      </div>
      <!-- #endregion tabs-Size -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./tabs.css";
</style>
