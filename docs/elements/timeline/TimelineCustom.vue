<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <!-- #region timeline-Custom -->
  <ul class="hnui-timeline">
    <li class="hnui-timeline-item">
      <div class="hnui-timeline-item-dot-custom">
        <i class="hnui-icon-warn"></i>
      </div>
      <div class="hnui-timeline-item-content">
        <div class="hnui-timeline-item-title">事件一</div>
        <div class="hnui-timeline-item-time">2022-01-01</div>
      </div>
    </li>
    <li class="hnui-timeline-item">
      <div class="hnui-timeline-item-dot-custom">
        <i class="hnui-icon-warn"></i>
      </div>
      <div class="hnui-timeline-item-content">
        <div class="hnui-timeline-item-title">事件二</div>
        <div class="hnui-timeline-item-time">2022-02-01</div>
      </div>
    </li>
    <li class="hnui-timeline-item">
      <div class="hnui-timeline-item-dot-custom">
        <i class="hnui-icon-warn"></i>
      </div>
      <div class="hnui-timeline-item-content">
        <div class="hnui-timeline-item-title">事件三</div>
        <div class="hnui-timeline-item-time">2022-03-01</div>
      </div>
    </li>
    <li class="hnui-timeline-item">
      <div class="hnui-timeline-item-dot-custom">
        <i class="hnui-icon-warn"></i>
      </div>
      <div class="hnui-timeline-item-content">
        <div class="hnui-timeline-item-title">事件四</div>
        <div class="hnui-timeline-item-time">2022-04-01</div>
      </div>
    </li>
  </ul>
  <!-- #endregion timeline-Custom -->
</template>

<style scoped>
@import url("./timeline.css");
</style>
