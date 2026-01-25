<template>
  <div>
    <!-- #region swiper-Cards -->
    <div class="hnui-swiper hnui-swiper-cards">
      <div class="hnui-swiper-wrapper">
        <div class="hnui-swiper-slide hnui-swiper-slide-prev">5</div>
        <div class="hnui-swiper-slide hnui-swiper-slide-active">1</div>
        <div class="hnui-swiper-slide hnui-swiper-slide-next">2</div>
        <div class="hnui-swiper-slide">3</div>
        <div class="hnui-swiper-slide">4</div>
      </div>

      <!-- 切换箭头 -->
      <button class="hnui-swiper-button-prev"></button>
      <button class="hnui-swiper-button-next"></button>

      <!-- 分页指示器 -->
      <div class="hnui-swiper-pagination">
        <span class="hnui-swiper-pagination-bullet hnui-swiper-pagination-bullet-active"></span>
        <span class="hnui-swiper-pagination-bullet"></span>
        <span class="hnui-swiper-pagination-bullet"></span>
        <span class="hnui-swiper-pagination-bullet"></span>
        <span class="hnui-swiper-pagination-bullet"></span>
      </div>
    </div>
    <!-- #endregion swiper-Cards -->
  </div>
</template>

<style>
@import "./swiper.css";
</style>
