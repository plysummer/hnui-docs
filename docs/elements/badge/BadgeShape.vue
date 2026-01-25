<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items-badge">
    <DocItem label="圆形" :col="2">
      <!-- #region badge-shape-circle -->
      <div class="hnui-badge">
        <button class="hnui-btn">填充按钮</button>
        <span class="hnui-badge-count">2</span>
      </div>
      <!-- #endregion badge-shape-circle -->
    </DocItem>

    <DocItem label="方形" :col="2">
      <!-- #region badge-shape-square -->
      <div class="hnui-badge">
        <button class="hnui-btn">填充按钮</button>
        <span class="hnui-badge-count hnui-badge-square">2</span>
      </div>
      <!-- #endregion badge-shape-square -->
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
