<script setup>
const props = defineProps({
  label: {
    type: String,
  },
  LabelWidth: {
    type: String,
  },
  col: {
    type: Number,
  },
  center: {
    type: Boolean,
  },
});
</script>

<template>
  <div class="hn-docs-ele-item" :style="{ '--doc-label-width': props.LabelWidth, '--doc-grid-col': props.col, '--doc-justify-items': props.center ? 'center' : 'start' }">
    <div v-if="props.label" class="label">{{ props.label }}</div>
    <div class="grid">
      <slot></slot>
    </div>
  </div>
</template>

<style>
.hn-docs-ele-item {
  --doc-label-width: 66px;
  --doc-grid-col: 5;
  --doc-justify-items: start;

  display: flex;
  align-items: center;
  padding: 6px 0;
}

.hn-docs-ele-item .label {
  color: #9298a0;
  margin-right: 12px;
  min-width: var(--doc-label-width);
}

.hn-docs-ele-item .grid {
  display: grid;
  grid-template-columns: repeat(var(--doc-grid-col), 1fr);
  grid-gap: 10px;
  justify-items: var(--doc-justify-items);
  align-items: center;
}

.hn-docs-ele-item .grid.grid-center {
  align-items: center;
  justify-items: center;
  justify-content: center;
}
</style>
