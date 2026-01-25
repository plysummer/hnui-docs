<script setup></script>

<template>
  <div>
    <p>默认以中等尺寸为基础输入框样式</p>

    <!-- #region input-Size -->
    <p>高：24px，推荐宽：240px</p>
    <div class="hnui-input hnui-input-sm" style="width: 240px">
      <input type="text" autocomplete placeholder="请输入内容" />
    </div>
    <br />
    <p>高：32px~38px，推荐宽：300px</p>
    <div class="hnui-input" style="width: 300px">
      <input type="text" autocomplete placeholder="请输入内容" />
    </div>
    <br />
    <p>高：40px，推荐宽：340px</p>
    <div class="hnui-input hnui-input-lg" style="width: 340px">
      <input type="text" autocomplete placeholder="请输入内容" />
    </div>
    <!-- #endregion input-Size -->
  </div>
</template>

<style>
  @import './input.css';
</style>
