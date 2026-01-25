<template>
  <div>
    <!-- #region transfer-Tree -->
    <div class="hnui-transfer">
      <!-- 左侧面板 -->
      <div class="hnui-transfer-panel">
        <div class="hnui-transfer-panel-header">
          <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" />
          <span class="hnui-transfer-panel-header-title">5项</span>
        </div>
        <div class="hnui-transfer-search">
          <div class="hnui-transfer-search-wrapper">
            <input type="text" class="hnui-transfer-search-input" placeholder="请输入内容" />
            <i class="hnui-icon-search hnui-transfer-search-icon"></i>
          </div>
        </div>
        <div class="hnui-transfer-panel-body">
          <!-- 一级树节点（展开） -->
          <div class="hnui-transfer-tree-item">
            <i class="hnui-icon hnui-icon-right-small hnui-transfer-tree-item-expand"></i>
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-tree-item-checkbox" />
            <span class="hnui-transfer-tree-item-label">一级树</span>
          </div>
          <!-- 二级树节点 -->
          <div class="hnui-transfer-tree-item hnui-transfer-tree-item-level-1">
            <i class="hnui-icon hnui-icon-right-small"></i>
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-tree-item-checkbox" />
            <span class="hnui-transfer-tree-item-label">二级树</span>
          </div>
          <div class="hnui-transfer-tree-item hnui-transfer-tree-item-level-1">
            <i class="hnui-icon hnui-icon-right-small"></i>
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-tree-item-checkbox" />
            <span class="hnui-transfer-tree-item-label">二级树</span>
          </div>
          <div class="hnui-transfer-tree-item hnui-transfer-tree-item-level-1">
            <i class="hnui-icon hnui-icon-right-small"></i>
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-tree-item-checkbox" />
            <span class="hnui-transfer-tree-item-label">二级树</span>
          </div>
          <!-- 一级树节点（折叠） -->
          <div class="hnui-transfer-tree-item">
            <i class="hnui-icon hnui-icon-right-small"></i>
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-tree-item-checkbox" />
            <span class="hnui-transfer-tree-item-label">一级树</span>
          </div>
        </div>
      </div>

      <!-- 中间操作按钮 -->
      <div class="hnui-transfer-operations">
        <button class="hnui-transfer-operation-btn">
          <i class="hnui-icon-chevron-right"></i>
        </button>
        <button class="hnui-transfer-operation-btn">
          <i class="hnui-icon-chevron-right hnui-icon-rotate-180"></i>
        </button>
      </div>

      <!-- 右侧面板 -->
      <div class="hnui-transfer-panel">
        <div class="hnui-transfer-panel-header">
          <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" />
          <span class="hnui-transfer-panel-header-title">0项</span>
        </div>
        <div class="hnui-transfer-search">
          <div class="hnui-transfer-search-wrapper">
            <input type="text" class="hnui-transfer-search-input" placeholder="请输入内容" />
            <i class="hnui-icon-search hnui-transfer-search-icon"></i>
          </div>
        </div>
        <div class="hnui-transfer-panel-body">
          <div class="hnui-transfer-empty">暂无数据</div>
        </div>
      </div>
    </div>
    <!-- #endregion transfer-Tree -->
  </div>
</template>

<style scoped>
@import url("./transfer.css");
</style>
