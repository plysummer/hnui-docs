<script setup>
import DocItem from '../../components/DocItem.vue';
</script>

<template>
  <!-- 单选vs多选模式 - Normal 状态 -->
  <DocItem label="Normal" :col="1">
    <div style="display: flex;gap: 24px">
      <!-- #region cascader-MenuStatus-Normal -->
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
            <li class="hnui-cascader-option">
              <span class="hnui-cascader-option-content">一级选项 3</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div class="hnui-cascader-panels hnui-box-shadow_l3">
        <div class="hnui-cascader-panel">
          <ul class="hnui-cascader-panel-list">
            <li class="hnui-cascader-option">
              <input type="checkbox" class="hnui-checkbox-input" />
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
            <li class="hnui-cascader-option">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span class="hnui-cascader-option-content">一级选项 3</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <!-- #endregion cascader-MenuStatus-Normal -->
    </div>
  </DocItem>

  <!-- 单选vs多选模式 - Hover 状态 -->
  <DocItem label="Hover" :col="1">
    <div style="display: flex;gap: 24px">
      <!-- #region cascader-MenuStatus-Hover -->
      <div class="hnui-cascader-panels hnui-box-shadow_l3">
        <div class="hnui-cascader-panel">
          <ul class="hnui-cascader-panel-list">
            <li class="hnui-cascader-option">
              <span class="hnui-cascader-option-content">一级选项 1</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option hnui-cascader-option-hover">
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
      </div>
      <div class="hnui-cascader-panels hnui-box-shadow_l3">
        <div class="hnui-cascader-panel">
          <ul class="hnui-cascader-panel-list">
            <li class="hnui-cascader-option">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span class="hnui-cascader-option-content">一级选项 1</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option hnui-cascader-option-hover">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span class="hnui-cascader-option-content">一级选项 2</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span class="hnui-cascader-option-content">一级选项 3</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <!-- #endregion cascader-MenuStatus-Hover -->
    </div>
  </DocItem>

  <!-- 单选vs多选模式 - Active 状态 -->
  <DocItem label="Active" :col="1">
    <div style="display: flex;gap: 24px">
      <!-- #region cascader-MenuStatus-Active -->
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
      </div>
      <div class="hnui-cascader-panels hnui-box-shadow_l3">
        <div class="hnui-cascader-panel">
          <ul class="hnui-cascader-panel-list">
            <li class="hnui-cascader-option">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span class="hnui-cascader-option-content">一级选项 1</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option hnui-cascader-option-active">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span class="hnui-cascader-option-content">一级选项 2</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span class="hnui-cascader-option-content">一级选项 3</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <!-- #endregion cascader-MenuStatus-Active -->
    </div>
  </DocItem>

  <!-- 单选vs多选模式 - Selected 状态 -->
  <DocItem label="Selected" :col="1">
    <div style="display: flex;gap: 24px">
      <!-- #region cascader-MenuStatus-Selected -->
      <div class="hnui-cascader-panels hnui-box-shadow_l3">
        <div class="hnui-cascader-panel">
          <ul class="hnui-cascader-panel-list">
            <li class="hnui-cascader-option">
              <span class="hnui-cascader-option-content">一级选项 1</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option hnui-cascader-option-selected">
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
      </div>

      <div class="hnui-cascader-panels hnui-box-shadow_l3">
        <div class="hnui-cascader-panel">
          <ul class="hnui-cascader-panel-list">
            <li class="hnui-cascader-option">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span class="hnui-cascader-option-content">一级选项 1</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option hnui-cascader-option-selected">
              <input type="checkbox" class="hnui-checkbox-input" checked />
              <span class="hnui-cascader-option-content">一级选项 2</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option hnui-cascader-option-selected">
              <input type="checkbox" class="hnui-checkbox-input" checked />
              <span class="hnui-cascader-option-content">一级选项 3</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
          </ul>
        </div>
      </div>
      <!-- #endregion cascader-MenuStatus-Selected -->
    </div>
  </DocItem>

  <!-- 单选vs多选模式 - Disabled 状态 -->
  <DocItem label="Disabled" :col="1">
    <div style="display: flex;gap: 24px">
      <!-- #region cascader-MenuStatus-Disabled -->
      <div class="hnui-cascader-panels hnui-box-shadow_l3">
        <div class="hnui-cascader-panel">
          <ul class="hnui-cascader-panel-list">
            <li class="hnui-cascader-option">
              <span class="hnui-cascader-option-content">一级选项 1</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option hnui-cascader-option-disabled">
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
      </div>

      <div class="hnui-cascader-panels hnui-box-shadow_l3">
        <div class="hnui-cascader-panel">
          <ul class="hnui-cascader-panel-list">
            <li class="hnui-cascader-option">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span class="hnui-cascader-option-content">一级选项 1</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option hnui-cascader-option-disabled">
              <input type="checkbox" class="hnui-checkbox-input" disabled />
              <span class="hnui-cascader-option-content">一级选项 2</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
            <li class="hnui-cascader-option">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span class="hnui-cascader-option-content">一级选项 3</span>
              <span class="hnui-cascader-option-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <!-- #endregion cascader-MenuStatus-Disabled -->
  </DocItem>
</template>

<style>
@import "./cascader.css";
</style>
