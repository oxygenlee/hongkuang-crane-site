/*
 * 宏矿标志提案 V3 — 矢量标志构建器
 * 母题：左右对称双支腿行车 + 横梁“南通宏矿” + 中央吊钩吊起地球。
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
    a: '宏矿红 · 对称门头',
    b: '远洋蓝 · 对称工程图',
    c: '黑钢金 · 对称重工徽章'
  };

  const TITLES = {
    a: {
      full: '宏矿标志 V3 方案 A「宏矿红 · 对称门头」完整版：朱砂红底上，左右对称双支腿行车，横梁写着“南通宏矿”，中央吊钩吊起深蓝地球。',
      mark: '宏矿标志 V3 方案 A 缩小版：朱砂红底上的骨白对称双支腿行车、中央吊点和深蓝地球。'
    },
    b: {
      full: '宏矿标志 V3 方案 B「远洋蓝 · 对称工程图」完整版：深海军蓝等宽线稿的对称双支腿行车，横梁写着“南通宏矿”，中央吊钩吊起亮蓝地球。',
      mark: '宏矿标志 V3 方案 B 缩小版：深海军蓝线稿的对称双支腿行车、中央吊点和亮蓝地球。'
    },
    c: {
      full: '宏矿标志 V3 方案 C「黑钢金 · 对称重工徽章」完整版：墨黑底上，骨白块面对称双支腿行车，横梁写着“南通宏矿”，金色吊钩吊起骨白地球。',
      mark: '宏矿标志 V3 方案 C 缩小版：墨黑底上的骨白对称双支腿行车、金色中央吊点和骨白地球。'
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
    return `<text x="320" y="159" text-anchor="middle" font-family="${TEXT_FONT}" font-size="52" font-weight="900" letter-spacing="6" fill="${fill}">南通宏矿</text>`;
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
      <path d="M64 ${startY} V58" stroke-width="${w.cable}"/>
      <path d="M64 58 V62 C64 67 58 69 55 65 C53.5 62.5 55 60 57.5 59.5" stroke-width="${w.hook}"/>
      <path d="M64 66 C57 68 51 73 48 79 M64 66 C71 68 77 73 80 79" stroke-width="${w.sling}"/>
      <circle cx="64" cy="66" r="2.2" stroke-width="${w.ring}"/>
    </g>`;
  }

  /* ---------- A 宏矿红 · 对称门头 ---------- */
  function buildFullA(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-a', id, TITLES.a.full)}
      <rect x="16" y="12" width="608" height="476" rx="28" fill="${C.red}"/>
      <g fill="${C.bone}">
        <rect x="132" y="88" width="18" height="104" rx="4"/>
        <rect x="490" y="88" width="18" height="104" rx="4"/>
        <rect x="296" y="74" width="48" height="26" rx="5"/>
        <rect x="64" y="426" width="192" height="20" rx="9"/>
        <rect x="384" y="426" width="192" height="20" rx="9"/>
        <rect x="150" y="100" width="340" height="80" rx="6"/>
      </g>
      <g fill="none" stroke="${C.bone}" stroke-linecap="butt" stroke-linejoin="miter">
        <path d="M142 190 L88 432 M172 190 L232 432 M498 190 L552 432 M468 190 L408 432" stroke-width="16"/>
        <path d="M114 320 H206 M526 320 H434" stroke-width="12"/>
      </g>
      ${beamText(C.red)}
      ${hookSet(C.bone, 180, { cable: 4.5, hook: 7, sling: 6, ring: 4 })}
      ${globe(320, 372, 70, { fill: C.deepBlue, land: C.bone, outline: 'none', outlineWidth: 0, grid: true, gridColor: C.bone, gridOpacity: 0.22, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
   </svg>`;
 }

 function buildMarkA(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-a', id, TITLES.a.mark)}
      <rect x="2" y="2" width="124" height="124" rx="28" fill="${C.red}"/>
      <g fill="${C.bone}">
        <rect x="54" y="21" width="20" height="10" rx="2"/>
        <rect x="18" y="30" width="92" height="24" rx="3"/>
        <rect x="6" y="101" width="34" height="7" rx="3"/>
        <rect x="88" y="101" width="34" height="7" rx="3"/>
      </g>
      <g fill="none" stroke="${C.bone}" stroke-linecap="butt">
        <path d="M24 54 L12 104 M40 54 L28 104 M104 54 L116 104 M88 54 L100 104" stroke-width="7"/>
      </g>
      ${markHook(C.bone, 54, { cable: 2.6, hook: 3.4, sling: 3.2, ring: 2 })}
      ${globe(64, 86, 17, { fill: C.deepBlue, land: C.bone, outline: 'none', outlineWidth: 0, grid: true, gridColor: C.bone, gridOpacity: 0.22, rotorClass: '', clipId: `${id}-clip` })}
    </svg>`;
  }

  /* ---------- B 远洋蓝 · 对称工程图 ---------- */
  function buildFullB(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-b', id, TITLES.b.full)}
      <g fill="none" stroke="${C.navy}" stroke-linecap="butt" stroke-linejoin="miter">
        <rect x="130" y="86" width="20" height="108" rx="3" stroke-width="8"/>
        <rect x="490" y="86" width="20" height="108" rx="3" stroke-width="8"/>
        <rect x="150" y="100" width="340" height="80" rx="2" stroke-width="8"/>
        <path d="M140 194 L88 432 M176 194 L232 432 M500 194 L552 432 M464 194 L408 432" stroke-width="10"/>
        <path d="M112 320 H206 M528 320 H434" stroke-width="6"/>
        <rect x="292" y="74" width="56" height="26" rx="4" stroke-width="7"/>
      </g>
      <g fill="${C.navy}">
        <rect x="66" y="428" width="190" height="10" rx="5"/>
        <rect x="384" y="428" width="190" height="10" rx="5"/>
      </g>
      ${beamText(C.navy)}
      ${hookSet(C.navy, 180, { cable: 3.5, hook: 6, sling: 5, ring: 3.5 })}
      ${globe(320, 372, 70, { fill: C.ocean, land: C.bone, outline: C.navy, outlineWidth: 5, grid: true, gridColor: C.bone, gridOpacity: 0.28, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
    </svg>`;
  }

  function buildMarkB(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-b', id, TITLES.b.mark)}
      <g fill="none" stroke="${C.navy}" stroke-linecap="butt" stroke-linejoin="miter">
        <rect x="18" y="30" width="92" height="24" rx="2" stroke-width="6"/>
        <rect x="54" y="20" width="20" height="10" rx="2" stroke-width="4.5"/>
        <path d="M24 54 L12 104 M40 54 L28 104 M104 54 L116 104 M88 54 L100 104" stroke-width="7"/>
      </g>
      <g fill="${C.navy}">
        <rect x="6" y="101" width="34" height="7" rx="3.5"/>
        <rect x="88" y="101" width="34" height="7" rx="3.5"/>
      </g>
      ${markHook(C.navy, 54, { cable: 2.4, hook: 3.2, sling: 3, ring: 2 })}
      ${globe(64, 86, 17, { fill: C.ocean, land: C.bone, outline: C.navy, outlineWidth: 3.5, grid: true, gridColor: C.bone, gridOpacity: 0.3, rotorClass: '', clipId: `${id}-clip` })}
    </svg>`;
  }

  /* ---------- C 黑钢金 · 对称重工徽章 ---------- */
  function buildFullC(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-c', id, TITLES.c.full)}
      <rect x="16" y="12" width="608" height="476" rx="26" fill="${C.steel}"/>
      <g fill="${C.bone}">
        <rect x="126" y="82" width="24" height="116" rx="4"/>
        <rect x="490" y="82" width="24" height="116" rx="4"/>
        <rect x="146" y="96" width="348" height="88" rx="4"/>
        <rect x="62" y="430" width="196" height="22" rx="8"/>
        <rect x="382" y="430" width="196" height="22" rx="8"/>
      </g>
      <g fill="none" stroke="${C.bone}" stroke-linecap="butt" stroke-linejoin="miter">
        <path d="M140 198 L84 434 M178 198 L236 434 M500 198 L556 434 M462 198 L404 434" stroke-width="20"/>
        <path d="M108 322 H212 M532 322 H428" stroke-width="14"/>
      </g>
      ${beamText(C.steel)}
      <g fill="${C.gold}">
        <rect x="292" y="70" width="56" height="26" rx="4"/>
        <rect x="306" y="58" width="28" height="12" rx="3"/>
      </g>
      ${hookSet(C.gold, 184, { cable: 5, hook: 8, sling: 6.5, ring: 4.5 })}
      ${globe(320, 372, 70, { fill: C.bone, land: C.steel, outline: C.gold, outlineWidth: 4, grid: true, gridColor: C.gold, gridOpacity: 0.45, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
   </svg>`;
 }

 function buildMarkC(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-c', id, TITLES.c.mark)}
      <rect x="2" y="2" width="124" height="124" rx="26" fill="${C.steel}"/>
      <g fill="${C.bone}">
        <rect x="18" y="30" width="92" height="26" rx="3"/>
        <rect x="6" y="101" width="34" height="8" rx="3"/>
        <rect x="88" y="101" width="34" height="8" rx="3"/>
      </g>
      <g fill="none" stroke="${C.bone}" stroke-linecap="butt">
        <path d="M24 56 L12 104 M40 56 L28 104 M104 56 L116 104 M88 56 L100 104" stroke-width="9"/>
      </g>
      <g fill="${C.gold}">
        <rect x="54" y="20" width="20" height="10" rx="2"/>
      </g>
      ${markHook(C.gold, 56, { cable: 2.6, hook: 3.4, sling: 3.2, ring: 2 })}
      ${globe(64, 86, 17, { fill: C.bone, land: C.steel, outline: C.gold, outlineWidth: 3, grid: true, gridColor: C.gold, gridOpacity: 0.45, rotorClass: '', clipId: `${id}-clip` })}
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
