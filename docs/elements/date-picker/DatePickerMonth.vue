<script setup></script>

<template>
  <div class="docs-demo-items">
    <!-- #region date-picker-month -->
    <div class="hnui-date-picker hnui-date-picker-month hnui-date-picker-show">
      <div class="hnui-date-picker-input">
        <span class="hnui-date-picker-value">2022/08</span>
        <i class="hnui-icon-date"></i>
      </div>
      <div class="hnui-date-picker-panel hnui-box-shadow_l3">
        <div class="hnui-date-picker-panel-header">
          <div class="hnui-date-picker-panel-dropdown">
            <span class="hnui-date-picker-panel-dropdown-text">2022</span>
            <i class="hnui-icon-chevron-down"></i>
          </div>
          <div class="hnui-date-picker-panel-nav">
            <button class="hnui-date-picker-panel-nav-btn hnui-date-picker-panel-nav-btn-prev">
              <i class="hnui-icon-chevron-right"></i>
            </button>
            2022
            <button class="hnui-date-picker-panel-nav-btn">
              <i class="hnui-icon-chevron-right"></i>
            </button>
          </div>
        </div>
        <div class="hnui-date-picker-panel-content">
          <div class="hnui-date-picker-row">
            <button class="hnui-date-picker-cell">1 月</button>
            <button class="hnui-date-picker-cell">2 月</button>
            <button class="hnui-date-picker-cell">3 月</button>
          </div>
          <div class="hnui-date-picker-row">
            <button class="hnui-date-picker-cell hnui-date-picker-cell-selected">4 月</button>
            <button class="hnui-date-picker-cell">5 月</button>
            <button class="hnui-date-picker-cell">6 月</button>
          </div>
          <div class="hnui-date-picker-row">
            <button class="hnui-date-picker-cell">7 月</button>
            <button class="hnui-date-picker-cell">8 月</button>
            <button class="hnui-date-picker-cell">9 月</button>
          </div>
          <div class="hnui-date-picker-row">
            <button class="hnui-date-picker-cell">10 月</button>
            <button class="hnui-date-picker-cell">11 月</button>
            <button class="hnui-date-picker-cell">12 月</button>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion date-picker-month -->
  </div>
</template>

<style scoped>
@import "./date-picker.css";
</style>
