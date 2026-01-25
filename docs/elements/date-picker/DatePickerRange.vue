<script setup></script>

<template>
  <div class="docs-demo-items">
    <!-- #region date-picker-range -->
    <div class="hnui-date-picker hnui-date-picker-range hnui-date-picker-show">
      <div class="hnui-date-picker-input">
        <span class="hnui-date-picker-value">2022/08/02 - 2022/08/02</span>
        <i class="hnui-icon-date"></i>
      </div>
      <div class="hnui-date-picker-panel hnui-box-shadow_l3" style="width: 680px;">
        <div class="hnui-date-picker-panel-content">
          <div class="hnui-date-picker-range-start">
            <div class="hnui-date-picker-panel-header">
              <div class="hnui-date-picker-panel-dropdown">
                <span class="hnui-date-picker-panel-dropdown-text">Oct</span>
                <i class="hnui-icon-chevron-down"></i>
              </div>
              <div class="hnui-date-picker-panel-dropdown">
                <span class="hnui-date-picker-panel-dropdown-text">2022</span>
                <i class="hnui-icon-chevron-down"></i>
              </div>
              <div class="hnui-date-picker-panel-nav">
                <button class="hnui-date-picker-panel-nav-btn hnui-date-picker-panel-nav-btn-prev">
                  <i class="hnui-icon-chevron-right"></i>
                </button>
                o
                <button class="hnui-date-picker-panel-nav-btn">
                  <i class="hnui-icon-chevron-right"></i>
                </button>
              </div>
            </div>
            <div class="hnui-date-picker-week-header">
              <div class="hnui-date-picker-week-header-item">Su</div>
              <div class="hnui-date-picker-week-header-item">Mo</div>
              <div class="hnui-date-picker-week-header-item">Tu</div>
              <div class="hnui-date-picker-week-header-item">We</div>
              <div class="hnui-date-picker-week-header-item">Th</div>
              <div class="hnui-date-picker-week-header-item">Fr</div>
              <div class="hnui-date-picker-week-header-item">Sa</div>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">25</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">26</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">27</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">28</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">29</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">30</button>
              <button class="hnui-date-picker-cell">1</button>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell">2</button>
              <button class="hnui-date-picker-cell">3</button>
              <button class="hnui-date-picker-cell">4</button>
              <button class="hnui-date-picker-cell">5</button>
              <button class="hnui-date-picker-cell">6</button>
              <button class="hnui-date-picker-cell">7</button>
              <button class="hnui-date-picker-cell">8</button>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell">9</button>
              <button class="hnui-date-picker-cell">10</button>
              <button class="hnui-date-picker-cell">11</button>
              <button class="hnui-date-picker-cell">12</button>
              <button class="hnui-date-picker-cell">13</button>
              <button class="hnui-date-picker-cell">14</button>
              <button class="hnui-date-picker-cell">15</button>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell">16</button>
              <button class="hnui-date-picker-cell">17</button>
              <button class="hnui-date-picker-cell">18</button>
              <button class="hnui-date-picker-cell">19</button>
              <button class="hnui-date-picker-cell">20</button>
              <button class="hnui-date-picker-cell">21</button>
              <button class="hnui-date-picker-cell">22</button>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell">23</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-range-start hnui-date-picker-cell-selected">24</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">25</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">26</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">27</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">28</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">29</button>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">30</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">31</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">1</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">2</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">3</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">4</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">5</button>
            </div>
          </div>
          <div class="hnui-date-picker-range-end">
            <div class="hnui-date-picker-panel-header">
              <div class="hnui-date-picker-panel-dropdown">
                <span class="hnui-date-picker-panel-dropdown-text">Nov</span>
                <i class="hnui-icon-chevron-down"></i>
              </div>
              <div class="hnui-date-picker-panel-dropdown">
                <span class="hnui-date-picker-panel-dropdown-text">2022</span>
                <i class="hnui-icon-chevron-down"></i>
              </div>
              <div class="hnui-date-picker-panel-nav">
                <button class="hnui-date-picker-panel-nav-btn hnui-date-picker-panel-nav-btn-prev">
                  <i class="hnui-icon-chevron-right"></i>
                </button>
                o
                <button class="hnui-date-picker-panel-nav-btn">
                  <i class="hnui-icon-chevron-right"></i>
                </button>
              </div>
            </div>
            <div class="hnui-date-picker-week-header">
              <div class="hnui-date-picker-week-header-item">Su</div>
              <div class="hnui-date-picker-week-header-item">Mo</div>
              <div class="hnui-date-picker-week-header-item">Tu</div>
              <div class="hnui-date-picker-week-header-item">We</div>
              <div class="hnui-date-picker-week-header-item">Th</div>
              <div class="hnui-date-picker-week-header-item">Fr</div>
              <div class="hnui-date-picker-week-header-item">Sa</div>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">30</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">31</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">1</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">2</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">3</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">4</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">5</button>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">6</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">7</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">8</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">9</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">10</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">11</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">12</button>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">13</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-in-range">14</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-range-end hnui-date-picker-cell-selected">15</button>
              <button class="hnui-date-picker-cell">16</button>
              <button class="hnui-date-picker-cell">17</button>
              <button class="hnui-date-picker-cell">18</button>
              <button class="hnui-date-picker-cell">19</button>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell">20</button>
              <button class="hnui-date-picker-cell">21</button>
              <button class="hnui-date-picker-cell">22</button>
              <button class="hnui-date-picker-cell">23</button>
              <button class="hnui-date-picker-cell">24</button>
              <button class="hnui-date-picker-cell">25</button>
              <button class="hnui-date-picker-cell">26</button>
            </div>
            <div class="hnui-date-picker-row">
              <button class="hnui-date-picker-cell">27</button>
              <button class="hnui-date-picker-cell">28</button>
              <button class="hnui-date-picker-cell">29</button>
              <button class="hnui-date-picker-cell">30</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">1</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">2</button>
              <button class="hnui-date-picker-cell hnui-date-picker-cell-disabled">3</button>
            </div>
          </div>
        </div>
        <div class="hnui-date-picker-footer">
          <div class="hnui-date-picker-footer-left">
            <a href="#" class="hnui-date-picker-footer-link">Label1</a>
            <a href="#" class="hnui-date-picker-footer-link">Label2</a>
          </div>
          <div class="hnui-date-picker-footer-right">
            <button class="hnui-date-picker-footer-btn hnui-date-picker-footer-btn-cancel">Cancel</button>
            <button class="hnui-date-picker-footer-btn hnui-date-picker-footer-btn-ok">Ok</button>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion date-picker-range -->
  </div>
</template>

<style scoped>
@import "./date-picker.css";
</style>
