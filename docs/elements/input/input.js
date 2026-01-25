~(function () {
  'use strict';

  const focused = 'hnui-is_focused';
  const focusedTagsName = ['TEXTAREA', 'INPUT'];

  try {
    const isHasClass = document.querySelector('body:has(*)');
    if (!!isHasClass) return;
  } catch {}

  console.log('Your browser not support ":has" in selector.');

  document.body.addEventListener(
    'focus',
    function (event) {
      if (
        focusedTagsName.includes(event.target.tagName) &&
        !event.target.parentNode.classList.contains(focused)
      ) {
        event.target.parentNode.classList.add(focused);
      }
    },
    true
  );

  document.body.addEventListener(
    'blur',
    function (event) {
      if (focusedTagsName.includes(event.target.tagName)) {
        event.target.parentNode.classList.remove(focused);
      }
    },
    true
  );
})();
