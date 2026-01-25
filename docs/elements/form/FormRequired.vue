<template>
  <div class="docs-demo-items">
    <!-- #region form-Required -->
    <form class="hnui-form hnui-form-label-left" style="max-width: 600px">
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
              <span class="hnui-select-selection-text hnui-select-selection-placeholder"
                >请选择内容</span
              >
              <span class="hnui-select-arrow">
                <i class="hnui-icon-chevron-down"></i>
              </span>
            </div>
          </div>
        </div>
      </div>
    </form>
    <!-- #endregion form-Required -->
  </div>
</template>

<style scoped>
@import url("./form.css");
</style>
