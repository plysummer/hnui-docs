<template>
  <div class="docs-demo-items">
    <div class="docs-demo-item">
      <div class="docs-demo-item-title">有边框</div>
      <!-- #region card-Simple-Bordered -->
      <div class="hnui-card hnui-card-simple">
        <div class="hnui-card-body">
          <p class="hnui-card-body-text">这是一段内容文案</p>
          <p class="hnui-card-body-text">
            这是一段很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长的内容文案
          </p>
        </div>
      </div>
      <!-- #endregion card-Simple-Bordered -->
    </div>
    <div class="docs-demo-item">
      <div class="docs-demo-item-title">无边框</div>
      <!-- #region card-Simple-Borderless -->
      <div class="hnui-card hnui-card-simple hnui-card-borderless">
        <div class="hnui-card-body">
          <p class="hnui-card-body-text">这是一段内容文案</p>
          <p class="hnui-card-body-text">
            这是一段很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长的内容文案
          </p>
        </div>
      </div>
      <!-- #endregion card-Simple-Borderless -->
    </div>
  </div>
</template>

<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<style scoped>
@import "./card.css";
.docs-demo-items {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.docs-demo-item {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.docs-demo-item-title {
  font-weight: 600;
}
</style>
