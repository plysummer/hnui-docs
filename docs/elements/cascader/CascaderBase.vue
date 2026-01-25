<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <DocItem :col="1">
    <!-- #region cascader-Base -->
    <div class="hnui-cascader hnui-cascader-demo hnui-cascader-open">
      <div class="hnui-cascader-selector">
        <span class="hnui-cascader-selection-text hnui-cascader-selection-placeholder">
          请选择内容
        </span>
        <span class="hnui-cascader-arrow">
          <i class="hnui-icon-chevron-down"></i>
        </span>
      </div>
      <div class="hnui-cascader-dropdown">
        <div class="hnui-cascader-panels hnui-box-shadow_l3 hnui-box-shadow_l3">
          <!-- 第一级面板 -->
          <div class="hnui-cascader-panel">
            <ul class="hnui-cascader-panel-list">
              <li class="hnui-cascader-option hnui-cascader-option-active">
                <span class="hnui-cascader-option-content">一级选项 1</span>
                <span class="hnui-cascader-option-expand-icon">
                  <i class="hnui-icon-chevron-right"></i>
                </span>
              </li>
              <li class="hnui-cascader-option">
                <span class="hnui-cascader-option-content">一级选项 2</span>
                <span class="hnui-cascader-option-expand-icon">
                  <i class="hnui-icon-chevron-right"></i>
                </span>
              </li>
            </ul>
          </div>
          <!-- 第二级面板 -->
          <div class="hnui-cascader-panel">
            <ul class="hnui-cascader-panel-list">
              <li class="hnui-cascader-option">
                <span class="hnui-cascader-option-content">二级选项 1-1</span>
              </li>
              <li class="hnui-cascader-option">
                <span class="hnui-cascader-option-content">二级选项 1-2</span>
              </li>
              <li class="hnui-cascader-option">
                <span class="hnui-cascader-option-content">二级选项 1-3</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion cascader-Base -->
  </DocItem>
</template>

<style>
@import "./cascader.css";
</style>
