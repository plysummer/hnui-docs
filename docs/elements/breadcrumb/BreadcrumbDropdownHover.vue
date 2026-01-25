<script setup>
import { ref } from "vue";

const isOpen = ref(true);
</script>

<template>
  <div style="margin-bottom: 180px;">
    <!-- #region breadcrumb-DropdownHover -->
    <nav class="hnui-breadcrumb">
      <div class="hnui-breadcrumb-item">
        <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
      </div>
      <span class="hnui-breadcrumb-separator">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </span>

      <div class="hnui-breadcrumb-item hnui-breadcrumb-item-dropdown">
        <span
          class="hnui-breadcrumb-dropdown-trigger hnui-breadcrumb-dropdown-open"
          style="color: var(--hnui-brand-color-normal)"
        >
          上级页面
          <i class="hnui-icon hnui-icon-chevron-down"></i>
        </span>
        <div v-if="isOpen" class="hnui-breadcrumb-dropdown-menu">
          <div class="hnui-breadcrumb-dropdown-item">一级选项</div>
          <div class="hnui-breadcrumb-dropdown-item">一级选项</div>
          <div class="hnui-breadcrumb-dropdown-item">一级选项</div>
          <div class="hnui-breadcrumb-dropdown-item">一级选项</div>
          <div class="hnui-breadcrumb-dropdown-item">一级选项</div>
        </div>
      </div>

      <span class="hnui-breadcrumb-separator">
        <i class="hnui-icon hnui-icon-chevron-right"></i>
      </span>
      <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
        <span class="hnui-breadcrumb-link">当前页面</span>
      </div>
    </nav>
    <!-- #endregion breadcrumb-DropdownHover -->
  </div>
</template>

<style scoped>
@import "./breadcrumb.css";
</style>
