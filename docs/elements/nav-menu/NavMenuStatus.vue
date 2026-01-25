<script setup>
import DocItem from '../../components/DocItem.vue'
import './nav-menu.css'
</script>

<template>
  <div style="display: flex; flex-direction: column; gap: 24px;">
    <div style="display: flex; gap: 16px; align-items: flex-start;">
      <DocItem label="Selected" :col="1">
        <!-- #region nav-menu-Status-Selected -->
        <div class="hnui-nav-top">
          <div class="hnui-nav-top-logo">
            <div>logo</div>
          </div>
          <div class="hnui-nav-top-menu">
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
            <a href="#" class="hnui-nav-top-item">
              <i class="hnui-icon hnui-icon-bullet-point"></i>
              <span>菜单</span>
            </a>
          </div>
        </div>
        <!-- #endregion nav-menu-Status-Selected -->
      </DocItem>
    </div>

    <div style="display: flex; gap: 16px; align-items: flex-start;">
      <DocItem label="Hover" :col="1">
        <!-- #region nav-menu-Status-Hover -->
        <div class="hnui-nav-top">
          <div class="hnui-nav-top-logo">
            <div>logo</div>
          </div>
          <div class="hnui-nav-top-menu">
            <a href="#" class="hnui-nav-top-item">
              <i class="hnui-icon hnui-icon-bullet-point"></i>
              <span>菜单</span>
            </a>
            <a href="#" class="hnui-nav-top-item" style="background: var(--hnui-neutral-color-7);">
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
        </div>
        <!-- #endregion nav-menu-Status-Hover -->
      </DocItem>
    </div>

    <div style="display: flex; gap: 16px; align-items: flex-start;">
      <DocItem label="Active" :col="1">
        <!-- #region nav-menu-Status-Active -->
        <div class="hnui-nav-top">
          <div class="hnui-nav-top-logo">
            <div>logo</div>
          </div>
          <div class="hnui-nav-top-menu">
            <a href="#" class="hnui-nav-top-item">
              <i class="hnui-icon hnui-icon-bullet-point"></i>
              <span>菜单</span>
            </a>
            <a href="#" class="hnui-nav-top-item">
              <i class="hnui-icon hnui-icon-bullet-point"></i>
              <span>菜单</span>
            </a>
            <a href="#" class="hnui-nav-top-item" style="background: var(--hnui-neutral-color-6);">
              <i class="hnui-icon hnui-icon-bullet-point"></i>
              <span>菜单</span>
            </a>
            <a href="#" class="hnui-nav-top-item">
              <i class="hnui-icon hnui-icon-bullet-point"></i>
              <span>菜单</span>
            </a>
          </div>
        </div>
        <!-- #endregion nav-menu-Status-Active -->
      </DocItem>
    </div>

    <div style="display: flex; gap: 16px; align-items: flex-start;">
      <DocItem label="Disabled" :col="1">
        <!-- #region nav-menu-Status-Disabled -->
        <div class="hnui-nav-top">
          <div class="hnui-nav-top-logo">
            <div>logo</div>
          </div>
          <div class="hnui-nav-top-menu">
            <a href="#" class="hnui-nav-top-item">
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
            <a class="hnui-nav-top-item hnui-nav-top-item-disabled">
              <i class="hnui-icon hnui-icon-bullet-point"></i>
              <span>菜单</span>
            </a>
          </div>
        </div>
        <!-- #endregion nav-menu-Status-Disabled -->
      </DocItem>
    </div>

    <div style="display: flex; gap: 16px; align-items: flex-start;">
      <DocItem label="Expanded" :col="1">
        <!-- #region nav-menu-Status-Expanded -->
        <div class="hnui-nav-top">
          <div class="hnui-nav-top-logo">
            <div>logo</div>
          </div>
          <div class="hnui-nav-top-menu">
            <a href="#" class="hnui-nav-top-item">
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
            <div class="hnui-nav-top-item hnui-nav-top-item-expanded">
              <i class="hnui-icon hnui-icon-bullet-point"></i>
              <span>菜单</span>
              <i class="hnui-icon hnui-icon-chevron-down hnui-nav-arrow"></i>
            </div>
          </div>
        </div>
        <!-- #endregion nav-menu-Status-Expanded -->
      </DocItem>
    </div>
  </div>
</template>
