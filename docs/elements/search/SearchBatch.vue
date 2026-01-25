<template>
  <div class="docs-demo-items-search-batch">
    <!-- #region search-Batch -->
    <div class="hnui-search hnui-search-batch">
      <div class="hnui-search-wrapper">
        <textarea class="hnui-search-textarea" placeholder="请输入内容"></textarea>
        <span class="hnui-search-icon hnui-search-batch-icon">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
      </div>
    </div>
    <!-- #endregion search-Batch -->

    <!-- #region search-Batch-WithContent -->
    <div class="hnui-search hnui-search-batch">
      <div class="hnui-search-wrapper focus">
        <textarea class="hnui-search-textarea">正在输入</textarea>
        <span class="hnui-search-icon hnui-search-batch-icon">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
      </div>
      <div class="hnui-search-dropdown">
        <div class="hnui-search-dropdown-item">
          <span class="hnui-search-dropdown-item-highlight">正在输入</span>的选项
        </div>
        <div class="hnui-search-dropdown-item">
          <span class="hnui-search-dropdown-item-highlight">正在输入</span>的选项
        </div>
        <div class="hnui-search-dropdown-item">
          <span class="hnui-search-dropdown-item-highlight">正在输入</span>的选项
        </div>
        <div class="hnui-search-dropdown-item">
          <span class="hnui-search-dropdown-item-highlight">正在输入</span>的选项
        </div>
      </div>
    </div>
    <!-- #endregion search-Batch-WithContent -->
  </div>
</template>

<style scoped>
@import './search.css';

.docs-demo-items-search-batch {
  display: flex;
  flex: 1;
  gap: 12px;
  margin-bottom: 180px;
}
</style>
