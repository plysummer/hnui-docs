---
outline: deep
---

<script setup>
import FormAlign from './form/FormAlign.vue'
import FormBase from './form/FormBase.vue'
import FormLogin from './form/FormLogin.vue'
import FormNoButtons from './form/FormNoButtons.vue'
import FormRequired from './form/FormRequired.vue'
import FormTip from './form/FormTip.vue'
import FormValidation from './form/FormValidation.vue'
import FormDynamic from './form/FormDynamic.vue'
</script>

# Form 表单

::: danger *UI备注
此模块为须严格遵守设计规范的模块
:::

用以收集、校验和提交数据，一般由输入框、单选框、复选框、选择器等控件组成。

## CSS样式

全部`form`样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./form/form.css#form-all [form.css]
:::

## 组件对齐和布局方式

Form 表单支持多种对齐和布局方式，包括右对齐（常规）、左对齐、顶部对齐、纵向布局和行内布局。

<DocItem>
  <FormAlign />
</DocItem>

::: details 查看代码
::: code-group
<<< ./form/FormAlign.vue#form-Align-Right{html} [右对齐]
<<< ./form/FormAlign.vue#form-Align-Left{html} [左对齐]
<<< ./form/FormAlign.vue#form-Align-Top{html} [顶部对齐]
<<< ./form/FormAlign.vue#form-Align-Vertical{html} [纵向布局]
<<< ./form/FormAlign.vue#form-Align-Inline{html} [行内布局]
:::

## 基础表单

包含各种表单控件的基础示例，展示输入框、选择器、单选按钮、多选框、滑块、开关、多行文本等控件的组合使用。

<DocItem>
  <FormBase />
</DocItem>

::: details 查看代码
<<< ./form/FormBase.vue#form-Base{3-167 html}
:::

## 登录表单

简洁的登录界面示例，带图标的输入框和密码框。

<DocItem>
  <FormLogin />
</DocItem>

::: details 查看代码
<<< ./form/FormLogin.vue#form-Login{3-82 html}
:::

## 无控制按钮

左对齐布局的表单，不包含提交按钮。

<DocItem>
  <FormNoButtons />
</DocItem>

::: details 查看代码
<<< ./form/FormNoButtons.vue#form-NoButtons{3-68 html}
:::

## 必填标识

标识必填项的表单示例，通过红色星号标识必填字段。

<DocItem>
  <FormRequired />
</DocItem>

::: details 查看代码
<<< ./form/FormRequired.vue#form-Required{3-83 html}
:::

## 提示内容

带帮助提示的表单项，点击帮助图标可显示提示信息。

<DocItem>
  <FormTip />
</DocItem>

::: details 查看代码
<<< ./form/FormTip.vue#form-Tip{3-73 html}
:::

## 表单校验状态

表单支持多种校验状态，包括说明文案、失败、警告、成功等，可选择是否显示状态图标。

<DocItem>
  <FormValidation />
</DocItem>

::: details 查看代码
<<< ./form/FormValidation.vue#form-Validation{3-185 html}
:::

## 动态增减表单

支持动态添加和删除表单项，适用于需要灵活数量输入的场景。

<DocItem>
  <FormDynamic />
</DocItem>

::: details 查看代码
<<< ./form/FormDynamic.vue#form-Dynamic{3-99 html}
:::
