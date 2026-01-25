<script setup>
import IconUser from "../icon/IconUser.vue";
</script>

<template>
  <div class="docs-demo-items-avatar">
    <!-- #region avatar-icon-circle -->
    <div class="hnui-avatar">
      <IconUser class="hnui-avatar-icon" />
    </div>
    <!-- #endregion avatar-icon-circle -->
    <!-- #region avatar-icon-square -->
    <div class="hnui-avatar hnui-avatar-square">
      <IconUser class="hnui-avatar-icon" />
    </div>
    <!-- #endregion avatar-icon-square -->
  </div>
</template>

<style scoped>
@import './avatar.css';
</style>
