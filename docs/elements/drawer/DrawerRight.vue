<script setup>
</script>

<template>
  <div class="docs-demo-wrapper">
    <!-- #region drawer-Right -->
    <div class="hnui-drawer-demo-container">
      <!-- 遮罩层 -->
      <div class="hnui-drawer-mask"></div>

      <!-- 右侧抽屉 -->
      <div class="hnui-drawer-wrapper hnui-drawer-wrapper-right">
        <div class="hnui-drawer hnui-drawer-right">
          <!-- 抽屉头部 -->
          <div class="hnui-drawer-header">
            <h3 class="hnui-drawer-title">标题名称</h3>
            <button class="hnui-drawer-close">
              <i class="hnui-icon hnui-icon-close"></i>
            </button>
          </div>

          <!-- 抽屉内容 -->
          <div class="hnui-drawer-body">
            <!-- 这里可以放置任何内容 -->
          </div>

          <!-- 抽屉底部 -->
          <div class="hnui-drawer-footer">
            <button class="hnui-btn">取消</button>
            <button class="hnui-btn hnui-btn-primary">确定</button>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion drawer-Right -->
  </div>
</template>

<style>
@import "./drawer.css";
@import "../button/button.css";
</style>
