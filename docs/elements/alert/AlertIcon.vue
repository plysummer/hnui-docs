<script setup>
  import IconErrorCircleFilled from '../icon/IconErrorCircleFilled.vue';
  import IconWarningCircleFilled from '../icon/IconWarningCircleFilled.vue';
</script>

<template>
  <div class="docs-demo-items-alert">
    <!-- #region alert-Icon -->
    <div class="hnui-alert hnui-alert-info hnui-alert-with-icon">
      <div class="hnui-alert-content hnui-alert-content">
        <span class="hnui-alert-icon">
          <IconWarningCircleFilled></IconWarningCircleFilled>
        </span>
        <div class="hnui-alert-message">这是一条普通的消息提示</div>
      </div>
    </div>
    <div class="hnui-alert hnui-alert-success hnui-alert-with-icon">
      <div class="hnui-alert-content">
        <span class="hnui-alert-icon"
          ><i class="hnui-icon-check-circle-filled"></i>
        </span>
        <div class="hnui-alert-message">这是一条成功的消息提示</div>
      </div>
    </div>
    <div class="hnui-alert hnui-alert-warning hnui-alert-with-icon">
      <div class="hnui-alert-content">
        <span class="hnui-alert-icon">
          <IconWarningCircleFilled></IconWarningCircleFilled>
        </span>
        <div class="hnui-alert-message">这是一条警示的消息提示</div>
      </div>
    </div>
    <div class="hnui-alert hnui-alert-danger hnui-alert-with-icon">
      <div class="hnui-alert-content">
        <span class="hnui-alert-icon">
          <IconErrorCircleFilled></IconErrorCircleFilled>
        </span>
        <div class="hnui-alert-message">高危操作/出错信息提示</div>
      </div>
    </div>
    <!-- #endregion alert-Icon -->
  </div>
</template>

<style>
@import "./alert.css";
</style>
