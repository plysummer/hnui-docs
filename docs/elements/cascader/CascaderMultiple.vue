<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <DocItem :col="1">
    <!-- #region cascader-Multiple -->
    <div class="hnui-cascader hnui-cascader-multiple hnui-cascader-demo hnui-cascader-open">
      <div class="hnui-cascader-selector">
        <div class="hnui-cascader-selection-tags">
          <span class="hnui-cascader-selection-tag">
            <span class="hnui-cascader-selection-tag-content">默认标签</span>
            <span class="hnui-cascader-selection-tag-close">
              <i class="hnui-icon-close"></i>
            </span>
          </span>
          <span class="hnui-cascader-selection-tag">
            <span class="hnui-cascader-selection-tag-content">默认标签</span>
            <span class="hnui-cascader-selection-tag-close">
              <i class="hnui-icon-close"></i>
            </span>
          </span>
          <span class="hnui-cascader-selection-tag">
            <span class="hnui-cascader-selection-tag-content">默认标签</span>
            <span class="hnui-cascader-selection-tag-close">
              <i class="hnui-icon-close"></i>
            </span>
          </span>
        </div>
        <span class="hnui-cascader-arrow">
          <i class="hnui-icon-chevron-up"></i>
        </span>
      </div>
      <div class="hnui-cascader-dropdown">
        <div class="hnui-cascader-panels hnui-box-shadow_l3">
          <div class="hnui-cascader-panel">
            <ul class="hnui-cascader-panel-list">
              <li class="hnui-cascader-option hnui-cascader-option-active hnui-cascader-option-selected">
                <input type="checkbox" class="hnui-checkbox-input" checked />
                <span class="hnui-cascader-option-content">一级选项 1</span>
                <span class="hnui-cascader-option-expand-icon">
                  <i class="hnui-icon-chevron-right"></i>
                </span>
              </li>
              <li class="hnui-cascader-option">
                <input type="checkbox" class="hnui-checkbox-input" />
                <span class="hnui-cascader-option-content">一级选项 2</span>
                <span class="hnui-cascader-option-expand-icon">
                  <i class="hnui-icon-chevron-right"></i>
                </span>
              </li>
            </ul>
          </div>
          <div class="hnui-cascader-panel">
            <ul class="hnui-cascader-panel-list">
              <li class="hnui-cascader-option">
                <input type="checkbox" class="hnui-checkbox-input" />
                <span class="hnui-cascader-option-content">二级选项 1-1</span>
              </li>
              <li class="hnui-cascader-option hnui-cascader-option-selected">
                <input type="checkbox" class="hnui-checkbox-input" checked />
                <span class="hnui-cascader-option-content">二级选项 1-2</span>
              </li>
              <li class="hnui-cascader-option hnui-cascader-option-selected">
                <input type="checkbox" class="hnui-checkbox-input" checked />
                <span class="hnui-cascader-option-content">二级选项 1-3</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion cascader-Multiple -->
  </DocItem>
</template>

<style>
@import "./cascader.css";
</style>
