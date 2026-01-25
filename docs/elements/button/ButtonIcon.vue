<script setup>
import DocItem from "../../components/DocItem.vue";
import IconPlus from "../icon/IconPlus.vue";
</script>

<template>
  <DocItem>
    <!-- #region button-Icon -->
    <div class="hnui-btn hnui-btn-primary">
      <div class="hnui-btn-icon">
        <!-- 使用icon组件 -->
        <IconPlus />
      </div>
      <span>新建任务</span>
    </div>
    <button type="button" class="hnui-btn hnui-btn-outline-primary">
      <div class="hnui-btn-icon">
        <!-- 使用img图标，需要自行处理图标颜色 -->
        <img src="../../imgs/svg/upload.svg" />
      </div>
      <span>上传文件</span>
    </button>
    <div class="docs-demo-items">
      <button type="button" class="hnui-btn hnui-btn-primary icon-only">
        <!-- 使用class图标 -->
        <i class="hnui-btn-icon hnui-icon-plus"></i>
      </button>
      <a href="javascript:;" class="hnui-btn hnui-btn-outline-primary icon-only shape-circle">
        <div class="hnui-btn-icon">
          <IconPlus />
        </div>
      </a>
    </div>
    <button type="button" class="hnui-btn hnui-btn-primary icon-only shape-round">
      <div class="hnui-btn-icon">
        <IconPlus />
      </div>
      <span>搜索</span>
    </button>

    <!-- #endregion button-Icon -->
  </DocItem>
</template>

<style scoped>
@import "./button.css";
</style>
