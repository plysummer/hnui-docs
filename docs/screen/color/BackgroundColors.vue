<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

const centerColor = '#072652';
const edgeColor = '#00102A';
</script>

<template>
  <ScreenItem>
    <!-- #region background-colors -->
    <div class="bg-container">
      <!-- 径向渐变预览 -->
      <div class="bg-preview">
        <span class="bg-label">径向渐变</span>
        <div class="bg-radial-box"></div>
        <div class="bg-info">
          <div class="bg-info-row">
            <span class="bg-info-label">中心：{{ centerColor }}</span>
          </div>
          <div class="bg-info-row">
            <span class="bg-info-label">边缘：{{ edgeColor }}</span>
          </div>
        </div>
      </div>
      <!-- 边缘色块 -->
      <div class="bg-color-block">
        <div class="bg-color-block-center"></div>
        <div class="bg-color-block-edge"></div>
      </div>
    </div>
    <!-- #endregion background-colors -->
  </ScreenItem>
</template>

<style scoped>
@import "./color.css";
</style>
