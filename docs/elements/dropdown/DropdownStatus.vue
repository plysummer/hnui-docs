<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="drop-demo">
    <div class="drop-demo-item">
      <div class="drop-demo-item-title">Hover（悬浮）</div>
      <!-- #region dropdown-Status-Hover -->
      <div class="hnui-dropdown">
        <div class="hnui-dropdown-trigger">
          填充按钮
          <i class="hnui-icon hnui-icon-chevron-down hnui-dropdown-arrow"></i>
        </div>
        <div class="hnui-dropdown-menu">
          <div class="hnui-dropdown-item">一级选项</div>
          <div class="hnui-dropdown-item">一级选项</div>
          <div
            class="hnui-dropdown-item"
            style="background-color: var(--hnui-neutral-color-7)"
          >
            一级选项
          </div>
          <div class="hnui-dropdown-item">一级选项</div>
          <div class="hnui-dropdown-item-line"></div>
          <div class="hnui-dropdown-item hnui-dropdown-item-danger">一级选项</div>
        </div>
      </div>
      <!-- #endregion dropdown-Status-Hover -->
    </div>
    <div class="drop-demo-item">
      <div class="drop-demo-item-title">Active（点击）</div>
      <!-- #region dropdown-Status-Active -->
      <div class="hnui-dropdown">
        <div class="hnui-dropdown-trigger">
          填充按钮
          <i class="hnui-icon hnui-icon-chevron-down hnui-dropdown-arrow"></i>
        </div>
        <div class="hnui-dropdown-menu">
          <div class="hnui-dropdown-item">一级选项</div>
          <div class="hnui-dropdown-item">一级选项</div>
          <div
            class="hnui-dropdown-item"
            style="background-color: var(--hnui-neutral-color-6)"
          >
            一级选项
          </div>
          <div class="hnui-dropdown-item">一级选项</div>
          <div class="hnui-dropdown-item-line"></div>
          <div class="hnui-dropdown-item hnui-dropdown-item-danger">一级选项</div>
        </div>
      </div>
      <!-- #endregion dropdown-Status-Active -->
    </div>
    <div class="drop-demo-item">
      <div class="drop-demo-item-title">Select（选中）</div>
      <!-- #region dropdown-Status-Select -->
      <div class="hnui-dropdown">
        <div class="hnui-dropdown-trigger">
          填充按钮
          <i class="hnui-icon hnui-icon-chevron-down hnui-dropdown-arrow"></i>
        </div>
        <div class="hnui-dropdown-menu">
          <div class="hnui-dropdown-item">一级选项</div>
          <div class="hnui-dropdown-item">一级选项</div>
          <div class="hnui-dropdown-item hnui-dropdown-submenu hnui-dropdown-item-active">
            <div class="hnui-dropdown-item-submenu">
              一级选项
              <span class="hnui-dropdown-item-expand-icon">
                <i class="hnui-icon-chevron-right"></i>
              </span>
            </div>
            <div class="hnui-dropdown-submenu-menu">
              <div class="hnui-dropdown-item">二级选项</div>
              <div class="hnui-dropdown-item hnui-dropdown-submenu">
                <div class="hnui-dropdown-item-submenu">二级选项</div>
              </div>
              <div class="hnui-dropdown-item">二级选项</div>
              <div class="hnui-dropdown-item">二级选项</div>
            </div>
          </div>
          <div class="hnui-dropdown-item">一级选项</div>
          <div class="hnui-dropdown-item-line"></div>
          <div class="hnui-dropdown-item hnui-dropdown-item-danger">一级选项</div>
        </div>
      </div>
      <!-- #endregion dropdown-Status-Select -->
    </div>
  </div>
</template>

<style scoped>
@import "./dropdown.css";

.drop-demo {
  display: flex;
  margin-bottom: 200px;
}

.drop-demo-item {
  width: 200px;
}

.drop-demo-item-title {
  margin-bottom: 4px;
}
</style>
