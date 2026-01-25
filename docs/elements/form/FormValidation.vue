<script setup>
  import IconErrorCircleFilled from '../icon/IconErrorCircleFilled.vue';
  import IconWarningCircleFilled from '../icon/IconWarningCircleFilled.vue';
</script>

<template>
  <div class="docs-demo-items">
    <!-- #region form-Validation -->
    <form class="hnui-form hnui-form-label-right" style="max-width: 600px">
      <!-- 说明文案 -->
      <div class="hnui-form-item">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          说明文案
        </label>
        <div class="hnui-form-item-content">
          <input
            type="text"
            class="hnui-input"
            placeholder="请输入内容"
            style="width: 100%"
          />
          <div class="hnui-form-item-extra">额外提示语，文字过多时输入框宽度折行</div>
        </div>
      </div>

      <!-- 失败 -->
      <div class="hnui-form-item hnui-form-item-has-error">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          失败
        </label>
        <div class="hnui-form-item-content">
          <input
            type="text"
            class="hnui-input"
            placeholder="请输入内容"
            style="width: 100%"
          />
          <div class="hnui-form-item-error">额外提示语，文字过多时输入框宽度折行</div>
        </div>
      </div>

      <!-- 警告 -->
      <div class="hnui-form-item hnui-form-item-has-warning">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          警告
        </label>
        <div class="hnui-form-item-content">
          <input
            type="text"
            class="hnui-input"
            placeholder="请输入内容"
            style="width: 100%"
          />
          <div class="hnui-form-item-warning">额外提示语，文字过多时输入框宽度折行</div>
        </div>
      </div>

      <!-- 成功 -->
      <div class="hnui-form-item hnui-form-item-has-success">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          成功
        </label>
        <div class="hnui-form-item-content">
          <input
            type="text"
            class="hnui-input"
            placeholder="请输入内容"
            style="width: 100%"
          />
          <div class="hnui-form-item-success">额外提示语，文字过多时输入框宽度折行</div>
        </div>
      </div>

      <!-- 成功带图标 -->
      <div class="hnui-form-item hnui-form-item-has-success">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          成功带图标
        </label>
        <div class="hnui-form-item-content">
          <div class="hnui-form-input-with-icon">
            <input
              type="text"
              class="hnui-input hnui-form-input-with-suffix"
              placeholder="请输入内容"
              style="width: 100%"
            />
            <!-- 完成_实心 -->
            <i class="hnui-icon hnui-icon-check-circle-filled hnui-form-item-status-icon hnui-form-item-status-icon-success"></i>
          </div>
        </div>
      </div>

      <!-- 失败带图标 -->
      <div class="hnui-form-item hnui-form-item-has-error">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          失败带图标
        </label>
        <div class="hnui-form-item-content">
          <div class="hnui-form-input-with-icon">
            <input
              type="text"
              class="hnui-input hnui-form-input-with-suffix"
              placeholder="请输入内容"
              style="width: 100%"
            />
            <!-- 关闭 -->
            <IconErrorCircleFilled class="hnui-icon hnui-form-item-status-icon hnui-form-item-status-icon-error"></IconErrorCircleFilled>
          </div>
        </div>
      </div>

      <!-- 警告带图标 -->
      <div class="hnui-form-item hnui-form-item-has-warning">
        <label class="hnui-form-item-label">
          <span class="hnui-form-item-required">*</span>
          警告带图标
        </label>
        <div class="hnui-form-item-content">
          <div class="hnui-form-input-with-icon">
            <input
              type="text"
              class="hnui-input hnui-form-input-with-suffix"
              placeholder="请输入内容"
              style="width: 100%"
            />
            <IconWarningCircleFilled class="hnui-icon hnui-form-item-status-icon hnui-form-item-status-icon-warning"></IconWarningCircleFilled>
          </div>
        </div>
      </div>
    </form>
    <!-- #endregion form-Validation -->
  </div>
</template>

<style scoped>
@import url("./form.css");
</style>
