<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <div>
    <DocItem label="Normal" :col="1">
      <!-- #region cascader-Status-Unfilled-Normal -->
      <div class="hnui-cascader">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text hnui-cascader-selection-placeholder">
            请选择内容
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <!-- #endregion cascader-Status-Unfilled-Normal -->
    </DocItem>

    <DocItem label="Hover" :col="1">
      <!-- #region cascader-Status-Unfilled-Hover -->
      <div class="hnui-cascader">
        <div class="hnui-cascader-selector hnui-cascader-selector-hover">
          <span class="hnui-cascader-selection-text hnui-cascader-selection-placeholder">
            请选择内容
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <!-- #endregion cascader-Status-Unfilled-Hover -->
    </DocItem>

    <DocItem label="Focus" :col="1">
      <!-- #region cascader-Status-Unfilled-Focus -->
      <div class="hnui-cascader hnui-cascader-demo hnui-cascader-focused hnui-cascader-open">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text hnui-cascader-selection-placeholder">
            请选择内容
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-up"></i>
          </span>
        </div>

        <div class="hnui-cascader-dropdown">
          <div class="hnui-cascader-panels hnui-cascader-panels-single hnui-box-shadow_l3">
            <div class="hnui-cascader-panel">
              <ul class="hnui-cascader-panel-list">
                <li class="hnui-cascader-option">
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
          </div>
        </div>
      </div>
      <!-- #endregion cascader-Status-Unfilled-Focus -->
    </DocItem>

    <DocItem label="Disabled" :col="1">
      <!-- #region cascader-Status-Unfilled-Disabled -->
      <div class="hnui-cascader hnui-cascader-disabled">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text hnui-cascader-selection-placeholder">
            请选择内容
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <!-- #endregion cascader-Status-Unfilled-Disabled -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./cascader.css";
</style>
