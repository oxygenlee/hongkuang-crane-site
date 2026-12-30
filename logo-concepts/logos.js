/*
 * 宏矿标志提案 V3.1 — 矢量标志构建器
 * 母题：左右对称的 H 形双立柱行车 + 横梁“南通宏矿” + 中央吊钩吊起地球。
 * 两根立柱上下延伸、横梁作 H 的中间横笔；不使用三角形或斜撑支架。
 * 纯色平涂，无渐变、无投影；提案阶段横梁文字使用系统中文字体栈，选定后再转曲。
 */
(function (root) {
  'use strict';

  const C = {
    red: '#A62B20',
    bone: '#F3EFE6',
    ink: '#171B1F',
    deepBlue: '#173A56',
    navy: '#123A5C',
    ocean: '#2C7FB0',
    steel: '#10171D',
    gold: '#C9A45C'
  };

  const SCHEMES = ['a', 'b', 'c'];

  const NAMES = {
    a: '宏矿红 · H 形门头',
    b: '远洋蓝 · H 形工程图',
    c: '黑钢金 · H 形重工徽章'
  };

  const TITLES = {
    a: {
      full: '宏矿标志 V3.1 方案 A「宏矿红 · H 形门头」完整版：朱砂红底上，左右立柱与横梁构成 H 形对称行车，横梁写着“南通宏矿”，中央吊钩吊起深蓝地球。',
      mark: '宏矿标志 V3.1 方案 A 缩小版：朱砂红底上的骨白 H 形立柱行车、中央吊点和深蓝地球。'
    },
    b: {
      full: '宏矿标志 V3.1 方案 B「远洋蓝 · H 形工程图」完整版：深海军蓝等宽线稿的 H 形立柱行车，横梁写着“南通宏矿”，中央吊钩吊起亮蓝地球。',
      mark: '宏矿标志 V3.1 方案 B 缩小版：深海军蓝线稿的 H 形立柱行车、中央吊点和亮蓝地球。'
    },
    c: {
      full: '宏矿标志 V3.1 方案 C「黑钢金 · H 形重工徽章」完整版：墨黑底上，骨白块面 H 形立柱行车，横梁写着“南通宏矿”，金色吊钩吊起骨白地球。',
      mark: '宏矿标志 V3.1 方案 C 缩小版：墨黑底上的骨白 H 形立柱行车、金色中央吊点和骨白地球。'
    }
  };

  const TEXT_FONT = 'Noto Sans SC, Microsoft YaHei, PingFang SC, Source Han Sans SC, sans-serif';

 /* 地球板块：一个 140×140 的横向重复单元，旋转时无缝循环。 */
 const LAND = [
    'M-60-28 L-52-42 L-36-48 L-22-44 L-10-48 L-2-40 L-10-32 L-20-30 L-18-22 L-28-14 L-38-20 L-48-16 L-56-22 Z',
    'M-34-56 L-22-60 L-16-52 L-24-46 L-34-50 Z',
    'M-28-4 L-14-8 L-6 2 L-10 16 L-16 30 L-22 46 L-30 38 L-28 24 L-34 12 Z',
    'M4-44 L16-48 L28-42 L26-32 L16-28 L8-34 Z',
    'M8-22 L22-26 L34-18 L38-4 L32 10 L28 26 L20 40 L12 46 L6 36 L10 22 L2 12 L6-2 L0-12 Z',
    'M30-48 L48-52 L64-44 L66-32 L58-24 L48-22 L40-16 L32-22 L34-32 L26-38 Z',
    'M44 2 L54 0 L58 8 L50 12 L42 8 Z',
    'M58 14 L64 12 L66 18 L60 22 Z',
    'M36 26 L48 22 L58 28 L56 40 L46 44 L36 38 Z'
 ].map((d) => `<path d="${d}"/>`).join('');

  let uid = 0;

  function svgOpen(viewBox, className, id, title) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${className ? ` class="${className}"` : ''} role="img" aria-labelledby="${id}-title"><title id="${id}-title">${title}</title>`;
  }

  function globe(cx, cy, r, o) {
    const tile = (offset) => `<g transform="translate(${offset} 0)">${LAND}</g>`;
    const grid = o.grid
      ? `<g fill="none" stroke="${o.gridColor}" stroke-width="1.4" opacity="${o.gridOpacity}"><path d="M-66-42 Q0-28 66-42"/><path d="M-70-14 Q0 0 70-14"/><path d="M-66 42 Q0 56 66 42"/></g>`
      : '';
    const outline = o.outline && o.outline !== 'none'
      ? `<circle r="70" fill="none" stroke="${o.outline}" stroke-width="${o.outlineWidth}"/>`
      : '';
    return `<g transform="translate(${cx} ${cy}) scale(${(r / 70).toFixed(4)})">
      <defs><clipPath id="${o.clipId}"><circle r="70"/></clipPath></defs>
      <circle r="70" fill="${o.fill}"/>
      <g clip-path="url(#${o.clipId})">
        <g${o.rotorClass ? ` class="${o.rotorClass}"` : ''} fill="${o.land}">${tile(-140)}${tile(0)}${tile(140)}</g>
        ${grid}
      </g>
      ${outline}
    </g>`;
  }

  function beamText(fill) {
    return `<text x="320" y="169" text-anchor="middle" font-family="${TEXT_FONT}" font-size="52" font-weight="900" letter-spacing="6" fill="${fill}">南通宏矿</text>`;
  }

  function hookSet(color, startY, w) {
    return `<g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M320 ${startY} V250" stroke-width="${w.cable}"/>
      <path d="M320 250 V264 C320 278 306 286 294 278 C286 272 287 260 297 256" stroke-width="${w.hook}"/>
      <path d="M320 282 C290 292 268 316 258 350 M320 282 C350 292 372 316 382 350" stroke-width="${w.sling}"/>
      <circle cx="320" cy="282" r="5.5" stroke-width="${w.ring}"/>
    </g>`;
  }

  function markHook(color, startY, w) {
    return `<g fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M64 ${startY} V67" stroke-width="${w.cable}"/>
      <path d="M64 67 V69 C64 73 59 74.5 57 72.5 C55.5 70.5 56.5 68.5 59.5 68" stroke-width="${w.hook}"/>
      <path d="M64 72.5 C58 75 53 80 50 85 M64 72.5 C70 75 75 80 78 85" stroke-width="${w.sling}"/>
      <circle cx="64" cy="72.5" r="2.2" stroke-width="${w.ring}"/>
    </g>`;
  }

  /* ---------- A 宏矿红 · H 形门头 ---------- */
  function buildFullA(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-a', id, TITLES.a.full)}
      <rect x="16" y="12" width="608" height="476" rx="28" fill="${C.red}"/>
      <g fill="${C.bone}">
        <rect x="122" y="78" width="28" height="360" rx="4"/>
        <rect x="490" y="78" width="28" height="360" rx="4"/>
        <rect x="292" y="64" width="56" height="26" rx="5"/>
        <rect x="72" y="428" width="128" height="20" rx="9"/>
        <rect x="440" y="428" width="128" height="20" rx="9"/>
        <rect x="150" y="112" width="340" height="76" rx="6"/>
      </g>
      ${beamText(C.red)}
      ${hookSet(C.bone, 188, { cable: 4.5, hook: 7, sling: 6, ring: 4 })}
      ${globe(320, 372, 70, { fill: C.deepBlue, land: C.bone, outline: 'none', outlineWidth: 0, grid: true, gridColor: C.bone, gridOpacity: 0.22, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
   </svg>`;
 }

 function buildMarkA(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-a', id, TITLES.a.mark)}
      <rect x="2" y="2" width="124" height="124" rx="28" fill="${C.red}"/>
      <g fill="${C.bone}">
        <rect x="18" y="16" width="16" height="90" rx="3"/>
        <rect x="94" y="16" width="16" height="90" rx="3"/>
        <rect x="54" y="13" width="20" height="9" rx="2"/>
        <rect x="8" y="101" width="36" height="7" rx="3.5"/>
        <rect x="84" y="101" width="36" height="7" rx="3.5"/>
        <rect x="18" y="38" width="92" height="22" rx="3"/>
      </g>
      ${markHook(C.bone, 60, { cable: 2.6, hook: 3.4, sling: 3.2, ring: 2 })}
      ${globe(64, 90, 15, { fill: C.deepBlue, land: C.bone, outline: 'none', outlineWidth: 0, grid: true, gridColor: C.bone, gridOpacity: 0.22, rotorClass: '', clipId: `${id}-clip` })}
    </svg>`;
  }

  /* ---------- B 远洋蓝 · H 形工程图 ---------- */
  function buildFullB(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-b', id, TITLES.b.full)}
      <g fill="none" stroke="${C.navy}" stroke-linecap="butt" stroke-linejoin="miter">
        <rect x="126" y="78" width="20" height="360" rx="3" stroke-width="8"/>
        <rect x="494" y="78" width="20" height="360" rx="3" stroke-width="8"/>
        <rect x="146" y="112" width="348" height="76" rx="2" stroke-width="8"/>
        <rect x="292" y="64" width="56" height="26" rx="4" stroke-width="7"/>
      </g>
      <g fill="${C.navy}">
        <rect x="68" y="430" width="136" height="10" rx="5"/>
        <rect x="436" y="430" width="136" height="10" rx="5"/>
      </g>
      ${beamText(C.navy)}
      ${hookSet(C.navy, 188, { cable: 3.5, hook: 6, sling: 5, ring: 3.5 })}
      ${globe(320, 372, 70, { fill: C.ocean, land: C.bone, outline: C.navy, outlineWidth: 5, grid: true, gridColor: C.bone, gridOpacity: 0.28, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
    </svg>`;
  }

  function buildMarkB(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-b', id, TITLES.b.mark)}
      <g fill="none" stroke="${C.navy}" stroke-linecap="butt" stroke-linejoin="miter">
        <rect x="18" y="16" width="16" height="90" rx="3" stroke-width="7"/>
        <rect x="94" y="16" width="16" height="90" rx="3" stroke-width="7"/>
        <rect x="18" y="38" width="92" height="22" rx="2" stroke-width="7"/>
        <rect x="54" y="13" width="20" height="9" rx="2" stroke-width="4.5"/>
      </g>
      <g fill="${C.navy}">
        <rect x="8" y="101" width="36" height="7" rx="3.5"/>
        <rect x="84" y="101" width="36" height="7" rx="3.5"/>
      </g>
      ${markHook(C.navy, 60, { cable: 2.4, hook: 3.2, sling: 3, ring: 2 })}
      ${globe(64, 90, 15, { fill: C.ocean, land: C.bone, outline: C.navy, outlineWidth: 3.5, grid: true, gridColor: C.bone, gridOpacity: 0.3, rotorClass: '', clipId: `${id}-clip` })}
    </svg>`;
  }

  /* ---------- C 黑钢金 · H 形重工徽章 ---------- */
  function buildFullC(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-c', id, TITLES.c.full)}
      <rect x="16" y="12" width="608" height="476" rx="26" fill="${C.steel}"/>
      <g fill="${C.bone}">
        <rect x="122" y="74" width="28" height="362" rx="4"/>
        <rect x="490" y="74" width="28" height="362" rx="4"/>
        <rect x="150" y="108" width="340" height="80" rx="4"/>
        <rect x="72" y="428" width="128" height="22" rx="8"/>
        <rect x="440" y="428" width="128" height="22" rx="8"/>
      </g>
      ${beamText(C.steel)}
      <g fill="${C.gold}">
        <rect x="292" y="70" width="56" height="26" rx="4"/>
        <rect x="306" y="58" width="28" height="12" rx="3"/>
      </g>
      ${hookSet(C.gold, 188, { cable: 5, hook: 8, sling: 6.5, ring: 4.5 })}
      ${globe(320, 372, 70, { fill: C.bone, land: C.steel, outline: C.gold, outlineWidth: 4, grid: true, gridColor: C.gold, gridOpacity: 0.45, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
   </svg>`;
 }

 function buildMarkC(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-c', id, TITLES.c.mark)}
      <rect x="2" y="2" width="124" height="124" rx="26" fill="${C.steel}"/>
      <g fill="${C.bone}">
        <rect x="18" y="16" width="16" height="90" rx="3"/>
        <rect x="94" y="16" width="16" height="90" rx="3"/>
        <rect x="18" y="38" width="92" height="22" rx="3"/>
        <rect x="8" y="101" width="36" height="8" rx="3.5"/>
        <rect x="84" y="101" width="36" height="8" rx="3.5"/>
      </g>
      <g fill="${C.gold}">
        <rect x="54" y="13" width="20" height="8" rx="2"/>
      </g>
      ${markHook(C.gold, 60, { cable: 2.6, hook: 3.4, sling: 3.2, ring: 2 })}
      ${globe(64, 90, 15, { fill: C.bone, land: C.steel, outline: C.gold, outlineWidth: 3, grid: true, gridColor: C.gold, gridOpacity: 0.45, rotorClass: '', clipId: `${id}-clip` })}
    </svg>`;
  }

  function buildFull(scheme) {
    const s = SCHEMES.indexOf(scheme) >= 0 ? scheme : 'a';
    const id = `hk-${s}-${++uid}`;
    if (s === 'a') return buildFullA(id);
    if (s === 'b') return buildFullB(id);
    return buildFullC(id);
  }

  function buildMark(scheme) {
    const s = SCHEMES.indexOf(scheme) >= 0 ? scheme : 'a';
    const id = `hk-mark-${s}-${++uid}`;
    if (s === 'a') return buildMarkA(id);
    if (s === 'b') return buildMarkB(id);
    return buildMarkC(id);
  }

  const api = {
    colors: C,
    schemes: SCHEMES,
    names: NAMES,
    buildFull: buildFull,
    buildMark: buildMark
  };

  root.HKLogo = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;

  /* ---------- 页面交互 ---------- */
  function initPage() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    document.querySelectorAll('[data-index-mark]').forEach((node) => {
      node.innerHTML = buildMark(node.dataset.indexMark);
    });

    document.querySelectorAll('[data-scheme]').forEach((section) => {
      const scheme = section.dataset.scheme;
      const fullMount = section.querySelector('[data-full-logo]');
      const markMounts = section.querySelectorAll('[data-mark-logo]');
      const motionButton = section.querySelector('[data-motion]');
      const motionStatus = section.querySelector('[data-motion-status]');

      if (fullMount) fullMount.innerHTML = buildFull(scheme);
      markMounts.forEach((node) => { node.innerHTML = buildMark(scheme); });

      const svg = fullMount ? fullMount.querySelector('svg') : null;
      let spinning = !reduce.matches;

      const render = () => {
        if (svg) svg.classList.toggle('is-spinning', spinning);
        if (motionButton) {
          motionButton.setAttribute('aria-pressed', String(!spinning));
          motionButton.textContent = spinning ? '暂停旋转' : '继续旋转';
        }
        if (motionStatus) motionStatus.textContent = spinning ? '旋转中' : '已暂停';
      };

      if (motionButton) {
        motionButton.addEventListener('click', () => {
          spinning = !spinning;
          render();
        });
      }

      if (typeof reduce.addEventListener === 'function') {
        reduce.addEventListener('change', (event) => {
          spinning = !event.matches;
          render();
        });
      }

      render();
    });

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-download]');
      if (!trigger) return;

      const parts = trigger.dataset.download.split('-');
      const scheme = parts[0];
      const type = parts[1];
      const source = type === 'full' ? buildFull(scheme) : buildMark(scheme);
      const blob = new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${source}`], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `hongkuang-v3-${scheme}-${type}.svg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initPage);
    } else {
      initPage();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
