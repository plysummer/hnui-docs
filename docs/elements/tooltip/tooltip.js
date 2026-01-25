~(function () {
  'use strict';

  // 存储已初始化的 tooltip，避免重复初始化
  const initializedTooltips = new WeakSet();

  // Tooltip 跟随鼠标功能
  function initCursorTooltip() {
    const cursorTooltips = document.querySelectorAll('.hnui-tooltip-cursor');

    cursorTooltips.forEach(tooltip => {
      // 避免重复初始化
      if (initializedTooltips.has(tooltip)) return;
      initializedTooltips.add(tooltip);

      const content = tooltip.querySelector('.hnui-tooltip-content');

      if (!content) return;

      const handleMouseMove = (e) => {
        // 添加偏移量，避免 tooltip 直接在鼠标位置造成闪烁
        content.style.left = (e.clientX + 10) + 'px';
        content.style.top = (e.clientY + 10) + 'px';
      };

      // 直接在 tooltip 容器上监听 mousemove
      tooltip.addEventListener('mousemove', handleMouseMove);
    });
  }

  // 初始化所有 tooltip
  function init() {
    initCursorTooltip();
  }

  // DOM 加载完成后初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // 支持动态添加的 tooltip（使用 MutationObserver）
  if (typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(() => {
      init();
    });

    // 延迟启动 observer，避免初始化时的大量触发
    setTimeout(() => {
      observer.observe(document.body, {
        childList: true,
        subtree: true
      });
    }, 1000);
  }
})();
