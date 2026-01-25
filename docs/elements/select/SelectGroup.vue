<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <DocItem :col="1">
    <!-- #region select-Group -->
    <div class="hnui-select hnui-select-display hnui-select-open">
      <div class="hnui-select-selector">
        <span class="hnui-select-selection-text hnui-select-selection-placeholder">
          请选择内容
        </span>
        <span class="hnui-select-arrow">
          <i class="hnui-icon-chevron-down"></i>
        </span>
      </div>
      <div class="hnui-select-dropdown">
        <ul class="hnui-select-dropdown-list">
          <li class="hnui-select-option-group">
            <div class="hnui-select-option-group-label">A类型</div>
            <ul class="hnui-select-option-group-list">
              <li class="hnui-select-option">
                <span class="hnui-select-option-content">选择器选项 1</span>
              </li>
              <li class="hnui-select-option">
                <span class="hnui-select-option-content">选择器选项 2</span>
              </li>
            </ul>
          </li>
          <li class="hnui-select-option-group">
            <div class="hnui-select-option-group-label">B类型</div>
            <ul class="hnui-select-option-group-list">
              <li class="hnui-select-option">
                <span class="hnui-select-option-content">选择器选项 3</span>
              </li>
              <li class="hnui-select-option">
                <span class="hnui-select-option-content">选择器选项 4</span>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
    <!-- #endregion select-Group -->
  </DocItem>
</template>

<style scoped>
@import "./select.css";
</style>
