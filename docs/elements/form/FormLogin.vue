<script setup>
import IconUser from "../icon/IconUser.vue";
import IconLock from "../icon/IconLock.vue";
import IconBrowseOff from "../icon/IconBrowseOff.vue";
</script>

<template>
  <div class="docs-demo-items">
    <!-- #region form-Login -->
    <form class="hnui-form hnui-form-layout-vertical" style="max-width: 400px">
      <div class="hnui-form-item">
        <div class="hnui-form-item-content">
          <div class="hnui-form-input-with-icon">
            <span class="hnui-form-input-icon-prefix">
              <IconUser />
            </span>
            <input
              type="text"
              class="hnui-input hnui-form-input-lg hnui-form-input-with-prefix"
              placeholder="请输入内容"
              style="width: 100%"
            />
          </div>
        </div>
      </div>

      <div class="hnui-form-item">
        <div class="hnui-form-item-content">
          <div class="hnui-form-input-with-icon">
            <span class="hnui-form-input-icon-prefix">
              <IconLock />
            </span>
            <input
              type="password"
              class="hnui-input hnui-form-input-lg hnui-form-input-with-prefix hnui-form-input-with-suffix"
              placeholder="请输入密码"
              style="width: 100%"
            />
            <span class="hnui-form-input-icon-suffix">
              <IconBrowseOff />
            </span>
          </div>
        </div>
      </div>

      <div class="hnui-form-actions hnui-form-actions-spaced">
        <button class="hnui-btn hnui-btn-primary" style="width: 100%">
          登录
        </button>
      </div>
    </form>
    <!-- #endregion form-Login -->
  </div>
</template>

<style scoped>
@import url("./form.css");
</style>
