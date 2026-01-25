<script setup></script>

<template>
  <div class="docs-demo">
    <!-- #region collapse-Accordion -->
    <div class="hnui-collapse hnui-collapse-accordion">
      <div class="hnui-collapse-item">
        <div class="hnui-collapse-header">
          <div class="hnui-collapse-header-content">
            <span class="hnui-collapse-expand-icon">
              <i class="hnui-icon hnui-icon-chevron-right"></i>
            </span>
            <span class="hnui-collapse-title">这是一个折叠面板标题</span>
          </div>
        </div>
        <div class="hnui-collapse-content">
          <div class="hnui-collapse-content-box">
            这部分是每个折叠面板折叠或展开的内容。
          </div>
        </div>
      </div>

      <div class="hnui-collapse-item hnui-collapse-item-active">
        <div class="hnui-collapse-header">
          <div class="hnui-collapse-header-content">
            <span class="hnui-collapse-expand-icon">
              <i class="hnui-icon hnui-icon-chevron-right"></i>
            </span>
            <span class="hnui-collapse-title">这是一个折叠面板标题</span>
          </div>
        </div>
        <div class="hnui-collapse-content">
          <div class="hnui-collapse-content-box">
            这部分是每个折叠面板折叠或展开的内容,可根据不同业务或用户的使用诉求,进行自定义填充。可以是纯文本、图文、子列表等内容形式。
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
        </div>
        <div class="hnui-collapse-content">
          <div class="hnui-collapse-content-box">
            这部分是每个折叠面板折叠或展开的内容。
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion collapse-Accordion -->
  </div>
</template>
<style>
@import "./collapse.css";
</style>