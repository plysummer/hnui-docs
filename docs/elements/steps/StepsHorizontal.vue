<script setup></script>

<template>
  <div>
    <!-- #region steps-Horizontal -->
    <div class="hnui-steps hnui-steps-horizontal">
      <div class="hnui-steps-item hnui-steps-item-finish">
        <div class="hnui-steps-item-icon">
          <i class="hnui-icon-check"></i>
        </div>
        <div class="hnui-steps-item-content">
          <div class="hnui-steps-item-title">已完成</div>
          <div class="hnui-steps-item-description">这里是提示文字</div>
        </div>
        <div class="hnui-steps-item-tail"></div>
      </div>
      <div class="hnui-steps-item hnui-steps-item-process">
        <div class="hnui-steps-item-icon">2</div>
        <div class="hnui-steps-item-content">
          <div class="hnui-steps-item-title">进行中</div>
          <div class="hnui-steps-item-description">这里是提示文字</div>
        </div>
        <div class="hnui-steps-item-tail"></div>
      </div>
      <div class="hnui-steps-item hnui-steps-item-wait">
        <div class="hnui-steps-item-icon">3</div>
        <div class="hnui-steps-item-content">
          <div class="hnui-steps-item-title">未进行</div>
          <div class="hnui-steps-item-description">这里是提示文字</div>
        </div>
        <div class="hnui-steps-item-tail"></div>
      </div>
      <div class="hnui-steps-item hnui-steps-item-wait">
        <div class="hnui-steps-item-icon">4</div>
        <div class="hnui-steps-item-content">
          <div class="hnui-steps-item-title">未进行</div>
          <div class="hnui-steps-item-description">这里是提示文字</div>
        </div>
        <div class="hnui-steps-item-tail"></div>
      </div>
    </div>
    <!-- #endregion steps-Horizontal -->
  </div>
</template>

<style>
@import "./steps.css";
</style>
