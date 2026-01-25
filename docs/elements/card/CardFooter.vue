<template>
  <div class="docs-demo-items-card-Footer-Actions">
    <!-- #region card-Footer-Actions -->
    <div class="hnui-card">
      <div class="hnui-card-cover"></div>
      <div class="hnui-card-body">
        <p class="hnui-card-body-text">这是一段内容文案</p>
        <p class="hnui-card-body-text">
          这是一段很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长的内容文案
        </p>
      </div>
      <div class="hnui-card-footer">
        <div class="hnui-card-footer-actions">
          <div class="hnui-card-footer-action">
            <i class="hnui-icon hnui-icon-good"></i>
          </div>
          <div class="hnui-card-footer-action">
            <i class="hnui-icon hnui-icon-comment"></i>
          </div>
          <div class="hnui-card-footer-action">
            <i class="hnui-icon hnui-icon-share"></i>
          </div>
        </div>
        <div class="hnui-card-footer-more"></div>
      </div>
    </div>
    <!-- #endregion card-Footer-Actions -->

    <!-- #region card-Footer-Info -->
    <div class="hnui-card">
      <div class="hnui-card-cover"></div>
      <div class="hnui-card-body">
        <p class="hnui-card-body-text">这是一段内容文案</p>
        <p class="hnui-card-body-text">
          这是一段很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长很长的内容文案
        </p>
      </div>
      <div class="hnui-card-footer">
        <div class="hnui-card-footer-actions">
          <div class="hnui-card-header-avatar" style="width: 32px; height: 32px">
            <img src="https://img0.baidu.com/it/u=2006249965,292897934&fm=253&app=138&f=JPEG?w=500&h=500" alt="avatar" />
          </div>
          <div class="hnui-card-header-info">
            <div class="hnui-card-header-title">标题</div>
            <div class="hnui-card-header-subtitle">卡片内容</div>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion card-Footer-Info -->
  </div>
</template>

<script setup></script>

<style scoped>
@import "./card.css";
.docs-demo-items-card-Footer-Actions {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}
.hnui-card {
  flex: 1;
}
</style>
