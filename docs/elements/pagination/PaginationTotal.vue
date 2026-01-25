<script setup></script>

<template>
  <div class="docs-demo-items">
    <!-- #region pagination-total -->
    <div class="hnui-pagination">
      <span class="hnui-pagination-total">共 101 项数据</span>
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
    </div>
    <!-- #endregion pagination-total -->
  </div>
</template>

<style>
@import './pagination.css';
</style>
