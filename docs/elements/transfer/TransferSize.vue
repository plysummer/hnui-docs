<template>
  <div>
    <!-- #region transfer-Size -->
    <div class="hnui-transfer">
      <!-- 左侧面板（带分页） -->
      <div class="hnui-transfer-panel">
        <div class="hnui-transfer-panel-header">
          <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" />
          <span class="hnui-transfer-panel-header-title">0项</span>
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
        <div class="hnui-transfer-panel-footer">
          <div class="hnui-transfer-pagination">
            <button class="hnui-transfer-pagination-btn">
              <i class="hnui-icon-chevron-right hnui-icon-rotate-180"></i>
            </button>
            <span class="hnui-transfer-pagination-info">1/2</span>
            <select class="hnui-transfer-pagination-select">
              <option>1/2</option>
              <option>2/2</option>
            </select>
            <button class="hnui-transfer-pagination-btn">
              <i class="hnui-icon-chevron-right"></i>
            </button>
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

      <!-- 右侧面板（带分页） -->
      <div class="hnui-transfer-panel">
        <div class="hnui-transfer-panel-header">
          <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" />
          <span class="hnui-transfer-panel-header-title">0项</span>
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
        <div class="hnui-transfer-panel-footer">
          <div class="hnui-transfer-pagination">
            <button class="hnui-transfer-pagination-btn">
              <i class="hnui-icon-chevron-right hnui-icon-rotate-180"></i>
            </button>
            <span class="hnui-transfer-pagination-info">1/2</span>
            <select class="hnui-transfer-pagination-select">
              <option>1/2</option>
              <option>2/2</option>
            </select>
            <button class="hnui-transfer-pagination-btn">
              <i class="hnui-icon-chevron-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion transfer-Size -->
  </div>
</template>

<style scoped>
@import url("./transfer.css");
</style>
