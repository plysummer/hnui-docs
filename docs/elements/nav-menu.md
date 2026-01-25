---
outline: deep
---

<script setup>
import NavMenuSide from './nav-menu/NavMenuSide.vue'
import NavMenuTop from './nav-menu/NavMenuTop.vue'
import NavMenuStatus from './nav-menu/NavMenuStatus.vue'
import NavMenuSideStatus from './nav-menu/NavMenuSideStatus.vue'
</script>

# NavMenu 导航菜单

只存在单层结构的侧边导航,点击即跳转。一般与单层顶部导航相结合,作为二级页面的侧边导航。

## CSS样式

全部 `nav-menu` 样式代码:

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./nav-menu/nav-menu.css#nav-menu-all [nav-menu.css]
:::

## 侧边导航

侧边导航: `可根据业务诉求定制宽度,宽度范围200-256px,中间宽度以8的倍数为档位变化`

图标导航: `60-80px，中间宽度以2的倍数为档位变化`

<NavMenuSide />

::: details 查看代码
::: code-group
<<< ./nav-menu/NavMenuSide.vue#nav-menu-Side-Default{html}[单层导航]
<<< ./nav-menu/NavMenuSide.vue#nav-menu-Side-Muti{html}[多层导航（二、三）]
<<< ./nav-menu/NavMenuSide.vue#nav-menu-Side-Icon{html}[图标导航]
<<< ./nav-menu/NavMenuSide.vue#nav-menu-Side-Status{html}[侧边导航状态]
:::

## 侧边导航状态

<NavMenuSideStatus/>

::: details 查看代码
::: code-group
<<< ./nav-menu/NavMenuSide.vue#nav-menu-Side-Status{html}
:::

## 顶部导航

顶部导航 `高度固定,宽度以屏幕适配`

<NavMenuTop />

::: details 查看代码
::: code-group
<<< ./nav-menu/NavMenuTop.vue#nav-menu-Top-Single{html} [单层导航]
<<< ./nav-menu/NavMenuTop.vue#nav-menu-Top-Dropdown{html} [双层收纳导航]
:::

## 导航状态

<NavMenuStatus />

::: details 查看代码
::: code-group
<<< ./nav-menu/NavMenuStatus.vue#nav-menu-Status-Selected{html} [Selected]
<<< ./nav-menu/NavMenuStatus.vue#nav-menu-Status-Hover{html} [Hover]
<<< ./nav-menu/NavMenuStatus.vue#nav-menu-Status-Active{html} [Active]
<<< ./nav-menu/NavMenuStatus.vue#nav-menu-Status-Disabled{html} [Disabled]
<<< ./nav-menu/NavMenuStatus.vue#nav-menu-Status-Expanded{html} [Expanded]
:::
