<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="drop-demo">
    <div class="drop-demo-item">
      <div class="drop-demo-item-title">默认</div>
      <!-- #region dropdown-Status-Default -->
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
              <div
                class="hnui-dropdown-item hnui-dropdown-submenu hnui-dropdown-item-active"
              >
                <div class="hnui-dropdown-item-submenu">二级选项</div>
              </div>
              <div class="hnui-dropdown-item">二级选项</div>
              <div class="hnui-dropdown-item">二级选项</div>
            </div>
          </div>
          <div class="hnui-dropdown-item">一级选项</div>
          <div class="hnui-dropdown-item-line"></div>
          <div class="hnui-dropdown-item">一级选项</div>
        </div>
      </div>
      <!-- #endregion dropdown-Status-Default -->
    </div>
    <div class="drop-demo-item">
      <div class="drop-demo-item-title">错误</div>
      <!-- #region dropdown-Status-Danger -->
      <div class="hnui-dropdown hnui-dropdown-danger">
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
              <div
                class="hnui-dropdown-item hnui-dropdown-submenu hnui-dropdown-item-active"
              >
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
      <!-- #endregion dropdown-Status-Danger -->
    </div>
  </div>

  <div class="drop-demo">
    <div class="drop-demo-item">
      <div class="drop-demo-item-title">成功</div>
      <!-- #region dropdown-Status-Success -->
      <div class="hnui-dropdown hnui-dropdown-success">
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
              <div
                class="hnui-dropdown-item hnui-dropdown-submenu hnui-dropdown-item-active"
              >
                <div class="hnui-dropdown-item-submenu">二级选项</div>
              </div>
              <div class="hnui-dropdown-item">二级选项</div>
              <div class="hnui-dropdown-item">二级选项</div>
            </div>
          </div>
          <div class="hnui-dropdown-item">一级选项</div>
          <div class="hnui-dropdown-item-line"></div>
          <div class="hnui-dropdown-item hnui-dropdown-item-success">一级选项</div>
        </div>
      </div>
      <!-- #endregion dropdown-Status-Success -->
    </div>
    <div class="drop-demo-item">
      <div class="drop-demo-item-title">警告</div>
      <!-- #region dropdown-Status-Warn -->
      <div class="hnui-dropdown hnui-dropdown-warning">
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
              <div
                class="hnui-dropdown-item hnui-dropdown-submenu hnui-dropdown-item-active"
              >
                <div class="hnui-dropdown-item-submenu">二级选项</div>
              </div>
              <div class="hnui-dropdown-item">二级选项</div>
              <div class="hnui-dropdown-item">二级选项</div>
            </div>
          </div>
          <div class="hnui-dropdown-item">一级选项</div>
          <div class="hnui-dropdown-item-line"></div>
          <div class="hnui-dropdown-item hnui-dropdown-item-warning">一级选项</div>
        </div>
      </div>
      <!-- #endregion dropdown-Status-Warn -->
    </div>
  </div>
</template>

<style scoped>
@import "./dropdown.css";

.drop-demo {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 200px;
}

.drop-demo-item {
  width: 330px;
}

.drop-demo-item-title {
  margin-bottom: 4px;
}
</style>
