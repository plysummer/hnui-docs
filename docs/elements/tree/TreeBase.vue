<script setup></script>

<template>
  <div class="docs-demo-items">
    <div style="display: flex; gap: 80px">
      <!-- 左侧：展开状态 -->
      <div style="flex: 1">
        <!-- #region tree-base-expanded -->
        <div class="hnui-tree">
          <div class="hnui-tree-node is-expanded">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
            <div class="hnui-tree-node-children">
              <div class="hnui-tree-node">
                <div class="hnui-tree-node-content">
                  <span class="hnui-tree-node-expand"
                    ><i class="hnui-icon hnui-icon-right-small"></i
                  ></span>
                  <span class="hnui-tree-node-label">二级树</span>
                </div>
              </div>
              <div class="hnui-tree-node">
                <div class="hnui-tree-node-content">
                  <span class="hnui-tree-node-expand"
                    ><i class="hnui-icon hnui-icon-right-small"></i
                  ></span>
                  <span class="hnui-tree-node-label">二级树</span>
                </div>
              </div>
              <div class="hnui-tree-node is-expanded">
                <div class="hnui-tree-node-content">
                  <span class="hnui-tree-node-expand">
                    <i class="hnui-icon hnui-icon-right-small"></i>
                  </span>
                  <span class="hnui-tree-node-label">二级树</span>
                </div>
                <div class="hnui-tree-node-children">
                  <div class="hnui-tree-node">
                    <div class="hnui-tree-node-content">
                      <span class="hnui-tree-node-expand">
                        <i class="hnui-icon hnui-icon-right-small"></i>
                      </span>
                      <span class="hnui-tree-node-label">三级树</span>
                    </div>
                  </div>
                  <div class="hnui-tree-node is-expanded">
                    <div class="hnui-tree-node-content">
                      <span class="hnui-tree-node-expand">
                        <i class="hnui-icon hnui-icon-right-small"></i>
                      </span>
                      <span class="hnui-tree-node-label">三级树</span>
                    </div>
                    <div class="hnui-tree-node-children">
                      <div class="hnui-tree-node">
                        <div class="hnui-tree-node-content">
                          <span class="hnui-tree-node-expand is-leaf"></span>
                          <span class="hnui-tree-node-label">基础树</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand"
                ><i class="hnui-icon hnui-icon-right-small"></i
              ></span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand"
                ><i class="hnui-icon hnui-icon-right-small"></i
              ></span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand"
                ><i class="hnui-icon hnui-icon-right-small"></i
              ></span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand"
                ><i class="hnui-icon hnui-icon-right-small"></i
              ></span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
        </div>
        <!-- #endregion tree-base-expanded -->
      </div>

      <!-- 右侧：折叠状态 -->
      <div style="flex: 1">
        <!-- #region tree-base-collapsed -->
        <div class="hnui-tree">
          <div class="hnui-tree-node is-expanded">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
            <div class="hnui-tree-node-children">
              <div class="hnui-tree-node">
                <div class="hnui-tree-node-content">
                  <span class="hnui-tree-node-expand"
                    ><i class="hnui-icon hnui-icon-right-small"></i
                  ></span>
                  <span class="hnui-tree-node-label">二级树</span>
                </div>
              </div>
              <div class="hnui-tree-node">
                <div class="hnui-tree-node-content">
                  <span class="hnui-tree-node-expand"
                    ><i class="hnui-icon hnui-icon-right-small"></i
                  ></span>
                  <span class="hnui-tree-node-label">二级树</span>
                </div>
              </div>
              <div class="hnui-tree-node">
                <div class="hnui-tree-node-content">
                  <span class="hnui-tree-node-expand">
                    <i class="hnui-icon hnui-icon-right-small"></i>
                  </span>
                  <span class="hnui-tree-node-label">二级树</span>
                </div>
              </div>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand"
                ><i class="hnui-icon hnui-icon-right-small"></i
              ></span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand"
                ><i class="hnui-icon hnui-icon-right-small"></i
              ></span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand"
                ><i class="hnui-icon hnui-icon-right-small"></i
              ></span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand"
                ><i class="hnui-icon hnui-icon-right-small"></i
              ></span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
        </div>
        <!-- #endregion tree-base-collapsed -->
      </div>
    </div>
  </div>
</template>

<style scoped>
@import "./tree.css";
</style>
