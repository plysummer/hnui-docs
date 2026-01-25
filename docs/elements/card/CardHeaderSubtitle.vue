<template>
  <div class="docs-demo-items-HeaderSubtitle">
    <!-- #region card-HeaderSubtitle-Compact -->
    <div class="hnui-card">
      <div class="hnui-card-header">
        <div class="hnui-card-header-left">
          <div class="hnui-card-header-info">
            <div class="hnui-card-header-title">
              标题
              <span
                class="hnui-card-header-subtitle"
                style="display: inline; margin-left: 8px"
                >副标题</span
              >
            </div>
            <div class="hnui-card-header-subtitle">很长很长很长很长描述内容</div>
          </div>
        </div>
        <div class="hnui-card-header-extra">
          <span class="hnui-card-header-action">操作</span>
        </div>
      </div>
      <div class="hnui-card-cover"></div>
      <div class="hnui-card-body">
        <p class="hnui-card-body-text">这是一段内容文案</p>
        <p class="hnui-card-body-text">这是一段很长很长很长很长</p>
      </div>
    </div>
    <!-- #endregion card-HeaderSubtitle-Compact -->

    <!-- #region card-HeaderSubtitle-Wide -->
    <div class="hnui-card">
      <div class="hnui-card-header">
        <div class="hnui-card-header-left">
          <div class="hnui-card-header-info">
            <div class="hnui-card-header-title">
              标题
              <span
                class="hnui-card-header-subtitle"
                style="display: inline; margin-left: 8px"
                >副标题</span
              >
            </div>
          </div>
        </div>
        <div class="hnui-card-header-extra">
          <span class="hnui-card-header-action">操作</span>
        </div>
      </div>
      <div class="hnui-card-cover"></div>
      <div class="hnui-card-body">
        <p class="hnui-card-body-text">这是一段内容文案</p>
        <p class="hnui-card-body-text">这是一段很长很长很长很长很长很长很长很长很长很长的内容</p>
      </div>
    </div>
    <!-- #endregion card-HeaderSubtitle-Wide -->
  </div>
</template>

<script setup></script>

<style scoped>
@import "./card.css";

.docs-demo-items-HeaderSubtitle {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.hnui-card {
  flex: 1;
}
</style>
