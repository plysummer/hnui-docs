<script setup></script>

<template>
  <div class="docs-demo-items">
    <!-- #region tree-line -->
    <div class="hnui-tree hnui-tree-checkable hnui-tree-line">
      <div class="hnui-tree-node is-expanded">
        <div class="hnui-tree-node-content">
          <span class="hnui-tree-node-expand">
            <i class="hnui-icon hnui-icon-right-small"></i>
          </span>
          <input type="checkbox" class="hnui-checkbox-input hnui-tree-node-checkbox" />
          <span class="hnui-tree-node-label">一级树</span>
        </div>
        <div class="hnui-tree-node-children">
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
              />
              <span class="hnui-tree-node-label">二级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
              />
              <span class="hnui-tree-node-label">二级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
              />
              <span class="hnui-tree-node-label">二级树</span>
            </div>
          </div>
        </div>
      </div>
      <div class="hnui-tree-node">
        <div class="hnui-tree-node-content">
          <span class="hnui-tree-node-expand">
            <i class="hnui-icon hnui-icon-right-small"></i>
          </span>
          <input type="checkbox" class="hnui-checkbox-input hnui-tree-node-checkbox" />
          <span class="hnui-tree-node-label">一级树</span>
        </div>
      </div>
      <div class="hnui-tree-node">
        <div class="hnui-tree-node-content">
          <span class="hnui-tree-node-expand">
            <i class="hnui-icon hnui-icon-right-small"></i>
          </span>
          <input type="checkbox" class="hnui-checkbox-input hnui-tree-node-checkbox" />
          <span class="hnui-tree-node-label">一级树</span>
        </div>
      </div>
      <div class="hnui-tree-node">
        <div class="hnui-tree-node-content">
          <span class="hnui-tree-node-expand">
            <i class="hnui-icon hnui-icon-right-small"></i>
          </span>
          <input type="checkbox" class="hnui-checkbox-input hnui-tree-node-checkbox" />
          <span class="hnui-tree-node-label">一级树</span>
        </div>
      </div>
      <div class="hnui-tree-node">
        <div class="hnui-tree-node-content">
          <span class="hnui-tree-node-expand">
            <i class="hnui-icon hnui-icon-right-small"></i>
          </span>
          <input type="checkbox" class="hnui-checkbox-input hnui-tree-node-checkbox" />
          <span class="hnui-tree-node-label">一级树</span>
        </div>
      </div>
    </div>
    <!-- #endregion tree-line -->
  </div>
</template>

<style scoped>
@import "./tree.css";
</style>
