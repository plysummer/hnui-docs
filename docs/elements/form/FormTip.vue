<template>
  <div class="docs-demo-items">
    <!-- #region form-Tip -->
    <form class="hnui-form hnui-form-label-right" style="max-width: 600px">
      <div class="hnui-form-item">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          输入框
          <span class="hnui-form-tip-wrapper">
            <i class="hnui-icon hnui-icon-tip"></i>
            <span class="hnui-form-tooltip">文字提示文字提示文字提示</span>
          </span>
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
          <span class="hnui-form-tip-wrapper">
            <i class="hnui-icon hnui-icon-tip"></i>
            <span class="hnui-form-tooltip">文字提示文字提示文字提示</span>
          </span>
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
          <span class="hnui-form-tip-wrapper hnui-form-tip-wrapper-hover">
            <i class="hnui-icon hnui-icon-tip"></i>
            <span class="hnui-form-tooltip">文字提示文字提示文字提示</span>
          </span>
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
    <!-- #endregion form-Tip -->
  </div>
</template>

<style scoped>
@import url("./form.css");
</style>
