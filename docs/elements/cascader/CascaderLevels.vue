<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <div>
    <DocItem label="层级1" :col="1">
      <!-- #region cascader-Levels-One -->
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
          <div class="hnui-cascader-panels hnui-box-shadow_l3 hnui-cascader-panels-single">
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
          </div>
        </div>
      </div>
      <!-- #endregion cascader-Levels-One -->
    </DocItem>
    <DocItem label="层级2" :col="1">
      <!-- #region cascader-Levels-Two -->
      <div class="hnui-cascader hnui-cascader-demo hnui-cascader-open">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text">
            一级选项 2 / 二级选项 2-3
          </span>
          <span class="hnui-cascader-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
        <div class="hnui-cascader-dropdown ">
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
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">一级选项 3</span>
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
      <!-- #endregion cascader-Levels-Two -->
    </DocItem>

    <DocItem label="层级3" :col="1">
      <!-- #region cascader-Levels-Three -->
      <div class="hnui-cascader hnui-cascader-demo hnui-cascader-open">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text">
            一级选项 1 / 二级选项 1-2 / 三级选项 1-2-1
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
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">一级选项 3</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
              </ul>
            </div>
            <div class="hnui-cascader-panel">
              <ul class="hnui-cascader-panel-list">
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">二级选项 1-1</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
                <li class="hnui-cascader-option hnui-cascader-option-active">
                  <span class="hnui-cascader-option-content">二级选项 1-2</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">二级选项 1-3</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
              </ul>
            </div>
            <div class="hnui-cascader-panel">
              <ul class="hnui-cascader-panel-list">
                <li class="hnui-cascader-option hnui-cascader-option-selected">
                  <span class="hnui-cascader-option-content">三级选项 1-2-1</span>
                </li>
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">三级选项 1-2-2</span>
                </li>
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">三级选项 1-2-3</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <!-- #endregion cascader-Levels-Three -->
    </DocItem>

    <DocItem label="层级4" :col="1">
      <!-- #region cascader-Levels-Four -->
      <div class="hnui-cascader hnui-cascader-demo hnui-cascader-open">
        <div class="hnui-cascader-selector">
          <span class="hnui-cascader-selection-text">
            一级选项 1 / 二级选项 1-1 / 三级选项 1-1-2 / 四级选项 1-1-2-3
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
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">一级选项 3</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
              </ul>
            </div>
            <div class="hnui-cascader-panel">
              <ul class="hnui-cascader-panel-list">
                <li class="hnui-cascader-option hnui-cascader-option-active">
                  <span class="hnui-cascader-option-content">二级选项 1-1</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">二级选项 1-2</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">二级选项 1-3</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
              </ul>
            </div>
            <div class="hnui-cascader-panel">
              <ul class="hnui-cascader-panel-list">
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">三级选项 1-1-1</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
                <li class="hnui-cascader-option hnui-cascader-option-active">
                  <span class="hnui-cascader-option-content">三级选项 1-1-2</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">三级选项 1-1-3</span>
                  <span class="hnui-cascader-option-expand-icon">
                    <i class="hnui-icon-chevron-right"></i>
                  </span>
                </li>
              </ul>
            </div>
            <div class="hnui-cascader-panel">
              <ul class="hnui-cascader-panel-list">
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">四级选项 1-1-2-1</span>
                </li>
                <li class="hnui-cascader-option">
                  <span class="hnui-cascader-option-content">四级选项 1-1-2-2</span>
                </li>
                <li class="hnui-cascader-option hnui-cascader-option-selected">
                  <span class="hnui-cascader-option-content">四级选项 1-1-2-3</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <!-- #endregion cascader-Levels-Four -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./cascader.css";
</style>
