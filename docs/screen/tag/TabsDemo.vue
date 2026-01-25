<script setup>
import { ref } from 'vue';
import ScreenItem from '../../components/ScreenItem.vue';
import '../vars.css';
import './tag.css';

const activeTab = ref('tab1');

const handleTabClick = (tabName) => {
  if (tabName !== 'tab5') {
    activeTab.value = tabName;
  }
};
</script>

<template>
  <ScreenItem title="标签页">
    <!-- #region tag-tabs -->
    <div class="tabs-demo">
    <div class="demo-section">
      <h4 class="demo-title">标签页</h4>
      <div class="hn-tabs">
        <div
          class="hn-tab-item"
          :class="{ 'is-active': activeTab === 'tab1' }"
          @click="handleTabClick('tab1')"
        >
          选中标签
        </div>
        <div
          class="hn-tab-item"
          :class="{ 'is-active': activeTab === 'tab2' }"
          @click="handleTabClick('tab2')"
        >
          可选标签
        </div>
        <div
          class="hn-tab-item"
          :class="{ 'is-active': activeTab === 'tab3' }"
          @click="handleTabClick('tab3')"
        >
          可选标签
        </div>
        <div
          class="hn-tab-item"
          :class="{ 'is-active': activeTab === 'tab4' }"
          @click="handleTabClick('tab4')"
        >
          可选标签
        </div>
        <div
          class="hn-tab-item is-disabled"
          @click="handleTabClick('tab5')"
        >
          不可选标签
        </div>
      </div>
    </div>
  </div>
  <!-- #endregion tag-tabs -->
  </ScreenItem>
</template>

<style scoped>
.tabs-demo {
  padding: 24px;
  background: transparent;
}

.demo-section {
  margin-bottom: 32px;
}

.demo-title {
  color: var(--hn-color-text-white);
  font-size: 14px;
  margin-bottom: 16px;
  font-weight: 500;
}
</style>
