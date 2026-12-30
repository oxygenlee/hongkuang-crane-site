(function () {
  "use strict";

  var THEMES = {
    current: {
      code: "对照",
      name: "当前稿",
      mood: "稳妥 · 工程 · 耐看",
      desc: "以深蓝为首屏与联系区主色，朱砂红只出现在标志、按钮与名片章。作为尺度，方便判断其他方案的变化。"
    },
    cinnabar: {
      code: "方案 A",
      name: "朱砂主调",
      mood: "品牌感 · 热烈 · 直接",
      desc: "把首屏从海军蓝换成酒红，让页面抬头就接住红底标志；主按钮反白成骨白，深蓝退到联系区与页脚压住重心。"
    },
    ocean: {
      code: "方案 B",
      name: "远洋蓝",
      mood: "理性 · 稳重 · 克制",
      desc: "沿用蓝色主调，但把纸面、灰阶和阴影一起调冷，红色只留给按钮、标志与名片章。改动最小，最接近现在的气质。"
    },
    paper: {
      code: "方案 C",
      name: "骨白纸本",
      mood: "轻盈 · 画册感 · 高识别",
      desc: "首屏与联系区改用暖骨白纸面、深蓝字；沟通优势区整块换成朱砂。像一本品牌画册，颜色最贴近标志本身，但首屏观感变化最大。"
    },
    graphite: {
      code: "方案 D",
      name: "墨钢",
      mood: "硬朗 · 重工 · 高级",
      desc: "把海军蓝压成炭黑墨钢，骨白提亮、朱砂保温；联系区与优势区都更沉、更硬，适合强调制造与工业品。"
    }
  };

  var DESKTOP = { width: 1440, height: 1300 };
  var MOBILE = { width: 390, height: 844 };
  var currentTheme = "current";
  var currentDevice = "desktop";

  var frame = document.getElementById("site-preview");
  var viewport = document.getElementById("preview-viewport");
  var scaler = document.getElementById("preview-scaler");
  var path = document.getElementById("preview-path");
  var openLive = document.getElementById("open-live");
  var codeEl = document.getElementById("theme-code");
  var nameEl = document.getElementById("theme-name");
  var moodEl = document.getElementById("theme-mood");
  var descEl = document.getElementById("theme-desc");
  var optionButtons = Array.prototype.slice.call(document.querySelectorAll(".option"));
  var deviceButtons = Array.prototype.slice.call(document.querySelectorAll("[data-device]"));
  var themeStylesheet = new URL("palette-themes.css?v=20261230", window.location.href).href;

  if (!frame || !viewport || !scaler) return;

  function injectTheme() {
    var doc;
    try {
      doc = frame.contentDocument;
    } catch (error) {
      return;
    }
    if (!doc || !doc.documentElement || !doc.head) return;
    if (!doc.getElementById("hk-palette-theme")) {
      var link = doc.createElement("link");
      link.id = "hk-palette-theme";
      link.rel = "stylesheet";
      link.href = themeStylesheet;
      doc.head.appendChild(link);
    }
    if (currentTheme === "current") {
      doc.documentElement.removeAttribute("data-hk-palette");
    } else {
      doc.documentElement.setAttribute("data-hk-palette", currentTheme);
    }
  }

  function updateReadout() {
    var theme = THEMES[currentTheme];
    if (path) path.textContent = "宏矿官网 / 中文首页 · " + theme.name;
    if (openLive) openLive.href = "palette-live.html?theme=" + currentTheme;
    if (codeEl) codeEl.textContent = theme.code;
    if (nameEl) nameEl.textContent = theme.name;
    if (moodEl) moodEl.textContent = theme.mood;
    if (descEl) descEl.textContent = theme.desc;
    optionButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-theme") === currentTheme));
    });
  }

  function applyTheme(themeId, shouldResetScroll) {
    if (!THEMES[themeId]) return;
    currentTheme = themeId;
    updateReadout();
    injectTheme();
    if (shouldResetScroll) {
      try {
        frame.contentWindow.scrollTo(0, 0);
      } catch (error) {
        /* 页面尚未加载完成时忽略 */
      }
    }
  }

  function fitPreview() {
    var style = window.getComputedStyle(viewport);
    var available = viewport.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    var target = currentDevice === "mobile" ? MOBILE : DESKTOP;
    var scale = Math.max(0.1, Math.min(1, available / target.width));
    scaler.style.width = Math.round(target.width * scale) + "px";
    scaler.style.height = Math.round(target.height * scale) + "px";
    frame.style.width = target.width + "px";
    frame.style.height = target.height + "px";
    frame.style.transform = "scale(" + scale + ")";
  }

  function setDevice(device) {
    if (device !== "desktop" && device !== "mobile") return;
    currentDevice = device;
    viewport.setAttribute("data-device", device);
    deviceButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-device") === device));
    });
    fitPreview();
  }

  optionButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyTheme(button.getAttribute("data-theme"), true);
    });
  });
  deviceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setDevice(button.getAttribute("data-device"));
    });
  });

  frame.addEventListener("load", function () {
    injectTheme();
    fitPreview();
  });
  window.addEventListener("resize", fitPreview);
  if ("ResizeObserver" in window) {
    new ResizeObserver(fitPreview).observe(viewport);
  }

  updateReadout();
  fitPreview();
  injectTheme();
})();
