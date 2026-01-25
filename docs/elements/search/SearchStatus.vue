<template>
  <div class="docs-demo-items">
    <!-- #region search-Status-Base -->
    <div class="hnui-search">
      <div class="hnui-search-wrapper">
        <input type="text" class="hnui-search-input" placeholder="请输入内容" />
        <span class="hnui-search-icon hnui-search-suffix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
      </div>
    </div>
    <!-- #endregion search-Status-Base -->

    <!-- #region search-Status-Borderless -->
    <div class="hnui-search hnui-search-borderless">
      <div class="hnui-search-wrapper">
        <span class="hnui-search-icon hnui-search-prefix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
        <input type="text" class="hnui-search-input" placeholder="请输入内容" />
      </div>
    </div>
    <!-- #endregion search-Status-Borderless -->

    <!-- #region search-Status-Focus -->
    <div class="hnui-search hnui-search-focus">
      <div class="hnui-search-wrapper">
        <input type="text" class="hnui-search-input" placeholder="请输入内容" />
        <span class="hnui-search-icon hnui-search-icon-hover hnui-search-suffix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
      </div>
    </div>
    <!-- #endregion search-Status-Focus -->
  </div>
</template>

<style scoped>
@import './search.css';

.docs-demo-items {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
</style>
