/*
 * 宏矿标志提案 V2 — 矢量标志构建器
 * 所有标志均为纯路径/几何图形，不依赖浏览者电脑上的字体。
 * 中文字形轮廓来自 Noto Sans SC Black（SIL OFL 1.1），见 glyphs.js。
 */
(function (root) {
  'use strict';

  const GLYPHS = root.HK_GLYPHS || null;

  const C = {
    red: '#A62B20',
    ink: '#171B1F',
    bone: '#F3EFE6'
  };

  const VARIANTS = ['main', 'mono', 'reverse'];

  const SCHEME_NAMES = { a: '宏印', b: '悬梁', c: '字标' };

  const TITLES = {
    a: {
      lockup: '宏矿标志方案 A「宏印」横版组合：“宏”字重绘为朱砂方印，右侧为中文“宏矿”与英文 HONGKUANG。',
      mark: '宏矿方案 A 图形标：朱砂方印中的“宏”字，宝盖是横梁，厶的收笔是吊钩。'
    },
    b: {
      lockup: '宏矿标志方案 B「悬梁」横版组合：墨色加宽的 H 中间垂下一枚朱砂吊钩，右侧为中文“宏矿”与英文 HONGKUANG。',
      mark: '宏矿方案 B 图形标：加宽的墨色 H 与朱砂吊钩。'
    },
    c: {
      lockup: '宏矿标志方案 C「字标」：上方为厚重黑体“宏矿”，下方为几何字标 HONGKUANG，首字母 H 用朱砂红。',
      mark: '宏矿方案 C 图形标：朱砂方印中的 H，取自字标首字母。'
    }
  };

  let uid = 0;

  function palette(scheme, variant) {
    const v = VARIANTS.indexOf(variant) >= 0 ? variant : 'main';
    if (scheme === 'a') {
      return {
        field: v === 'reverse' ? 'red' : 'bone',
        seal: v === 'reverse' ? C.bone : (v === 'mono' ? C.ink : C.red),
        glyph: v === 'reverse' ? C.red : C.bone,
        text: v === 'reverse' ? C.bone : C.ink
      };
    }
    if (scheme === 'b') {
      return {
        field: v === 'reverse' ? 'ink' : 'bone',
        stem: v === 'reverse' ? C.bone : C.ink,
        hook: v === 'mono' ? C.ink : C.red,
        text: v === 'reverse' ? C.bone : C.ink
      };
    }
    return {
      field: v === 'reverse' ? 'ink' : 'bone',
      title: v === 'mono' ? C.ink : C.red,
      rest: v === 'reverse' ? C.bone : C.ink,
      tile: v === 'reverse' ? C.bone : (v === 'mono' ? C.ink : C.red),
      tileGlyph: v === 'reverse' ? C.red : C.bone
    };
  }

  /* ---------- 中文：转曲字形（仅“宏矿”两字） ---------- */
  function zhBlock(text, size, tracking, fill, x, baselineY) {
    if (!GLYPHS || !GLYPHS['900']) return '';
    const font = GLYPHS['900'];
    let cx = 0;
    let paths = '';
    for (const ch of text) {
      const glyph = font.glyphs[ch];
      if (!glyph) continue;
      paths += `<path transform="translate(${cx} 0)" d="${glyph.d}"/>`;
      cx += glyph.adv + tracking * 1000;
    }
    return `<g transform="translate(${x} ${baselineY}) scale(${size / 1000})" fill="${fill}">${paths}</g>`;
  }

  /* ---------- 英文：逐字绘制的几何无衬线 HONGKUANG ---------- */
  const LETTERS = [
    ['H', '<path d="M0 0 V100 M60 0 V100 M0 50 H60"/>', 0],
    ['O', '<rect x="8" y="8" width="60" height="84" rx="30"/>', 88],
    ['N', '<path d="M0 100 V0 L64 100 V0"/>', 188],
    ['G', '<path d="M66 31 C62 15 50 7 37 7 C21 7 8 25 8 50 C8 75 21 93 37 93 C53 93 66 82 66 63 V52 H43"/>', 282],
    ['K', '<path d="M0 0 V100 M62 0 L0 58 M20 45 L66 100"/>', 378],
    ['U', '<path d="M0 0 V62 C0 80 12 92 32 92 C52 92 64 80 64 62 V0"/>', 470],
    ['A', '<path d="M0 100 L35 0 L70 100 M12 63 H58"/>', 556],
    ['N', '<path d="M0 100 V0 L64 100 V0"/>', 648],
    ['G', '<path d="M66 31 C62 15 50 7 37 7 C21 7 8 25 8 50 C8 75 21 93 37 93 C53 93 66 82 66 63 V52 H43"/>', 742]
  ];

  function wordmark(firstColor, restColor) {
    const content = LETTERS.map((letter, index) => {
      const color = index === 0 ? firstColor : restColor;
      return `<g transform="translate(${letter[2]} 0)" fill="none" stroke="${color}" stroke-width="15.5" stroke-linejoin="miter" stroke-linecap="butt">${letter[1]}</g>`;
    }).join('');
    return `<g transform="translate(8 8)">${content}</g>`;
  }

  /* ---------- A：朱砂方印里的“宏” ---------- */
  function sealMarkup(squareFill, glyphColor) {
    return `<rect width="100" height="100" fill="${squareFill}"/>
    <g fill="none" stroke="${glyphColor}" stroke-width="9.4" stroke-linecap="butt" stroke-linejoin="miter">
      <path d="M18 32 H82"/>
      <path d="M18 32 V48"/>
      <path d="M82 32 V48"/>
      <path d="M50 42 L34 76 C31 83 33 86 40 86 H53 C62 86 67 81 67 73 V66"/>
    </g>
    <path d="M53.5 9 L59.5 11 L52 26 L46 24Z" fill="${glyphColor}"/>`;
  }

  /* ---------- B：加宽的 H + 吊钩 ---------- */
  function wideH(stemColor, hookColor) {
    return `<g fill="${stemColor}">
      <rect x="10" y="8" width="16" height="84"/>
      <rect x="94" y="8" width="16" height="84"/>
      <rect x="26" y="42" width="68" height="16"/>
    </g>
    <path d="M60 58 V70 C60 82 54 87 47 87 C40 87 36 82 36 74 V66" fill="none" stroke="${hookColor}" stroke-width="12" stroke-linecap="butt"/>`;
  }

  /* ---------- C：字标首字母 H 的方印 ---------- */
  function hTile(tileFill, glyphColor) {
    return `<rect width="100" height="100" fill="${tileFill}"/>
    <g transform="translate(28.4 14) scale(0.72)" fill="none" stroke="${glyphColor}" stroke-width="15.5" stroke-linecap="butt" stroke-linejoin="miter">
      <path d="M0 0 V100 M60 0 V100 M0 50 H60"/>
    </g>`;
  }

  function svgOpen(viewBox, className, id, title) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${className ? ` class="${className}"` : ''} role="img" aria-labelledby="${id}-title"><title id="${id}-title">${title}</title>`;
  }

  function buildLockup(scheme, variant) {
    const v = VARIANTS.indexOf(variant) >= 0 ? variant : 'main';
    const p = palette(scheme, v);
    const id = `hk-${scheme}-${v}-${++uid}`;
    const title = TITLES[scheme].lockup;

    if (scheme === 'a') {
      return `${svgOpen('0 0 620 260', 'hk-lockup hk-lockup-a', id, title)}
        <g transform="translate(26 47.7) scale(1.84)">${sealMarkup(p.seal, p.glyph)}</g>
        ${zhBlock('宏矿', 150, 0.04, p.text, 246.25, 156)}
        <g transform="translate(250 185.3) scale(0.40)">${wordmark(p.text, p.text)}</g>
      </svg>`;
    }

    if (scheme === 'b') {
      return `${svgOpen('0 0 660 260', 'hk-lockup hk-lockup-b', id, title)}
        <g transform="translate(26 47.7) scale(1.84)">${wideH(p.stem, p.hook)}</g>
        ${zhBlock('宏矿', 150, 0.04, p.text, 288.25, 156)}
        <g transform="translate(292 185.3) scale(0.40)">${wordmark(p.text, p.text)}</g>
      </svg>`;
    }

    return `${svgOpen('0 0 520 360', 'hk-lockup hk-lockup-c', id, title)}
      ${zhBlock('宏矿', 220, 0.06, p.rest, 34.17, 220.3)}
      <g transform="translate(29.28 258.7) scale(0.56)">${wordmark(p.title, p.rest)}</g>
    </svg>`;
  }

  function buildMark(scheme, variant) {
    const v = VARIANTS.indexOf(variant) >= 0 ? variant : 'main';
    const p = palette(scheme, v);
    const id = `hk-mark-${scheme}-${v}-${++uid}`;
    const title = TITLES[scheme].mark;

    if (scheme === 'a') {
      return `${svgOpen('0 0 100 100', 'hk-mark hk-mark-a', id, title)}
        ${sealMarkup(p.seal, p.glyph)}
      </svg>`;
    }

    if (scheme === 'b') {
      return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-b', id, title)}
        <g transform="translate(10 19) scale(0.9)">${wideH(p.stem, p.hook)}</g>
      </svg>`;
    }

    return `${svgOpen('0 0 100 100', 'hk-mark hk-mark-c', id, title)}
      ${hTile(p.tile, p.tileGlyph)}
    </svg>`;
  }

  const api = {
    colors: C,
    variants: VARIANTS,
    names: SCHEME_NAMES,
    palette: palette,
    buildLockup: buildLockup,
    buildMark: buildMark
  };

  root.HKLogo = api;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }

  /* ---------- 页面交互 ---------- */
  function initPage() {
    document.querySelectorAll('[data-index-mark]').forEach((node) => {
      node.innerHTML = buildMark(node.dataset.indexMark, 'main');
    });

    document.querySelectorAll('[data-scheme]').forEach((section) => {
      const scheme = section.dataset.scheme;
      const stage = section.querySelector('.stage');
      const bigMount = section.querySelector('[data-big-logo]');
      const markMounts = section.querySelectorAll('[data-mark-logo]');
      const buttons = Array.from(section.querySelectorAll('[data-variant]'));
      const state = { variant: section.dataset.variant || 'main' };

      const render = () => {
        const p = palette(scheme, state.variant);
        if (stage) stage.dataset.field = p.field;
        if (bigMount) bigMount.innerHTML = buildLockup(scheme, state.variant);
        markMounts.forEach((node) => { node.innerHTML = buildMark(scheme, 'main'); });
        buttons.forEach((button) => {
          button.setAttribute('aria-pressed', String(button.dataset.variant === state.variant));
        });
        const note = section.querySelector('[data-variant-name]');
        if (note) {
          const labels = scheme === 'a'
            ? { main: '朱砂', mono: '墨色', reverse: '反白' }
            : { main: '主色', mono: '单色', reverse: '反白' };
          note.textContent = labels[state.variant] || '';
        }
      };

      buttons.forEach((button) => {
        button.addEventListener('click', () => {
          state.variant = button.dataset.variant;
          render();
        });
      });

      section._logoState = state;
      render();
    });

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-download]');
      if (!trigger) return;

      const [scheme, type] = trigger.dataset.download.split('-');
      const section = trigger.closest('[data-scheme]');
      const variant = section && section._logoState ? section._logoState.variant : 'main';
      const source = type === 'lockup' ? buildLockup(scheme, variant) : buildMark(scheme, variant);
      const blob = new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${source}`], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `hongkuang-logo-${scheme}-${type}-${variant}.svg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  if (typeof document !== 'undefined' && GLYPHS) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initPage);
    } else {
      initPage();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
