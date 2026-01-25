~(function () {
  'use strict';

  const activeClass = 'hnui-collapse-item-active';
  const accordionClass = 'hnui-collapse-accordion';
  const headerSelector = '.hnui-collapse-header';
  const itemSelector = '.hnui-collapse-item';
  const collapseSelector = '.hnui-collapse';
  const extraSelector = '.hnui-collapse-extra';

  /**
   * 切换折叠面板项的展开/收起状态
   * @param {HTMLElement} item - 折叠面板项元素
   * @param {HTMLElement} collapse - 折叠面板容器元素
   */
  function toggleItem(item, collapse) {
    const isAccordion = collapse.classList.contains(accordionClass);
    const isActive = item.classList.contains(activeClass);

    if (isAccordion) {
      // 手风琴模式：先关闭所有其他项
      const allItems = collapse.querySelectorAll(itemSelector);
      allItems.forEach(function (otherItem) {
        if (otherItem !== item) {
          otherItem.classList.remove(activeClass);
        }
      });
    }

    // 切换当前项状态
    if (isActive) {
      item.classList.remove(activeClass);
    } else {
      item.classList.add(activeClass);
    }
  }

  // 使用事件委托监听点击事件
  document.body.addEventListener('click', function (event) {
    const header = event.target.closest(headerSelector);
    if (!header) return;

    // 检查是否点击在 extra 区域，如果是则不触发折叠
    const extra = event.target.closest(extraSelector);
    if (extra) return;

    const item = header.closest(itemSelector);
    const collapse = header.closest(collapseSelector);

    if (item && collapse) {
      toggleItem(item, collapse);
    }
  });
})();
