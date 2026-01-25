~(function () {
  'use strict';

  const ACTIVE_BULLET_CLASS = 'hnui-swiper-pagination-bullet-active';
  const SLIDE_ACTIVE_CLASS = 'hnui-swiper-slide-active';
  const SLIDE_PREV_CLASS = 'hnui-swiper-slide-prev';
  const SLIDE_NEXT_CLASS = 'hnui-swiper-slide-next';
  const INITIALIZED_FLAG = 'data-swiper-initialized';

  /**
   * 初始化轮播组件
   * @param {HTMLElement} swiper - 轮播容器元素
   */
  function initSwiper(swiper) {
    // 防止重复初始化
    if (swiper.hasAttribute(INITIALIZED_FLAG)) return;
    swiper.setAttribute(INITIALIZED_FLAG, 'true');

    const wrapper = swiper.querySelector('.hnui-swiper-wrapper');
    const slides = swiper.querySelectorAll('.hnui-swiper-slide');
    const prevBtn = swiper.querySelector('.hnui-swiper-button-prev');
    const nextBtn = swiper.querySelector('.hnui-swiper-button-next');
    const bullets = swiper.querySelectorAll('.hnui-swiper-pagination-bullet');
    const isCardsMode = swiper.classList.contains('hnui-swiper-cards');

    if (!wrapper || slides.length === 0) return;

    let currentIndex = 0;
    let timer = null;
    const slideCount = slides.length;

    // 更新轮播状态
    function updateSlider() {
      if (isCardsMode) {
        // 卡片模式 - 更新 slide 类名
        const prevIndex = currentIndex === 0 ? slideCount - 1 : currentIndex - 1;
        const nextIndex = (currentIndex + 1) % slideCount;

        slides.forEach((slide, index) => {
          slide.classList.remove(SLIDE_ACTIVE_CLASS, SLIDE_PREV_CLASS, SLIDE_NEXT_CLASS);
          if (index === currentIndex) {
            slide.classList.add(SLIDE_ACTIVE_CLASS);
          } else if (index === prevIndex) {
            slide.classList.add(SLIDE_PREV_CLASS);
          } else if (index === nextIndex) {
            slide.classList.add(SLIDE_NEXT_CLASS);
          }
        });
      } else {
        // 普通模式 - 更新 transform
        wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
      }

      // 更新分页指示器
      bullets.forEach((bullet, index) => {
        bullet.classList.toggle(ACTIVE_BULLET_CLASS, index === currentIndex);
      });
    }

    // 切换到指定 slide
    function goToSlide(index) {
      currentIndex = index;
      updateSlider();
    }

    // 上一张
    function prevSlide() {
      currentIndex = currentIndex === 0 ? slideCount - 1 : currentIndex - 1;
      updateSlider();
    }

    // 下一张
    function nextSlide() {
      currentIndex = (currentIndex + 1) % slideCount;
      updateSlider();
    }

    // 自动播放
    function startAutoPlay() {
      stopAutoPlay();
      timer = setInterval(nextSlide, 3000);
    }

    function stopAutoPlay() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    // 绑定事件
    if (prevBtn) {
      prevBtn.addEventListener('click', prevSlide);
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', nextSlide);
    }

    bullets.forEach((bullet, index) => {
      bullet.addEventListener('click', () => goToSlide(index));
    });

    // 鼠标悬停暂停自动播放
    swiper.addEventListener('mouseenter', stopAutoPlay);
    swiper.addEventListener('mouseleave', startAutoPlay);

    // 初始化状态
    updateSlider();
    startAutoPlay();
  }

  // 初始化所有未初始化的轮播组件
  function initAllSwipers() {
    const swipers = document.querySelectorAll('.hnui-swiper:not([' + INITIALIZED_FLAG + '])');
    swipers.forEach(initSwiper);
  }

  // DOM 加载完成后初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllSwipers);
  } else {
    initAllSwipers();
  }

  // 使用 MutationObserver 监听 DOM 变化，自动初始化动态添加的组件
  const observer = new MutationObserver((mutations) => {
    let shouldInit = false;
    for (const mutation of mutations) {
      if (mutation.addedNodes.length) {
        shouldInit = true;
        break;
      }
    }
    if (shouldInit) {
      initAllSwipers();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // 暴露全局方法
  window.HnuiSwiper = {
    init: initSwiper,
    initAll: initAllSwipers
  };
})();
