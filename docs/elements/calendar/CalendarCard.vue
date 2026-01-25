<script setup>
import './calendar.css'
</script>

<template>
  <div class="docs-demo-wrapper">
    <!-- #region calendar-Card -->
    <div class="hnui-calendar-card">
      <!-- 卡片日历头部 -->
      <div class="hnui-calendar-card-header">
        <div class="hnui-calendar-card-header-left">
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
          <button class="hnui-calendar-mode-btn hnui-calendar-mode-btn-selected">月</button>
          <button class="hnui-calendar-mode-btn">年</button>
        </div>
      </div>

      <!-- 星期头部 -->
      <div class="hnui-calendar-card-weekdays">
        <div class="hnui-calendar-card-weekday">Su</div>
        <div class="hnui-calendar-card-weekday">Mo</div>
        <div class="hnui-calendar-card-weekday">Tu</div>
        <div class="hnui-calendar-card-weekday">We</div>
        <div class="hnui-calendar-card-weekday">Th</div>
        <div class="hnui-calendar-card-weekday">Fr</div>
        <div class="hnui-calendar-card-weekday">Sa</div>
      </div>

      <!-- 日期网格 -->
      <div class="hnui-calendar-card-dates">
        <!-- 第一周 -->
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">25</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">26</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">27</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">28</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">29</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">30</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">1</div>
        </div>

        <!-- 第二周 -->
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">2</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">3</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">4</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">5</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">6</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">7</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">8</div>
        </div>

        <!-- 第三周 -->
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">9</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">10</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">11</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">12</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">13</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">14</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">15</div>
        </div>

        <!-- 第四周 -->
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">16</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">17</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">18</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">19</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-selected">
          <div class="hnui-calendar-card-date">20</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">21</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">22</div>
        </div>

        <!-- 第五周 -->
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">23</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">24</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">25</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">26</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">27</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">28</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">29</div>
        </div>

        <!-- 第六周 -->
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">30</div>
        </div>
        <div class="hnui-calendar-card-cell">
          <div class="hnui-calendar-card-date">31</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">1</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">2</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">3</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">4</div>
        </div>
        <div class="hnui-calendar-card-cell hnui-calendar-card-cell-not-current-month">
          <div class="hnui-calendar-card-date">5</div>
        </div>
      </div>
    </div>
    <!-- #endregion calendar-Card -->
  </div>
</template>
