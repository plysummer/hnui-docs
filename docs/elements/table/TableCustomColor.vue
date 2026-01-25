<script setup>
import IconSort from '../icon/IconSort.vue';
</script>

<template>
  <div class="docs-demo-items">
    <!-- #region table-custom-color -->

    <div class="hnui-table-wrapper">
      <table class="hnui-table hnui-table-sm">
        <thead>
          <tr>
            <th style="width: 40px">
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  id="checkbox1"
                  value="1"
                />
              </div>
            </th>
            <th>
              项目名称
              <span class="hnui-table-th-label"><IconSort class="hnui-icon" /></span>
            </th>
            <th>
              标签
              <span class="hnui-table-th-label"><IconSort class="hnui-icon" /></span>
            </th>
            <th>
              项目名称
              <span class="hnui-table-th-label"><IconSort class="hnui-icon" /></span>
            </th>
            <th>
              项目名称
              <span class="hnui-table-th-label"><IconSort class="hnui-icon" /></span>
            </th>
            <th>
              项目名称
              <span class="hnui-table-th-label"><IconSort class="hnui-icon" /></span>
            </th>
            <th>
              项目名称
              <span class="hnui-table-th-label"><IconSort class="hnui-icon" /></span>
            </th>
            <th class="hnui-table-fixed-right">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  id="checkbox1"
                  value="1"
                />
              </div>
            </td>
            <td>项目名称</td>
            <td>
              <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
            </td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td class="hnui-table-fixed-right">
              <div class="hnui-table-actions">
                <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>
                <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  value="1"
                />
              </div>
            </td>
            <td>项目名称项目名称项目名称</td>
            <td>
              <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
            </td>
            <td class="hnui-table-cell-color-yellow-light">项目名称</td>
            <td class="hnui-table-cell-color-green-deep">项目名称</td>
            <td class="hnui-table-cell-color-red-medium">项目名称</td>
            <td>项目名称</td>
            <td class="hnui-table-fixed-right">
              <div class="hnui-table-actions">
                <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>
                <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  value="1"
                />
              </div>
            </td>
            <td>项目名称</td>
            <td>
              <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
            </td>
            <td class="hnui-table-cell-color-yellow-light">项目名称</td>
            <td class="hnui-table-cell-color-green-deep">项目名称</td>
            <td class="hnui-table-cell-color-red-medium">项目名称</td>
            <td>项目名称</td>
            <td class="hnui-table-fixed-right">
              <div class="hnui-table-actions">
                <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>
                <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  value="1"
                />
              </div>
            </td>
            <td>项目名称</td>
            <td>
              <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
            </td>
            <td class="hnui-table-cell-color-yellow-light">项目名称</td>
            <td class="hnui-table-cell-color-green-deep">项目名称</td>
            <td class="hnui-table-cell-color-red-medium">项目名称</td>
            <td>项目名称</td>
            <td class="hnui-table-fixed-right">
              <div class="hnui-table-actions">
                <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>
                <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  value="1"
                />
              </div>
            </td>
            <td>项目名称</td>
            <td>
              <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
            </td>
            <td class="hnui-table-cell-color-yellow-light">项目名称</td>
            <td class="hnui-table-cell-color-green-deep">项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td class="hnui-table-fixed-right">
              <div class="hnui-table-actions">
                <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>
                <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  value="1"
                />
              </div>
            </td>
            <td>项目名称</td>
            <td>
              <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
            </td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td class="hnui-table-fixed-right">
              <div class="hnui-table-actions">
                <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>

                <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  value="1"
                />
              </div>
            </td>
            <td>项目名称</td>
            <td>
              <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
            </td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td class="hnui-table-fixed-right">
              <div class="hnui-table-actions">
                <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>
                <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  value="1"
                />
              </div>
            </td>
            <td>项目名称</td>
            <td>
              <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
            </td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td class="hnui-table-fixed-right">
              <div class="hnui-table-actions">
                <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>
                <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  value="1"
                />
              </div>
            </td>
            <td>项目名称</td>
            <td>
              <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
            </td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td class="hnui-table-fixed-right">
              <div class="hnui-table-actions">
                <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>
                <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
              </div>
            </td>
          </tr>
          <tr>
            <td>
              <div class="hnui-checkbox">
                <input
                  class="hnui-checkbox-input"
                  type="checkbox"
                  name="fieldName"
                  value="1"
                />
              </div>
            </td>
            <td>项目名称</td>
            <td>
              <div class="hnui-tag hnui-tag-light-outline hnui-tag-success">默认标签</div>
            </td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td>项目名称</td>
            <td class="hnui-table-fixed-right">
              <div class="hnui-table-actions">
                <a href="javascript:;" class="hnui-link hnui-link-primary">管理</a>
                <a href="javascript:;" class="hnui-link hnui-link-primary">删除</a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="hnui-table-footer">
        <div class="hnui-pagination hnui-pagination-small">
          <span class="hnui-pagination-total">共 101 项数据</span>
          <div class="hnui-pagination-sizes">
            <select class="hnui-pagination-sizes-select">
              <option>10 条/页</option>
              <option>20 条/页</option>
              <option>50 条/页</option>
              <option>100 条/页</option>
            </select>
          </div>
          <button class="hnui-pagination-prev is-disabled">
            <i class="hnui-icon hnui-icon-chevron-right"></i>
          </button>
          <button class="hnui-pagination-item is-active">1</button>
          <button class="hnui-pagination-item">2</button>
          <button class="hnui-pagination-item">3</button>
          <button class="hnui-pagination-item">4</button>
          <button class="hnui-pagination-item">5</button>
          <span class="hnui-pagination-jumper">...</span>
          <button class="hnui-pagination-item">11</button>
          <button class="hnui-pagination-next">
            <i class="hnui-icon hnui-icon-chevron-right"></i>
          </button>
          <div class="hnui-pagination-jump">
            <span class="hnui-pagination-jump-text">跳至</span>
            <input type="text" class="hnui-pagination-jump-input" value="11" />
            <span class="hnui-pagination-jump-suffix">/20 页</span>
          </div>
        </div>
      </div>
    </div>
    <!-- #endregion table-custom-color -->
  </div>
</template>

<style scoped>
@import "./table.css";
</style>
