<script setup>
import '../screen/vars.css';

// 定义 props
const props = defineProps({
  title: {
    type: String,
    default: ''
  }
});
</script>

<template>
  <div class="screen-layout-frame">
    <!-- 顶部标题栏 -->
    <div class="frame-header" v-if="title">
      <div class="header-left">
        <div class="dot-icon"></div>
        <div class="title-group">
          <div class="main-title">{{ title }}</div>
        </div>
      </div>
    </div>

    <!-- 布局框架区域 -->
    <div class="layout-framework">
      <slot></slot>
    </div>
  </div>
</template>

<style scoped>
.screen-layout-frame {
  width: 100%;
  background: var(--hn-bg-radial);
  padding: 24px;
  box-sizing: border-box;
}

/* ==================== 顶部标题栏 ==================== */
.frame-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding-bottom: 24px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.dot-icon {
  width: 6px;
  height: 6px;
  background: var(--hn-color-primary);
  border-radius: 50%;
  box-shadow:
    0 0 6px var(--hn-color-primary),
    0 0 12px rgba(67, 159, 255, 0.8),
    0 0 20px rgba(67, 159, 255, 0.5);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    box-shadow:
      0 0 6px var(--hn-color-primary),
      0 0 12px rgba(67, 159, 255, 0.8),
      0 0 20px rgba(67, 159, 255, 0.5);
  }
  50% {
    transform: scale(1.3);
    box-shadow:
      0 0 8px var(--hn-color-primary),
      0 0 16px rgba(67, 159, 255, 1),
      0 0 28px rgba(67, 159, 255, 0.7);
  }
}

.title-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.main-title {
  font-family: var(--hn-font-family-cn);
  font-size: var(--hn-font-size-h2);
  font-weight: var(--hn-font-weight-medium);
  color: var(--hn-text-level-1);
  line-height: 1.5;
  letter-spacing: 0.5px;
}

/* ==================== 布局框架区域 ==================== */
.layout-framework {
  width: 100%;
}

/* ==================== 响应式 ==================== */
@media (max-width: 1366px) {
  .screen-layout-frame {
    padding: 32px 48px;
  }
}

@media (max-width: 768px) {
  .screen-layout-frame {
    padding: 24px 32px;
  }

  .frame-header {
    margin-bottom: 40px;
  }
}
</style>
