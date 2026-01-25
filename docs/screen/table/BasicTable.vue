<script setup>
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

// 基础表格示例数据
const tableData = [
  { id: 1, name: '应用名称 1', status: 'online', statusText: '已上线', time: '2020-01-04 09:41:00' },
  { id: 2, name: '应用名称 2', status: 'error', statusText: '异常', time: '2020-01-04 09:41:00' },
  { id: 3, name: '应用名称 3', status: 'offline', statusText: '未上线', time: '2020-01-04 09:41:00' },
  { id: 4, name: '应用名称 4', status: 'offline', statusText: '未上线', time: '2020-01-04 09:41:00' },
  { id: 5, name: '应用名称 5', status: 'offline', statusText: '未上线', time: '2020-01-04 09:41:00' },
];
</script>

<template>
  <ScreenItem title="基础表格">
    <!-- #region table-basic -->
    <div class="hn-table-container">
    <table class="hn-table">
      <thead>
        <tr>
          <th>应用名称</th>
          <th>状态</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in tableData" :key="row.id">
          <td>{{ row.name }}</td>
          <td>
            <span class="hn-table-status" :class="row.status">{{ row.statusText }}</span>
          </td>
          <td class="hn-table-time">{{ row.time }}</td>
          <td>
            <div class="hn-table-actions">
              <button class="hn-table-action">编辑</button>
              <button class="hn-table-action">复制</button>
              <button class="hn-table-action danger">删除</button>
              <button class="hn-table-action more">···</button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <!-- #endregion table-basic -->
  </ScreenItem>
</template>

<style scoped>
@import './table.css';
</style>
