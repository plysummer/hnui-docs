<script setup></script>

<template>
  <div class="docs-demo-items">
    <!-- #region pagination-size-small -->
    <div class="hnui-pagination hnui-pagination-small">
      <span class="hnui-pagination-total">共 101 项数据</span>

      <div class="hnui-select hnui-select-sm">
        <div class="hnui-select-selector" style="width: 100px;">
          <span class="hnui-select-selection-text">
            10 条/页
          </span>
          <span class="hnui-select-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <button class="hnui-pagination-prev is-disabled">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </button>
      <button class="hnui-pagination-item is-active">1</button>
      <button class="hnui-pagination-item">2</button>
      <button class="hnui-pagination-item">3</button>
      <button class="hnui-pagination-item">4</button>
      <button class="hnui-pagination-item">5</button>
      <span class="hnui-pagination-jumper">...</span>
      <button class="hnui-pagination-item">11</button>
      <button class="hnui-pagination-next">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </button>
      <div class="hnui-pagination-jump">
        <span class="hnui-pagination-jump-text">跳至</span>
        <input type="text" class="hnui-pagination-jump-input" value="11" />
        <span class="hnui-pagination-jump-suffix">/20 页</span>
      </div>
    </div>
    <!-- #endregion pagination-size-small -->

    <br />

    <!-- #region pagination-size-small-compact -->
    <div class="hnui-pagination hnui-pagination-small">
      <span class="hnui-pagination-total">共 101 项数据</span>

      <div class="hnui-select hnui-select-sm">
        <div class="hnui-select-selector" style="width: 100px;">
          <span class="hnui-select-selection-text">
            10 条/页
          </span>
          <span class="hnui-select-arrow">
            <i class="hnui-icon-chevron-down"></i>
          </span>
        </div>
      </div>
      <button class="hnui-pagination-prev is-disabled">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </button>
      <div class="hnui-pagination-jump">
        <span class="hnui-pagination-jump-text">跳至</span>
        <input type="text" class="hnui-pagination-jump-input" value="11" />
        <span class="hnui-pagination-jump-suffix">/20 页</span>
      </div>
      <button class="hnui-pagination-next">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </button>
    </div>
    <!-- #endregion pagination-size-small-compact -->
  </div>
</template>

<style>
@import './pagination.css';
</style>
