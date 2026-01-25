---
outline: deep
---

<script setup>
import SwiperSlidesOnly from './swiper/SwiperSlidesOnly.vue'
import SwiperBars from './swiper/SwiperBars.vue'
import SwiperCards from './swiper/SwiperCards.vue'

if (!import.meta.env.SSR) {
  import('./swiper/swiper.js')
}
</script>

# Swiper 轮播框

在有限空间内，循环播放同一类型的图片、文字等内容。

## CSS样式

全部 `swiper` 样式代码：

::: details 查看代码
::: code-group
<<< ./vars.css [vars.css]
<<< ./swiper/swiper.css#swiper-all [swiper.css]
<<< ./swiper/swiper.js [swiper.js]
:::

## 仅幻灯片 Slides Only

最基础的轮播效果，仅展示幻灯片内容，支持自动播放和鼠标悬停暂停。

<SwiperSlidesOnly />

::: details 查看代码
<<< ./swiper/SwiperSlidesOnly.vue#swiper-SlidesOnly{vue}
:::

## 指示器&切换箭头 条状(bars)

带有分页指示器和左右切换箭头的轮播效果，用户可以通过箭头或指示器控制切换。

<SwiperBars />

::: details 查看代码
<<< ./swiper/SwiperBars.vue#swiper-Bars{vue}
:::

## 卡片式 Cards

卡片式轮播效果，当前卡片居中显示，前后卡片以缩小和半透明的形式显示，提供更好的视觉层次感。

<SwiperCards />

::: details 查看代码
<<< ./swiper/SwiperCards.vue#swiper-Cards{vue}
:::
