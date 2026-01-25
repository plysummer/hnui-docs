<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <div>
    <DocItem label="Small" :col="6">
      <!-- #region cascader-Size-Small -->
      <div class="hnui-cascader hnui-cascader-sm hnui-cascader-demo hnui-cascader-open">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text">
            一级选项 2 / 二级选项 2-3
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-down"></i>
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
                <li class="hnui-cascader-option hnui-cascader-option-active">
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
                  <span class="hnui-cascader-option-content">二级选项 2-1</span>
                </li>
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">二级选项 2-2</span>
                </li>
                <li class="hnui-cascader-option hnui-cascader-option-selected">
                  <span class="hnui-cascader-option-content">二级选项 2-3</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <!-- #endregion cascader-Size-Small -->
    </DocItem>

    <DocItem label="Default" :col="1">
      <!-- #region cascader-Size-Default -->
      <div class="hnui-cascader hnui-cascader-demo hnui-cascader-open">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text">
            一级选项 2 / 二级选项 3-2
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-down"></i>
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
                <li class="hnui-cascader-option hnui-cascader-option-active">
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
                  <span class="hnui-cascader-option-content">二级选项 3-1</span>
                </li>
                <li class="hnui-cascader-option hnui-cascader-option-selected">
                  <span class="hnui-cascader-option-content">二级选项 3-2</span>
                </li>
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">二级选项 3-3</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <!-- #endregion cascader-Size-Default -->
    </DocItem>

    <DocItem label="Large" :col="1">
      <!-- #region cascader-Size-Large -->
      <div class="hnui-cascader hnui-cascader-lg hnui-cascader-demo hnui-cascader-open">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text">
            一级选项 1 / 二级选项 1-1
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
        <div class="hnui-cascader-dropdown">
          <div class="hnui-cascader-panels hnui-box-shadow_l3">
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
            <div class="hnui-cascader-panel">
              <ul class="hnui-cascader-panel-list">
                <li class="hnui-cascader-option hnui-cascader-option-selected">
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
      <!-- #endregion cascader-Size-Large -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./cascader.css";
</style>
