<script setup></script>

<template>
  <div style="margin-bottom: 300px">
    <!-- #region dropdown-Base -->
    <div class="hnui-dropdown">
      <div class="hnui-dropdown-trigger">
        填充按钮
        <i class="hnui-icon hnui-icon-chevron-down hnui-dropdown-arrow"></i>
      </div>
      <div class="hnui-dropdown-menu">
        <div class="hnui-dropdown-item">一级选项</div>
        <div class="hnui-dropdown-item hnui-dropdown-submenu hnui-dropdown-item-active">
          <div class="hnui-dropdown-item-submenu">
            一级选项
            <span class="hnui-dropdown-item-expand-icon">
              <i class="hnui-icon-chevron-right"></i>
            </span>
          </div>
          <div class="hnui-dropdown-submenu-menu">
            <div class="hnui-dropdown-item">二级选项</div>
            <div class="hnui-dropdown-item hnui-dropdown-submenu hnui-dropdown-item-active">
              <div class="hnui-dropdown-item-submenu">
                二级选项
                <span class="hnui-dropdown-item-expand-icon">
                  <i class="hnui-icon-chevron-right"></i>
                </span>
              </div>
              <div class="hnui-dropdown-submenu-menu">
                <div class="hnui-dropdown-item">基础选项</div>
                <div class="hnui-dropdown-item">基础选项</div>
                <div class="hnui-dropdown-item">基础选项</div>
                <div class="hnui-dropdown-item">基础选项</div>
              </div>
            </div>
            <div class="hnui-dropdown-item">二级选项</div>
            <div class="hnui-dropdown-item">二级选项</div>
          </div>
        </div>
        <div class="hnui-dropdown-item">一级选项</div>
        <div class="hnui-dropdown-item-line"></div>
        <div class="hnui-dropdown-item">一级选项</div>
        <div class="hnui-dropdown-item">一级选项</div>
        <div class="hnui-dropdown-item">一级选项</div>
        <div class="hnui-dropdown-item-line"></div>
        <div class="hnui-dropdown-item">一级选项</div>
      </div>
    </div>
    <!-- #endregion dropdown-Base -->
  </div>
</template>

<style scoped>
@import "./dropdown.css";
</style>
