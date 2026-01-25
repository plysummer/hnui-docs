<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  note: {
    type: String,
    default: ''
  }
});
</script>

<template>
  <div class="chart-container">
    <div class="chart-title">
      <span class="title-icon"></span>
      <span>{{ title }}</span>
      <span v-if="note" class="chart-note">{{ note }}</span>
    </div>
    <slot></slot>
  </div>
</template>

<style scoped>
@import '../screen/vars.css';

.chart-container {
  background: var(--hn-bg-center);
  border-radius: 4px;
  padding: 16px;
  border: 1px solid rgba(67, 159, 255, 0.2);
}

.chart-title {
  display: flex;
  align-items: center;
  color: var(--hn-color-text-white);
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 8px;
}

.title-icon {
  display: inline-block;
  width: 8px;
  height: 8px;
  background: linear-gradient(135deg, var(--hn-color-auxiliary-blue) 0%, var(--hn-color-primary) 100%);
  transform: rotate(45deg);
  margin-right: 8px;
}

.chart-note {
  color: var(--hn-color-text-gray);
  font-weight: 400;
  font-size: 12px;
}
</style>
