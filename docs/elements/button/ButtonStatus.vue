<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Default">
      <!-- #region button-Default -->
      <button type="button" class="hnui-btn hnui-btn-primary">填充按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary">描边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary dashed">虚边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-text">文字按钮</button>
      <!-- #endregion button-Default -->
    </DocItem>
    <DocItem label="Hover">
      <!-- #region button-Hover -->
      <button type="button" class="hnui-btn hnui-btn-primary hover">填充按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary hover">描边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary dashed hover">虚边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-text hover">文字按钮</button>
      <!-- #endregion button-Hover -->
    </DocItem>
    <DocItem label="Active">
      <!-- #region button-Active -->
      <button type="button" class="hnui-btn hnui-btn-primary active">填充按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary active">描边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary dashed active">虚边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-text active">文字按钮</button>
      <!-- #endregion button-Active -->
    </DocItem>
    <DocItem label="Disabled">
      <!-- #region button-Disabled -->
      <button type="button" class="hnui-btn hnui-btn-primary disabled">填充按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary disabled">描边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary dashed disabled">虚边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-text disabled">文字按钮</button>
      <!-- #endregion button-Disabled -->
    </DocItem>
  </div>
</template>

<style>
@import "./button.css";
</style>
