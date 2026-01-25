<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
</script>

<template>
  <ScreenItem>
    <!-- #region Layout -->
    <div class="layout-container">
      <!-- 标题区 -->
      <div class="layout-header layout-item">
        <div class="area-label">标题区</div>
      </div>

      <!-- 主内容区域 -->
      <div class="layout-main">
        <!-- 左侧图表区 -->
        <div class="layout-sidebar layout-sidebar-left">
          <div class="sidebar-item layout-item">
            <div class="area-label">图表区</div>
          </div>
          <div class="sidebar-item layout-item">
            <div class="area-label">图表区</div>
          </div>
          <div class="sidebar-item layout-item">
            <div class="area-label">内容区</div>
          </div>
        </div>

        <!-- 中心主视窗区 -->
        <div class="layout-center">
          <div class="center-item layout-item">
            <div class="area-label">主视觉区</div>
          </div>
          <div class="center-item layout-item">
            <div class="area-label">图表区</div>
          </div>
        </div>

        <!-- 右侧内容区 -->
        <div class="layout-sidebar layout-sidebar-right">
          <div class="sidebar-item layout-item">
            <div class="area-label">内容区</div>
          </div>
          <div class="sidebar-item layout-item">
            <div class="area-label">内容区</div>
          </div>
          <div class="sidebar-item layout-item">
            <div class="area-label">内容区</div>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion Layout -->
  </ScreenItem>
</template>

<style scoped>
@import "./layout.css";
</style>
