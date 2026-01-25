<script setup></script>

<template>
  <!-- #region input-Base -->
  <div class="docs-demo-items">
    <div>输入框 - 直接作用input</div>
    <input class="hnui-input" autocomplete type="text" placeholder="请输入内容" />

    <div>输入框 - 使用div嵌套input</div>
    <div class="hnui-input">
      <input type="text" autocomplete placeholder="请输入内容" />
    </div>

    <br />

    <div>多行文本框 - 直接作用textarea</div>
    <textarea class="hnui-textarea" placeholder="请输入内容" />

    <div>多行文本框 - 使用div嵌套textarea</div>
    <div class="hnui-textarea">
      <textarea placeholder="请输入内容" />
    </div>
  </div>
  <!-- #endregion input-Base -->
</template>

<style>
@import "./input.css";
</style>
