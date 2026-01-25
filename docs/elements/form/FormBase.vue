<template>
  <div class="docs-demo-items">
    <!-- #region form-Base -->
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
        <label class="hnui-form-item-label">单选选择器</label>
        <div class="hnui-form-item-content">
          <div class="hnui-select" style="width: 100%">
            <div class="hnui-select-selector">
              <span class="hnui-select-selection-text">已选择内容</span>
              <span class="hnui-select-arrow">
                <i class="hnui-icon-chevron-down"></i>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="hnui-form-item">
        <label class="hnui-form-item-label">多选选择器</label>
        <div class="hnui-form-item-content">
          <div class="hnui-form-multi-select-wrapper" style="width: 100%">
            <div class="hnui-tag hnui-tag-default">
              默认标签
              <button class="hnui-tag-close">×</button>
            </div>
            <div class="hnui-tag hnui-tag-default">
              默认标签
              <button class="hnui-tag-close">×</button>
            </div>
            <div class="hnui-tag hnui-tag-default">
              默认标签
              <button class="hnui-tag-close">×</button>
            </div>
            <span class="hnui-select-arrow">
              <i class="hnui-icon-chevron-down"></i>
            </span>
          </div>
        </div>
      </div>

      <div class="hnui-form-item">
        <label class="hnui-form-item-label">单选按钮</label>
        <div class="hnui-form-item-content">
          <div class="hnui-radio-group">
            <input
              class="hnui-radio-input"
              type="radio"
              name="radio1"
              value="1"
              id="radio_form_1"
            />
            <label class="hnui-radio-label" for="radio_form_1">选项一</label>

            <input
              class="hnui-radio-input"
              type="radio"
              name="radio1"
              value="2"
              id="radio_form_2"
              checked
            />
            <label class="hnui-radio-label" for="radio_form_2">选项二</label>

            <input
              class="hnui-radio-input"
              type="radio"
              name="radio1"
              value="3"
              id="radio_form_3"
            />
            <label class="hnui-radio-label" for="radio_form_3">选项三</label>

            <input
              class="hnui-radio-input"
              type="radio"
              name="radio1"
              value="4"
              id="radio_form_4"
            />
            <label class="hnui-radio-label" for="radio_form_4">选项四</label>
            <input
              class="hnui-radio-input"
              type="radio"
              name="radio1"
              value="5"
              id="radio_form_5"
            />
            <label class="hnui-radio-label" for="radio_form_5">选项五</label>
          </div>
        </div>
      </div>

      <div class="hnui-form-item">
        <label class="hnui-form-item-label">多选框</label>
        <div class="hnui-form-item-content">
          <div class="hnui-form-checkbox-group">
            <label class="hnui-form-checkbox-label">
              <input type="checkbox" class="hnui-checkbox-input" checked />
              <span>多选项</span>
            </label>
            <label class="hnui-form-checkbox-label">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span>多选项</span>
            </label>
            <label class="hnui-form-checkbox-label">
              <input type="checkbox" class="hnui-checkbox-input" />
              <span>多选项</span>
            </label>
          </div>
        </div>
      </div>

      <div class="hnui-form-item">
        <label class="hnui-form-item-label">单选框</label>
        <div class="hnui-form-item-content">
          <div class="hnui-form-range-slider" style="width: 100%">
            <div class="hnui-form-range-slider-track">
              <div
                class="hnui-form-range-slider-range"
                style="left: 20%; width: 40%"
              ></div>
              <div class="hnui-form-range-slider-handle" style="left: 20%"></div>
              <div class="hnui-form-range-slider-handle" style="left: 60%"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="hnui-form-item">
        <label class="hnui-form-item-label">开关</label>
        <div class="hnui-form-item-content">
          <label class="hnui-switch">
            <input type="checkbox" checked />
            <span class="hnui-switch-slider"></span>
          </label>
        </div>
      </div>

      <div class="hnui-form-item">
        <label class="hnui-form-item-label">多行文本</label>
        <div class="hnui-form-item-content">
          <textarea
            class="hnui-textarea"
            placeholder="请输入内容"
            rows="4"
            style="width: 100%"
          ></textarea>
        </div>
      </div>

      <div class="hnui-form-actions">
        <button class="hnui-btn hnui-btn-primary">确定</button>
        <button class="hnui-btn">取消</button>
      </div>
    </form>
    <!-- #endregion form-Base -->
  </div>
</template>

<style scoped>
@import url("./form.css");
</style>
