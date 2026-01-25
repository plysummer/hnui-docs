---
outline: deep
---

<script setup>
import DatePickerYear from './date-picker/DatePickerYear.vue'
import DatePickerMonth from './date-picker/DatePickerMonth.vue'
import DatePickerDate from './date-picker/DatePickerDate.vue'
import DatePickerDateTime from './date-picker/DatePickerDateTime.vue'
import DatePickerRange from './date-picker/DatePickerRange.vue'
</script>

# DatePicker 日期选择器

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::

日期选择器用于选择和展示日期、时间及日期区间等信息。支持多种选择模式（年份、月份、日期、日期时间、日期区间），适用于各种日期相关的交互场景。

## CSS样式

全部`date-picker`样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./date-picker/date-picker.css#date-picker-all [date-picker.css]
:::

## 年份选择器

<DatePickerYear></DatePickerYear>

<<< ./date-picker/DatePickerYear.vue#date-picker-year{html} [Year]

## 月份选择器

<DatePickerMonth></DatePickerMonth>

<<< ./date-picker/DatePickerMonth.vue#date-picker-month{html} [Month]

## 日期选择器

<DatePickerDate></DatePickerDate>

<<< ./date-picker/DatePickerDate.vue#date-picker-date{html} [Date]

## 日期和时间选择器

<DatePickerDateTime></DatePickerDateTime>

<<< ./date-picker/DatePickerDateTime.vue#date-picker-datetime{html} [DateTime]

## 日期区间选择器

<DatePickerRange></DatePickerRange>

<<< ./date-picker/DatePickerRange.vue#date-picker-range{html} [Range]
