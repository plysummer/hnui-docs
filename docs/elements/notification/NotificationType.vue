<script setup>
import IconWarningCircleFilled from "../icon/IconWarningCircleFilled.vue";
import IconErrorCircleFilled from "../icon/IconErrorCircleFilled.vue";
</script>

<template>
  <div class="docs-demo-items-notification">
    <!-- #region notification-Type-Info -->
    <div class="hnui-notification hnui-notification-info hnui-notification-with-icon">
      <span class="hnui-notification-icon">
        <IconWarningCircleFilled />
      </span>
      <div class="hnui-notification-content">
        <h4 class="hnui-notification-title">普通通知</h4>
        <p class="hnui-notification-description">这是一条消息通知</p>
      </div>
    </div>
    <!-- #endregion notification-Type-Info -->

    <!-- #region notification-Type-Success -->
    <div class="hnui-notification hnui-notification-success hnui-notification-with-icon">
      <span class="hnui-notification-icon">
        <i class="hnui-icon-check-circle-filled"></i>
      </span>
      <div class="hnui-notification-content">
        <h4 class="hnui-notification-title">成功通知</h4>
        <p class="hnui-notification-description">这是一条消息通知</p>
      </div>
    </div>
    <!-- #endregion notification-Type-Success -->

    <!-- #region notification-Type-Warning -->
    <div class="hnui-notification hnui-notification-warning hnui-notification-with-icon">
      <span class="hnui-notification-icon">
        <IconWarningCircleFilled />
      </span>
      <div class="hnui-notification-content">
        <h4 class="hnui-notification-title">警告通知</h4>
        <p class="hnui-notification-description">这是一条消息通知</p>
      </div>
    </div>
    <!-- #endregion notification-Type-Warning -->

    <!-- #region notification-Type-Error -->
    <div class="hnui-notification hnui-notification-error hnui-notification-with-icon">
      <span class="hnui-notification-icon">
        <IconErrorCircleFilled />
      </span>
      <div class="hnui-notification-content">
        <h4 class="hnui-notification-title">危险通知</h4>
        <p class="hnui-notification-description">这是一条消息通知</p>
      </div>
    </div>
    <!-- #endregion notification-Type-Error -->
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
