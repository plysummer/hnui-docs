<script setup></script>

<template>
  <div class="docs-demo-items">
    <!-- #region date-picker-year -->
    <div class="hnui-date-picker hnui-date-picker-year hnui-date-picker-show">
      <div class="hnui-date-picker-input">
        <span class="hnui-date-picker-value">2022</span>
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
            <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">2019</button>
            <button class="hnui-date-picker-cell">2020</button>
            <button class="hnui-date-picker-cell">2021</button>
          </div>
          <div class="hnui-date-picker-row">
            <button class="hnui-date-picker-cell hnui-date-picker-cell-selected">2022</button>
            <button class="hnui-date-picker-cell">2023</button>
            <button class="hnui-date-picker-cell">2024</button>
          </div>
          <div class="hnui-date-picker-row">
            <button class="hnui-date-picker-cell">2025</button>
            <button class="hnui-date-picker-cell">2026</button>
            <button class="hnui-date-picker-cell">2027</button>
          </div>
          <div class="hnui-date-picker-row">
            <button class="hnui-date-picker-cell">2028</button>
            <button class="hnui-date-picker-cell">2029</button>
            <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">2030</button>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion date-picker-year -->
  </div>
</template>

<style scoped>
@import "./date-picker.css";
</style>
