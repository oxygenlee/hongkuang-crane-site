(function () {
  'use strict';

  var navToggle = document.querySelector('.nav-toggle');
  var primaryNav = document.getElementById('primary-nav');
  var header = document.getElementById('site-header');
  var toast = document.getElementById('toast');
  var toastTimer;
  var isEnglish = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;

  function closeNav() {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '打开导航菜单');
    primaryNav.classList.remove('open');
    document.body.classList.remove('nav-open');
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      navToggle.setAttribute('aria-label', isOpen ? '打开导航菜单' : '关闭导航菜单');
      primaryNav.classList.toggle('open', !isOpen);
      document.body.classList.toggle('nav-open', !isOpen);
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 920) closeNav();
    });
  }

  window.addEventListener('scroll', function () {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('visible');
    }, 2600);
  }

  function fallbackCopy(text) {
    var previousFocus = document.activeElement;
    var textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    var copied = document.execCommand('copy');
    textarea.remove();
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    return copied;
  }

  document.querySelectorAll('.copy-wechat').forEach(function (button) {
    button.addEventListener('click', function () {
      var wechat = button.getAttribute('data-wechat') || 'a15962976588';
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(wechat).then(function () {
          showToast(isEnglish ? 'WeChat ID copied: ' + wechat : '微信号已复制：' + wechat);
        }).catch(function () {
          showToast(fallbackCopy(wechat) ? (isEnglish ? 'WeChat ID copied: ' + wechat : '微信号已复制：' + wechat) : (isEnglish ? 'WeChat ID: ' + wechat : '微信号：' + wechat));
        });
      } else {
        showToast(fallbackCopy(wechat) ? (isEnglish ? 'WeChat ID copied: ' + wechat : '微信号已复制：' + wechat) : (isEnglish ? 'WeChat ID: ' + wechat : '微信号：' + wechat));
      }
    });
  });

  var filterButtons = document.querySelectorAll('.filter-button');
  var productCards = document.querySelectorAll('.product-card');
  var productCount = document.getElementById('product-count');

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.getAttribute('data-filter');
      var visibleCount = 0;
      filterButtons.forEach(function (item) {
        var selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      productCards.forEach(function (card) {
        var visible = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !visible;
        if (visible) visibleCount += 1;
      });
      if (productCount) productCount.textContent = isEnglish ? visibleCount + (visibleCount === 1 ? ' product' : ' products') : '共 ' + visibleCount + ' 项';
    });
  });

  function openDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    document.body.classList.add('dialog-open');
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
    document.body.classList.remove('dialog-open');
  }

  document.querySelectorAll('dialog').forEach(function (dialog) {
    dialog.addEventListener('close', function () {
      document.body.classList.remove('dialog-open');
    });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeDialog(dialog);
    });
    var closeButton = dialog.querySelector('.dialog-close');
    if (closeButton) closeButton.addEventListener('click', function () { closeDialog(dialog); });
  });

  var productDialog = document.getElementById('product-dialog');
  var dialogImage = document.getElementById('dialog-product-image');
  var dialogName = document.getElementById('dialog-product-name');
  var dialogType = document.getElementById('dialog-product-type');
  var dialogCapacity = document.getElementById('dialog-product-capacity');

  document.querySelectorAll('.product-detail').forEach(function (button) {
    button.addEventListener('click', function () {
      var card = button.closest('.product-card');
      if (!card) return;
      var name = card.getAttribute('data-name') || '产品详情';
      if (dialogImage) {
        dialogImage.src = card.getAttribute('data-image') || '';
        dialogImage.alt = name;
      }
      if (dialogName) dialogName.textContent = name;
      if (dialogType) dialogType.textContent = card.getAttribute('data-type') || '产品详情';
      if (dialogCapacity) dialogCapacity.textContent = card.getAttribute('data-capacity') || '按需确认';
      openDialog(productDialog);
    });
  });

  var imageDialog = document.getElementById('image-dialog');
  var imageDialogFull = document.getElementById('image-dialog-full');
  var imageDialogCaption = document.getElementById('image-dialog-caption');

  document.querySelectorAll('.gallery-item').forEach(function (button) {
    button.addEventListener('click', function () {
      var caption = button.getAttribute('data-caption') || '设备展示';
      if (imageDialogFull) {
        imageDialogFull.src = button.getAttribute('data-full') || '';
        imageDialogFull.alt = caption;
      }
      if (imageDialogCaption) imageDialogCaption.textContent = caption;
      openDialog(imageDialog);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeNav();
      document.querySelectorAll('dialog[open]').forEach(closeDialog);
    }
  });
})();
