<script setup>
import DocItem from "../../components/DocItem.vue";
import IconUser from "../icon/IconUser.vue";
</script>

<template>
  <div class="docs-demo-items-avatar" style="flex-direction: column;">
    <DocItem label="小尺寸-24px" :col="12">
      <!-- #region avatar-size-small-->
      <div class="hnui-avatar hnui-avatar-small">
        <img class="hnui-avatar-image" src="https://img0.baidu.com/it/u=2006249965,292897934&fm=253&app=138&f=JPEG?w=500&h=500" alt="avatar" />
      </div>
      <div class="hnui-avatar hnui-avatar-small hnui-avatar-square">
        <img class="hnui-avatar-image" src="https://img0.baidu.com/it/u=2006249965,292897934&fm=253&app=138&f=JPEG?w=500&h=500" alt="avatar" />
      </div>
      <div class="hnui-avatar hnui-avatar-small">
        <IconUser class="hnui-avatar-icon" />
      </div>
      <div class="hnui-avatar hnui-avatar-small hnui-avatar-square">
        <IconUser class="hnui-avatar-icon" />
      </div>
      <div class="hnui-avatar hnui-avatar-small">小</div>
      <div class="hnui-avatar hnui-avatar-small hnui-avatar-square">小</div>
      <!-- #endregion avatar-size-small -->
    </DocItem>
    <DocItem label="中尺寸-32px" :col="12">
      <!-- #region avatar-size-medium -->
      <div class="hnui-avatar hnui-avatar-medium">
        <img class="hnui-avatar-image" src="https://img0.baidu.com/it/u=2006249965,292897934&fm=253&app=138&f=JPEG?w=500&h=500" alt="avatar" />
      </div>
      <div class="hnui-avatar hnui-avatar-medium hnui-avatar-square">
        <img class="hnui-avatar-image" src="https://img0.baidu.com/it/u=2006249965,292897934&fm=253&app=138&f=JPEG?w=500&h=500" alt="avatar" />
      </div>
      <div class="hnui-avatar hnui-avatar-medium">
        <IconUser class="hnui-avatar-icon" />
      </div>
      <div class="hnui-avatar hnui-avatar-medium hnui-avatar-square">
        <IconUser class="hnui-avatar-icon" />
      </div>
      <div class="hnui-avatar hnui-avatar-medium">中</div>
      <div class="hnui-avatar hnui-avatar-medium hnui-avatar-square">中</div>
      <!-- #endregion avatar-size-medium -->
    </DocItem>
    <DocItem label="大尺寸-40px" :col="12">
      <!-- #region avatar-size-large -->
      <div class="hnui-avatar hnui-avatar-large">
        <img class="hnui-avatar-image" src="https://img0.baidu.com/it/u=2006249965,292897934&fm=253&app=138&f=JPEG?w=500&h=500" alt="avatar" />
      </div>
      <div class="hnui-avatar hnui-avatar-large hnui-avatar-square">
        <img class="hnui-avatar-image" src="https://img0.baidu.com/it/u=2006249965,292897934&fm=253&app=138&f=JPEG?w=500&h=500" alt="avatar" />
      </div>
      <div class="hnui-avatar hnui-avatar-large">
        <IconUser class="hnui-avatar-icon" />
      </div>
      <div class="hnui-avatar hnui-avatar-large hnui-avatar-square">
        <IconUser class="hnui-avatar-icon" />
      </div>
      <div class="hnui-avatar hnui-avatar-large">大</div>
      <div class="hnui-avatar hnui-avatar-large hnui-avatar-square">大</div>
      <!-- #endregion avatar-size-large -->
    </DocItem>
  </div>
</template>

<style scoped>
@import './avatar.css';
</style>
