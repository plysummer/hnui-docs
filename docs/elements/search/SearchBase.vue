<template>
  <div class="docs-demo-items-search">
    <!-- #region search-Base-Suffix -->
    <div class="hnui-search">
      <div class="hnui-search-wrapper">
        <input type="text" class="hnui-search-input" placeholder="请输入内容" />
        <span class="hnui-search-icon hnui-search-suffix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
      </div>
    </div>
    <!-- #endregion search-Base-Suffix -->

    <!-- #region search-Base-Prefix -->
    <div class="hnui-search">
      <div class="hnui-search-wrapper">
        <span class="hnui-search-icon hnui-search-prefix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
        <input type="text" class="hnui-search-input" placeholder="请输入内容" />
      </div>
    </div>
    <!-- #endregion search-Base-Prefix -->
  </div>
</template>

<style>
@import './search.css';

.docs-demo-items-search {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>
