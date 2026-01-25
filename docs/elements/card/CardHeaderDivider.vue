<template>
  <div class="docs-demo-items-divider">
    <!-- #region card-HeaderDivider-Basic -->
    <div class="hnui-card">
      <div class="hnui-card-header hnui-card-header-divider">
        <div class="hnui-card-header-left">
          <div class="hnui-card-header-info">
            <div class="hnui-card-header-title">标题</div>
          </div>
        </div>
        <div class="hnui-card-header-extra">
          <span class="hnui-card-header-action">操作</span>
        </div>
      </div>
      <div class="hnui-card-body">
        <p class="hnui-card-body-text">这是一段内容文案</p>
        <p class="hnui-card-body-text">这是一段很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长的内容文案</p>
      </div>
    </div>
    <!-- #endregion card-HeaderDivider-Basic -->

    <!-- #region card-HeaderDivider-Cover -->
    <div class="hnui-card">
      <div class="hnui-card-header hnui-card-header-divider">
        <div class="hnui-card-header-left">
          <div class="hnui-card-header-info">
            <div class="hnui-card-header-title">标题</div>
          </div>
        </div>
        <div class="hnui-card-header-extra">
          <span class="hnui-card-header-action">操作</span>
        </div>
      </div>
      <div class="hnui-card-cover"></div>
      <div class="hnui-card-body">
        <p class="hnui-card-body-text">这是一段内容文案</p>
        <p class="hnui-card-body-text">这是一段很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长的内容文案</p>
      </div>
    </div>
    <!-- #endregion card-HeaderDivider-Cover -->
  </div>
</template>

<script setup>
</script>

<style>
@import "./card.css";
.docs-demo-items-divider {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
</style>
