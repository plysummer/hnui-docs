<script setup></script>

<template>
  <div class="docs-demo-items">
    <div style="display: flex; gap: 80px">
      <!-- 左侧：部分选中 -->
      <div style="flex: 1">
        <!-- #region tree-checkable -->
        <div class="hnui-tree hnui-tree-checkable">
          <div class="hnui-tree-node is-expanded">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
              />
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
          <div class="hnui-tree-node is-expanded">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
              />
              <span class="hnui-tree-node-label">一级树</span>
            </div>
            <div class="hnui-tree-node-children">
              <div class="hnui-tree-node is-active">
                <div class="hnui-tree-node-content">
                  <span class="hnui-tree-node-expand">
                    <i class="hnui-icon hnui-icon-right-small"></i>
                  </span>
                  <input
                    type="checkbox"
                    class="hnui-checkbox-input hnui-tree-node-checkbox"
                    checked
                  />
                  <span class="hnui-tree-node-label">二级树</span>
                </div>
              </div>
              <div class="hnui-tree-node is-active">
                <div class="hnui-tree-node-content">
                  <span class="hnui-tree-node-expand">
                    <i class="hnui-icon hnui-icon-right-small"></i>
                  </span>
                  <input
                    type="checkbox"
                    class="hnui-checkbox-input hnui-tree-node-checkbox"
                    checked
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
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
              />
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
        </div>
        <!-- #endregion tree-checkable -->
      </div>

      <!-- 右侧：无选中 -->
      <div style="flex: 1">
        <!-- #region tree-checkable-empty -->

        <div class="hnui-tree hnui-tree-checkable">
          <div class="hnui-tree-node is-expanded">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
              />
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
          <div class="hnui-tree-node is-expanded">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
              />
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
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
              />
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
        </div>
        <!-- #endregion tree-checkable-empty -->
      </div>
    </div>
  </div>
</template>

<style scoped>
@import "./tree.css";
</style>
