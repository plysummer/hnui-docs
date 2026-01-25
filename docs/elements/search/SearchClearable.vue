<template>
  <div class="docs-demo-items-search-Clearable">
    <!-- #region search-Clearable-Suffix -->
    <div class="hnui-search">
      <div class="hnui-search-wrapper">
        <input type="text" class="hnui-search-input" placeholder="请输入内容" value="已完成输入" />
        <span class="hnui-search-clear">
          <i class="hnui-icon hnui-icon-close"></i>
        </span>
        <span class="hnui-search-icon hnui-search-suffix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
      </div>
    </div>
    <!-- #endregion search-Clearable-Suffix -->

    <!-- #region search-Clearable-Prefix -->
    <div class="hnui-search">
      <div class="hnui-search-wrapper">
        <span class="hnui-search-icon hnui-search-prefix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
        <input type="text" class="hnui-search-input" placeholder="请输入内容" value="已完成输入" />
        <span class="hnui-search-clear">
          <i class="hnui-icon hnui-icon-close"></i>
        </span>
      </div>
    </div>
    <!-- #endregion search-Clearable-Prefix -->

    <!-- #region search-Clearable-WithDropdown -->
    <div class="hnui-search">
      <div class="hnui-search-wrapper">
        <input type="text" class="hnui-search-input" placeholder="请输入内容" value="正在输入" />
        <span class="hnui-search-clear">
          <i class="hnui-icon hnui-icon-close"></i>
        </span>
        <span class="hnui-search-icon hnui-search-suffix">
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
      </div>
    </div>
    <!-- #endregion search-Clearable-WithDropdown -->

    <!-- #region search-Clearable-Prefix-WithDropdown -->
    <div class="hnui-search">
      <div class="hnui-search-wrapper">
        <span class="hnui-search-icon hnui-search-prefix">
          <i class="hnui-icon hnui-icon-search"></i>
        </span>
        <input type="text" class="hnui-search-input" placeholder="请输入内容" value="正在输入" />
        <span class="hnui-search-clear">
          <i class="hnui-icon hnui-icon-close"></i>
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
      </div>
    </div>
    <!-- #endregion search-Clearable-Prefix-WithDropdown -->
  </div>
</template>

<style scoped>
@import './search.css';

.docs-demo-items-search-Clearable {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: flex-start;
  margin-bottom: 140px;
}
</style>
