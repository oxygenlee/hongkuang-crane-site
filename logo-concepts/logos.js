/*
 * 宏矿标志提案 V3.2 — 矢量标志构建器
 * 母题：从真实门式/桥式起重机构架抽象出的 H 形行车——
 * 箱梁上下翼缘、带端板的双立柱、底梁与走行轮组、顶部小车、双股起升绳、
 * 滑轮吊钩组；横梁写“南通宏矿”，中央吊起地球。不使用三角形或斜撑支架。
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
      full: '宏矿标志 V3.2 方案 A「宏矿红 · H 形门头」完整版：朱砂红底上，带端板与走行轮组的 H 形双立柱托住上下翼缘箱梁，梁上小车与卷扬箱体牵出双股钢丝绳，经滑轮吊钩组吊起深蓝地球，横梁写着“南通宏矿”。',
      mark: '宏矿标志 V3.2 方案 A 缩小版：朱砂红底上的骨白 H 形箱梁门架，保留顶部小车、端板、上下翼缘、底部轮组、双绳吊钩组与深蓝地球。'
    },
    b: {
      full: '宏矿标志 V3.2 方案 B「远洋蓝 · H 形工程图」完整版：深海军蓝工程线稿绘出 H 形门架、箱梁翼缘、端板、底部走行轮组、顶部小车、卷扬机构、双绳滑轮吊钩组与亮蓝地球，横梁写着“南通宏矿”。',
      mark: '宏矿标志 V3.2 方案 B 缩小版：深海军蓝线稿的 H 形箱梁门架，保留小车、端板、翼缘、底部轮组、双绳吊钩组和亮蓝地球。'
    },
    c: {
      full: '宏矿标志 V3.2 方案 C「黑钢金 · H 形重工徽章」完整版：墨黑底上，骨白块面 H 形箱梁门架带端板与走行轮组，顶部金色卷扬箱体经双绳滑轮吊钩组吊起骨白地球，横梁写着“南通宏矿”。',
      mark: '宏矿标志 V3.2 方案 C 缩小版：墨黑底上的骨白 H 形箱梁门架，保留金色小车与吊钩组、端板、翼缘、底部轮组和骨白地球。'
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
    return `<text x="320" y="181" text-anchor="middle" font-family="${TEXT_FONT}" font-size="48" font-weight="900" letter-spacing="6" fill="${fill}">南通宏矿</text>`;
  }

  /* 双股起升绳 → 滑轮吊钩组 → 球铰吊钩与吊索；抽象自门式行车起升机构。 */
  function fullLifting(o) {
    const outline = o.blockStroke ? ` stroke="${o.ink}" stroke-width="${o.blockStroke}"` : '';
    return `<g fill="none" stroke="${o.ink}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M309 214 V265 M331 214 V265" stroke-width="${o.cable}"/>
      <rect x="296" y="264" width="48" height="28" rx="8" fill="${o.blockFill}"${outline}/>
      <circle cx="320" cy="278" r="10" fill="${o.hole}" stroke="none"/>
      <circle cx="320" cy="278" r="4" fill="${o.blockFill}" stroke="none"/>
      <path d="M320 292 V300 C320 316 307 323 296 316 C286 309 288 297 299 294" stroke-width="${o.hook}"/>
      <path d="M320 316 C296 324 278 342 264 362 M320 316 C344 324 362 342 376 362" stroke-width="${o.sling}"/>
    </g>`;
  }

  function markLifting(o) {
    const outline = o.blockStroke ? ` stroke="${o.ink}" stroke-width="${o.blockStroke}"` : '';
    return `<g fill="none" stroke="${o.ink}" stroke-linecap="round" stroke-linejoin="round">
      <path d="M60 65 V68 M68 65 V68" stroke-width="${o.cable}"/>
      <rect x="54" y="67" width="20" height="9" rx="3.5" fill="${o.blockFill}"${outline}/>
      <circle cx="64" cy="71.5" r="3" fill="${o.hole}" stroke="none"/>
      <circle cx="64" cy="71.5" r="1.2" fill="${o.blockFill}" stroke="none"/>
      <path d="M64 76 V78 C64 82 60 84 57 82 C55.5 80.5 56.5 79 59 78.5" stroke-width="${o.hook}"/>
      <path d="M64 82 C59 84 55.5 87 53 91 M64 82 C69 84 72.5 87 75 91" stroke-width="${o.sling}"/>
    </g>`;
  }

  /* ---------- A 宏矿红 · H 形门头 ---------- */
  function buildFullA(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-a', id, TITLES.a.full)}
      <rect x="16" y="12" width="608" height="476" rx="28" fill="${C.red}"/>
      <g fill="${C.bone}">
        <rect x="116" y="94" width="34" height="312" rx="5"/>
        <rect x="490" y="94" width="34" height="312" rx="5"/>
        <rect x="104" y="82" width="58" height="16" rx="5"/>
        <rect x="478" y="82" width="58" height="16" rx="5"/>
        <rect x="66" y="402" width="134" height="28" rx="9"/>
        <rect x="440" y="402" width="134" height="28" rx="9"/>
        <circle cx="108" cy="438" r="13"/>
        <circle cx="158" cy="438" r="13"/>
        <circle cx="482" cy="438" r="13"/>
        <circle cx="532" cy="438" r="13"/>
        <rect x="302" y="58" width="36" height="10" rx="2.5"/>
        <rect x="280" y="68" width="80" height="36" rx="6"/>
        <rect x="266" y="94" width="26" height="22" rx="4"/>
        <rect x="348" y="94" width="26" height="22" rx="4"/>
        <circle cx="276" cy="110" r="4.5"/>
        <circle cx="290" cy="110" r="4.5"/>
        <circle cx="350" cy="110" r="4.5"/>
        <circle cx="364" cy="110" r="4.5"/>
        <rect x="146" y="114" width="348" height="14" rx="5"/>
        <rect x="154" y="132" width="332" height="64" rx="3"/>
        <rect x="146" y="200" width="348" height="14" rx="5"/>
      </g>
      <g fill="${C.deepBlue}">
        <rect x="130" y="238" width="6" height="118" rx="3"/>
        <rect x="504" y="238" width="6" height="118" rx="3"/>
        <circle cx="116" cy="90" r="2.5"/>
        <circle cx="150" cy="90" r="2.5"/>
        <circle cx="490" cy="90" r="2.5"/>
        <circle cx="524" cy="90" r="2.5"/>
        <rect x="310" y="62" width="20" height="3" rx="1.5"/>
        <rect x="297" y="80" width="6" height="16" rx="2.5"/>
        <rect x="307" y="80" width="6" height="16" rx="2.5"/>
        <rect x="317" y="80" width="6" height="16" rx="2.5"/>
        <rect x="327" y="80" width="6" height="16" rx="2.5"/>
        <rect x="337" y="80" width="6" height="16" rx="2.5"/>
        <circle cx="276" cy="110" r="2"/>
        <circle cx="290" cy="110" r="2"/>
        <circle cx="350" cy="110" r="2"/>
        <circle cx="364" cy="110" r="2"/>
        <circle cx="108" cy="438" r="4.5"/>
        <circle cx="158" cy="438" r="4.5"/>
        <circle cx="482" cy="438" r="4.5"/>
        <circle cx="532" cy="438" r="4.5"/>
      </g>
      ${beamText(C.red)}
      ${globe(320, 386, 62, { fill: C.deepBlue, land: C.bone, outline: 'none', outlineWidth: 0, grid: true, gridColor: C.bone, gridOpacity: 0.22, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
      ${fullLifting({ ink: C.bone, blockFill: C.bone, hole: C.red, cable: 3.8, hook: 8, sling: 6, ring: 4.5, ringWidth: 3.5 })}
   </svg>`;
 }

  function buildMarkA(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-a', id, TITLES.a.mark)}
      <rect x="2" y="2" width="124" height="124" rx="28" fill="${C.red}"/>
      <g fill="${C.bone}">
        <rect x="18" y="21" width="16" height="73" rx="3"/>
        <rect x="94" y="21" width="16" height="73" rx="3"/>
        <rect x="13" y="15" width="26" height="7" rx="2.5"/>
        <rect x="89" y="15" width="26" height="7" rx="2.5"/>
        <rect x="7" y="94" width="38" height="14" rx="6"/>
        <rect x="83" y="94" width="38" height="14" rx="6"/>
        <circle cx="17" cy="108" r="5.5"/>
        <circle cx="35" cy="108" r="5.5"/>
        <circle cx="93" cy="108" r="5.5"/>
        <circle cx="111" cy="108" r="5.5"/>
        <rect x="57" y="11" width="14" height="5" rx="2"/>
        <rect x="48" y="15" width="32" height="14" rx="4"/>
        <rect x="42.5" y="28" width="11" height="7" rx="2.5"/>
        <rect x="74.5" y="28" width="11" height="7" rx="2.5"/>
        <rect x="18" y="35" width="92" height="6" rx="2"/>
        <rect x="22" y="43" width="84" height="14" rx="2"/>
        <rect x="18" y="59" width="92" height="6" rx="2"/>
      </g>
      <g fill="${C.deepBlue}">
        <rect x="24" y="70" width="4" height="18" rx="2"/>
        <rect x="100" y="70" width="4" height="18" rx="2"/>
        <circle cx="19" cy="18.5" r="1.3"/>
        <circle cx="33" cy="18.5" r="1.3"/>
        <circle cx="95" cy="18.5" r="1.3"/>
        <circle cx="109" cy="18.5" r="1.3"/>
        <rect x="55" y="19.5" width="3" height="7" rx="1.5"/>
        <rect x="60" y="19.5" width="3" height="7" rx="1.5"/>
        <rect x="65" y="19.5" width="3" height="7" rx="1.5"/>
        <rect x="70" y="19.5" width="3" height="7" rx="1.5"/>
        <circle cx="17" cy="108" r="2.2"/>
        <circle cx="35" cy="108" r="2.2"/>
        <circle cx="93" cy="108" r="2.2"/>
        <circle cx="111" cy="108" r="2.2"/>
      </g>
      ${globe(64, 94, 13, { fill: C.deepBlue, land: C.bone, outline: 'none', outlineWidth: 0, grid: true, gridColor: C.bone, gridOpacity: 0.22, rotorClass: '', clipId: `${id}-clip` })}
      ${markLifting({ ink: C.bone, blockFill: C.bone, hole: C.red, cable: 2.2, hook: 3.2, sling: 2.7 })}
    </svg>`;
  }

  /* ---------- B 远洋蓝 · H 形工程图 ---------- */
  function buildFullB(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-b', id, TITLES.b.full)}
      <g fill="none" stroke="${C.navy}" stroke-linecap="round" stroke-linejoin="round">
        <rect x="116" y="94" width="34" height="312" rx="5" stroke-width="8"/>
        <rect x="490" y="94" width="34" height="312" rx="5" stroke-width="8"/>
        <rect x="104" y="82" width="58" height="16" rx="5" stroke-width="7"/>
        <rect x="478" y="82" width="58" height="16" rx="5" stroke-width="7"/>
        <rect x="129" y="238" width="8" height="118" rx="4" stroke-width="4"/>
        <rect x="503" y="238" width="8" height="118" rx="4" stroke-width="4"/>
        <rect x="66" y="402" width="134" height="28" rx="9" fill="${C.bone}" stroke-width="7"/>
        <rect x="440" y="402" width="134" height="28" rx="9" fill="${C.bone}" stroke-width="7"/>
        <circle cx="108" cy="438" r="13" fill="${C.bone}" stroke-width="7"/>
        <circle cx="158" cy="438" r="13" fill="${C.bone}" stroke-width="7"/>
        <circle cx="482" cy="438" r="13" fill="${C.bone}" stroke-width="7"/>
        <circle cx="532" cy="438" r="13" fill="${C.bone}" stroke-width="7"/>
        <circle cx="108" cy="438" r="4.5" fill="${C.navy}" stroke="none"/>
        <circle cx="158" cy="438" r="4.5" fill="${C.navy}" stroke="none"/>
        <circle cx="482" cy="438" r="4.5" fill="${C.navy}" stroke="none"/>
        <circle cx="532" cy="438" r="4.5" fill="${C.navy}" stroke="none"/>
        <circle cx="116" cy="90" r="2.5" fill="${C.navy}" stroke="none"/>
        <circle cx="150" cy="90" r="2.5" fill="${C.navy}" stroke="none"/>
        <circle cx="490" cy="90" r="2.5" fill="${C.navy}" stroke="none"/>
        <circle cx="524" cy="90" r="2.5" fill="${C.navy}" stroke="none"/>
        <rect x="146" y="114" width="348" height="14" rx="5" stroke-width="7"/>
        <rect x="154" y="132" width="332" height="64" rx="3" stroke-width="6"/>
        <rect x="146" y="200" width="348" height="14" rx="5" stroke-width="7"/>
        <rect x="302" y="58" width="36" height="10" rx="2.5" stroke-width="6"/>
        <rect x="280" y="68" width="80" height="36" rx="6" stroke-width="7"/>
        <rect x="266" y="94" width="26" height="22" rx="4" fill="${C.bone}" stroke-width="6"/>
        <rect x="348" y="94" width="26" height="22" rx="4" fill="${C.bone}" stroke-width="6"/>
        <circle cx="276" cy="110" r="4.5" fill="${C.bone}" stroke-width="4.5"/>
        <circle cx="290" cy="110" r="4.5" fill="${C.bone}" stroke-width="4.5"/>
        <circle cx="350" cy="110" r="4.5" fill="${C.bone}" stroke-width="4.5"/>
        <circle cx="364" cy="110" r="4.5" fill="${C.bone}" stroke-width="4.5"/>
        <circle cx="276" cy="110" r="1.8" fill="${C.navy}" stroke="none"/>
        <circle cx="290" cy="110" r="1.8" fill="${C.navy}" stroke="none"/>
        <circle cx="350" cy="110" r="1.8" fill="${C.navy}" stroke="none"/>
        <circle cx="364" cy="110" r="1.8" fill="${C.navy}" stroke="none"/>
        <path d="M297 79 V95 M307 79 V95 M317 79 V95 M327 79 V95 M337 79 V95" stroke-width="3"/>
      </g>
      ${beamText(C.navy)}
      ${globe(320, 386, 62, { fill: C.ocean, land: C.bone, outline: C.navy, outlineWidth: 5, grid: true, gridColor: C.bone, gridOpacity: 0.28, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
      ${fullLifting({ ink: C.navy, blockFill: C.bone, hole: C.navy, blockStroke: 6, cable: 3.5, hook: 7, sling: 5, ring: 4, ringWidth: 3 })}
    </svg>`;
  }

  function buildMarkB(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-b', id, TITLES.b.mark)}
      <g fill="none" stroke="${C.navy}" stroke-linecap="round" stroke-linejoin="round">
        <rect x="18" y="21" width="16" height="73" rx="3" stroke-width="6"/>
        <rect x="94" y="21" width="16" height="73" rx="3" stroke-width="6"/>
        <rect x="13" y="15" width="26" height="7" rx="2.5" stroke-width="4.5"/>
        <rect x="89" y="15" width="26" height="7" rx="2.5" stroke-width="4.5"/>
        <path d="M26 70 V88 M102 70 V88" stroke-width="3"/>
        <rect x="7" y="94" width="38" height="14" rx="6" fill="${C.bone}" stroke-width="5.5"/>
        <rect x="83" y="94" width="38" height="14" rx="6" fill="${C.bone}" stroke-width="5.5"/>
        <circle cx="17" cy="108" r="5.5" fill="${C.bone}" stroke-width="4.5"/>
        <circle cx="35" cy="108" r="5.5" fill="${C.bone}" stroke-width="4.5"/>
        <circle cx="93" cy="108" r="5.5" fill="${C.bone}" stroke-width="4.5"/>
        <circle cx="111" cy="108" r="5.5" fill="${C.bone}" stroke-width="4.5"/>
        <circle cx="17" cy="108" r="2" fill="${C.navy}" stroke="none"/>
        <circle cx="35" cy="108" r="2" fill="${C.navy}" stroke="none"/>
        <circle cx="93" cy="108" r="2" fill="${C.navy}" stroke="none"/>
        <circle cx="111" cy="108" r="2" fill="${C.navy}" stroke="none"/>
        <rect x="18" y="35" width="92" height="6" rx="2" stroke-width="4.5"/>
        <rect x="22" y="43" width="84" height="14" rx="2" stroke-width="5"/>
        <rect x="18" y="59" width="92" height="6" rx="2" stroke-width="4.5"/>
        <rect x="57" y="11" width="14" height="5" rx="2" stroke-width="4"/>
        <rect x="48" y="15" width="32" height="14" rx="4" stroke-width="5"/>
        <rect x="42.5" y="28" width="11" height="7" rx="2.5" fill="${C.bone}" stroke-width="4"/>
        <rect x="74.5" y="28" width="11" height="7" rx="2.5" fill="${C.bone}" stroke-width="4"/>
        <path d="M56 19.5 V26.5 M60 19.5 V26.5 M64 19.5 V26.5 M68 19.5 V26.5 M72 19.5 V26.5" stroke-width="1.8"/>
      </g>
      ${globe(64, 94, 13, { fill: C.ocean, land: C.bone, outline: C.navy, outlineWidth: 3.5, grid: true, gridColor: C.bone, gridOpacity: 0.3, rotorClass: '', clipId: `${id}-clip` })}
      ${markLifting({ ink: C.navy, blockFill: C.bone, hole: C.navy, blockStroke: 3.2, cable: 2.4, hook: 3.4, sling: 2.8 })}
    </svg>`;
  }

  /* ---------- C 黑钢金 · H 形重工徽章 ---------- */
  function buildFullC(id) {
    return `${svgOpen('0 0 640 500', 'hk-full hk-full-c', id, TITLES.c.full)}
      <rect x="16" y="12" width="608" height="476" rx="26" fill="${C.steel}"/>
      <g fill="${C.bone}">
        <rect x="116" y="94" width="34" height="312" rx="5"/>
        <rect x="490" y="94" width="34" height="312" rx="5"/>
        <rect x="104" y="82" width="58" height="16" rx="5"/>
        <rect x="478" y="82" width="58" height="16" rx="5"/>
        <rect x="66" y="402" width="134" height="28" rx="9"/>
        <rect x="440" y="402" width="134" height="28" rx="9"/>
        <circle cx="108" cy="438" r="13"/>
        <circle cx="158" cy="438" r="13"/>
        <circle cx="482" cy="438" r="13"/>
        <circle cx="532" cy="438" r="13"/>
        <rect x="280" y="68" width="80" height="36" rx="6"/>
        <rect x="266" y="94" width="26" height="22" rx="4"/>
        <rect x="348" y="94" width="26" height="22" rx="4"/>
        <circle cx="276" cy="110" r="4.5"/>
        <circle cx="290" cy="110" r="4.5"/>
        <circle cx="350" cy="110" r="4.5"/>
        <circle cx="364" cy="110" r="4.5"/>
        <rect x="146" y="114" width="348" height="14" rx="5"/>
        <rect x="154" y="132" width="332" height="64" rx="3"/>
        <rect x="146" y="200" width="348" height="14" rx="5"/>
      </g>
      ${beamText(C.steel)}
      <g fill="${C.gold}">
        <rect x="130" y="238" width="6" height="118" rx="3"/>
        <rect x="504" y="238" width="6" height="118" rx="3"/>
        <circle cx="116" cy="90" r="2.5"/>
        <circle cx="150" cy="90" r="2.5"/>
        <circle cx="490" cy="90" r="2.5"/>
        <circle cx="524" cy="90" r="2.5"/>
        <rect x="302" y="58" width="36" height="10" rx="2.5"/>
        <rect x="310" y="62" width="20" height="3" rx="1.5" fill="${C.steel}"/>
        <rect x="297" y="80" width="6" height="16" rx="2.5"/>
        <rect x="307" y="80" width="6" height="16" rx="2.5"/>
        <rect x="317" y="80" width="6" height="16" rx="2.5"/>
        <rect x="327" y="80" width="6" height="16" rx="2.5"/>
        <rect x="337" y="80" width="6" height="16" rx="2.5"/>
        <circle cx="276" cy="110" r="2"/>
        <circle cx="290" cy="110" r="2"/>
        <circle cx="350" cy="110" r="2"/>
        <circle cx="364" cy="110" r="2"/>
        <circle cx="108" cy="438" r="4.5"/>
        <circle cx="158" cy="438" r="4.5"/>
        <circle cx="482" cy="438" r="4.5"/>
        <circle cx="532" cy="438" r="4.5"/>
      </g>
      ${globe(320, 386, 62, { fill: C.bone, land: C.steel, outline: C.gold, outlineWidth: 4, grid: true, gridColor: C.gold, gridOpacity: 0.45, rotorClass: 'hk-rotor', clipId: `${id}-clip` })}
      ${fullLifting({ ink: C.gold, blockFill: C.gold, hole: C.steel, cable: 4.2, hook: 8.5, sling: 6.5, ring: 4.5, ringWidth: 4 })}
   </svg>`;
 }

 function buildMarkC(id) {
    return `${svgOpen('0 0 128 128', 'hk-mark hk-mark-c', id, TITLES.c.mark)}
      <rect x="2" y="2" width="124" height="124" rx="26" fill="${C.steel}"/>
      <g fill="${C.bone}">
        <rect x="18" y="21" width="16" height="73" rx="3"/>
        <rect x="94" y="21" width="16" height="73" rx="3"/>
        <rect x="13" y="15" width="26" height="7" rx="2.5"/>
        <rect x="89" y="15" width="26" height="7" rx="2.5"/>
        <rect x="7" y="94" width="38" height="14" rx="6"/>
        <rect x="83" y="94" width="38" height="14" rx="6"/>
        <circle cx="17" cy="108" r="5.5"/>
        <circle cx="35" cy="108" r="5.5"/>
        <circle cx="93" cy="108" r="5.5"/>
        <circle cx="111" cy="108" r="5.5"/>
        <rect x="48" y="15" width="32" height="14" rx="4"/>
        <rect x="42.5" y="28" width="11" height="7" rx="2.5"/>
        <rect x="74.5" y="28" width="11" height="7" rx="2.5"/>
        <rect x="18" y="35" width="92" height="6" rx="2"/>
        <rect x="22" y="43" width="84" height="14" rx="2"/>
        <rect x="18" y="59" width="92" height="6" rx="2"/>
      </g>
      <g fill="${C.gold}">
        <rect x="24" y="70" width="4" height="18" rx="2"/>
        <rect x="100" y="70" width="4" height="18" rx="2"/>
        <circle cx="19" cy="18.5" r="1.3"/>
        <circle cx="33" cy="18.5" r="1.3"/>
        <circle cx="95" cy="18.5" r="1.3"/>
        <circle cx="109" cy="18.5" r="1.3"/>
        <rect x="57" y="11" width="14" height="5" rx="2"/>
        <rect x="55" y="19.5" width="3" height="7" rx="1.5"/>
        <rect x="60" y="19.5" width="3" height="7" rx="1.5"/>
        <rect x="65" y="19.5" width="3" height="7" rx="1.5"/>
        <rect x="70" y="19.5" width="3" height="7" rx="1.5"/>
        <circle cx="17" cy="108" r="2.2"/>
        <circle cx="35" cy="108" r="2.2"/>
        <circle cx="93" cy="108" r="2.2"/>
        <circle cx="111" cy="108" r="2.2"/>
      </g>
      ${globe(64, 94, 13, { fill: C.bone, land: C.steel, outline: C.gold, outlineWidth: 3, grid: true, gridColor: C.gold, gridOpacity: 0.45, rotorClass: '', clipId: `${id}-clip` })}
      ${markLifting({ ink: C.gold, blockFill: C.gold, hole: C.steel, cable: 2.3, hook: 3.2, sling: 2.7 })}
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
