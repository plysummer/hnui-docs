<script setup>
import { onMounted } from 'vue';
import DocItem from "../../components/DocItem.vue";

onMounted(() => {
  // 动态加载 tooltip.js
  if (!document.getElementById('tooltip-js')) {
    const script = document.createElement('script');
    script.id = 'tooltip-js';
    script.src = '/elements/tooltip/tooltip.js';
    document.head.appendChild(script);
  }
});
</script>

<template>
  <div class="docs-demo-items">
    <DocItem label="1. 顶部出现 - 左对齐">
      <!-- #region tooltip-position-top-left -->
      <div class="hnui-tooltip hnui-tooltip-top-left">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-top-left -->
    </DocItem>

    <DocItem label="1. 顶部出现 - 居中">
      <!-- #region tooltip-position-top -->
      <div class="hnui-tooltip hnui-tooltip-top">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-top -->
    </DocItem>

    <DocItem label="1. 顶部出现 - 右对齐">
      <!-- #region tooltip-position-top-right -->
      <div class="hnui-tooltip hnui-tooltip-top-right">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-top-right -->
    </DocItem>

    <DocItem label="2. 底部出现 - 左对齐">
      <!-- #region tooltip-position-bottom-left -->
      <div class="hnui-tooltip hnui-tooltip-bottom-left">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-bottom-left -->
    </DocItem>

    <DocItem label="2. 底部出现 - 居中">
      <!-- #region tooltip-position-bottom -->
      <div class="hnui-tooltip hnui-tooltip-bottom">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-bottom -->
    </DocItem>

    <DocItem label="2. 底部出现 - 右对齐">
      <!-- #region tooltip-position-bottom-right -->
      <div class="hnui-tooltip hnui-tooltip-bottom-right">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-bottom-right -->
    </DocItem>

    <DocItem label="3. 左侧出现 - 顶部对齐">
      <!-- #region tooltip-position-left-top -->
      <div class="hnui-tooltip hnui-tooltip-left-top">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-left-top -->
    </DocItem>

    <DocItem label="3. 左侧出现 - 居中">
      <!-- #region tooltip-position-left -->
      <div class="hnui-tooltip hnui-tooltip-left">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-left -->
    </DocItem>

    <DocItem label="3. 左侧出现 - 底部对齐">
      <!-- #region tooltip-position-left-bottom -->
      <div class="hnui-tooltip hnui-tooltip-left-bottom">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-left-bottom -->
    </DocItem>

    <DocItem label="4. 右侧出现 - 顶部对齐">
      <!-- #region tooltip-position-right-top -->
      <div class="hnui-tooltip hnui-tooltip-right-top">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-right-top -->
    </DocItem>

    <DocItem label="4. 右侧出现 - 居中">
      <!-- #region tooltip-position-right -->
      <div class="hnui-tooltip hnui-tooltip-right">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-right -->
    </DocItem>

    <DocItem label="4. 右侧出现 - 底部对齐">
      <!-- #region tooltip-position-right-bottom -->
      <div class="hnui-tooltip hnui-tooltip-right-bottom">
        <span style="text-decoration: underline; cursor: pointer;">Hover me</span>
        <div class="hnui-tooltip-content">
          文字提示仅展示文本内容<br>文字提示仅展示文本内容
          <span class="hnui-tooltip-arrow"></span>
        </div>
      </div>
      <!-- #endregion tooltip-position-right-bottom -->
    </DocItem>

    <DocItem label="5. 跟随鼠标出现">
      <!-- #region tooltip-position-cursor -->
      <div
        class="hnui-tooltip hnui-tooltip-cursor hnui-tooltip-no-arrow"
        style="display: inline-block; padding: 20px; border: 1px dashed var(--hnui-border-color); border-radius: 6px;"
      >
        <span style="cursor: pointer;">Move your mouse here</span>
        <div class="hnui-tooltip-content">
          跟随鼠标移动
        </div>
      </div>
      <!-- #endregion tooltip-position-cursor -->
    </DocItem>
  </div>
</template>

<style scoped>
@import './tooltip.css';
</style>
