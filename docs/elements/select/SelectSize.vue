<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <div>
    <DocItem label="Small" :col="1">
      <!-- #region select-Size-Small -->
      <div class="hnui-select hnui-select-sm hnui-select-display hnui-select-open">
        <div class="hnui-select-selector">
          <span class="hnui-select-selection-text">
            选择器选项 2
          </span>
          <span class="hnui-select-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
        <div class="hnui-select-dropdown">
          <ul class="hnui-select-dropdown-list">
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 1</span>
            </li>
            <li class="hnui-select-option hnui-select-option-selected">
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
      <!-- #endregion select-Size-Small -->
    </DocItem>

    <DocItem label="Default" :col="1">
      <!-- #region select-Size-Default -->
      <div class="hnui-select hnui-select-display hnui-select-open">
        <div class="hnui-select-selector">
          <span class="hnui-select-selection-text">
            选择器选项 3
          </span>
          <span class="hnui-select-arrow">
            <i class="hnui-icon-chevron-down"></i>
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
            <li class="hnui-select-option hnui-select-option-selected">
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
      <!-- #endregion select-Size-Default -->
    </DocItem>

    <DocItem label="Large" :col="1">
      <!-- #region select-Size-Large -->
      <div class="hnui-select hnui-select-lg hnui-select-display hnui-select-open">
        <div class="hnui-select-selector">
          <span class="hnui-select-selection-text">
            选择器选项 1
          </span>
          <span class="hnui-select-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
        <div class="hnui-select-dropdown">
          <ul class="hnui-select-dropdown-list">
            <li class="hnui-select-option hnui-select-option-selected">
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
      <!-- #endregion select-Size-Large -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./select.css";
</style>
