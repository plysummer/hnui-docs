<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items-badge">
    <DocItem label="中尺寸（默认）" :col="2">
      <!-- #region badge-size-default-circle -->
      <div class="hnui-badge">
        <button class="hnui-btn">填充按钮</button>
        <span class="hnui-badge-count">2</span>
      </div>
      <!-- #endregion badge-size-default-circle -->
      <!-- #region badge-size-default-square -->
      <div class="hnui-badge">
        <button class="hnui-btn">填充按钮</button>
        <span class="hnui-badge-count hnui-badge-square">2</span>
      </div>
      <!-- #endregion badge-size-default-square -->
    </DocItem>
    <DocItem label="小尺寸" :col="2">
      <!-- #region badge-size-small-circle -->
      <div class="hnui-badge">
        <button class="hnui-btn hnui-btn-sm">填充按钮</button>
        <span class="hnui-badge-count hnui-badge-small">2</span>
      </div>
      <!-- #endregion badge-size-small-circle -->
      <!-- #region badge-size-small-square -->
      <div class="hnui-badge">
        <button class="hnui-btn hnui-btn-sm">填充按钮</button>
        <span class="hnui-badge-count hnui-badge-small hnui-badge-square">2</span>
      </div>
      <!-- #endregion badge-size-small-square -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./badge.css";
.docs-demo-items-badge {
  display: flex;
  flex-direction: row;
  gap: 24px;
  align-items: center;
}
</style>
