<template>
  <div class="docs-demo-items">
    <!-- #region search-Borderless-Suffix -->
    <div class="hnui-search hnui-search-borderless">
      <div class="hnui-search-wrapper">
        <input type="text" class="hnui-search-input" placeholder="请输入内容" />
        <span class="hnui-search-icon hnui-search-suffix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
      </div>
    </div>
    <!-- #endregion search-Borderless-Suffix -->

    <!-- #region search-Borderless-Prefix -->
    <div class="hnui-search hnui-search-borderless">
      <div class="hnui-search-wrapper">
        <span class="hnui-search-icon hnui-search-prefix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
        <input type="text" class="hnui-search-input" placeholder="请输入内容" />
      </div>
    </div>
    <!-- #endregion search-Borderless-Prefix -->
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
