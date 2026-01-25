<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <div style="display: flex; gap: 40px; flex-direction: column;">
      <!-- 进行中 -->
      <DocItem label="进行中" col="1">
        <!-- #region progress-circle-status-ing -->
        <div
          class="hnui-progress-circle"
          :style="{ width: 120 + 'px', height: 120 + 'px' }"
        >
          <svg class="hnui-progress-circle-svg" :width="120" :height="120">
            <circle
              class="hnui-progress-circle-track"
              :cx="120 / 2"
              :cy="120 / 2"
              :r="(120 - 8) / 2"
            />
            <circle
              class="hnui-progress-circle-bar is-active"
              :cx="120 / 2"
              :cy="120 / 2"
              :r="(120 - 8) / 2"
              :stroke-dasharray="2 * Math.PI * ((120 - 8) / 2)"
              :stroke-dashoffset="
                2 * Math.PI * ((120 - 8) / 2) - (30 / 100) * 2 * Math.PI * ((120 - 8) / 2)
              "
            />
          </svg>
          <div class="hnui-progress-circle-content">30%</div>
        </div>
        <!-- #endregion progress-circle-status-ing -->
      </DocItem>

      <!-- 进度完成 -->
      <DocItem label="进度完成" col="1">
        <!-- #region progress-circle-status-finished -->
        <div
          class="hnui-progress-circle"
          :style="{ width: 120 + 'px', height: 120 + 'px' }"
        >
          <svg class="hnui-progress-circle-svg" :width="120" :height="120">
            <circle
              class="hnui-progress-circle-track"
              :cx="120 / 2"
              :cy="120 / 2"
              :r="(120 - 8) / 2"
            />
            <circle
              class="hnui-progress-circle-bar is-success"
              :cx="120 / 2"
              :cy="120 / 2"
              :r="(120 - 8) / 2"
              :stroke-dasharray="2 * Math.PI * ((120 - 8) / 2)"
              :stroke-dashoffset="
                2 * Math.PI * ((120 - 8) / 2) -
                (100 / 100) * 2 * Math.PI * ((120 - 8) / 2)
              "
            />
          </svg>
          <div class="hnui-progress-circle-content">
            <div class="hnui-progress-circle-icon is-success">✓</div>
          </div>
        </div>
        <!-- #endregion progress-circle-status-finished -->
      </DocItem>

      <!-- 进度被中断 -->
      <DocItem label="进度被中断" col="1">
        <!-- #region progress-circle-status-pause -->
        <div
          class="hnui-progress-circle"
          :style="{ width: 120 + 'px', height: 120 + 'px' }"
        >
          <svg class="hnui-progress-circle-svg" :width="120" :height="120">
            <circle
              class="hnui-progress-circle-track"
              :cx="120 / 2"
              :cy="120 / 2"
              :r="(120 - 8) / 2"
            />
            <circle
              class="hnui-progress-circle-bar is-warning"
              :cx="120 / 2"
              :cy="120 / 2"
              :r="(120 - 8) / 2"
              :stroke-dasharray="2 * Math.PI * ((120 - 8) / 2)"
              :stroke-dashoffset="
                2 * Math.PI * ((120 - 8) / 2) - (75 / 100) * 2 * Math.PI * ((120 - 8) / 2)
              "
            />
          </svg>
          <div class="hnui-progress-circle-content">
            <div class="hnui-progress-circle-icon is-warning">!</div>
          </div>
        </div>
        <!-- #endregion progress-circle-status-pause -->
      </DocItem>
      <!-- 进度状态发生重大错误 -->
      <DocItem label="进度状态发生重大错误" col="1">
        <!-- #region progress-circle-status-errror -->
        <div
          class="hnui-progress-circle"
          :style="{ width: 120 + 'px', height: 120 + 'px' }"
        >
          <svg class="hnui-progress-circle-svg" :width="120" :height="120">
            <circle
              class="hnui-progress-circle-track"
              :cx="120 / 2"
              :cy="120 / 2"
              :r="(120 - 8) / 2"
            />
            <circle
              class="hnui-progress-circle-bar is-exception"
              :cx="120 / 2"
              :cy="120 / 2"
              :r="(120 - 8) / 2"
              :stroke-dasharray="2 * Math.PI * ((120 - 8) / 2)"
              :stroke-dashoffset="
                2 * Math.PI * ((120 - 8) / 2) - (75 / 100) * 2 * Math.PI * ((120 - 8) / 2)
              "
            />
          </svg>
          <div class="hnui-progress-circle-content">
            <div class="hnui-progress-circle-icon is-exception">✕</div>
          </div>
        </div>
        <!-- #endregion progress-circle-status-errror -->
      </DocItem>
    </div>
    <!-- #endregion progress-circle-status -->
  </div>
</template>

<style scoped>
@import "./progress.css";
</style>
