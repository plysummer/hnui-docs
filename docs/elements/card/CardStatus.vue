<template>
  <div class="docs-demo-items">
    <div class="docs-demo-item">
      <div class="docs-demo-item-title">normal</div>
      <!-- #region card-Status-Normal -->
      <div class="hnui-card">
        <div class="hnui-card-header">
          <div class="hnui-card-header-left">
            <div class="hnui-card-header-avatar">
              <img src="https://img0.baidu.com/it/u=2006249965,292897934&fm=253&app=138&f=JPEG?w=500&h=500" alt="avatar" />
            </div>
            <div class="hnui-card-header-info">
              <div class="hnui-card-header-title">标题</div>
              <div class="hnui-card-header-subtitle">卡片内容</div>
            </div>
          </div>
          <div class="hnui-card-header-extra">
            <div class="hnui-card-header-more"></div>
          </div>
        </div>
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
      <!-- #endregion card-Status-Normal -->
    </div>
    <div class="docs-demo-item">
      <div class="docs-demo-item-title">hover</div>
      <!-- #region card-Status-Hover -->
      <div class="hnui-card hnui-card-hover">
        <div class="hnui-card-header">
          <div class="hnui-card-header-left">
            <div class="hnui-card-header-avatar">
              <img src="https://img0.baidu.com/it/u=2006249965,292897934&fm=253&app=138&f=JPEG?w=500&h=500" alt="avatar" />
            </div>
            <div class="hnui-card-header-info">
              <div class="hnui-card-header-title">标题</div>
              <div class="hnui-card-header-subtitle">卡片内容</div>
            </div>
          </div>
          <div class="hnui-card-header-extra">
            <div class="hnui-card-header-more"></div>
          </div>
        </div>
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
      <!-- #endregion card-Status-Hover -->
    </div>
  </div>
</template>

<script setup></script>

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
