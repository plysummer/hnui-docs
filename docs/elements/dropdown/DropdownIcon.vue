<script setup></script>

<template>
  <div style="margin-bottom: 220px">
    <!-- #region dropdown-Icon -->
    <div class="hnui-dropdown">
      <div class="hnui-dropdown-trigger">
        填充按钮
        <i class="hnui-icon hnui-icon-chevron-down hnui-dropdown-arrow"></i>
      </div>
      <div class="hnui-dropdown-menu">
        <div class="hnui-dropdown-item">
          <i class="hnui-icon hnui-icon-entry"></i>
          一级选项
        </div>
        <div class="hnui-dropdown-item">
          <i class="hnui-icon hnui-icon-entry"></i>
          一级选项
        </div>
        <div class="hnui-dropdown-item hnui-dropdown-submenu">
          <div class="hnui-dropdown-item-submenu">
            <div>
              <i class="hnui-icon hnui-icon-entry"></i>
              一级选项
            </div>
            <span class="hnui-dropdown-item-expand-icon">
              <i class="hnui-icon-chevron-right"></i>
            </span>
          </div>
        </div>
        <div class="hnui-dropdown-item">
          <i class="hnui-icon hnui-icon-entry"></i>
          一级选项
        </div>
        <div class="hnui-dropdown-item">
          <i class="hnui-icon hnui-icon-entry"></i>
          一级选项
        </div>
      </div>
    </div>
    <!-- #endregion dropdown-Icon -->
  </div>
</template>

<style scoped>
@import "./dropdown.css";
</style>
