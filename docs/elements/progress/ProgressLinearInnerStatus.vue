<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <div style="display: flex; gap: 40px; flex-direction: column">
      <!-- 进行中 -->
      <DocItem label="进行中" col="1">
        <!-- #region progress-linear-inner-status-ing -->
        <div class="hnui-progress-linear hnui-progress-linear-inner">
          <div class="hnui-progress-linear-track">
            <div class="hnui-progress-linear-bar is-active" style="width: 80%">
              <div class="hnui-progress-linear-inner-text">80%</div>
            </div>
          </div>
        </div>
        <!-- #endregion progress-linear-inner-status-ing -->
      </DocItem>

      <!-- 进度完成 -->
      <DocItem label="进度完成" col="1">
        <!-- #region progress-linear-inner-status-finished -->
        <div class="hnui-progress-linear">
          <div class="hnui-progress-linear-track">
            <div class="hnui-progress-linear-bar is-success" style="width: 100%"></div>
          </div>
          <div class="hnui-progress-linear-icon is-success">✓</div>
        </div>
        <!-- #endregion progress-linear-inner-status-finished -->
      </DocItem>

      <!-- 进度被中断 -->
      <DocItem label="进度被中断" col="1">
        <!-- #region progress-linear-inner-status-pause -->
        <div class="hnui-progress-linear">
          <div class="hnui-progress-linear-track">
            <div class="hnui-progress-linear-bar is-warning" style="width: 75%"></div>
          </div>
          <div class="hnui-progress-linear-icon is-warning">!</div>
        </div>
        <!-- #endregion progress-linear-inner-status-pause -->
      </DocItem>

      <!-- 进度状态发生重大错误 -->
      <DocItem label="进度状态发生重大错误" col="1">
        <!-- #region progress-linear-inner-status-error -->
        <div class="hnui-progress-linear">
          <div class="hnui-progress-linear-track">
            <div class="hnui-progress-linear-bar is-exception" style="width: 60%"></div>
          </div>
          <div class="hnui-progress-linear-icon is-exception">✕</div>
        </div>
        <!-- #endregion progress-linear-inner-status-error -->
      </DocItem>
    </div>
  </div>
</template>

<style scoped>
@import "./progress.css";
</style>
