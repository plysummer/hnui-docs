<script setup>
import "./calendar.css";
</script>

<template>
  <div class="docs-demo-wrapper">
    <!-- #region calendar-Full -->
    <div class="hnui-calendar-full">
      <!-- 日历头部 -->
      <div class="hnui-calendar-header">
        <div class="hnui-calendar-header-left">
          <div class="hnui-calendar-year-select">
            2022 年
            <i class="hnui-icon hnui-icon-chevron-down"></i>
          </div>
          <div class="hnui-calendar-month-select">
            8 月
            <i class="hnui-icon hnui-icon-chevron-down"></i>
          </div>
        </div>
        <div class="hnui-calendar-header-right">
          <div class="hnui-calendar-mode-switch">
            <button class="hnui-calendar-mode-btn">月</button>
            <button class="hnui-calendar-mode-btn hnui-calendar-mode-btn-selected">
              年
            </button>
          </div>
          <button type="button" class="hnui-btn hnui-btn-primary">默认标签</button>
          <button type="button" class="hnui-btn hnui-btn-primary">今天</button>
        </div>
      </div>

      <!-- 日历主体 -->
      <div class="hnui-calendar-body">
        <!-- 星期头部 -->
        <div class="hnui-calendar-weekdays">
          <div class="hnui-calendar-weekday">一</div>
          <div class="hnui-calendar-weekday">二</div>
          <div class="hnui-calendar-weekday">三</div>
          <div class="hnui-calendar-weekday">四</div>
          <div class="hnui-calendar-weekday">五</div>
          <div class="hnui-calendar-weekday">六</div>
          <div class="hnui-calendar-weekday">七</div>
        </div>

        <!-- 日期网格 -->
        <div class="hnui-calendar-dates">
          <!-- 第一周 -->
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">27</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">28</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">29</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">30</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">31</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">1</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">2</div>
          </div>

          <!-- 第二周 -->
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">3</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">4</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">5</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">6</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">7</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">8</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">9</div>
          </div>

          <!-- 第三周 -->
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">10</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">11</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">12</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-selected">
            <div class="hnui-calendar-date">13</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">14</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">15</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">16</div>
          </div>

          <!-- 第四周 -->
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">17</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">18</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">19</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">20</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">21</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">22</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">23</div>
          </div>

          <!-- 第五周 -->
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">24</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">25</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">26</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">27</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">28</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">29</div>
          </div>
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">30</div>
          </div>

          <!-- 第六周 -->
          <div class="hnui-calendar-cell">
            <div class="hnui-calendar-date">31</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">1</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">2</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">3</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">4</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">5</div>
          </div>
          <div class="hnui-calendar-cell hnui-calendar-cell-not-current-month">
            <div class="hnui-calendar-date">6</div>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion calendar-Full -->
  </div>
</template>
