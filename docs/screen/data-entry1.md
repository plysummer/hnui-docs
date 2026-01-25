# DataEntry 数据录入1

<script setup>
import InputDemo from './data-entry1/InputDemo.vue'
import SelectDemo from './data-entry1/SelectDemo.vue'
import DatePickerDemo from './data-entry1/DatePickerDemo.vue'
import TimePickerDemo from './data-entry1/TimePickerDemo.vue'
</script>

数据大屏数据录入组件规范，采用纯 HTML+CSS 实现。

## CSS样式

全部 `data-entry` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./data-entry1/data-entry.css#data-entry-all [data-entry.css]
:::

## 输入框

文本输入组件，支持占位符提示和实时输入。具有聚焦发光效果。

<InputDemo />

::: details 查看代码
<<< ./data-entry1/InputDemo.vue#data-entry-input{vue} [输入框]
:::

## 选择器

下拉选择组件，适用于从预定义选项中选择。支持未选择、选择中、已选择三种状态。

<SelectDemo />

::: details 查看代码
<<< ./data-entry1/SelectDemo.vue#data-entry-select{vue} [选择器]
:::

## 日期选择框

日期选择组件，支持日历面板选择。具有日期图标指示器。

<DatePickerDemo />

::: details 查看代码
<<< ./data-entry1/DatePickerDemo.vue#data-entry-datepicker{vue} [日期选择框]
:::

## 时间选择框

时间选择组件，支持精确到秒的时间选择。具有时钟图标指示器。

<TimePickerDemo />

::: details 查看代码
<<< ./data-entry1/TimePickerDemo.vue#data-entry-timepicker{vue} [时间选择框]
:::
