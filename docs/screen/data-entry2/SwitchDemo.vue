<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './selection.css';

const switchOn = ref(true);
const switchOff = ref(false);
</script>

<template>
  <ScreenItem title="开关">
    <!-- #region selection-switch -->
    <div class="demo-grid">
      <label class="hn-switch">
        <input type="checkbox" v-model="switchOn" />
        <span class="hn-switch-slider"></span>
      </label>
      <label class="hn-switch">
        <input type="checkbox" v-model="switchOff" />
        <span class="hn-switch-slider"></span>
      </label>
    </div>
    <!-- #endregion selection-switch -->
  </ScreenItem>
</template>

<style scoped>
.demo-grid {
  display: flex;
  gap: 24px;
}
</style>
