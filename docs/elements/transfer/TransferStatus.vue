<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <!-- Normal 状态 -->
    <DocItem label="Normal" :col="1">
      <!-- #region transfer-Status-Normal -->
      <div class="hnui-transfer">
        <div class="hnui-transfer-panel hnui-transfer-panel-sm">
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
        </div>
        <div class="hnui-transfer-operations">
          <button class="hnui-transfer-operation-btn">
            <i class="hnui-icon-chevron-right"></i>
          </button>
          <button class="hnui-transfer-operation-btn">
            <i class="hnui-icon-chevron-right hnui-icon-rotate-180"></i>
          </button>
        </div>
        <div class="hnui-transfer-panel hnui-transfer-panel-sm">
          <div class="hnui-transfer-panel-header">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" />
            <span class="hnui-transfer-panel-header-title">0项</span>
          </div>
          <div class="hnui-transfer-panel-body">
            <div class="hnui-transfer-empty">暂无数据</div>
          </div>
        </div>
      </div>
      <!-- #endregion transfer-Status-Normal -->
    </DocItem>

    <!-- Hover 状态 -->
    <DocItem label="Hover" :col="1">
      <!-- #region transfer-Status-Hover -->
      <div class="hnui-transfer">
        <div class="hnui-transfer-panel hnui-transfer-panel-sm">
          <div class="hnui-transfer-panel-header">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" />
            <span class="hnui-transfer-panel-header-title">0项</span>
          </div>
          <div class="hnui-transfer-panel-body">
            <div class="hnui-transfer-item">
              <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" />
              <span class="hnui-transfer-item-label">选项</span>
            </div>
            <div class="hnui-transfer-item hnui-transfer-item-hover">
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
        <div class="hnui-transfer-operations">
          <button class="hnui-transfer-operation-btn">
            <i class="hnui-icon-chevron-right"></i>
          </button>
          <button class="hnui-transfer-operation-btn">
            <i class="hnui-icon-chevron-right hnui-icon-rotate-180"></i>
          </button>
        </div>
        <div class="hnui-transfer-panel hnui-transfer-panel-sm">
          <div class="hnui-transfer-panel-header">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" />
            <span class="hnui-transfer-panel-header-title">0项</span>
          </div>
          <div class="hnui-transfer-panel-body">
            <div class="hnui-transfer-empty">暂无数据</div>
          </div>
        </div>
      </div>
      <!-- #endregion transfer-Status-Hover -->
    </DocItem>

    <!-- Focus 状态 -->
    <DocItem label="Focus" :col="1">
      <!-- #region transfer-Status-Focus -->
      <div class="hnui-transfer">
        <div class="hnui-transfer-panel hnui-transfer-panel-sm">
          <div class="hnui-transfer-panel-header">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" checked />
            <span class="hnui-transfer-panel-header-title">0项</span>
          </div>
          <div class="hnui-transfer-panel-body">
            <div class="hnui-transfer-item hnui-transfer-item-checked">
              <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" checked />
              <span class="hnui-transfer-item-label">选项</span>
            </div>
            <div class="hnui-transfer-item hnui-transfer-item-checked">
              <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" checked />
              <span class="hnui-transfer-item-label">选项</span>
            </div>
            <div class="hnui-transfer-item hnui-transfer-item-checked">
              <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" checked />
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
        <div class="hnui-transfer-operations">
          <button class="hnui-transfer-operation-btn">
            <i class="hnui-icon-chevron-right"></i>
          </button>
          <button class="hnui-transfer-operation-btn">
            <i class="hnui-icon-chevron-right hnui-icon-rotate-180"></i>
          </button>
        </div>
        <div class="hnui-transfer-panel hnui-transfer-panel-sm">
          <div class="hnui-transfer-panel-header">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" />
            <span class="hnui-transfer-panel-header-title">0项</span>
          </div>
          <div class="hnui-transfer-panel-body">
            <div class="hnui-transfer-empty">暂无数据</div>
          </div>
        </div>
      </div>
      <!-- #endregion transfer-Status-Focus -->
    </DocItem>

    <!-- Disabled 状态 -->
    <DocItem label="Disabled" :col="1">
      <!-- #region transfer-Status-Disabled -->
      <div class="hnui-transfer hnui-transfer-disabled">
        <div class="hnui-transfer-panel hnui-transfer-panel-sm">
          <div class="hnui-transfer-panel-header">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" disabled />
            <span class="hnui-transfer-panel-header-title">0项</span>
          </div>
          <div class="hnui-transfer-panel-body">
            <div class="hnui-transfer-item">
              <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" disabled />
              <span class="hnui-transfer-item-label">选项</span>
            </div>
            <div class="hnui-transfer-item">
              <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" disabled />
              <span class="hnui-transfer-item-label">选项</span>
            </div>
            <div class="hnui-transfer-item">
              <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" disabled />
              <span class="hnui-transfer-item-label">选项</span>
            </div>
            <div class="hnui-transfer-item">
              <input type="checkbox" class="hnui-checkbox-input hnui-transfer-item-checkbox" disabled />
              <span class="hnui-transfer-item-label">选项</span>
            </div>
          </div>
        </div>
        <div class="hnui-transfer-operations">
          <button class="hnui-transfer-operation-btn hnui-transfer-operation-btn-disabled" disabled>
            <i class="hnui-icon-chevron-right"></i>
          </button>
          <button class="hnui-transfer-operation-btn hnui-transfer-operation-btn-disabled" disabled>
            <i class="hnui-icon-chevron-right hnui-icon-rotate-180"></i>
          </button>
        </div>
        <div class="hnui-transfer-panel hnui-transfer-panel-sm">
          <div class="hnui-transfer-panel-header">
            <input type="checkbox" class="hnui-checkbox-input hnui-transfer-panel-header-checkbox" disabled />
            <span class="hnui-transfer-panel-header-title">0项</span>
          </div>
          <div class="hnui-transfer-panel-body">
            <div class="hnui-transfer-empty">暂无数据</div>
          </div>
        </div>
      </div>
      <!-- #endregion transfer-Status-Disabled -->
    </DocItem>
  </div>
</template>

<style scoped>
@import url("./transfer.css");
</style>
