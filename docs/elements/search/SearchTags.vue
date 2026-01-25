<template>
  <div class="docs-demo-items">
    <!-- #region search-Tags -->
    <div class="hnui-search hnui-search-tags">
      <div class="hnui-search-wrapper">
        <span class="hnui-search-tag">
          默认标签
          <span class="hnui-search-tag-close">
            <i class="hnui-icon hnui-icon-close"></i>
          </span>
        </span>
        <span class="hnui-search-tag">
          默认标签
          <span class="hnui-search-tag-close">
            <i class="hnui-icon hnui-icon-close"></i>
          </span>
        </span>
        <input type="text" class="hnui-search-input" placeholder="请输入内容" />
        <span class="hnui-search-icon hnui-search-suffix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
      </div>
    </div>
    <!-- #endregion search-Tags -->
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
