/* 宏矿标志 V3.8 · 上站接入预览：配色切换、旋转控制与示意屏等比缩放 */
(function () {
  'use strict';

  var api = window.HKLogo;
  if (!api) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var state = { scheme: 'a', spinning: !reduce.matches };
  var motionButton = document.querySelector('[data-motion]');
  var motionStatus = document.querySelector('[data-motion-status]');

  function schemeButtons() {
    return document.querySelectorAll('[data-scheme-btn]');
  }

  function renderLogos() {
    document.querySelectorAll('[data-embed-mark]').forEach(function (node) {
      node.innerHTML = api.buildMark(state.scheme);
    });
    document.querySelectorAll('[data-embed-full]').forEach(function (node) {
      node.innerHTML = api.buildFull(state.scheme);
    });
    schemeButtons().forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.schemeBtn === state.scheme));
    });
    renderMotion();
    fitScreens();
  }

  function renderMotion() {
    document.querySelectorAll('.js-spin-logo .hk-full').forEach(function (svg) {
      svg.classList.toggle('is-spinning', state.spinning);
    });
    if (motionButton) {
      motionButton.setAttribute('aria-pressed', String(!state.spinning));
      motionButton.textContent = state.spinning ? '暂停旋转' : '继续旋转';
    }
    if (motionStatus) {
      motionStatus.textContent = state.spinning ? '旋转中' : '已暂停';
    }
  }

  function fitScreens() {
    document.querySelectorAll('.scaler').forEach(function (scaler) {
      var screen = scaler.querySelector('.screen');
      if (!screen) return;
      var designWidth = parseFloat(screen.style.width) || 1280;
      var scale = Math.min(1, scaler.clientWidth / designWidth);
      screen.style.transform = 'scale(' + scale + ')';
      scaler.style.height = Math.ceil(screen.offsetHeight * scale) + 2 + 'px';
    });
  }

  document.addEventListener('click', function (event) {
    var schemeBtn = event.target.closest('[data-scheme-btn]');
    if (schemeBtn) {
      state.scheme = schemeBtn.dataset.schemeBtn;
      renderLogos();
      return;
    }
    var motion = event.target.closest('[data-motion]');
    if (motion) {
      state.spinning = !state.spinning;
      renderMotion();
    }
  });

  if (typeof reduce.addEventListener === 'function') {
    reduce.addEventListener('change', function (event) {
      state.spinning = !event.matches;
      renderMotion();
    });
  }

  function init() {
    renderLogos();
    window.addEventListener('resize', fitScreens);
    window.addEventListener('orientationchange', fitScreens);
    window.addEventListener('load', fitScreens);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fitScreens);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
