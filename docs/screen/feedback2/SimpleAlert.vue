<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './alert.css';

const handleClose = (type) => {
  console.log(`关闭 ${type} 提示`);
};
</script>

<template>
  <ScreenItem title="简洁警告提示">
    <!-- #region feedback-simple-alert -->
    <div class="demo-container">
      <!-- 成功提示 - 带关闭按钮 -->
      <div class="hn-alert hn-alert--success">
        <span class="hn-alert-icon">✓</span>
        <div class="hn-alert-content">
          <div class="hn-alert-description">
            恭喜！你所提交的信息已经被接收，如有问题请联系客服。
          </div>
        </div>
        <div class="hn-alert-action">
          <button class="hn-alert-close" @click="handleClose('success')">
            ×
          </button>
        </div>
      </div>

      <!-- 警告提示 - 带关闭按钮 -->
      <div class="hn-alert hn-alert--warning">
        <span class="hn-alert-icon">⚠</span>
        <div class="hn-alert-content">
          <div class="hn-alert-description">
            系统将于 15:00-17:00 进行升级，请及时保存你的资料！
          </div>
        </div>
        <div class="hn-alert-action">
          <button class="hn-alert-close" @click="handleClose('warning')">
            ×
          </button>
        </div>
      </div>

      <!-- 成功提示 - 带查看详情 -->
      <div class="hn-alert hn-alert--success">
        <span class="hn-alert-icon">✓</span>
        <div class="hn-alert-content">
          <div class="hn-alert-description">
            恭喜！你所提交的信息已经被接收，如有问题请联系客服。
          </div>
        </div>
        <div class="hn-alert-action">
          <button class="hn-alert-link" @click="() => console.log('查看详情')">
            查看详情
          </button>
        </div>
      </div>

      <!-- 信息提示 - 带查看详情 -->
      <div class="hn-alert hn-alert--info">
        <span class="hn-alert-icon">ⓘ</span>
        <div class="hn-alert-content">
          <div class="hn-alert-description">
            你好！欢迎使用，你可以通过自身需求来选择业务板块。
          </div>
        </div>
        <div class="hn-alert-action">
          <button class="hn-alert-link" @click="() => console.log('查看详情')">
            查看详情
          </button>
        </div>
      </div>

      <!-- 错误提示 - 带关闭按钮 -->
      <div class="hn-alert hn-alert--error">
        <span class="hn-alert-icon">✕</span>
        <div class="hn-alert-content">
          <div class="hn-alert-description">系统错误，请稍后重试。</div>
        </div>
        <div class="hn-alert-action">
          <button class="hn-alert-close" @click="handleClose('error')">
            ×
          </button>
        </div>
      </div>
    </div>
    <!-- #endregion feedback-simple-alert -->
  </ScreenItem>
</template>

<style scoped>
.demo-container {
  padding: 24px;
  background: transparent;
}

.demo-section {
  margin-bottom: 32px;
}

.section-title {
  color: var(--hn-color-text-white);
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 20px;
}
</style>
