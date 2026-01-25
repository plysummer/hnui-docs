<script setup>
  import IconSearch from '../icon/IconSearch.vue';
  import IconLock from '../icon/IconLock.vue';
  import IconBrowse from '../icon/IconBrowse.vue';
  import IconBrowseOff from '../icon/IconBrowseOff.vue';
</script>

<template>
  <div>
    <div class="docs-demo-items docs-demo-input">
      <!-- #region input-Icon -->
      <div class="hnui-input hnui-input-suffix">
        <input type="text" autocomplete placeholder="请输入内容" />
        <span class="hnui-input-icon hnui-input-suffix-icon">
          <IconSearch />
        </span>
      </div>
      <!-- #endregion input-Icon -->
      <br />
      <div>密码输入框</div>
      <!-- #region input-Password -->
      <div class="hnui-input hnui-input-prefix hnui-input-suffix">
        <span class="hnui-input-icon hnui-input-prefix-icon">
          <IconLock />
        </span>
        <input type="text" placeholder="请输入密码" value="1234567890" />
        <span class="hnui-input-icon hnui-input-suffix-icon">
          <IconBrowse />
        </span>
      </div>
      <div class="hnui-input hnui-input-prefix hnui-input-suffix">
        <span class="hnui-input-icon hnui-input-prefix-icon">
          <IconLock />
        </span>
        <input type="password" placeholder="请输入密码" value="1234567890" />
        <span class="hnui-input-icon hnui-input-suffix-icon">
          <IconBrowseOff />
        </span>
      </div>
      <!-- #endregion input-Password -->
      <br />
      <div>带提示输入框</div>
      <!-- #region input-Tip -->
      <div class="hnui-input">
        <input type="text" autocomplete placeholder="请输入内容" />
      </div>
      <div class="hnui-input-tip">额外提示语，文字过多时输入框宽度折行</div>
      <!-- #endregion input-Tip -->
      <br/>
    </div>
  </div>
</template>

<style>
  @import './input.css';
  .docs-demo-input .hnui-input {
    width: 50%;
  }
</style>
