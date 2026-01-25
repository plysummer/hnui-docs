<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './alert.css';

const handleClose = (type) => {
  console.log(`关闭 ${type} 提示`);
};
</script>

<template>
  <ScreenItem title="详细警告提示">
    <!-- #region feedback-detailed-alert -->
    <div class="demo-container">
      <!-- 成功提示 -->
      <div class="hn-alert hn-alert--success hn-alert--large">
        <span class="hn-alert-icon">✓</span>
        <div class="hn-alert-content">
          <h5 class="hn-alert-title">已成功!</h5>
          <p class="hn-alert-description">
            你所提交的信息已经被接收，请及时查看申请状态。如有疑问，请联系相关人员在线咨询。
          </p>
        </div>
        <div class="hn-alert-action">
          <button class="hn-alert-close" @click="handleClose('success')">×</button>
        </div>
      </div>

      <!-- 警告提示 -->
      <div class="hn-alert hn-alert--warning hn-alert--large">
        <span class="hn-alert-icon">⚠</span>
        <div class="hn-alert-content">
          <h5 class="hn-alert-title">请注意</h5>
          <p class="hn-alert-description">
            你所提交的信息已经被接收，可以进入个人信息查看页面，如有疑问，请联系客服人员。
          </p>
        </div>
        <div class="hn-alert-action">
          <button class="hn-alert-close" @click="handleClose('warning')">×</button>
        </div>
      </div>

      <!-- 信息提示 -->
      <div class="hn-alert hn-alert--info hn-alert--large">
        <span class="hn-alert-icon">ⓘ</span>
        <div class="hn-alert-content">
          <h5 class="hn-alert-title">帮助信息</h5>
          <p class="hn-alert-description">
            你好，由于你的良好信用，我们决定提高你的允许这笔交易的会员账号金额，欢迎再次使用自助存款与会员资格查看。
          </p>
        </div>
        <div class="hn-alert-action">
          <button class="hn-alert-close" @click="handleClose('info')">×</button>
        </div>
      </div>

      <!-- 错误提示 -->
      <div class="hn-alert hn-alert--error hn-alert--large">
        <span class="hn-alert-icon">✕</span>
        <div class="hn-alert-content">
          <h5 class="hn-alert-title">出错了！</h5>
          <p class="hn-alert-description">
            你的账户余额使用权限在关天后到期，请及时提进行申请续。如有问题，请联系相关人员。
          </p>
        </div>
        <div class="hn-alert-action">
          <button class="hn-alert-close" @click="handleClose('error')">×</button>
        </div>
      </div>
    </div>
    <!-- #endregion feedback-detailed-alert -->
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
