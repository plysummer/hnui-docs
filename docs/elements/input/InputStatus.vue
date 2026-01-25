<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div>
    <DocItem label="Default" col="2">
      <!-- #region input-StatusDefault -->
      <div class="hnui-input">
        <input type="text" placeholder="请输入内容" />
      </div>
      <div class="hnui-textarea">
        <textarea placeholder="请输入内容" />
      </div>
      <!-- #endregion input-StatusDefault -->
    </DocItem>
    <DocItem label="Hover" col="2">
      <!-- #region input-StatusHover -->
      <div class="hnui-input hover">
        <input type="text" placeholder="请输入内容" />
      </div>
      <div class="hnui-textarea hover">
        <textarea placeholder="请输入内容" />
      </div>
      <!-- #endregion input-StatusHover -->
    </DocItem>
    <DocItem label="Focus" col="2">
      <!-- #region input-StatusFocus -->
      <div class="hnui-input focus">
        <input type="text" placeholder="请输入内容" />
      </div>
      <div class="hnui-textarea focus">
        <textarea placeholder="请输入内容" />
      </div>
      <!-- #endregion input-StatusFocus -->
    </DocItem>
    <DocItem label="Disabled" col="2">
      <!-- #region input-StatusDisabled -->
      <div class="hnui-input disabled">
        <input type="text" placeholder="请输入内容" />
      </div>
      <div class="hnui-textarea disabled">
        <textarea placeholder="请输入内容" />
      </div>
      <!-- #endregion input-StatusDisabled -->
    </DocItem>
  </div>
</template>

<style>
@import "./input.css";
</style>
