<script setup>
import { ref } from "vue";

const isOpen = ref(false);

const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};
</script>

<template>
  <!-- #region breadcrumb-Dropdown -->
  <nav class="hnui-breadcrumb">
    <div class="hnui-breadcrumb-item">
      <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
    </div>
    <span class="hnui-breadcrumb-separator">/</span>

    <div class="hnui-breadcrumb-item hnui-breadcrumb-item-dropdown">
      <span
        class="hnui-breadcrumb-dropdown-trigger"
        :class="{ 'hnui-breadcrumb-dropdown-open': isOpen }"
        @click="toggleDropdown"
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

    <span class="hnui-breadcrumb-separator">/</span>
    <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
      <span class="hnui-breadcrumb-link">当前页面</span>
    </div>
  </nav>
  <!-- #endregion breadcrumb-Dropdown -->
</template>

<style scoped>
@import "./breadcrumb.css";
</style>
