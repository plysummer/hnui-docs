<script setup>
  import IconMinus from '../icon/IconMinus.vue';
</script>

<template>
  <div class="docs-demo-items">
    <!-- #region form-Dynamic -->
    <form class="hnui-form hnui-form-label-right" style="max-width: 700px">
      <div class="hnui-form-item">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          输入框
        </label>
        <div class="hnui-form-item-content">
          <div class="hnui-form-item-dynamic">
            <div class="hnui-form-item-dynamic-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
            <button
              type="button"
              class="hnui-form-item-dynamic-action hnui-form-item-dynamic-action-remove"
            >
              <IconMinus></IconMinus>
            </button>
          </div>
        </div>
      </div>

      <div class="hnui-form-item">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          输入框
        </label>
        <div class="hnui-form-item-content">
          <div class="hnui-form-item-dynamic">
            <div class="hnui-form-item-dynamic-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
            <button
              type="button"
              class="hnui-form-item-dynamic-action hnui-form-item-dynamic-action-remove"
            >
              <IconMinus></IconMinus>
            </button>
          </div>
        </div>
      </div>

      <div class="hnui-form-item">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          输入框
        </label>
        <div class="hnui-form-item-content">
          <div class="hnui-form-item-dynamic">
            <div class="hnui-form-item-dynamic-content">
              <input
                type="text"
                class="hnui-input"
                placeholder="请输入内容"
                style="width: 100%"
              />
            </div>
            <button
              type="button"
              class="hnui-form-item-dynamic-action hnui-form-item-dynamic-action-add"
            >
              <i class="hnui-icon hnui-icon-plus"></i>
            </button>
          </div>
        </div>
      </div>
    </form>
    <!-- #endregion form-Dynamic -->
  </div>
</template>

<style scoped>
@import url("./form.css");
</style>
