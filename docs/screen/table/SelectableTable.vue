<script setup>
import { ref, computed } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';

// 表格数据
const tableData = ref([
  {
    id: 1,
    name: '应用名称 1',
    status: 'online',
    statusText: '已上线',
    time: '2020-01-04 09:41:00',
    checked: false,
  },
  {
    id: 2,
    name: '应用名称 2',
    status: 'error',
    statusText: '异常',
    time: '2020-01-04 09:41:00',
    checked: true,
  },
  {
    id: 3,
    name: '应用名称 3',
    status: 'offline',
    statusText: '未上线',
    time: '2020-01-04 09:41:00',
    checked: false,
  },
  {
    id: 4,
    name: '应用名称 4',
    status: 'offline',
    statusText: '未上线',
    time: '2020-01-04 09:41:00',
    checked: false,
  },
  {
    id: 5,
    name: '应用名称 5',
    status: 'offline',
    statusText: '未上线',
    time: '2020-01-04 09:41:00',
    checked: true,
  },
  {
    id: 6,
    name: '应用名称 6',
    status: 'offline',
    statusText: '未上线',
    time: '2020-01-04 09:41:00',
    checked: false,
  },
]);

// 全选状态
const allChecked = computed({
  get: () => tableData.value.every((row) => row.checked),
  set: (val) => tableData.value.forEach((row) => (row.checked = val)),
});

// 部分选中
const indeterminate = computed(() => {
  const checkedCount = tableData.value.filter((row) => row.checked).length;
  return checkedCount > 0 && checkedCount < tableData.value.length;
});
</script>

<template>
  <ScreenItem title="带选择框表格">
    <!-- #region table-selectable -->
    <table class="hn-table">
      <thead>
        <tr>
          <th class="hn-table-checkbox">
            <input
              type="checkbox"
              v-model="allChecked"
              :indeterminate="indeterminate"
            />
          </th>
          <th>应用名称</th>
          <th>状态</th>
          <th>创建时间</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="row in tableData"
          :key="row.id"
          :class="{ selected: row.checked }"
        >
          <td class="hn-table-checkbox">
            <input type="checkbox" v-model="row.checked" />
          </td>
          <td>{{ row.name }}</td>
          <td>
            <span class="hn-table-status" :class="row.status">{{
              row.statusText
            }}</span>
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
    <!-- #endregion table-selectable -->
  </ScreenItem>
</template>

<style scoped>
@import './table.css';
</style>
