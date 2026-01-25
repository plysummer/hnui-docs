<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <DocItem label="顶部">
      <!-- #region tabs-Position-Top -->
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
      <!-- #endregion tabs-Position-Top -->
    </DocItem>
    <DocItem label="左">
      <!-- #region tabs-Position-Left -->
      <div class="hnui-tabs-container hnui-tabs-container-vertical">
        <div class="hnui-tabs hnui-tabs-vertical">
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
      <!-- #endregion tabs-Position-Left -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./tabs.css";
</style>
