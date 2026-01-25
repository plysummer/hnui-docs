<template>
  <div>
    <!-- #region transfer-Search -->
    <div class="hnui-transfer">
      <!-- 左侧面板 -->
      <div class="hnui-transfer-panel">
        <div class="hnui-transfer-panel-header">
          <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" />
          <span class="hnui-transfer-panel-header-title">0项</span>
        </div>
        <div class="hnui-transfer-search">
          <div class="hnui-transfer-search-wrapper">
            <input
              type="text"
              class="hnui-transfer-search-input"
              placeholder="请输入内容"
            />
            <i class="hnui-icon-search hnui-transfer-search-icon"></i>
          </div>
        </div>
        <div class="hnui-transfer-panel-body">
          <div class="hnui-transfer-item">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" />
            <span class="hnui-transfer-item-label">选项</span>
          </div>
          <div class="hnui-transfer-item">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" />
            <span class="hnui-transfer-item-label">选项</span>
          </div>
          <div class="hnui-transfer-item">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" />
            <span class="hnui-transfer-item-label">选项</span>
          </div>
          <div class="hnui-transfer-item">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" />
            <span class="hnui-transfer-item-label">选项</span>
          </div>
          <div class="hnui-transfer-item">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" />
            <span class="hnui-transfer-item-label">选项</span>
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
            <input
              type="text"
              class="hnui-transfer-search-input"
              placeholder="请输入内容"
            />
            <i class="hnui-icon-search hnui-transfer-search-icon"></i>
          </div>
        </div>
        <div class="hnui-transfer-panel-body">
          <div class="hnui-transfer-empty">暂无数据</div>
        </div>
      </div>
    </div>
    <!-- #endregion transfer-Search -->
  </div>
</template>

<style scoped>
@import url("./transfer.css");
</style>
