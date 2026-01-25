<script setup>
import IconWarningCircleFilled from "../icon/IconWarningCircleFilled.vue";
</script>

<template>
  <div class="docs-demo-items-notification">
    <!-- #region notification-Parallel-2 -->
    <div class="hnui-notification-parallel">
      <div class="hnui-notification">
        <div class="hnui-notification-content">
          <h4 class="hnui-notification-title">可跳转的消息通知</h4>
          <p class="hnui-notification-description">这是一条消息通知</p>
        </div>
      </div>

      <div class="hnui-notification hnui-notification-info hnui-notification-with-icon">
        <span class="hnui-notification-icon">
          <IconWarningCircleFilled />
        </span>
        <div class="hnui-notification-content">
          <h4 class="hnui-notification-title">普通通知</h4>
          <p class="hnui-notification-description">这是一条消息通知这是一条消息通知这是一条消息通知这是一条消息通知这是一条消息通知这是一条消息通知这是一条消息通知这是一条消息通知这是一条消息通知</p>
          <div class="hnui-notification-actions">
            <button class="hnui-btn hnui-btn-text">取消</button>
            <button class="hnui-btn hnui-btn-text active">确认删除</button>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion notification-Parallel-2 -->
  </div>
</template>

<style scoped>
@import "./notification.css";

.docs-demo-items-notification {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: flex-start;
}
</style>
