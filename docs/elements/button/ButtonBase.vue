<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <DocItem>
    <!-- #region button-Base -->
    <!-- 作用在div标签上 -->
    <div class="hnui-btn hnui-btn-primary">填充按钮</div>
    <!-- 作用在button标签上 -->
    <button type="button" class="hnui-btn hnui-btn-info">填充按钮</button>
    <button type="button" class="hnui-btn hnui-btn-outline-primary">描边按钮</button>
    <button type="button" class="hnui-btn hnui-btn-outline-primary dashed">虚边按钮</button>
    <!-- 作用在a标签上 -->
    <a href="javascript:;" class="hnui-btn hnui-btn-text">文字按钮</a>
    <!-- #endregion button-Base -->
  </DocItem>
</template>

<style scoped>
@import "./button.css";
</style>
