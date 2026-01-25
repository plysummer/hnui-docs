# Font 字体

<script setup>
import FontChinese from './font/FontChinese.vue'
import FontNumber from './font/FontNumber.vue'
</script>

大屏字体规范，统一中文、数值、英文的字体样式。

## CSS样式

全部 `font` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./font/font.css#font-all [font.css]
:::

## 字号

中文内容使用思源黑体和斗鱼追光体。

<FontChinese />

::: details 查看代码
<<< ./font/FontChinese.vue#font-chinese{vue} [中文字号]
:::

## 数值英文字号

数值和英文使用 D-DIN 等宽字体，便于数据对齐和阅读。

<FontNumber />

::: details 查看代码
<<< ./font/FontNumber.vue#font-number{vue} [数值英文字号]
:::
