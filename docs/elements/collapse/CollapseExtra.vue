<script setup></script>

<template>
  <div class="docs-demo">
    <!-- #region collapse-Extra -->
    <div class="hnui-collapse">
      <div class="hnui-collapse-item">
        <div class="hnui-collapse-header">
          <div class="hnui-collapse-header-content">
            <span class="hnui-collapse-expand-icon">
              <i class="hnui-icon hnui-icon-chevron-right"></i>
            </span>
            <span class="hnui-collapse-title">这是一个折叠面板标题</span>
          </div>
          <div class="hnui-collapse-extra">
            <a href="#" class="hnui-link">跳转链接</a>
            <a href="#" class="hnui-link">跳转链接</a>
            <a href="#" class="hnui-link">跳转链接</a>
          </div>
        </div>
        <div class="hnui-collapse-content">
          <div class="hnui-collapse-content-box">
            这部分是每个折叠面板折叠或展开的内容。
          </div>
        </div>
      </div>

      <div class="hnui-collapse-item">
        <div class="hnui-collapse-header">
          <div class="hnui-collapse-header-content">
            <span class="hnui-collapse-expand-icon">
              <i class="hnui-icon hnui-icon-chevron-right"></i>
            </span>
            <span class="hnui-collapse-title">这是一个折叠面板标题</span>
          </div>
          <div class="hnui-collapse-extra">
            <a href="#" class="hnui-link">跳转链接</a>
            <a href="#" class="hnui-link">跳转链接</a>
            <a href="#" class="hnui-link">跳转链接</a>
          </div>
        </div>
        <div class="hnui-collapse-content">
          <div class="hnui-collapse-content-box">
            这部分是每个折叠面板折叠或展开的内容。
          </div>
        </div>
      </div>

      <div class="hnui-collapse-item">
        <div class="hnui-collapse-header">
          <div class="hnui-collapse-header-content">
            <span class="hnui-collapse-expand-icon">
              <i class="hnui-icon hnui-icon-chevron-right"></i>
            </span>
            <span class="hnui-collapse-title">这是一个折叠面板标题</span>
          </div>
          <div class="hnui-collapse-extra">
            <a href="#" class="hnui-link">跳转链接</a>
            <a href="#" class="hnui-link">跳转链接</a>
            <a href="#" class="hnui-link">跳转链接</a>
          </div>
        </div>
        <div class="hnui-collapse-content">
          <div class="hnui-collapse-content-box">
            这部分是每个折叠面板折叠或展开的内容。
          </div>
        </div>
      </div>

      <div class="hnui-collapse-item">
        <div class="hnui-collapse-header">
          <div class="hnui-collapse-header-content">
            <span class="hnui-collapse-expand-icon">
              <i class="hnui-icon hnui-icon-chevron-right"></i>
            </span>
            <span class="hnui-collapse-title">这是一个折叠面板标题</span>
          </div>
          <div class="hnui-collapse-extra">
            <a href="#" class="hnui-link">跳转链接</a>
            <a href="#" class="hnui-link">跳转链接</a>
            <a href="#" class="hnui-link">跳转链接</a>
          </div>
        </div>
        <div class="hnui-collapse-content">
          <div class="hnui-collapse-content-box">
            这部分是每个折叠面板折叠或展开的内容。
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion collapse-Extra -->
  </div>
</template>

<style>
@import "./collapse.css";
</style>
<style scoped>
.hnui-link {
  color: var(--hnui-brand-color-normal);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
}

.hnui-link:hover {
  color: var(--hnui-brand-color-hover);
}
</style>
