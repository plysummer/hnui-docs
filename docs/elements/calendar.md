---
outline: deep
---

<script setup>
import CalendarFull from './calendar/CalendarFull.vue'
import CalendarCard from './calendar/CalendarCard.vue'
import CalendarYear from './calendar/CalendarYear.vue'
</script>

# Calendar 日历

按照日历形式展示数据或日期的容器。

## CSS样式

全部 `calendar` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./calendar/calendar.css#calendar-all [calendar.css]
:::

## 通用日历面板

完整的日历面板，带有年月选择、模式切换和日期展示功能。

<CalendarFull />

::: details 查看代码
<<< ./calendar/CalendarFull.vue#calendar-Full{html}
:::

## 卡片日历面板

紧凑的卡片式日历面板，适合在弹窗或侧边栏中使用。

<CalendarCard />

::: details 查看代码
<<< ./calendar/CalendarCard.vue#calendar-Card{html}
:::

## 卡片日历面板-年份面板

年份面板视图，用于选择月份。

<CalendarYear />

::: details 查看代码
<<< ./calendar/CalendarYear.vue#calendar-Year{html}
:::
