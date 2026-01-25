---
outline: deep
---

<script setup>
import SearchBase from './search/SearchBase.vue'
import SearchBorderless from './search/SearchBorderless.vue'
import SearchStatus from './search/SearchStatus.vue'
import SearchBatch from './search/SearchBatch.vue'
import SearchAutocomplete from './search/SearchAutocomplete.vue'
import SearchClearable from './search/SearchClearable.vue'
import SearchTags from './search/SearchTags.vue'
</script>

# Search 搜索

带搜索按钮的输入框，用于内容检索。

## CSS样式

全部 `search` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./search/search.css#search-all [search.css]
:::

## 组件类型

### 基础搜索框

<SearchBase />

::: details 查看代码
::: code-group
<<< ./search/SearchBase.vue#search-Base-Suffix{html} [后置图标]
<<< ./search/SearchBase.vue#search-Base-Prefix{html} [前置图标]
:::

### 无边框搜索框

<SearchBorderless />

::: details 查看代码
::: code-group
<<< ./search/SearchBorderless.vue#search-Borderless-Suffix{html} [后置图标]
<<< ./search/SearchBorderless.vue#search-Borderless-Prefix{html} [前置图标]
:::

### 批量搜索框

<SearchBatch />

::: details 查看代码
::: code-group
<<< ./search/SearchBatch.vue#search-Batch{html} [批量搜索]
<<< ./search/SearchBatch.vue#search-Batch-WithContent{html} [带内容]
:::

### 带联想的搜索框

<SearchAutocomplete />

::: details 查看代码
<<< ./search/SearchAutocomplete.vue#search-Autocomplete{html}
:::

### 带一键清空的搜索框

<SearchClearable />

::: details 查看代码
::: code-group
<<< ./search/SearchClearable.vue#search-Clearable-Suffix{html} [后置图标]
<<< ./search/SearchClearable.vue#search-Clearable-WithDropdown{html} [后置图标-带下拉]
<<< ./search/SearchClearable.vue#search-Clearable-Prefix{html} [前置图标]
<<< ./search/SearchClearable.vue#search-Clearable-Prefix-WithDropdown{html} [前置图标-带下拉]
:::

### 带标签的搜索框

<SearchTags />

::: details 查看代码
<<< ./search/SearchTags.vue#search-Tags{html}
:::

## 组件状态

<SearchStatus />

::: details 查看代码
::: code-group
<<< ./search/SearchStatus.vue#search-Status-Base{html} [基础搜索框]
<<< ./search/SearchStatus.vue#search-Status-Borderless{html} [无边框搜索框]
<<< ./search/SearchStatus.vue#search-Status-Focus{html} [搜索区域交互事件]
:::
