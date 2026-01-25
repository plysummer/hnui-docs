<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <div>
    <DocItem label="Normal" :col="1">
      <!-- #region select-Status-Default -->
      <div class="hnui-select">
        <div class="hnui-select-selector">
          <span class="hnui-select-selection-text hnui-select-selection-placeholder">
            请选择内容
          </span>
          <span class="hnui-select-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <!-- #endregion select-Status-Default -->
    </DocItem>

    <DocItem label="Hover" :col="1">
      <!-- #region select-Status-Hover -->
      <div class="hnui-select">
        <div class="hnui-select-selector hnui-select-selector-hover">
          <span class="hnui-select-selection-text hnui-select-selection-placeholder">
            请选择内容
          </span>
          <span class="hnui-select-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <!-- #endregion select-Status-Hover -->
    </DocItem>

    <DocItem label="Focus" :col="1">
      <!-- #region select-Status-Focus -->
      <div class="hnui-select hnui-select-display hnui-select-focused hnui-select-open">
        <div class="hnui-select-selector">
          <span class="hnui-select-selection-text hnui-select-selection-placeholder">
            请选择内容
          </span>
          <span class="hnui-select-arrow">
            <i class="hnui-icon-chevron-up"></i>
          </span>
        </div>
        <div class="hnui-select-dropdown">
          <ul class="hnui-select-dropdown-list">
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 1</span>
            </li>
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 2</span>
            </li>
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 3</span>
            </li>
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 4</span>
            </li>
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 5</span>
            </li>
          </ul>
        </div>
      </div>
      <!-- #endregion select-Status-Focus -->
    </DocItem>

    <DocItem label="Disabled" :col="1">
      <!-- #region select-Status-Disabled -->
      <div class="hnui-select hnui-select-disabled">
        <div class="hnui-select-selector">
          <span class="hnui-select-selection-text hnui-select-selection-placeholder">
            请选择内容
          </span>
          <span class="hnui-select-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <!-- #endregion select-Status-Disabled -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./select.css";
</style>
