<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <div class="hnui-form-sections">
      <!-- 右对齐（常规） -->
      <DocItem label="右对齐" :col="1">
        <!-- #region form-Align-Right -->
        <form class="hnui-form hnui-form-label-right" style="max-width: 600px">
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">
              <span class="hnui-form-item-required">*</span>
              名称
            </label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">
              <span class="hnui-form-item-required">*</span>
              输入框
            </label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">
              <span class="hnui-form-item-required">*</span>
              选择器
            </label>
            <div class="hnui-form-item-content">
              <div class="hnui-select" style="width: 100%">
                <div class="hnui-select-selector">
                  <span
                    class="hnui-select-selection-text hnui-select-selection-placeholder"
                    >请选择内容</span
                  >
                  <span class="hnui-select-arrow">
                    <i class="hnui-icon-chevron-down"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div class="hnui-form-actions">
            <button class="hnui-btn hnui-btn-primary">确定</button>
            <button class="hnui-btn">取消</button>
          </div>
        </form>
        <!-- #endregion form-Align-Right -->
      </DocItem>

      <!-- 左对齐 -->
      <DocItem label="左对齐" :col="1">
        <!-- #region form-Align-Left -->
        <form class="hnui-form hnui-form-label-left" style="max-width: 600px">
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">
              名称
              <span class="hnui-form-item-required">*</span>
            </label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">
              输入框
              <span class="hnui-form-item-required">*</span>
            </label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">
              输入框
              <span class="hnui-form-item-required">*</span>
            </label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
          </div>
          <div class="hnui-form-actions">
            <button class="hnui-btn hnui-btn-primary">确定</button>
            <button class="hnui-btn">取消</button>
          </div>
        </form>
        <!-- #endregion form-Align-Left -->
      </DocItem>

      <!-- 顶部对齐 -->
      <DocItem label="顶部对齐" :col="1">
        <!-- #region form-Align-Top -->
        <form class="hnui-form hnui-form-label-top" style="max-width: 600px">
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">
              名称
              <span class="hnui-form-item-required">*</span>
            </label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">
              输入框
              <span class="hnui-form-item-required">*</span>
            </label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">
              输入框
              <span class="hnui-form-item-required">*</span>
            </label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
          </div>
          <div class="hnui-form-actions">
            <button class="hnui-btn hnui-btn-primary">确定</button>
            <button class="hnui-btn">取消</button>
          </div>
        </form>
        <!-- #endregion form-Align-Top -->
      </DocItem>

      <!-- 纵向布局 -->
      <DocItem label="纵向布局" :col="1">
        <!-- #region form-Align-Vertical -->

        <form class="hnui-form hnui-form-layout-vertical" style="max-width: 600px">
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">输入框</label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">输入框</label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">选择器</label>
            <div class="hnui-form-item-content">
              <div class="hnui-select" style="width: 200px">
                <div class="hnui-select-selector">
                  <span
                    class="hnui-select-selection-text hnui-select-selection-placeholder"
                    >请选择内容</span
                  >
                  <span class="hnui-select-arrow">
                    <i class="hnui-icon-chevron-down"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div class="hnui-form-actions">
            <button class="hnui-btn hnui-btn-primary">确定</button>
            <button class="hnui-btn">取消</button>
          </div>
        </form>
        <!-- #endregion form-Align-Vertical -->
      </DocItem>

      <!-- 行内布局 -->
      <DocItem label="行内布局" :col="1">
        <!-- #region form-Align-Inline -->

        <form class="hnui-form hnui-form-layout-inline">
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">输入框</label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 200px"
              />
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">选择器</label>
            <div class="hnui-form-item-content">
              <div class="hnui-select" style="width: 200px">
                <div class="hnui-select-selector">
                  <span
                    class="hnui-select-selection-text hnui-select-selection-placeholder"
                    >请选择内容</span
                  >
                  <span class="hnui-select-arrow">
                    <i class="hnui-icon-chevron-down"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">输入框</label>
            <div class="hnui-form-item-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 200px"
              />
            </div>
          </div>
          <div class="hnui-form-item">
            <label class="hnui-form-item-label">选择器</label>
            <div class="hnui-form-item-content">
              <div class="hnui-select" style="width: 200px">
                <div class="hnui-select-selector">
                  <span
                    class="hnui-select-selection-text hnui-select-selection-placeholder"
                    >请选择内容</span
                  >
                  <span class="hnui-select-arrow">
                    <i class="hnui-icon-chevron-down"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div class="hnui-form-actions">
            <button class="hnui-btn hnui-btn-primary">确定</button>
            <button class="hnui-btn">取消</button>
          </div>
        </form>
        <!-- #endregion form-Align-Inline -->
      </DocItem>
    </div>
  </div>
</template>

<style scoped>
@import url("./form.css");
</style>
