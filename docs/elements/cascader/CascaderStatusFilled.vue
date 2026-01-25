<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <div>
    <DocItem label="Normal" :col="1">
      <!-- #region cascader-Status-Filled-Normal -->
      <div class="hnui-cascader">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text">
            已选择内容
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <!-- #endregion cascader-Status-Filled-Normal -->
    </DocItem>

    <DocItem label="Hover" :col="1">
      <!-- #region cascader-Status-Filled-Hover -->
      <div class="hnui-cascader">
        <div class="hnui-cascader-selector hnui-cascader-selector-hover">
          <span class="hnui-cascader-selection-text">
            已选择内容
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <!-- #endregion cascader-Status-Filled-Hover -->
    </DocItem>

    <DocItem label="Focus" :col="1">
      <!-- #region cascader-Status-Filled-Focus -->
      <div class="hnui-cascader hnui-cascader-demo hnui-cascader-focused hnui-cascader-open">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text">
            已选择内容
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-up"></i>
          </span>
        </div>
        <div class="hnui-cascader-dropdown">
          <div class="hnui-cascader-panels hnui-box-shadow_l3">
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
            <div class="hnui-cascader-panel">
              <ul class="hnui-cascader-panel-list">
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">二级选项 1</span>
                </li>
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">二级选项 2</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <!-- #endregion cascader-Status-Filled-Focus -->
    </DocItem>

    <DocItem label="Disabled" :col="1">
      <!-- #region cascader-Status-Filled-Disabled -->
      <div class="hnui-cascader hnui-cascader-disabled">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text">
            已选择内容
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <!-- #endregion cascader-Status-Filled-Disabled -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./cascader.css";
</style>
