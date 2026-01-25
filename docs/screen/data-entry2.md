# DataEntry 数据录入2

<script setup>
import CheckboxDemo from './data-entry2/CheckboxDemo.vue'
import RadioDemo from './data-entry2/RadioDemo.vue'
import SwitchDemo from './data-entry2/SwitchDemo.vue'
import TransferDemo from './data-entry2/TransferDemo.vue'
</script>

数据大屏选择型数据录入组件规范，采用纯 HTML+CSS 实现。

## CSS样式

全部 `selection` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./data-entry2/selection.css#selection-all [selection.css]
:::

## 多选框

复选框组件，支持多项选择。提供选中、未选中、禁用等多种状态。

<CheckboxDemo />

::: details 查看代码
<<< ./data-entry2/CheckboxDemo.vue#selection-checkbox{vue} [多选框]
:::

## 单选框

单选按钮组件，用于从多个选项中选择一个。提供选中、未选中、禁用等状态。

<RadioDemo />

::: details 查看代码
<<< ./data-entry2/RadioDemo.vue#selection-radio{vue} [单选框]
:::

## 开关

开关切换组件，用于两种状态的切换。具有流畅的滑动动画效果。

<SwitchDemo />

::: details 查看代码
<<< ./data-entry2/SwitchDemo.vue#selection-switch{vue} [开关]
:::

## 穿梭框

数据穿梭选择组件，用于在两个列表之间移动数据项。支持多选和批量移动。

<TransferDemo />

::: details 查看代码
<<< ./data-entry2/TransferDemo.vue#selection-transfer{vue} [穿梭框]
:::
