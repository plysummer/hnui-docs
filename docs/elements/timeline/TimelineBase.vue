<script setup>
import DocItem from '../../components/DocItem.vue'
</script>

<template>
  <div class="docs-demo-wrapper">
    <DocItem label="正序排列的时间轴">
      <!-- #region timeline-Base-Normal -->
      <ul class="hnui-timeline">
        <li class="hnui-timeline-item">
          <div class="hnui-timeline-item-dot"></div>
          <div class="hnui-timeline-item-content">
            <div class="hnui-timeline-item-title">事件一</div>
            <div class="hnui-timeline-item-time">2022-01-01</div>
          </div>
        </li>
        <li class="hnui-timeline-item">
          <div class="hnui-timeline-item-dot"></div>
          <div class="hnui-timeline-item-content">
            <div class="hnui-timeline-item-title">事件二</div>
            <div class="hnui-timeline-item-time">2022-02-01</div>
          </div>
        </li>
        <li class="hnui-timeline-item">
          <div class="hnui-timeline-item-dot"></div>
          <div class="hnui-timeline-item-content">
            <div class="hnui-timeline-item-title">事件三</div>
            <div class="hnui-timeline-item-time">2022-03-01</div>
          </div>
        </li>
        <li class="hnui-timeline-item">
          <div class="hnui-timeline-item-dot"></div>
          <div class="hnui-timeline-item-content">
            <div class="hnui-timeline-item-title">事件四</div>
            <div class="hnui-timeline-item-time">2022-04-01</div>
          </div>
        </li>
      </ul>
      <!-- #endregion timeline-Base-Normal -->
    </DocItem>

    <DocItem label="倒序排列的时间轴">
      <!-- #region timeline-Base-Reverse -->
      <ul class="hnui-timeline hnui-timeline-reverse">
        <li class="hnui-timeline-item">
          <div class="hnui-timeline-item-dot"></div>
          <div class="hnui-timeline-item-content">
            <div class="hnui-timeline-item-title">事件一</div>
            <div class="hnui-timeline-item-time">2022-01-01</div>
          </div>
        </li>
        <li class="hnui-timeline-item">
          <div class="hnui-timeline-item-dot"></div>
          <div class="hnui-timeline-item-content">
            <div class="hnui-timeline-item-title">事件二</div>
            <div class="hnui-timeline-item-time">2022-02-01</div>
          </div>
        </li>
        <li class="hnui-timeline-item">
          <div class="hnui-timeline-item-dot"></div>
          <div class="hnui-timeline-item-content">
            <div class="hnui-timeline-item-title">事件三</div>
            <div class="hnui-timeline-item-time">2022-03-01</div>
          </div>
        </li>
        <li class="hnui-timeline-item">
          <div class="hnui-timeline-item-dot"></div>
          <div class="hnui-timeline-item-content">
            <div class="hnui-timeline-item-title">事件四</div>
            <div class="hnui-timeline-item-time">2022-04-01</div>
          </div>
        </li>
      </ul>
      <!-- #endregion timeline-Base-Reverse -->
    </DocItem>
  </div>
</template>

<style scoped>
@import url('./timeline.css');

.docs-demo-wrapper {
  display: flex;
  gap: 48px;
}
</style>
