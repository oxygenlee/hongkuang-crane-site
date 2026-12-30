/* 宏矿旋转完整版标志 · 落位注入运行时（供 motion.html / motion-live.html 使用） */
(function (root) {
  "use strict";

  var cssHref = new URL("motion-place.css?v=20261230", root.location.href).href;
  var svgHref = new URL("../assets/brand/hongkuang-logo-a-full.svg?v=20261230", root.location.href).href;
  var markupPromise = null;

  function getMarkup() {
    if (!markupPromise) {
      markupPromise = fetch(svgHref)
        .then(function (response) {
          if (!response.ok) throw new Error("Logo SVG request failed: " + response.status);
          return response.text();
        })
        .then(function (text) {
          var start = text.indexOf("<svg");
          var end = text.lastIndexOf("</svg>");
          if (start < 0 || end < start) throw new Error("Logo SVG markup not found");
          return text.slice(start, end + 6);
        });
    }
    return markupPromise;
  }

  function closeIcon() {
    return '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="3" height="9" rx=".6" fill="currentColor"/><rect x="7" y="1.5" width="3" height="9" rx=".6" fill="currentColor"/></svg>';
  }

  function playIcon() {
    return '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 1.4 10.4 6 3 10.6Z" fill="currentColor"/></svg>';
  }

  function updateButton(button, spinning) {
    if (!button) return;
    button.innerHTML = spinning ? closeIcon() : playIcon();
    button.setAttribute("aria-pressed", String(!spinning));
    button.setAttribute("aria-label", spinning ? "暂停标志地球旋转" : "继续标志地球旋转");
    button.title = spinning ? "暂停旋转" : "继续旋转";
  }

  function setSpinningInDoc(doc, spinning) {
    if (!doc) return;
    doc.querySelectorAll(".motion-logo .hk-full").forEach(function (svg) {
      svg.classList.toggle("is-spinning", !!spinning);
    });
    doc.querySelectorAll(".motion-logo .motion-toggle").forEach(function (button) {
      updateButton(button, !!spinning);
    });
  }

  function makeLogo(doc, markup, withButton) {
    var wrap = doc.createElement("div");
    wrap.className = "motion-logo";
    wrap.setAttribute("data-motion-injected", "");
    var art = doc.createElement("div");
    art.className = "motion-logo-art";
    art.innerHTML = markup;
    wrap.appendChild(art);
    if (withButton !== false) {
      var button = doc.createElement("button");
      button.type = "button";
      button.className = "motion-toggle";
      button.innerHTML = closeIcon();
      button.title = "暂停旋转";
      button.setAttribute("aria-label", "暂停标志地球旋转");
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", function () {
        var svg = art.querySelector("svg");
        if (!svg) return;
        var next = !svg.classList.contains("is-spinning");
        setSpinningInDoc(doc, next);
        doc.dispatchEvent(new CustomEvent("hk-motion-state", { detail: { spinning: next } }));
      });
      wrap.appendChild(button);
    }
    return wrap;
  }

  function reset(doc) {
    if (!doc) return;
    doc.querySelectorAll(".motion-band").forEach(function (node) {
      node.remove();
    });
    doc.querySelectorAll(".motion-lockup").forEach(function (lock) {
      var slogan = lock.querySelector(".hero-slogan");
      if (slogan && lock.parentNode) lock.parentNode.insertBefore(slogan, lock);
      lock.remove();
    });
    doc.querySelectorAll("[data-motion-injected]").forEach(function (node) {
      node.remove();
    });
    doc.querySelectorAll(".footer-logo > img").forEach(function (image) {
      image.style.display = "";
    });
  }

  function reveal(frame, place) {
    var win;
    var doc;
    try {
      win = frame.contentWindow;
      doc = frame.contentDocument;
    } catch (error) {
      return;
    }
    if (!win || !doc) return;
    var target = null;
    if (place === "band") target = doc.querySelector(".motion-band");
    if (place === "footer") target = doc.querySelector(".site-footer");
    if (place === "card" && win.innerWidth <= 720) target = doc.querySelector(".hero-contact");
    var top = 0;
    if (target) {
      var offset = win.innerWidth <= 720 ? 84 : 98;
      top = target.getBoundingClientRect().top + win.pageYOffset - offset;
    }
    var root = doc.documentElement;
    var previousBehavior = root.style.getPropertyValue("scroll-behavior");
    var previousPriority = root.style.getPropertyPriority("scroll-behavior");
    root.style.setProperty("scroll-behavior", "auto", "important");
    try {
      win.scrollTo({ top: Math.max(0, top), left: 0, behavior: "instant" });
    } catch (error) {
      win.scrollTo(0, Math.max(0, top));
    }
    if (previousBehavior) {
      root.style.setProperty("scroll-behavior", previousBehavior, previousPriority);
    } else {
      root.style.removeProperty("scroll-behavior");
    }
  }

  function apply(frame, place, spinning) {
    return getMarkup().then(function (markup) {
      var doc = frame.contentDocument;
      if (!doc || !doc.documentElement || !doc.body) return false;
      reset(doc);
      if (!doc.getElementById("hk-motion-style")) {
        var link = doc.createElement("link");
        link.id = "hk-motion-style";
        link.rel = "stylesheet";
        link.href = cssHref;
        doc.head.appendChild(link);
      }
      var isEn = doc.documentElement.lang === "en";

      if (place === "slogan") {
        var slogan = doc.querySelector(".hero-slogan");
        if (slogan) {
          var lock = doc.createElement("div");
          lock.className = "motion-lockup";
          lock.setAttribute("data-motion-injected", "");
          slogan.parentNode.insertBefore(lock, slogan);
          lock.appendChild(makeLogo(doc, markup));
          lock.appendChild(slogan);
        }
      } else if (place === "card") {
        var card = doc.querySelector(".hero-contact");
        if (card) {
          var cardLogo = makeLogo(doc, markup);
          cardLogo.classList.add("motion-card-logo");
          card.insertBefore(cardLogo, card.firstChild);
        }
      } else if (place === "headline") {
        var copy = doc.querySelector(".hero-copy");
        if (copy) {
          var headlineLogo = makeLogo(doc, markup);
          headlineLogo.classList.add("motion-headline-logo");
          copy.insertBefore(headlineLogo, copy.firstChild);
        }
      } else if (place === "band") {
        var contact = doc.querySelector(".contact-section");
        if (contact) {
          var band = doc.createElement("section");
          band.className = "motion-band";
          band.setAttribute("data-motion-injected", "");
          band.setAttribute("aria-label", isEn ? "Hongkuang brand" : "宏矿品牌");
          var inner = doc.createElement("div");
          inner.className = "container motion-band-inner";
          inner.appendChild(makeLogo(doc, markup));
          var bandCopy = doc.createElement("div");
          bandCopy.className = "motion-band-copy";
          bandCopy.innerHTML = isEn
            ? '<p class="eyebrow"><span></span> HONGKUANG</p><h2>Lifting the world with ease</h2><p>Cranes · Marine Equipment · Components · Industrial Supplies</p>'
            : '<p class="eyebrow"><span></span> 宏矿品牌</p><h2>南通宏矿，让世界轻松</h2><p>起重设备 · 船舶配套 · 机电配件 · 工业用品</p>';
          inner.appendChild(bandCopy);
          band.appendChild(inner);
          contact.parentNode.insertBefore(band, contact);
        }
      } else if (place === "footer") {
        var box = doc.querySelector(".footer-logo");
        if (box) {
          var oldImage = box.querySelector("img");
          if (oldImage) oldImage.style.display = "none";
          box.appendChild(makeLogo(doc, markup));
        }
      }
      setSpinningInDoc(doc, spinning);
      return true;
    });
  }

  root.HKPlacement = {
    getMarkup: getMarkup,
    makeLogo: makeLogo,
    setSpinning: function (frame, spinning) {
      var doc;
      try {
        doc = frame.contentDocument;
      } catch (error) {
        return;
      }
      setSpinningInDoc(doc, spinning);
    },
    apply: apply,
    reveal: reveal,
    reset: function (frame) {
      try {
        reset(frame.contentDocument);
      } catch (error) {
        /* 页面尚未加载完成时忽略 */
      }
    }
  };
})(window);
