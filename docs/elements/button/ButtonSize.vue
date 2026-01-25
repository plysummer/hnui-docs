<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Small">
      <!-- #region button-Size-Small -->
      <!-- 作用在div标签上 -->
      <div class="hnui-btn hnui-btn-primary hnui-btn-sm">填充按钮</div>
      <!-- 作用在button标签上 -->
      <button type="button" class="hnui-btn hnui-btn-info hnui-btn-sm">填充按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary hnui-btn-sm">描边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary dashed hnui-btn-sm">虚边按钮</button>
      <!-- 作用在a标签上 -->
      <a href="javascript:;" class="hnui-btn hnui-btn-text hnui-btn-sm">文字按钮</a>
      <!-- #endregion button-Size-Small -->
    </DocItem>
    <DocItem label="Default">
      <!-- #region button-Size-Default -->
      <!-- 作用在div标签上 -->
      <div class="hnui-btn hnui-btn-primary">填充按钮</div>
      <!-- 作用在button标签上 -->
      <button type="button" class="hnui-btn hnui-btn-info">填充按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary">描边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary dashed">虚边按钮</button>
      <!-- 作用在a标签上 -->
      <a href="javascript:;" class="hnui-btn hnui-btn-text">文字按钮</a>
      <!-- #endregion button-Size-Default -->
    </DocItem>
    <DocItem label="Large">
      <!-- #region button-Size-Large -->
      <!-- 作用在div标签上 -->
      <div class="hnui-btn hnui-btn-primary hnui-btn-lg">填充按钮</div>
      <!-- 作用在button标签上 -->
      <button type="button" class="hnui-btn hnui-btn-info hnui-btn-lg">填充按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary hnui-btn-lg">描边按钮</button>
      <button type="button" class="hnui-btn hnui-btn-outline-primary dashed hnui-btn-lg">虚边按钮</button>
      <!-- 作用在a标签上 -->
      <a href="javascript:;" class="hnui-btn hnui-btn-text hnui-btn-lg">文字按钮</a>
      <!-- #endregion button-Size-Large -->
    </DocItem>
  </div>
</template>

<style scoped>
@import "./button.css";
</style>
