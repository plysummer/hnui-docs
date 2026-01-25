<script setup>
import IconUser from "../icon/IconUser.vue";
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 32px;margin-bottom: 160px;">
    <div>单层导航</div>
    <!-- #region nav-menu-Top-Single -->
    <div class="hnui-nav-top">
      <div class="hnui-nav-top-logo">
        <div>logo</div>
      </div>
      <div class="hnui-nav-top-menu">
        <a href="#" class="hnui-nav-top-item">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span>菜单</span>
        </a>
        <a href="#" class="hnui-nav-top-item hnui-nav-top-item-selected">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span>菜单</span>
        </a>
        <a href="#" class="hnui-nav-top-item">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span>菜单</span>
        </a>
        <a href="#" class="hnui-nav-top-item">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span>菜单</span>
        </a>
      </div>
      <div class="hnui-nav-top-tools">
        <div class="hnui-nav-top-tool-item">
          <i class="hnui-icon hnui-icon-search"></i>
        </div>
        <div class="hnui-nav-top-tool-item">
          <i class="hnui-icon hnui-icon-mail"></i>
        </div>
        <div class="hnui-nav-top-tool-item">
          <i class="hnui-icon hnui-icon-setup"></i>
        </div>
        <div class="hnui-nav-top-tool-item">
          <IconUser class="hnui-icon"></IconUser>
        </div>
      </div>
    </div>
    <!-- #endregion nav-menu-Top-Single -->
    <div>双层收纳导航</div>
    <!-- #region nav-menu-Top-Dropdown -->
    <div class="hnui-nav-top">
      <div class="hnui-nav-top-logo">
        <div>logo</div>
      </div>
      <div class="hnui-nav-top-menu">
        <a href="#" class="hnui-nav-top-item">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span>菜单</span>
        </a>
        <div
          class="hnui-nav-top-item hnui-nav-top-item-expanded"
          style="position: relative"
        >
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span>菜单</span>
          <i class="hnui-icon hnui-icon-chevron-down hnui-nav-arrow"></i>
          <div class="hnui-nav-top-dropdown">
            <a href="#" class="hnui-nav-top-dropdown-item">二级选项</a>
            <a href="#" class="hnui-nav-top-dropdown-item">二级选项</a>
            <a href="#" class="hnui-nav-top-dropdown-item">二级选项</a>
          </div>
        </div>
        <a href="#" class="hnui-nav-top-item">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span>菜单</span>
        </a>
        <a href="#" class="hnui-nav-top-item">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span>菜单</span>
        </a>
      </div>
      <div class="hnui-nav-top-tools">
        <div class="hnui-nav-top-tool-item">
          <i class="hnui-icon hnui-icon-search"></i>
        </div>
        <div class="hnui-nav-top-tool-item">
          <i class="hnui-icon hnui-icon-mail"></i>
        </div>
        <div class="hnui-nav-top-tool-item">
          <i class="hnui-icon hnui-icon-setup"></i>
        </div>
        <div class="hnui-nav-top-tool-item">
          <IconUser class="hnui-icon"></IconUser>
        </div>
      </div>
    </div>
    <!-- #endregion nav-menu-Top-Dropdown -->
  </div>
</template>

<style>
@import "./nav-menu.css";
</style>
