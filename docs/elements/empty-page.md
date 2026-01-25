---
outline: deep
---

<script setup>
import EmptyPageNetwork from './empty-page/EmptyPageNetwork.vue'
import EmptyPageMessage from './empty-page/EmptyPageMessage.vue'
import EmptyPageLocation from './empty-page/EmptyPageLocation.vue'
import EmptyPageSearch from './empty-page/EmptyPageSearch.vue'
import EmptyPageFile from './empty-page/EmptyPageFile.vue'
import EmptyPageMaintenance from './empty-page/EmptyPageMaintenance.vue'
import EmptyPageEmpty from './empty-page/EmptyPageEmpty.vue'
</script>

# EmptyPage 空页面

空状态页面用于在没有数据或内容时给用户友好的提示。

## CSS样式

全部 `empty-page` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./empty-page/empty-page.css#empty-page-all [empty-page.css]
:::

## 网络异常

当网络连接异常时显示。

<EmptyPageNetwork />

::: details 查看代码
<<< ./empty-page/EmptyPageNetwork.vue#empty-page-Network{html}
:::

## 暂无消息

当没有消息记录时显示。

<EmptyPageMessage />

::: details 查看代码
<<< ./empty-page/EmptyPageMessage.vue#empty-page-Message{html}
:::

## 暂无地址

当没有地址信息时显示。

<EmptyPageLocation />

::: details 查看代码
<<< ./empty-page/EmptyPageLocation.vue#empty-page-Location{html}
:::

## 暂无搜索记录

当没有搜索历史时显示。

<EmptyPageSearch />

::: details 查看代码
<<< ./empty-page/EmptyPageSearch.vue#empty-page-Search{html}
:::

## 暂无文件

当文件夹为空时显示。

<EmptyPageFile />

::: details 查看代码
<<< ./empty-page/EmptyPageFile.vue#empty-page-File{html}
:::

## 正在维修

当系统维护时显示。

<EmptyPageMaintenance />

::: details 查看代码
<<< ./empty-page/EmptyPageMaintenance.vue#empty-page-Maintenance{html}
:::

## 空空如也

通用的空状态提示。

<EmptyPageEmpty />

::: details 查看代码
<<< ./empty-page/EmptyPageEmpty.vue#empty-page-Empty{html}
:::
