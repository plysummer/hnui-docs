<script setup>
import IconWarningCircleFilled from "../icon/IconWarningCircleFilled.vue";
import IconErrorCircleFilled from "../icon/IconErrorCircleFilled.vue";
</script>
<template>
  <div class="docs-demo-items">
    <!-- #region message-box-Variant-Info -->
    <div class="hnui-message-box-wrap">
      <div class="hnui-message-box hnui-message-box-info">
        <div class="hnui-message-box-header">
          <span class="hnui-message-box-icon">
            <IconWarningCircleFilled />
          </span>
          <div class="hnui-message-box-title">我是主要信息</div>
        </div>
        <span class="hnui-message-box-close">
          <i class="hnui-icon hnui-icon-close"></i>
        </span>
        <div class="hnui-message-box-content">
          我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度
        </div>
        <div class="hnui-message-box-footer">
          <button class="hnui-btn hnui-btn-primary">确认删除</button>
          <button class="hnui-btn">取消</button>
        </div>
      </div>
      <div class="hnui-message-box-mask"></div>
    </div>
    <!-- #endregion message-box-Variant-Info -->

    <!-- #region message-box-Variant-Warning -->
    <div class="hnui-message-box-wrap">
      <div class="hnui-message-box hnui-message-box-warning">
        <div class="hnui-message-box-header">
          <span class="hnui-message-box-icon">
            <IconWarningCircleFilled />
          </span>
          <div class="hnui-message-box-title">我是主要信息</div>
        </div>
        <span class="hnui-message-box-close">
          <i class="hnui-icon hnui-icon-close"></i>
        </span>
        <div class="hnui-message-box-content">
          我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度
        </div>
        <div class="hnui-message-box-footer">
          <button class="hnui-btn hnui-btn-primary">确认删除</button>
          <button class="hnui-btn">取消</button>
        </div>
      </div>

      <div class="hnui-message-box-mask"></div>
    </div>

    <!-- #endregion message-box-Variant-Warning -->

    <!-- #region message-box-Variant-Error -->
    <div class="hnui-message-box-wrap">
      <div class="hnui-message-box hnui-message-box-error">
        <div class="hnui-message-box-header">
          <span class="hnui-message-box-icon">
            <IconErrorCircleFilled />
          </span>
          <div class="hnui-message-box-title">我是主要信息</div>
        </div>
        <span class="hnui-message-box-close">
          <i class="hnui-icon hnui-icon-close"></i>
        </span>
        <div class="hnui-message-box-content">
          我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度
        </div>
        <div class="hnui-message-box-footer">
          <button class="hnui-btn hnui-btn-primary">确认删除</button>
          <button class="hnui-btn">取消</button>
        </div>
      </div>
      <div class="hnui-message-box-mask"></div>
    </div>
    <!-- #endregion message-box-Variant-Error -->

    <!-- #region message-box-Variant-Success -->
    <div class="hnui-message-box-wrap">
      <div class="hnui-message-box hnui-message-box-success">
        <div class="hnui-message-box-header">
          <span class="hnui-message-box-icon">
            <i class="hnui-icon-check-circle-filled"></i>
          </span>
          <div class="hnui-message-box-title">我是主要信息</div>
        </div>
        <span class="hnui-message-box-close">
          <i class="hnui-icon hnui-icon-close"></i>
        </span>
        <div class="hnui-message-box-content">
          我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度。我是文案限制长度
        </div>
        <div class="hnui-message-box-footer">
          <button class="hnui-btn hnui-btn-primary">确认删除</button>
          <button class="hnui-btn">取消</button>
        </div>
      </div>
      <div class="hnui-message-box-mask"></div>
    </div>
    <!-- #endregion message-box-Variant-Success -->
  </div>
</template>

<style scoped>
@import "./message-box.css";
@import "../button/button.css";
</style>
