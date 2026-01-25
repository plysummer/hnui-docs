<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <div>
    <DocItem label="Normal" :col="1">
      <!-- #region select-Options-Default -->
      <div class="hnui-select hnui-select-display hnui-select-open">
        <div class="hnui-select-dropdown">
          <ul class="hnui-select-dropdown-list">
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 1</span>
            </li>
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 2</span>
            </li>
          </ul>
        </div>
      </div>
      <!-- #endregion select-Options-Default -->
    </DocItem>

    <DocItem label="Hover" :col="1">
      <!-- #region select-Options-Hover -->
      <div class="hnui-select hnui-select-display hnui-select-open">
        <div class="hnui-select-dropdown">
          <ul class="hnui-select-dropdown-list">
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 1</span>
            </li>
            <li class="hnui-select-option hnui-select-option-hover">
              <span class="hnui-select-option-content">选择器选项 2</span>
            </li>
          </ul>
        </div>
      </div>
      <!-- #endregion select-Options-Hover -->
    </DocItem>

    <DocItem label="Selected" :col="1">
      <!-- #region select-Selected-Focus -->
      <div class="hnui-select hnui-select-display hnui-select-open">
        <div class="hnui-select-dropdown">
          <ul class="hnui-select-dropdown-list">
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 1</span>
            </li>
            <li class="hnui-select-option hnui-select-option-selected">
              <span class="hnui-select-option-content">选择器选项 2</span>
            </li>
          </ul>
        </div>
      </div>
      <!-- #endregion select-Selected-Focus -->
    </DocItem>

    <DocItem label="Disabled" :col="1">
      <!-- #region select-Options-Disabled -->
      <div class="hnui-select hnui-select-display hnui-select-open">
        <div class="hnui-select-dropdown">
          <ul class="hnui-select-dropdown-list">
            <li class="hnui-select-option">
              <span class="hnui-select-option-content">选择器选项 1</span>
            </li>
            <li class="hnui-select-option hnui-select-option-disabled">
              <span class="hnui-select-option-content">选择器选项 2</span>
            </li>
          </ul>
        </div>
      </div>
      <!-- #endregion select-Options-Disabled -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./select.css";
</style>
