<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Default">
      <!-- #region breadcrumb-Status-Default -->
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item">
          <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item hnui-breadcrumb-item-dropdown">
          <span class="hnui-breadcrumb-dropdown-trigger">
            上级页面
            <i class="hnui-icon hnui-icon-chevron-down"></i>
          </span>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item hnui-breadcrumb-item-dropdown">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span class="hnui-breadcrumb-dropdown-trigger">
            上级页面
            <i class="hnui-icon hnui-icon-chevron-down"></i>
          </span>
        </div>
      </nav>
      <!-- #endregion breadcrumb-Status-Default -->
    </DocItem>

    <DocItem label="Current">
      <!-- #region breadcrumb-Status-Current -->
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
          <span class="hnui-breadcrumb-link">当前页面</span>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div
          class="hnui-breadcrumb-item hnui-breadcrumb-item-current hnui-breadcrumb-item-dropdown"
        >
          <span class="hnui-breadcrumb-link"
            >当前页面<i class="hnui-icon hnui-icon-chevron-down"></i
          ></span>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item hnui-breadcrumb-item-current">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span class="hnui-breadcrumb-link">当前页面</span>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div
          class="hnui-breadcrumb-item hnui-breadcrumb-item-current hnui-breadcrumb-item-dropdown"
        >
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span class="hnui-breadcrumb-link"
            >当前页面
            <i class="hnui-icon hnui-icon-chevron-down"></i>
          </span>
        </div>
      </nav>
      <!-- #endregion breadcrumb-Status-Current -->
    </DocItem>

    <DocItem label="Hover">
      <!-- #region breadcrumb-Status-Hover -->
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item hnui-breadcrumb-item-hover">
          <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item hnui-breadcrumb-item-hover">
          <a href="javascript:;" class="hnui-breadcrumb-link"
            >上级页面<i class="hnui-icon hnui-icon-chevron-down"></i
          ></a>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item hnui-breadcrumb-item-hover">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <a href="javascript:;" class="hnui-breadcrumb-link">上级页面</a>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item hnui-breadcrumb-item-hover">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <a href="javascript:;" class="hnui-breadcrumb-link">
            上级页面<i class="hnui-icon hnui-icon-chevron-down"></i>
          </a>
        </div>
      </nav>
      <!-- #endregion breadcrumb-Status-Hover -->
    </DocItem>

    <DocItem label="Disable">
      <!-- #region breadcrumb-Status-Disable -->
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item">
          <span class="hnui-breadcrumb-link hnui-breadcrumb-link-disabled">上级页面</span>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item">
          <span class="hnui-breadcrumb-link hnui-breadcrumb-link-disabled"
            >上级页面<i class="hnui-icon hnui-icon-chevron-down"></i
          ></span>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span class="hnui-breadcrumb-link hnui-breadcrumb-link-disabled">上级页面</span>
        </div>
      </nav>
      <nav class="hnui-breadcrumb">
        <div class="hnui-breadcrumb-item">
          <i class="hnui-icon hnui-icon-bullet-point"></i>
          <span class="hnui-breadcrumb-link hnui-breadcrumb-link-disabled"
            >上级页面<i class="hnui-icon hnui-icon-chevron-down"></i
          ></span>
        </div>
      </nav>
      <!-- #endregion breadcrumb-Status-Disable -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./breadcrumb.css";
</style>
