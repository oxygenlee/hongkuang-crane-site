/*
 * 宏矿标志提案 V3.5 — 矢量标志构建器
 * 母题：从真实门式/桥式起重机构架抽象出的 H 形行车——
 * 一体式切角立柱与端梁、端部收分的鱼腹箱梁、阶梯卷扬小车、无轮心的半圆轮靴、
 * 双股起升绳、切角滑轮吊钩组；横梁写“南通宏矿”，中央吊起地球。
 * 不使用三角形或斜撑支架；不使用圆点铆钉、轮心与圆角药丸块。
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

  const SCHEMES = ['a', 'b', 'c', 'd', 'e'];

  const NAMES = {
    a: '宏矿红 · H 形门头',
    b: '远洋蓝 · H 形工程图',
    c: '黑钢金 · H 形重工徽章',
    d: '朱砂红 · 纸上线稿',
    e: '朱砂红 · 红底骨线'
  };

  const TITLES = {
    a: {
      full: '宏矿标志 V3.5 方案 A「宏矿红 · H 形门头」完整版：朱砂红底上，一体式切角 H 形立柱与端梁托住端部收分的鱼腹箱梁，阶梯卷扬小车以三道窄槽示意卷筒，端梁下是无轮心的半圆轮靴；双股钢丝绳经切角滑轮吊钩组与吊钩托起深蓝地球，横梁写着“南通宏矿”。',
      mark: '宏矿标志 V3.5 方案 A 缩小版：朱砂红底上的骨白切角 H 形门架、阶梯小车、端部收分箱梁、半圆轮靴与双绳吊钩组，中央是深蓝地球。'
    },
    b: {
      full: '宏矿标志 V3.5 方案 B「远洋蓝 · H 形工程图」完整版：深海军蓝工程线稿以切角轮廓绘出一体式 H 形立柱与端梁、鱼腹箱梁、阶梯卷扬小车、半圆轮靴、双股起升绳、切角滑轮吊钩组与亮蓝地球，横梁写着“南通宏矿”。',
      mark: '宏矿标志 V3.5 方案 B 缩小版：深海军蓝线稿的切角 H 形门架、阶梯小车、半圆轮靴、双绳吊钩组与亮蓝地球。'
    },
    c: {
      full: '宏矿标志 V3.5 方案 C「黑钢金 · H 形重工徽章」完整版：墨黑底上，骨白一体式切角 H 形立柱与端梁、收分箱梁和半圆轮靴托起金色阶梯卷扬小车，金色双股绳经切角滑轮吊钩组扣起骨白地球，横梁写着“南通宏矿”。',
      mark: '宏矿标志 V3.5 方案 C 缩小版：墨黑底上的骨白切角 H 形门架、半圆轮靴与地球，金色阶梯小车、双绳与吊钩组。'
    },
    d: {
      full: '宏矿标志 V3.5 方案 D「朱砂红 · 纸上线稿」完整版：骨白纸面上以朱砂红 45° 切角描线绘出一体式 H 形立柱端梁、鱼腹收分箱梁、阶梯卷扬小车、无轮心半圆轮靴、双股起升绳、切角滑轮吊钩组与吊钩，中央是深蓝地球，横梁红线写着“南通宏矿”。',
      mark: '宏矿标志 V3.5 方案 D 缩小版：纸面朱砂红线稿的切角 H 形门架、阶梯小车、半圆轮靴、双绳吊钩组与深蓝地球。'
    },
    e: {
      full: '宏矿标志 V3.5 方案 E「朱砂红 · 红底骨线」完整版：朱砂红圆角底上以骨白 45° 切角线刻出一体式 H 形立柱端梁、鱼腹收分箱梁、阶梯卷扬小车、无轮心半圆轮靴、双股起升绳与切角滑轮吊钩组，深蓝地球配骨白轮廓，横梁骨白写着“南通宏矿”。',
      mark: '宏矿标志 V3.5 方案 E 缩小版：朱砂红底上的骨白线刻切角 H 形门架、阶梯小车、半圆轮靴、双绳吊钩组与深蓝地球。'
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
    return `<text x="320" y="184" text-anchor="middle" font-family="${TEXT_FONT}" font-size="48" font-weight="900" letter-spacing="6" fill="${fill}">南通宏矿</text>`;
  }

  /* ---------- 共用几何：切角钢板语汇 ----------
   * 左右两侧都由左侧轮廓镜像（translate(640/128 0) scale(-1 1)），保证完全对称。
   * 立柱、顶部牛腿与端梁是一个连续路径；箱梁端部收分形成鱼腹轮廓；
   * 走行轮只留下半圆轮靴，不再画圆点轮心；小车为阶梯式卷扬箱体，窄槽代替肋条圆点。
   */
  const GIRDER_FULL = 'M157 118 H483 L491 126 V192 C440 206 394 219 320 219 C246 219 200 206 149 192 V126 L157 118 Z';
  const GROOVE_TOP_FULL = 'M160 129 H480';
  const GROOVE_BOTTOM_FULL = 'M160 184 C210 197 260 205 320 205 C380 205 430 197 480 184';
  const SIDE_FULL = 'M107 84 H157 L163 90 V108 H149 V400 H202 V426 H72 L62 416 V408 L72 400 H115 V108 H101 V90 Z';
  const WHEELS_FULL = 'M91 432 A15 15 0 0 0 121 432 Z M143 432 A15 15 0 0 0 173 432 Z';
  const TROLLEY_FULL = 'M276 118 V112 L286 106 H300 V90 L308 80 H332 L340 90 V106 H354 L364 112 V118 Z';
  const SLOTS_FULL = 'M311 93 V103 M320 93 V103 M329 93 V103';
  const BLOCK_FULL = 'M300 262 H340 V282 L329 296 H311 L300 282 Z';
  const MIRROR_FULL = 'translate(640 0) scale(-1 1)';
  /* 实心版的留白分隔线：梁顶、梁端与柱脚用背景色切开，避免构件边界糊成一块。 */
  const KEY_TOP_FULL = 'M149 118 H491';
  const KEY_ENDS_FULL = 'M149 118 V192 M491 118 V192';
  const KEY_FEET_FULL = 'M115 400 H149 M491 400 H525';

  const GIRDER_MARK = 'M37 37 H91 L94 40 V56 L91 59 H37 L34 56 V40 Z';
  const GROOVE_MARK = 'M40 41 H88 M40 55 H88';
  const SIDE_MARK = 'M15 14 H37 L39 16 V20 H34 V94 H44 V102 H8 L6 100 V96 L8 94 H18 V20 H13 V16 Z';
  const WHEELS_MARK = 'M10 104 A6 6 0 0 0 22 104 Z M30 104 A6 6 0 0 0 42 104 Z';
  const TROLLEY_MARK = 'M48 38 V33 L52 29 H58 V22 L61 19 H67 L70 22 V29 H76 L80 33 V38 Z';
  const SLOTS_MARK = 'M61 22 V28 M64 22 V28 M67 22 V28';
  const BLOCK_MARK = 'M54 65 H74 V70 L69.5 75 H58.5 L54 70 Z';
  const MIRROR_MARK = 'translate(128 0) scale(-1 1)';
  const KEY_TOP_MARK = 'M34 37.6 H94';
  const KEY_ENDS_MARK = 'M34 37.6 V59 M94 37.6 V59';
  const KEY_FEET_MARK = 'M18 94 H34 M94 94 H110';

  /* 双股起升绳 → 切角滑轮吊钩组 → 吊钩与吊索；抽象自门式行车起升机构。 */
  function fullLifting(o) {
    const outline = o.blockStroke ? ` stroke="${o.ink}" stroke-width="${o.blockStroke}" stroke-linejoin="miter"` : '';
    return `<g fill="none" stroke="${o.ink}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M309 222 V262 M331 222 V262" stroke-width="${o.cable}"/>
      <path d="${BLOCK_FULL}" fill="${o.blockFill}"${outline}/>
      <path d="M320 296 V301 C320 315 309 324 297 318 C287 313 287 301 299 296" stroke-width="${o.hook}"/>
      <path d="M320 317 C296 324 278 342 264 362 M320 317 C344 324 362 342 376 362" stroke-width="${o.sling}"/>
    </g>`;
  }

  function markLifting(o) {
    const outline = o.blockStroke ? ` stroke="${o.ink}" stroke-width="${o.blockStroke}" stroke-linejoin="miter"` : '';
    return `<g fill="none" stroke="${o.ink}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M60.8 59 V65 M67.2 59 V65" stroke-width="${o.cable}"/>
      <path d="${BLOCK_MARK}" fill="${o.blockFill}"${outline}/>
      <path d="M64 75 V76.5 C64 80.5 59 82 57 80 C55.5 78.2 56.8 76.8 59.2 76.3" stroke-width="${o.hook}"/>
      <path d="M64 80 C59 82 55.5 85 53 89 M64 80 C69 82 72.5 85 75 89" stroke-width="${o.sling}"/>
    </g>`;
  }

  /* ---------- A 宏矿红 · H 形门头 ---------- */
  function buildFullA(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-a', id, TITLES.a.full)}
      <rect x="16" y="12" width="608" height="476" rx="28" fill="${C.red}"/>
      <g fill="${C.bone}">
        <path d="${SIDE_FULL}"/>
        <g transform="${MIRROR_FULL}"><path d="${SIDE_FULL}"/></g>
        <path d="${WHEELS_FULL}"/>
        <g transform="${MIRROR_FULL}"><path d="${WHEELS_FULL}"/></g>
        <path d="${GIRDER_FULL}"/>
      </g>
      <path d="${TROLLEY_FULL}" fill="${C.bone}"/>
      <g fill="none" stroke="${C.red}" stroke-linecap="butt">
        <path d="${GROOVE_TOP_FULL}" stroke-width="3"/>
        <path d="${GROOVE_BOTTOM_FULL}" stroke-width="3"/>
        <path d="${SLOTS_FULL}" stroke-width="3.2"/>
        <path d="${KEY_TOP_FULL}" stroke-width="4"/>
        <path d="${KEY_ENDS_FULL}" stroke-width="4"/>
        <path d="${KEY_FEET_FULL}" stroke-width="4"/>
      </g>
      ${beamText(C.red)}
      ${globe(320, 386, 62, { fill: C.deepBlue, land: C.bone, outline: 'none', outlineWidth: 0, grid: true, gridColor: C.bone, gridOpacity: 0.22, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
      ${fullLifting({ ink: C.bone, blockFill: C.bone, cable: 3.8, hook: 8, sling: 6 })}
    </svg>`;
  }

  function buildMarkA(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-a', id, TITLES.a.mark)}
      <rect x="2" y="2" width="124" height="124" rx="28" fill="${C.red}"/>
      <g fill="${C.bone}">
        <path d="${SIDE_MARK}"/>
        <g transform="${MIRROR_MARK}"><path d="${SIDE_MARK}"/></g>
        <path d="${WHEELS_MARK}"/>
        <g transform="${MIRROR_MARK}"><path d="${WHEELS_MARK}"/></g>
        <path d="${GIRDER_MARK}"/>
        <path d="${TROLLEY_MARK}"/>
      </g>
      <g fill="none" stroke="${C.red}" stroke-linecap="butt">
        <path d="${GROOVE_MARK}" stroke-width="1.7"/>
        <path d="${SLOTS_MARK}" stroke-width="1.5"/>
        <path d="${KEY_TOP_MARK}" stroke-width="1.7"/>
        <path d="${KEY_ENDS_MARK}" stroke-width="1.7"/>
        <path d="${KEY_FEET_MARK}" stroke-width="1.7"/>
      </g>
      ${globe(64, 94, 13, { fill: C.deepBlue, land: C.bone, outline: 'none', outlineWidth: 0, grid: true, gridColor: C.bone, gridOpacity: 0.22, rotorClass: '', clipId: `${id}-clip` })}
      ${markLifting({ ink: C.bone, blockFill: C.bone, cable: 2.2, hook: 3.2, sling: 2.7 })}
    </svg>`;
  }

  /* ---------- 描边绘制模式：B 海军蓝 / D 纸面朱砂红线 / E 红底骨线 ---------- */
  const OUTLINE = {
    b: {
      chip: '', face: C.bone, line: C.navy,
      globe: { fill: C.ocean, land: C.bone, outline: C.navy, outlineWidth: 5, grid: true, gridColor: C.bone, gridOpacity: 0.28 },
      lift: { blockFill: C.bone, blockStroke: 6, cable: 3.5, hook: 7, sling: 5 },
      mark: {
        chip: '', face: C.bone, line: C.navy,
        globe: { fill: C.ocean, land: C.bone, outline: C.navy, outlineWidth: 3.5, grid: true, gridColor: C.bone, gridOpacity: 0.3 },
        lift: { blockFill: C.bone, blockStroke: 3.2, cable: 2.4, hook: 3.4, sling: 2.8 }
      }
    },
    d: {
      chip: '', face: C.bone, line: C.red,
      globe: { fill: C.deepBlue, land: C.bone, outline: C.red, outlineWidth: 5, grid: true, gridColor: C.bone, gridOpacity: 0.22 },
      lift: { blockFill: C.bone, blockStroke: 6, cable: 3.5, hook: 7, sling: 5 },
      mark: {
        chip: '', face: C.bone, line: C.red,
        globe: { fill: C.deepBlue, land: C.bone, outline: C.red, outlineWidth: 3.5, grid: true, gridColor: C.bone, gridOpacity: 0.22 },
        lift: { blockFill: C.bone, blockStroke: 3.2, cable: 2.4, hook: 3.4, sling: 2.8 }
      }
    },
    e: {
      chip: `<rect x="16" y="12" width="608" height="476" rx="28" fill="${C.red}"/>`,
      face: C.red, line: C.bone,
      globe: { fill: C.deepBlue, land: C.bone, outline: C.bone, outlineWidth: 4.5, grid: true, gridColor: C.bone, gridOpacity: 0.22 },
      lift: { blockFill: C.red, blockStroke: 6, cable: 3.5, hook: 7, sling: 5 },
      mark: {
        chip: `<rect x="2" y="2" width="124" height="124" rx="28" fill="${C.red}"/>`,
        face: C.red, line: C.bone,
        globe: { fill: C.deepBlue, land: C.bone, outline: C.bone, outlineWidth: 3.2, grid: true, gridColor: C.bone, gridOpacity: 0.22 },
        lift: { blockFill: C.red, blockStroke: 3.2, cable: 2.4, hook: 3.4, sling: 2.8 }
      }
    }
  };

  function buildFullOutline(id, scheme) {
    const s = OUTLINE[scheme];
    return `${svgOpen('0 0 640 500', `hk-full hk-full-${scheme}`, id, TITLES[scheme].full)}${s.chip ? `\n      ${s.chip}` : ''}
      <g fill="${s.face}" stroke="${s.line}" stroke-linecap="round" stroke-linejoin="miter">
        <path d="${SIDE_FULL}" stroke-width="8"/>
        <g transform="${MIRROR_FULL}"><path d="${SIDE_FULL}" stroke-width="8"/></g>
        <path d="${WHEELS_FULL}" stroke-width="7"/>
        <g transform="${MIRROR_FULL}"><path d="${WHEELS_FULL}" stroke-width="7"/></g>
        <path d="${GIRDER_FULL}" stroke-width="7.5"/>
        <path d="${TROLLEY_FULL}" stroke-width="7"/>
      </g>
      <g fill="none" stroke="${s.line}" stroke-linecap="round">
        <path d="${GROOVE_TOP_FULL}" stroke-width="2.6"/>
        <path d="${GROOVE_BOTTOM_FULL}" stroke-width="2.6"/>
        <path d="${SLOTS_FULL}" stroke-width="2.4"/>
      </g>
      ${beamText(s.line)}
      ${globe(320, 386, 62, { ...s.globe, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
      ${fullLifting({ ink: s.line, ...s.lift })}
    </svg>`;
  }

  function buildMarkOutline(id, scheme) {
    const s = OUTLINE[scheme];
    const m = s.mark;
    return `${svgOpen('0 0 128 128', `hk-mark hk-mark-${scheme}`, id, TITLES[scheme].mark)}${m.chip ? `\n      ${m.chip}` : ''}
      <g fill="${m.face}" stroke="${m.line}" stroke-linecap="round" stroke-linejoin="miter">
        <path d="${SIDE_MARK}" stroke-width="6"/>
        <g transform="${MIRROR_MARK}"><path d="${SIDE_MARK}" stroke-width="6"/></g>
        <path d="${WHEELS_MARK}" stroke-width="4.5"/>
        <g transform="${MIRROR_MARK}"><path d="${WHEELS_MARK}" stroke-width="4.5"/></g>
        <path d="${GIRDER_MARK}" stroke-width="4.5"/>
        <path d="${TROLLEY_MARK}" stroke-width="5"/>
      </g>
      <g fill="none" stroke="${m.line}" stroke-linecap="round">
        <path d="${GROOVE_MARK}" stroke-width="1.7"/>
        <path d="${SLOTS_MARK}" stroke-width="1.5"/>
      </g>
      ${globe(64, 94, 13, { ...m.globe, rotorClass: '', clipId: `${id}-clip` })}
      ${markLifting({ ink: m.line, ...m.lift })}
    </svg>`;
  }

  /* ---------- C 黑钢金 · H 形重工徽章 ---------- */
  function buildFullC(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-c', id, TITLES.c.full)}
      <rect x="16" y="12" width="608" height="476" rx="26" fill="${C.steel}"/>
      <g fill="${C.bone}">
        <path d="${SIDE_FULL}"/>
        <g transform="${MIRROR_FULL}"><path d="${SIDE_FULL}"/></g>
        <path d="${WHEELS_FULL}"/>
        <g transform="${MIRROR_FULL}"><path d="${WHEELS_FULL}"/></g>
        <path d="${GIRDER_FULL}"/>
      </g>
      <path d="${TROLLEY_FULL}" fill="${C.gold}"/>
      <g fill="none" stroke="${C.steel}" stroke-linecap="butt">
        <path d="${GROOVE_TOP_FULL}" stroke-width="3"/>
        <path d="${GROOVE_BOTTOM_FULL}" stroke-width="3"/>
        <path d="${SLOTS_FULL}" stroke-width="3.2"/>
        <path d="${KEY_TOP_FULL}" stroke-width="4"/>
        <path d="${KEY_ENDS_FULL}" stroke-width="4"/>
        <path d="${KEY_FEET_FULL}" stroke-width="4"/>
      </g>
      ${beamText(C.steel)}
      ${globe(320, 386, 62, { fill: C.bone, land: C.steel, outline: C.gold, outlineWidth: 4, grid: true, gridColor: C.gold, gridOpacity: 0.45, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
      ${fullLifting({ ink: C.gold, blockFill: C.gold, hole: C.steel, cable: 4.2, hook: 8.5, sling: 6.5 })}
    </svg>`;
  }

  function buildMarkC(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-c', id, TITLES.c.mark)}
      <rect x="2" y="2" width="124" height="124" rx="26" fill="${C.steel}"/>
      <g fill="${C.bone}">
        <path d="${SIDE_MARK}"/>
        <g transform="${MIRROR_MARK}"><path d="${SIDE_MARK}"/></g>
        <path d="${WHEELS_MARK}"/>
        <g transform="${MIRROR_MARK}"><path d="${WHEELS_MARK}"/></g>
        <path d="${GIRDER_MARK}"/>
      </g>
      <path d="${TROLLEY_MARK}" fill="${C.gold}"/>
      <g fill="none" stroke="${C.steel}" stroke-linecap="butt">
        <path d="${GROOVE_MARK}" stroke-width="1.7"/>
        <path d="${SLOTS_MARK}" stroke-width="1.5"/>
        <path d="${KEY_TOP_MARK}" stroke-width="1.7"/>
        <path d="${KEY_ENDS_MARK}" stroke-width="1.7"/>
        <path d="${KEY_FEET_MARK}" stroke-width="1.7"/>
      </g>
      ${globe(64, 94, 13, { fill: C.bone, land: C.steel, outline: C.gold, outlineWidth: 3, grid: true, gridColor: C.gold, gridOpacity: 0.45, rotorClass: '', clipId: `${id}-clip` })}
      ${markLifting({ ink: C.gold, blockFill: C.gold, hole: C.steel, cable: 2.3, hook: 3.2, sling: 2.7 })}
    </svg>`;
  }

  function buildFull(scheme) {
    const s = SCHEMES.indexOf(scheme) >= 0 ? scheme : 'a';
    const id = `hk-${s}-${++uid}`;
    if (s === 'a') return buildFullA(id);
    if (s === 'c') return buildFullC(id);
    return buildFullOutline(id, s);
  }

  function buildMark(scheme) {
    const s = SCHEMES.indexOf(scheme) >= 0 ? scheme : 'a';
    const id = `hk-mark-${s}-${++uid}`;
    if (s === 'a') return buildMarkA(id);
    if (s === 'c') return buildMarkC(id);
    return buildMarkOutline(id, s);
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
