<script setup>
import DocItem from "../../components/DocItem.vue";
import IconPlus from "../icon/IconPlus.vue";
</script>

<template>
  <DocItem>
    <!-- #region link-Icon -->
    <div class="hnui-link hnui-link-primary">
      <div class="hnui-link-icon">
        <!-- 使用icon组件 -->
        <IconPlus />
      </div>
      <span>新建任务</span>
    </div>
    <a href="javascript:;" class="hnui-link">
      <div class="hnui-link-icon">
        <!-- 使用img图标，需要自行处理图标颜色 -->
        <img src="../../imgs/svg/link.svg" />
      </div>
      <span>跳转链接</span>
    </a>
    <div class="docs-demo-items">
      <a href="javascript:;" class="hnui-link hnui-link-success">
        <span>添加</span>
        <!-- 使用class图标 -->
        <i class="hnui-link-icon hnui-icon-plus"></i>
      </a>
    </div>
    <!-- #endregion link-Icon -->
  </DocItem>
</template>

<style scoped>
@import "./link.css";
</style>
