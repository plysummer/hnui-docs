<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <DocItem :col="1">
    <!-- #region select-Multiple -->
    <div class="hnui-select hnui-select-multiple hnui-select-display hnui-select-open">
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
          <li class="hnui-select-option">
            <div class="hnui-checkbox">
              <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox1" value="1" />
            </div>
            <span class="hnui-select-option-content">选择器选项 1</span>
          </li>
          <li class="hnui-select-option">
            <div class="hnui-checkbox">
              <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox1" value="1" />
            </div>
            <span class="hnui-select-option-content">选择器选项 2</span>
          </li>
          <li class="hnui-select-option">
            <div class="hnui-checkbox">
              <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox1" value="1" />
            </div>
            <span class="hnui-select-option-content">选择器选项 3</span>
          </li>
          <li class="hnui-select-option">
            <div class="hnui-checkbox">
              <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox1" value="1" />
            </div>
            <span class="hnui-select-option-content">选择器选项 4</span>
          </li>
          <li class="hnui-select-option">
            <div class="hnui-checkbox">
              <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox1" value="1" />
            </div>
            <span class="hnui-select-option-content">选择器选项 5</span>
          </li>
        </ul>
      </div>
    </div>
    <!-- #endregion select-Multiple -->
  </DocItem>
</template>

<style>
@import "./select.css";
</style>
