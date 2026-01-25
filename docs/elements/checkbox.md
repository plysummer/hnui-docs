---
outline: deep
---

<script setup>
import CheckboxBase from './checkbox/CheckboxBase.vue'
import CheckboxStatus from './checkbox/CheckboxStatus.vue'
import CheckboxSize from './checkbox/CheckboxSize.vue'
</script>

# Checkbox 多选

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::


## CSS样式

全部`checkbox`样式代码：

::: details  查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./checkbox/checkbox.css#checkbox-all [checkbox.css]
:::


## 基础多选
默认选中，在`<input type="checkbox">`上设置`checked`属性；多选组合，相同`name`的值为一组选项，如：`name="fieldName"`

<CheckboxBase></CheckboxBase>

<!-- ::: details  查看代码 -->
::: code-group
<<< ./checkbox/CheckboxBase.vue#checkbox-Base{2-3,10-14 html} [Base]
<<< ./checkbox/CheckboxBase.vue#checkbox-Box{1 html} [Box]
<<< ./checkbox/CheckboxBase.vue#checkbox-Button{1 html} [Button]
<<< ./checkbox/CheckboxBase.vue#checkbox-Outline{1 html} [Outline]
<<< ./checkbox/CheckboxBase.vue#checkbox-Filled{1 html} [Filled]
<<< ./checkbox/CheckboxBase.vue#checkbox-Box{1 html} [Box]

:::


## 多选状态
<CheckboxStatus></CheckboxStatus>

<!-- ::: details  查看代码 -->
::: code-group
<<< ./checkbox/CheckboxStatus.vue#checkbox-StatusBase{html} [Base]
<<< ./checkbox/CheckboxStatus.vue#checkbox-StatusButton{html} [Button]
<<< ./checkbox/CheckboxStatus.vue#checkbox-StatusOutline{html} [Outline]
<<< ./checkbox/CheckboxStatus.vue#checkbox-StatusFilled{html} [Filled]
<<< ./checkbox/CheckboxStatus.vue#checkbox-StatusDisabled{1 html} [Disabled]

:::


## 多选尺寸
<CheckboxSize></CheckboxSize>

<!-- ::: details  查看代码 -->
::: code-group
<<< ./checkbox/CheckboxSize.vue#checkbox-SizeBase{html} [Base]
<<< ./checkbox/CheckboxSize.vue#checkbox-SizeBox{html} [Box]
<<< ./checkbox/CheckboxSize.vue#checkbox-SizeButton{html} [Button]
<<< ./checkbox/CheckboxSize.vue#checkbox-SizeOutline{html} [Outline]
<<< ./checkbox/CheckboxSize.vue#checkbox-SizeFilled{html} [Filled]

:::
