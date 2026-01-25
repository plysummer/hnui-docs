<script setup>
import './calendar.css'
</script>

<template>
  <div class="docs-demo-wrapper">
    <!-- #region calendar-Year -->
    <div class="hnui-calendar-year-panel">
      <!-- 年份面板头部 -->
      <div class="hnui-calendar-year-header">
        <div class="hnui-calendar-year-header-left">
          <div class="hnui-calendar-year-select">
            2022 年
            <i class="hnui-icon hnui-icon-chevron-down"></i>
          </div>
          <div class="hnui-calendar-month-select">
            8 月
            <i class="hnui-icon hnui-icon-chevron-down"></i>
          </div>
        </div>
        <div class="hnui-calendar-card-header-right">
          <button class="hnui-calendar-mode-btn">月</button>
          <button class="hnui-calendar-mode-btn hnui-calendar-mode-btn-selected">年</button>
        </div>
      </div>

      <!-- 月份网格 -->
      <div class="hnui-calendar-months">
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">1 月</div>
        </div>
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">2 月</div>
        </div>
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">3 月</div>
        </div>
        <div class="hnui-calendar-month-cell hnui-calendar-month-cell-selected">
          <div class="hnui-calendar-month-text">4 月</div>
        </div>
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">5 月</div>
        </div>
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">6 月</div>
        </div>
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">7 月</div>
        </div>
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">8 月</div>
        </div>
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">9 月</div>
        </div>
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">10 月</div>
        </div>
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">11 月</div>
        </div>
        <div class="hnui-calendar-month-cell">
          <div class="hnui-calendar-month-text">12 月</div>
        </div>
      </div>
    </div>
    <!-- #endregion calendar-Year -->
  </div>
</template>
