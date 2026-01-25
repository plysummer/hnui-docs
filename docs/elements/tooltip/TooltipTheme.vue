<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <DocItem label="默认">
      <!-- #region tooltip-theme-default -->
      <div class="hnui-tooltip hnui-tooltip-top">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-theme-default -->
    </DocItem>

    <DocItem label="品牌色">
      <!-- #region tooltip-theme-brand -->
      <div class="hnui-tooltip hnui-tooltip-top hnui-tooltip-brand">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-theme-brand -->
    </DocItem>

    <DocItem label="成功色">
      <!-- #region tooltip-theme-success -->
      <div class="hnui-tooltip hnui-tooltip-top hnui-tooltip-success">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-theme-success -->
    </DocItem>

    <DocItem label="警告色">
      <!-- #region tooltip-theme-warning -->
      <div class="hnui-tooltip hnui-tooltip-top hnui-tooltip-warning">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-theme-warning -->
    </DocItem>

    <DocItem label="危险色">
      <!-- #region tooltip-theme-danger -->
      <div class="hnui-tooltip hnui-tooltip-top hnui-tooltip-danger">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-theme-danger -->
    </DocItem>

    <DocItem label="亮色">
      <!-- #region tooltip-theme-light -->
      <div class="hnui-tooltip hnui-tooltip-top hnui-tooltip-light">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-theme-light -->
    </DocItem>
  </div>
</template>

<style scoped>
@import './tooltip.css';
</style>
