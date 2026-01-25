<script setup></script>

<template>
  <div>
    <!-- #region steps-Vertical -->
    <div class="hnui-steps hnui-steps-vertical">
      <div class="hnui-steps-item hnui-steps-item-finish">
        <div class="hnui-steps-item-icon">
          <i class="hnui-icon-check"></i>
        </div>
        <div class="hnui-steps-item-content">
          <div class="hnui-steps-item-title">步骤一</div>
          <div class="hnui-steps-item-description">这是步骤一的描述信息</div>
        </div>
        <div class="hnui-steps-item-tail"></div>
      </div>
      <div class="hnui-steps-item hnui-steps-item-process">
        <div class="hnui-steps-item-icon">2</div>
        <div class="hnui-steps-item-content">
          <div class="hnui-steps-item-title">步骤二</div>
          <div class="hnui-steps-item-description">这是步骤二的描述信息</div>
        </div>
        <div class="hnui-steps-item-tail"></div>
      </div>
      <div class="hnui-steps-item hnui-steps-item-wait">
        <div class="hnui-steps-item-icon">3</div>
        <div class="hnui-steps-item-content">
          <div class="hnui-steps-item-title">步骤三</div>
          <div class="hnui-steps-item-description">这是步骤三的描述信息</div>
        </div>
        <div class="hnui-steps-item-tail"></div>
      </div>
      <div class="hnui-steps-item hnui-steps-item-wait">
        <div class="hnui-steps-item-icon">4</div>
        <div class="hnui-steps-item-content">
          <div class="hnui-steps-item-title">步骤四</div>
          <div class="hnui-steps-item-description">这是步骤四的描述信息</div>
        </div>
        <div class="hnui-steps-item-tail"></div>
      </div>
    </div>
    <!-- #endregion steps-Vertical -->
  </div>
</template>

<style scoped>
@import "./steps.css";
</style>
