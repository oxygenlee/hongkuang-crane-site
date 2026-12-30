(function () {
  "use strict";

  var PLACES = {
    slogan: {
      code: "落点 01",
      name: "口号组合",
      mood: "首推 · 品牌落款",
      size: "桌面 142px · 手机 98px",
      desc: "把完整版标志放到首屏文案末端、口号左边，组成“标志 + 口号”的品牌落款。右侧联系卡与标题顺序都不变；标志够醒目，但不抢电话。"
    },
    card: {
      code: "落点 02",
      name: "联系卡抬头",
      mood: "名片感 · 存在感强",
      size: "桌面 152px · 手机 126px",
      desc: "把完整版标志当成企业名片抬头，放进右侧“业务咨询”卡片顶部。与李经理和电话一起出现，注意力集中；代价是联系卡变高，首屏略增，手机端要下滑到联系卡才看到标志。"
    },
    headline: {
      code: "落点 03",
      name: "首屏主标",
      mood: "最醒目 · 海报感",
      size: "桌面 172px · 手机 132px",
      desc: "把标志放大到标题上方，像一张品牌海报的落款。品牌分量最足，但会把主标题、按钮和手机端首屏整体往下推，首屏明显变高。"
    },
    band: {
      code: "落点 04",
      name: "品牌展示带",
      mood: "专属舞台 · 改动最大",
      size: "桌面 176px · 手机 112px",
      desc: "新增一条骨白品牌带：完整版标志在左，口号与业务关键词在右。不抢首屏，给动效一个完整舞台，但页面会多一个章节，需要单独做中英文与各尺寸验收。"
    },
    footer: {
      code: "落点 05",
      name: "页脚原位",
      mood: "最稳妥 · 零首屏改动",
      size: "桌面 168px · 手机 150px",
      desc: "不新增位置，把现在页脚里的静态完整版换成会转的版本，大小保持原样。首屏零改动、风险最低，但访客要滑到底才看得到，存在感最弱。"
    }
  };

  var DESKTOP = { width: 1440, height: 1200 };
  var MOBILE = { width: 390, height: 844 };
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var runtime = window.HKPlacement;
  var state = { place: "slogan", device: "desktop", spinning: !reduce.matches, request: 0 };

  var frame = document.getElementById("site-preview");
  var viewport = document.getElementById("preview-viewport");
  var scaler = document.getElementById("preview-scaler");
  var path = document.getElementById("preview-path");
  var openLive = document.getElementById("open-live");
  var pauseBtn = document.getElementById("motion-pause");
  var pauseLabel = document.getElementById("motion-pause-label");
  var pauseGlyph = pauseBtn ? pauseBtn.querySelector(".glyph") : null;
  var codeEl = document.getElementById("place-code");
  var nameEl = document.getElementById("place-name");
  var moodEl = document.getElementById("place-mood");
  var sizeEl = document.getElementById("place-size");
  var descEl = document.getElementById("place-desc");
  var introLogo = document.getElementById("intro-logo");
  var optionButtons = Array.prototype.slice.call(document.querySelectorAll("[data-place]"));
  var deviceButtons = Array.prototype.slice.call(document.querySelectorAll("[data-device]"));

  if (!frame || !viewport || !scaler || !runtime) return;

  function fitPreview() {
    var style = window.getComputedStyle(viewport);
    var available = viewport.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    var target = state.device === "mobile" ? MOBILE : DESKTOP;
    var scale = Math.max(0.1, Math.min(1, available / target.width));
    scaler.style.width = Math.round(target.width * scale) + "px";
    scaler.style.height = Math.round(target.height * scale) + "px";
    frame.style.width = target.width + "px";
    frame.style.height = target.height + "px";
    frame.style.transform = "scale(" + scale + ")";
  }

  function updateButton() {
    if (!pauseBtn) return;
    pauseBtn.setAttribute("aria-pressed", String(!state.spinning));
    if (pauseGlyph) pauseGlyph.textContent = state.spinning ? "Ⅱ" : "▶";
    if (pauseLabel) pauseLabel.textContent = state.spinning ? "暂停旋转" : "继续旋转";
  }

  function syncSpecimen() {
    document.querySelectorAll(".motion-specimen .hk-full").forEach(function (svg) {
      svg.classList.toggle("is-spinning", state.spinning);
    });
  }

  function updateReadout() {
    var place = PLACES[state.place];
    if (path) path.textContent = "宏矿官网 / 中文首页 · " + place.name;
    if (openLive) openLive.href = "motion-live.html?place=" + state.place;
    if (codeEl) codeEl.textContent = place.code;
    if (nameEl) nameEl.textContent = place.name;
    if (moodEl) moodEl.textContent = place.mood;
    if (sizeEl) sizeEl.textContent = place.size;
    if (descEl) descEl.textContent = place.desc;
    optionButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-place") === state.place));
    });
  }

  function bindFrameEvents() {
    try {
      var doc = frame.contentDocument;
      if (!doc || doc.__hkMotionBound) return;
      doc.addEventListener("hk-motion-state", function (event) {
        state.spinning = !!(event.detail && event.detail.spinning);
        updateButton();
        syncSpecimen();
      });
      doc.__hkMotionBound = true;
    } catch (error) {
      /* 忽略跨文档访问错误（本地同源预览下不会发生） */
    }
  }

  function renderPlacement(place, shouldReveal) {
    if (!PLACES[place]) return;
    state.place = place;
    updateReadout();
    var request = ++state.request;
    runtime.apply(frame, place, state.spinning).then(function (ok) {
      if (!ok || request !== state.request) return;
      bindFrameEvents();
      if (shouldReveal) runtime.reveal(frame, place);
    }).catch(function (error) {
      if (window.console && console.error) console.error(error);
    });
  }

  function setDevice(device) {
    if (device !== "desktop" && device !== "mobile") return;
    state.device = device;
    viewport.setAttribute("data-device", device);
    deviceButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-device") === device));
    });
    fitPreview();
    window.setTimeout(function () {
      runtime.reveal(frame, state.place);
    }, 100);
  }

  optionButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      renderPlacement(button.getAttribute("data-place"), true);
    });
  });
  deviceButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setDevice(button.getAttribute("data-device"));
    });
  });
  if (pauseBtn) {
    pauseBtn.addEventListener("click", function () {
      state.spinning = !state.spinning;
      runtime.setSpinning(frame, state.spinning);
      updateButton();
      syncSpecimen();
    });
  }

  frame.addEventListener("load", function () {
    renderPlacement(state.place, true);
    fitPreview();
  });
  window.addEventListener("resize", fitPreview);
  if ("ResizeObserver" in window) {
    new ResizeObserver(fitPreview).observe(viewport);
  }
  if (typeof reduce.addEventListener === "function") {
    reduce.addEventListener("change", function (event) {
      state.spinning = !event.matches;
      runtime.setSpinning(frame, state.spinning);
      updateButton();
      syncSpecimen();
    });
  }

  updateButton();
  updateReadout();
  fitPreview();
  renderPlacement(state.place, true);
  if (introLogo) {
    runtime.getMarkup().then(function (markup) {
      var specimen = runtime.makeLogo(document, markup, false);
      specimen.classList.add("is-spinning");
      introLogo.appendChild(specimen);
      syncSpecimen();
    }).catch(function () {
      introLogo.textContent = "完整版标志";
    });
  }
})();
