<script setup>
import DocItem from '../../components/DocItem.vue'
</script>

<template>
  <div class="docs-demo-items">
    <DocItem label="大尺寸">
      <!-- #region table-cell-size-lg -->
      <!-- 高52PX文本左右间距24px -->
      <div class="hnui-table-cell hnui-table-cell-lg">哇大大</div>
      <!-- #endregion table-cell-size-lg -->
    </DocItem>
    <DocItem label="中尺寸">
      <!-- #region table-cell-size -->
      <!-- 高48PX文本左右间距16PX -->
      <div class="hnui-table-cell">项目名称</div>
      <!-- #endregion table-cell-size -->
    </DocItem>
    <DocItem label="小尺寸">
      <!-- #region table-cell-size-sm -->
      <!-- 高36PX文本左右间距12PX -->
      <div class="hnui-table-cell hnui-table-cell-sm">项目名称</div>
      <!-- #endregion table-cell-size-sm -->
    </DocItem>
    <DocItem label="输入框">
      <!-- #region table-cell-input -->
      <!-- 左右间距10PX,上下间距8PX -->
      <div class="hnui-table-cell hnui-table-cell-input">
        <input class="hnui-input" autocomplete type="text" placeholder="请输入内容" />
      </div>
      <!-- #endregion table-cell-input -->
    </DocItem>
    <DocItem label="icon+文本">
      <!-- #region table-cell-icon -->
      <!-- 8PX -->
      <div class="hnui-table-cell hnui-table-cell-icon">
        <i class="hnui-icon hnui-icon-folder"></i>
        项目名称
      </div>
      <!-- #endregion table-cell-icon -->
    </DocItem>
    <DocItem label="操作列">
      <!-- #region table-cell-op -->
      <!-- 间距16PX -->
      <div class="hnui-table-cell hnui-table-actions">
        <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>
        <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
      </div>
      <!-- #endregion table-cell-op -->
    </DocItem>
    <DocItem label="icon操作列">
      <!-- #region table-cell-op -->
      <!-- 间距16PX -->
      <div class="hnui-table-cell hnui-table-actions">
        <i class="hnui-icon hnui-icon-comment"></i>
        <!-- 更多 -->
        <i class="hnui-icon hnui-icon-more"></i>
        <!-- 更多_三横 -->
        <i class="hnui-icon hnui-icon-still-more"></i>
      </div>
      <!-- #endregion table-cell-op -->
    </DocItem>
    <DocItem label="标签">
      <!-- #region table-cell-tag -->
      <div class="hnui-table-cell">
        <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
      </div>
      <!-- #endregion table-cell-tag -->
    </DocItem>
    <DocItem label="文本+标签">
      <!-- #region table-cell-tag-text -->
      <div class="hnui-table-cell hnui-table-actions">
        项目名称
        <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
      </div>
      <!-- #endregion table-cell-tag-text -->
    </DocItem>
    <DocItem label="描述">
      <!-- #region table-cell-desc -->
      <div class="hnui-table-cell">
        <a href="javascript:;" class="hnui-link hnui-link-success">• 健康</a>
      </div>
      <!-- #endregion table-cell-desc -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./table.css";
</style>
