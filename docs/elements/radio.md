---
outline: deep
---

<script setup>
import RadioBase from './radio/RadioBase.vue'
import RadioStatus from './radio/RadioStatus.vue'
import RadioSize from './radio/RadioSize.vue'
</script>

# Radio 单选

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::


## CSS样式

全部`radio`样式代码：

::: details  查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./radio/radio.css#radio-all [radio.css]
:::


## 基础单选
默认选中，在`<input type="radio">`上设置`checked`属性；单选组合，相同`name`的值为一组选项，如：`name="fieldName"`

<RadioBase></RadioBase>

<!-- ::: details  查看代码 -->
::: code-group
<<< ./radio/RadioBase.vue#radio-Base{2-3,6-10 html} [Base]
<<< ./radio/RadioBase.vue#radio-Button{1 html} [Button]
<<< ./radio/RadioBase.vue#radio-Outline{1 html} [Outline]
<<< ./radio/RadioBase.vue#radio-Filled{1 html} [Filled]

:::


## 单选状态
<RadioStatus></RadioStatus>

<!-- ::: details  查看代码 -->
::: code-group
<<< ./radio/RadioStatus.vue#radio-StatusBase{html} [Base]
<<< ./radio/RadioStatus.vue#radio-StatusButton{html} [Button]
<<< ./radio/RadioStatus.vue#radio-StatusOutline{html} [Outline]
<<< ./radio/RadioStatus.vue#radio-StatusFilled{html} [Filled]
<<< ./radio/RadioStatus.vue#radio-StatusDisabled{1 html} [Disabled]

:::


## 单选尺寸
<RadioSize></RadioSize>

<!-- ::: details  查看代码 -->
::: code-group
<<< ./radio/RadioSize.vue#radio-SizeSmall{html} [Small]
<<< ./radio/RadioSize.vue#radio-SizeDefault{html} [Default]
<<< ./radio/RadioSize.vue#radio-SizeLarge{html} [Large]
<<< ./radio/RadioSize.vue#radio-SizeFilled{html} [Filled Size]

:::
