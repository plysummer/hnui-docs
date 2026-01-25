<script setup>
import DocItem from "../../components/DocItem.vue";
</script>

<template>
  <div class="docs-demo-items">
    <!-- Normal -->
    <DocItem label="normal" :col="1">
      <div
        style="
          width: 500px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
        "
      >
        <!-- #region tree-status-normal -->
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
                  <span class="hnui-tree-node-expand">
                    <i class="hnui-icon hnui-icon-right-small"></i>
                  </span>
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
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
        </div>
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
        <!-- #endregion tree-status-normal -->
      </div>
    </DocItem>

    <!-- Hover -->
    <DocItem label="Hover" :col="1">
      <div
        style="
          width: 500px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
        "
      >
        <!-- #region tree-status-hover -->
        <div class="hnui-tree">
          <div class="hnui-tree-node is-expanded">
            <div class="hnui-tree-node-content" style="background-color: #f5f7fa">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
            <div class="hnui-tree-node-children">
              <div class="hnui-tree-node">
                <div class="hnui-tree-node-content">
                  <span class="hnui-tree-node-expand">
                    <i class="hnui-icon hnui-icon-right-small"></i>
                  </span>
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
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
        </div>
        <div class="hnui-tree hnui-tree-checkable">
          <div class="hnui-tree-node is-expanded">
            <div class="hnui-tree-node-content" style="background-color: #f5f7fa">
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
        <!-- #endregion tree-status-hover -->
      </div>
    </DocItem>
    <!-- Active -->
    <DocItem label="Active" :col="1">
      <div
        style="
          width: 500px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
        "
      >
        <!-- #region tree-status-active -->
        <div class="hnui-tree">
          <div class="hnui-tree-node is-expanded is-active">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
            <div class="hnui-tree-node-children">
              <div class="hnui-tree-node">
                <div class="hnui-tree-node-content">
                  <span class="hnui-tree-node-expand">
                    <i class="hnui-icon hnui-icon-right-small"></i>
                  </span>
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
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
        </div>
        <div class="hnui-tree hnui-tree-checkable">
          <div class="hnui-tree-node is-expanded is-active">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
                checked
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
        <!-- #endregion tree-status-active -->
      </div>
    </DocItem>

    <!-- Disabled -->
    <DocItem label="Disabled" :col="1">
      <div
        style="
          width: 500px;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
        "
      >
        <!-- #region tree-status-disabled -->
        <div class="hnui-tree">
          <div class="hnui-tree-node is-disabled">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node is-disabled">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node is-disabled">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node is-disabled">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
        </div>
        <div class="hnui-tree hnui-tree-checkable">
          <div class="hnui-tree-node is-disabled">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
                disabled
              />
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node is-disabled">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
                disabled
              />
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node is-disabled">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
                disabled
              />
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
          <div class="hnui-tree-node is-disabled">
            <div class="hnui-tree-node-content">
              <span class="hnui-tree-node-expand">
                <i class="hnui-icon hnui-icon-right-small"></i>
              </span>
              <input
                type="checkbox"
                class="hnui-checkbox-input hnui-tree-node-checkbox"
                disabled
              />
              <span class="hnui-tree-node-label">一级树</span>
            </div>
          </div>
        </div>
        <!-- #endregion tree-status-disabled -->
      </div>
    </DocItem>
  </div>
</template>

<style>
@import "./tree.css";
</style>
