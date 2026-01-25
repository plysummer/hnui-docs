<script setup>
import IconSort from '../icon/IconSort.vue';
</script>

<template>
  <div class="docs-demo-items">
    <!-- #region table-loading -->
    <div class="hnui-table-wrapper">
      <table class="hnui-table hnui-table-sm hnui-table-striped">
        <thead>
          <tr>
            <th style="width: 40px">
              <div class="hnui-checkbox">
                <input class="hnui-checkbox-input" type="checkbox" name="fieldName" id="checkbox1" value="1" />
              </div>
            </th>
            <th>
              项目名称
              <span class="hnui-table-th-label">
                <IconSort class="hnui-icon" />
              </span>
            </th>
            <th>
              标签
              <span class="hnui-table-th-label">
                <IconSort class="hnui-icon" />
              </span>
            </th>
            <th>
              项目名称
              <span class="hnui-table-th-label">
                <IconSort class="hnui-icon" />
              </span>
            </th>
            <th>
              项目名称
              <span class="hnui-table-th-label">
                <IconSort class="hnui-icon" />
              </span>
            </th>
            <th>
              项目名称
              <span class="hnui-table-th-label">
                <IconSort class="hnui-icon" />
              </span>
            </th>
            <th>
              项目名称
              <span class="hnui-table-th-label">
                <IconSort class="hnui-icon" />
              </span>
            </th>
            <th class="hnui-table-fixed-right">操作</th>
          </tr>
        </thead>
      </table>

      <div class="hnui-table-footer-loading hnui-table-footer-loading-center">
        <div class="hnui-table-loading-spinner">
          <div class="hnui-table-loading-icon"></div>
          <span>正在加载中...</span>
        </div>
      </div>

      <div class="hnui-table-footer">
        <div class="hnui-pagination hnui-pagination-small">
          <span class="hnui-pagination-total">共 101 项数据</span>
          <div class="hnui-pagination-sizes">
            <select class="hnui-pagination-sizes-select">
              <option>10 条/页</option>
              <option>20 条/页</option>
              <option>50 条/页</option>
              <option>100 条/页</option>
            </select>
          </div>
          <button class="hnui-pagination-prev is-disabled">
            <i class="hnui-icon hnui-icon-chevron-right"></i>
          </button>
          <button class="hnui-pagination-item is-active">1</button>
          <button class="hnui-pagination-item">2</button>
          <button class="hnui-pagination-item">3</button>
          <button class="hnui-pagination-item">4</button>
          <button class="hnui-pagination-item">5</button>
          <span class="hnui-pagination-jumper">...</span>
          <button class="hnui-pagination-item">11</button>
          <button class="hnui-pagination-next">
            <i class="hnui-icon hnui-icon-chevron-right"></i>
          </button>
          <div class="hnui-pagination-jump">
            <span class="hnui-pagination-jump-text">跳至</span>
            <input type="text" class="hnui-pagination-jump-input" value="11" />
            <span class="hnui-pagination-jump-suffix">/20 页</span>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion table-loading -->
  </div>
</template>

<style scoped>
@import "./table.css";
@import "../checkbox/checkbox.css";
@import "../tag/tag.css";
@import "../pagination/pagination.css";
@import "../link/link.css";
</style>
