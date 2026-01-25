<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './feedback.css';

const handleClose = () => {
  console.log('关闭');
};

const handleSave = () => {
  console.log('保存');
};
</script>

<template>
  <ScreenItem title="弹窗">
    <!-- #region feedback-basic-dialog -->
    <div class="demo-container">
      <div class="hn-dialog-overlay">
        <div class="hn-dialog hn-dialog-base">
          <div class="hn-dialog-header">
            <h3 class="hn-dialog-title">我是标题</h3>
            <button class="hn-dialog-close" @click="handleClose">×</button>
          </div>
          <div class="hn-dialog-body">
            我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容我是内容
          </div>
          <div class="hn-dialog-footer">
            <button
              class="hn-dialog-button hn-dialog-button--default"
              @click="handleClose"
            >
              关闭
            </button>
            <button
              class="hn-dialog-button hn-dialog-button--primary"
              @click="handleSave"
            >
              保存
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion feedback-basic-dialog -->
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

.trigger-button {
  min-width: 120px;
  height: 36px;
  padding: 0 20px;
  background: var(--hn-color-primary);
  border: 1px solid var(--hn-color-primary);
  border-radius: 2px;
  color: #ffffff;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.trigger-button:hover {
  background: var(--hn-color-primary-hover);
  border-color: var(--hn-color-primary-hover);
}
</style>
