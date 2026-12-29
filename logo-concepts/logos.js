(() => {
  'use strict';

  let uid = 0;

  const LAND = [
    '<path d="M16-58 C34-68 60-62 70-47 C79-34 62-20 46-22 C36-23 30-31 20-31 C8-31 4-48 16-58Z"/>',
    '<path d="M62-16 C74-6 80 11 73 27 C68 42 58 58 46 55 C37 52 43 36 41 22 C39 10 47 0 51-13 C54-22 57-24 62-16Z"/>',
    '<path d="M132-45 C148-59 174-59 192-47 C205-39 205-26 192-21 C181-17 171-24 159-21 C145-18 124-31 132-45Z"/>',
    '<path d="M177-12 C192-8 201 4 200 17 C199 32 190 46 179 55 C173 60 164 54 167 42 C171 25 165 14 168 1 C170-8 172-13 177-12Z"/>',
    '<path d="M218-52 C238-62 275-60 298-44 C309-36 307-23 292-20 C276-17 263-26 248-21 C233-16 212-30 213-41 C213-46 214-49 218-52Z"/>',
    '<path d="M260 8 C273 5 286 13 289 24 C293 38 284 48 273 47 C263 46 255 34 253 23 C252 15 254 10 260 8Z"/>',
    '<path d="M104-34 C112-42 124-39 130-31 C136-23 130-13 120-12 C110-11 100-24 104-34Z"/>',
    '<path d="M110 28 C120 24 130 31 128 40 C126 49 115 51 108 44 C103 38 104 31 110 28Z"/>'
  ].join('');

  const LAND_LIGHT = [
    '<path d="M23-53 C36-59 52-55 58-46 C48-47 42-41 32-43 C25-44 19-48 23-53Z"/>',
    '<path d="M69 6 C75 10 75 24 69 35 C64 28 64 15 69 6Z"/>',
    '<path d="M148-47 C161-53 176-51 185-44 C175-44 166-40 156-41 C151-42 146-44 148-47Z"/>',
    '<path d="M187 3 C194 8 196 19 191 29 C186 20 184 12 187 3Z"/>',
    '<path d="M239-48 C254-53 270-52 282-45 C268-45 259-39 248-40 C243-41 238-44 239-48Z"/>'
  ].join('');

  const ICON_LAND = [
    '<path d="M-17-12 C-13-18-4-17 1-11 C4-6 1-1-5-1 C-11-1-16-6-17-12Z"/>',
    '<path d="M5-6 C11-11 18-7 19-1 C20 6 14 14 7 16 C2 18-1 12 2 7 C5 2 1 1 5-6Z"/>',
    '<path d="M-11 8 C-6 5-1 7-2 12 C-3 17-8 18-12 14 C-14 11-14 9-11 8Z"/>',
    '<path d="M8-15 C12-17 16-15 16-11 C15-8 11-8 8-11Z"/>'
  ].join('');

  const ICON_LAND_LIGHT = [
    '<path d="M-12-11 C-8-14-3-13 0-9 C-4-9-8-7-12-8Z"/>',
    '<path d="M8-3 C12 0 13 7 10 12 C8 7 6 2 8-3Z"/>'
  ].join('');

  const LATITUDES = [
    '<path d="M-68-44 Q0-30 68-44"/>',
    '<path d="M-72-22 Q0-8 72-22"/>',
    '<path d="M-72 0 H72"/>',
    '<path d="M-72 22 Q0 36 72 22"/>',
    '<path d="M-68 44 Q0 58 68 44"/>'
  ].join('');

  const BIG = {
    a: {
      plate: true,
      plateType: 'rounded',
      plateFill: '@plate',
      plateGradient: ['#d34335', '#b3261e', '#7e1511'],
      plateStroke: 'none',
      plateStrokeWidth: 0,
      innerBorder: '#f2c274',
      innerBorderOpacity: 0.62,
      steel: '#fff0db',
      supportWidth: 12,
      tieWidth: 6.5,
      footFill: '#fff0db',
      footStroke: 'none',
      endFill: '#fff0db',
      endStroke: 'none',
      endStrokeWidth: 0,
      rivet: '#8f1c16',
      beamFill: '#fff2df',
      beamStroke: 'none',
      beamStrokeWidth: 0,
      beamTopLine: '#ffffff',
      beamTopOpacity: 0.8,
      trolleyFill: '#fff2df',
      trolleyStroke: '#8f1c16',
      trolleyStrokeWidth: 3.2,
      wheelFill: '#efb23e',
      trolleyDetail: '#8f1c16',
      cn: '#8f1c16',
      cable: '#f4c372',
      blockFill: '#fff2df',
      blockStroke: 'none',
      blockStrokeWidth: 0,
      ocean: ['#4a99b3', '#15506d', '#071f31'],
      land: '#ffe3a6',
      landShade: '#efb858',
      globeOutline: '#ffd38a',
      sling: '#f3bd67',
      grid: '#ffffff',
      rule: '#efb958',
      wordmark: '#fff1dc',
      tagline: '#efc47a'
    },
    b: {
      plate: false,
      plateType: 'none',
      plateFill: 'none',
      plateGradient: ['#ffffff', '#ffffff', '#ffffff'],
      plateStroke: 'none',
      plateStrokeWidth: 0,
      innerBorder: 'none',
      innerBorderOpacity: 0,
      steel: '#12354f',
      supportWidth: 9,
      tieWidth: 5,
      footFill: '#ffffff',
      footStroke: '#12354f',
      endFill: '#ffffff',
      endStroke: '#12354f',
      endStrokeWidth: 5,
      rivet: null,
      beamFill: '#ffffff',
      beamStroke: '#12354f',
      beamStrokeWidth: 5,
      beamTopLine: '#9ed9ed',
      beamTopOpacity: 0.86,
      trolleyFill: '#12354f',
      trolleyStroke: 'none',
      trolleyStrokeWidth: 0,
      wheelFill: '#efb23e',
      trolleyDetail: '#12354f',
      cn: '#12354f',
      cable: '#0e65a5',
      blockFill: '#ffffff',
      blockStroke: '#12354f',
      blockStrokeWidth: 3,
      ocean: ['#56bce6', '#1473ad', '#083d64'],
      land: '#effaff',
      landShade: '#a9dff1',
      globeOutline: '#0d3d5d',
      sling: '#efb23e',
      grid: '#ffffff',
      rule: '#0e65a5',
      wordmark: '#12354f',
      tagline: '#0e65a5'
    },
    c: {
      plate: true,
      plateType: 'chamfer',
      plateFill: '@plate',
      plateGradient: ['#303940', '#171e25', '#0a0f14'],
      plateStroke: '@metal',
      plateStrokeWidth: 3,
      innerBorder: '#d8b25f',
      innerBorderOpacity: 0.44,
      steel: '@gold',
      supportWidth: 11,
      tieWidth: 5.5,
      footFill: '@gold',
      footStroke: 'none',
      endFill: '@gold',
      endStroke: 'none',
      endStrokeWidth: 0,
      rivet: '#15110b',
      beamFill: '@gunmetal',
      beamStroke: '@gold',
      beamStrokeWidth: 2,
      beamTopLine: '#f4d998',
      beamTopOpacity: 0.55,
      trolleyFill: '@gold',
      trolleyStroke: 'none',
      trolleyStrokeWidth: 0,
      wheelFill: '#0a0f14',
      trolleyDetail: '#e3bf70',
      cn: '#efd28b',
      cable: '#ddb968',
      blockFill: '@gold',
      blockStroke: 'none',
      blockStrokeWidth: 0,
      ocean: ['#3a8aa5', '#0f465f', '#051a29'],
      land: '#d8a85e',
      landShade: '#f0c883',
      globeOutline: '#e2bd6d',
      sling: '#e6c170',
      grid: '#f0d59a',
      rule: '#d8b25f',
      wordmark: '#efd492',
      tagline: '#caa65e'
    }
  };

  const SMALL = {
    a: {
      badge: ['#d34335', '#8e1711'],
      badgeStroke: '#efc272',
      badgeStrokeWidth: 2.4,
      innerStroke: '#f3c67d',
      innerOpacity: 0.52,
      support: '#fff1dd',
      supportWidth: 7.5,
      beam: '#fff1dd',
      depth: '#7a1410',
      trolley: '#efb23e',
      cable: '#f4c77a',
      ocean: ['#4b9bb5', '#15506d', '#082033'],
      land: '#ffe2a4',
      landShade: '#edb85e',
      globeOutline: '#ffd58e',
      shade: '#061b2b',
      grid: '#ffffff'
    },
    b: {
      badge: ['#1a7ab9', '#0a4779'],
      badgeStroke: '#b7dcef',
      badgeStrokeWidth: 2.2,
      innerStroke: '#e8f4fb',
      innerOpacity: 0.32,
      support: '#f6fcff',
      supportWidth: 7.5,
      beam: '#f6fcff',
      depth: '#0a3f68',
      trolley: '#efb23e',
      cable: '#cce7f5',
      ocean: ['#49b7e0', '#126d9f', '#073452'],
      land: '#effaff',
      landShade: '#9ed7ec',
      globeOutline: '#f3fbff',
      shade: '#042035',
      grid: '#ffffff'
    },
    c: {
      badge: ['#2e3942', '#0c1117'],
      badgeStroke: '#d6b25e',
      badgeStrokeWidth: 2.8,
      innerStroke: '#e5c475',
      innerOpacity: 0.4,
      support: '#d7b25f',
      supportWidth: 7.5,
      beam: '#d7b25f',
      depth: '#070b0f',
      trolley: '#11171d',
      cable: '#e3c071',
      ocean: ['#3489a6', '#0f425c', '#051a2a'],
      land: '#d6a85c',
      landShade: '#efd08f',
      globeOutline: '#e3c171',
      shade: '#041725',
      grid: '#f0d99f'
    }
  };

  const BIG_LABELS = {
    a: '方案 A 宏矿红门头牌标志：对称行车梁上写着南通宏矿，吊钩吊起一颗旋转的地球。',
    b: '方案 B 远洋蓝工程图标志：蓝色线稿的对称行车梁上写着南通宏矿，吊钩吊起一颗旋转的地球。',
    c: '方案 C 黑钢金重工徽章标志：黑金铭牌中的对称行车梁上写着南通宏矿，吊钩吊起一颗旋转的地球。'
  };

  const SMALL_LABELS = {
    a: '方案 A 缩小版图标：红底米白的对称行车与金蓝色地球。',
    b: '方案 B 缩小版图标：蓝底白色的对称行车与金蓝色地球。',
    c: '方案 C 缩小版图标：黑金配色的对称行车与蓝色地球。'
  };

  function resolveTokens(source, id) {
    const output = { ...source };
    Object.keys(output).forEach((key) => {
      const value = output[key];
      if (typeof value === 'string' && value.startsWith('@')) {
        output[key] = `url(#${id}-${value.slice(1)})`;
      }
    });
    return output;
  }

  function bigDefs(scheme, p, id) {
    const defs = [
      `<clipPath id="${id}-clip"><circle r="72"/></clipPath>`,
      `<radialGradient id="${id}-ocean" cx="32%" cy="25%" r="92%"><stop offset="0" stop-color="${p.ocean[0]}"/><stop offset="0.56" stop-color="${p.ocean[1]}"/><stop offset="1" stop-color="${p.ocean[2]}"/></radialGradient>`,
      `<radialGradient id="${id}-shade" cx="42%" cy="36%" r="68%"><stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#04121b" stop-opacity="0.55"/></radialGradient>`
    ];

    if (p.plate) {
      defs.push(`<linearGradient id="${id}-plate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.plateGradient[0]}"/><stop offset="0.5" stop-color="${p.plateGradient[1]}"/><stop offset="1" stop-color="${p.plateGradient[2]}"/></linearGradient>`);
    }

    if (scheme === 'c') {
      defs.push(`<linearGradient id="${id}-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dca4"/><stop offset="0.26" stop-color="#c9a154"/><stop offset="0.5" stop-color="#f0d18b"/><stop offset="0.78" stop-color="#a57b32"/><stop offset="1" stop-color="#dfba6d"/></linearGradient>`);
      defs.push(`<linearGradient id="${id}-gunmetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c363e"/><stop offset="0.48" stop-color="#161d23"/><stop offset="1" stop-color="#242d35"/></linearGradient>`);
      defs.push(`<linearGradient id="${id}-metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dca4"/><stop offset="0.24" stop-color="#a67d36"/><stop offset="0.52" stop-color="#efd18a"/><stop offset="0.78" stop-color="#8d6729"/><stop offset="1" stop-color="#dec078"/></linearGradient>`);
    }

    return `<defs>${defs.join('')}</defs>`;
  }

  function buildBig(scheme) {
    const id = `lg-${scheme}-${++uid}`;
    const p = resolveTokens(BIG[scheme], id);

    let plate = '';
    if (p.plateType === 'chamfer') {
      plate = `
        <path d="M64 24 H856 L896 64 V586 L856 626 H64 L24 586 V64 Z" fill="${p.plateFill}" stroke="${p.plateStroke}" stroke-width="${p.plateStrokeWidth}" stroke-linejoin="round"/>
        <path d="M72 38 H848 L882 72 V578 L848 612 H72 L38 578 V72 Z" fill="none" stroke="${p.innerBorder}" stroke-width="1.4" opacity="${p.innerBorderOpacity}"/>
      `;
    } else if (p.plate) {
      plate = `
        <rect x="26" y="24" width="868" height="602" rx="30" fill="${p.plateFill}"/>
        <rect x="40" y="38" width="840" height="574" rx="21" fill="none" stroke="${p.innerBorder}" stroke-width="1.8" opacity="${p.innerBorderOpacity}"/>
      `;
    }

    const footStroke = p.footStroke !== 'none'
      ? ` stroke="${p.footStroke}" stroke-width="3.5"`
      : '';

    const supports = `
      <g fill="none" stroke="${p.steel}" stroke-linecap="round" stroke-linejoin="round">
        <path d="M186 204 L118 500 M216 204 L284 500 M734 204 L802 500 M704 204 L636 500" stroke-width="${p.supportWidth}"/>
        <path d="M161 356 H238 M759 356 H682" stroke-width="${p.tieWidth}"/>
      </g>
      <g fill="${p.footFill}"${footStroke}>
        <rect x="94" y="496" width="48" height="10" rx="5"/>
        <rect x="260" y="496" width="48" height="10" rx="5"/>
        <rect x="612" y="496" width="48" height="10" rx="5"/>
        <rect x="778" y="496" width="48" height="10" rx="5"/>
      </g>
    `;

    const tiles = [-320, 0, 320].map((offset) => `
      <g transform="translate(${offset} 0)">
        <g fill="${p.land}">${LAND}</g>
        <g fill="${p.landShade}" opacity="0.62">${LAND_LIGHT}</g>
      </g>
    `).join('');

    const globe = `
      <g transform="translate(460 394)">
        <circle r="72" fill="url(#${id}-ocean)"/>
        <g clip-path="url(#${id}-clip)">
          <g class="lg-rotor">${tiles}</g>
          <g fill="none" stroke="${p.grid}" stroke-width="1.05" opacity="0.21">${LATITUDES}</g>
          <ellipse cx="-27" cy="-38" rx="26" ry="12" transform="rotate(-30 -27 -38)" fill="#ffffff" opacity="0.15"/>
        </g>
        <circle r="72" fill="url(#${id}-shade)"/>
        <circle r="72" fill="none" stroke="${p.globeOutline}" stroke-width="2.4"/>
      </g>
    `;

    const blockStroke = p.blockStroke !== 'none'
      ? ` stroke="${p.blockStroke}" stroke-width="${p.blockStrokeWidth}"`
      : '';

    const load = `
      <g class="lg-load">
        <path d="M460 136 V297" fill="none" stroke="${p.cable}" stroke-width="3.6"/>
        <rect x="446" y="282" width="28" height="18" rx="5" fill="${p.blockFill}"${blockStroke}/>
        <path d="M460 297 v8 c0 15-21 19-28 8 c-5-9 0-19 10-22" fill="none" stroke="${p.cable}" stroke-width="5.2" stroke-linecap="round"/>
        ${globe}
        <path d="M397 361 C403 333 430 318 460 318 C490 318 517 333 523 361" fill="none" stroke="${p.sling}" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="460" cy="318" r="6" fill="none" stroke="${p.cable}" stroke-width="4"/>
      </g>
    `;

    const endStroke = p.endStroke !== 'none'
      ? ` stroke="${p.endStroke}" stroke-width="${p.endStrokeWidth}"`
      : '';

    const ends = `
      <g fill="${p.endFill}"${endStroke}>
        <rect x="134" y="118" width="26" height="102" rx="8"/>
        <rect x="760" y="118" width="26" height="102" rx="8"/>
      </g>
      ${p.rivet ? `<g fill="${p.rivet}"><circle cx="147" cy="126" r="2.8"/><circle cx="773" cy="126" r="2.8"/><circle cx="147" cy="212" r="2.8"/><circle cx="773" cy="212" r="2.8"/></g>` : ''}
    `;

    const beam = `
      <rect x="144" y="138" width="632" height="66" rx="9" fill="${p.beamFill}" stroke="${p.beamStroke}" stroke-width="${p.beamStrokeWidth}"/>
      <path d="M160 146 H760" fill="none" stroke="${p.beamTopLine}" stroke-width="2" stroke-linecap="round" opacity="${p.beamTopOpacity}"/>
    `;

    const beamText = `
      <g class="lg-cn" fill="${p.cn}" text-anchor="middle">
        <text x="361" y="186">南</text>
        <text x="427" y="186">通</text>
        <text x="493" y="186">宏</text>
        <text x="559" y="186">矿</text>
      </g>
    `;

    const trolleyStroke = p.trolleyStroke !== 'none'
      ? ` stroke="${p.trolleyStroke}" stroke-width="${p.trolleyStrokeWidth}"`
      : '';

    const trolley = `
      <g>
        <rect x="406" y="121" width="108" height="19" rx="5" fill="${p.trolleyFill}"${trolleyStroke}/>
        <rect x="431" y="103" width="58" height="22" rx="7" fill="${p.trolleyFill}"${trolleyStroke}/>
        <circle cx="419" cy="138" r="7.5" fill="${p.wheelFill}" stroke="${p.trolleyDetail}" stroke-width="2.4"/>
        <circle cx="501" cy="138" r="7.5" fill="${p.wheelFill}" stroke="${p.trolleyDetail}" stroke-width="2.4"/>
        <circle cx="460" cy="113" r="4" fill="${p.trolleyDetail}" opacity="0.82"/>
      </g>
    `;

    const lockup = `
      <g class="lg-lockup">
        <line x1="322" y1="548" x2="432" y2="548" stroke="${p.rule}" stroke-width="1.4"/>
        <line x1="488" y1="548" x2="598" y2="548" stroke="${p.rule}" stroke-width="1.4"/>
        <rect x="453.5" y="541.5" width="13" height="13" rx="1.5" transform="rotate(45 460 548)" fill="${p.rule}"/>
        <text x="462" y="581" text-anchor="middle" class="lg-wordmark" fill="${p.wordmark}">NANTONG HONGKUANG</text>
        <text x="461.5" y="604" text-anchor="middle" class="lg-tagline" fill="${p.tagline}">LIFTING THE WORLD WITH EASE</text>
      </g>
    `;

    const style = `<style>
      .lg-cn{font-family:"Microsoft YaHei","PingFang SC","Noto Sans SC","Source Han Sans SC",sans-serif;font-size:46px;font-weight:800}
      .lg-wordmark{font-family:"Bahnschrift","Arial Narrow",Arial,sans-serif;font-size:21px;font-weight:700;letter-spacing:5px}
      .lg-tagline{font-family:"Bahnschrift","Arial Narrow",Arial,sans-serif;font-size:10px;font-weight:600;letter-spacing:4px}
      .lg-rotor{animation:lg-spin 26s linear infinite}
      .lg-load{transform-box:view-box;transform-origin:460px 136px;animation:lg-sway 6.8s ease-in-out infinite alternate}
      @keyframes lg-spin{to{transform:translateX(-320px)}}
      @keyframes lg-sway{from{transform:rotate(-1.1deg)}to{transform:rotate(1.1deg)}}
      @media (prefers-reduced-motion:reduce){.lg-rotor,.lg-load{animation:none!important}}
    </style>`;

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 650" class="logo-svg logo-big" role="img" aria-labelledby="${id}-title">
      ${style}
      <title id="${id}-title">${BIG_LABELS[scheme]}</title>
      ${bigDefs(scheme, p, id)}
      ${plate}
      ${supports}
      ${load}
      ${ends}
      ${beam}
      ${beamText}
      ${trolley}
      ${lockup}
    </svg>`;
  }

  function buildIcon(scheme) {
    const id = `lg-icon-${scheme}-${++uid}`;
    const p = SMALL[scheme];

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" class="logo-svg logo-icon" role="img" aria-labelledby="${id}-title">
      <title id="${id}-title">${SMALL_LABELS[scheme]}</title>
      <defs>
        <linearGradient id="${id}-badge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.badge[0]}"/><stop offset="1" stop-color="${p.badge[1]}"/></linearGradient>
        <linearGradient id="${id}-ocean" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.ocean[0]}"/><stop offset="0.58" stop-color="${p.ocean[1]}"/><stop offset="1" stop-color="${p.ocean[2]}"/></linearGradient>
        <radialGradient id="${id}-shade" cx="42%" cy="36%" r="68%"><stop offset="0.55" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="${p.shade}" stop-opacity="0.55"/></radialGradient>
        <clipPath id="${id}-clip"><circle cx="64" cy="78.5" r="17"/></clipPath>
      </defs>
      <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#${id}-badge)" stroke="${p.badgeStroke}" stroke-width="${p.badgeStrokeWidth}"/>
      <rect x="10" y="10" width="108" height="108" rx="22" fill="none" stroke="${p.innerStroke}" stroke-width="1.4" opacity="${p.innerOpacity}"/>
      <g fill="none" stroke="${p.support}" stroke-linecap="round" stroke-linejoin="round">
        <path d="M28 51 L14 97 M100 51 L114 97" stroke-width="${p.supportWidth}"/>
        <path d="M9 97.5 H31 M97 97.5 H119" stroke-width="6"/>
      </g>
      <g fill="${p.beam}">
        <rect x="11" y="25" width="10" height="38" rx="4"/>
        <rect x="107" y="25" width="10" height="38" rx="4"/>
        <rect x="17" y="34" width="94" height="18" rx="4"/>
      </g>
      <rect x="23" y="53" width="82" height="4.5" rx="2.25" fill="${p.depth}" opacity="0.42"/>
      <rect x="49" y="20" width="30" height="14" rx="4" fill="${p.trolley}"/>
      <path d="M64 53 V62.5" fill="none" stroke="${p.cable}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="64" cy="78.5" r="17" fill="url(#${id}-ocean)"/>
      <g clip-path="url(#${id}-clip)">
        <g transform="translate(64 78.5) scale(0.88)">
          <g fill="${p.land}">${ICON_LAND}</g>
          <g fill="${p.landShade}" opacity="0.7">${ICON_LAND_LIGHT}</g>
          <g fill="none" stroke="${p.grid}" stroke-width="1" opacity="0.23">
            <path d="M-18-7 Q0-1 18-7"/>
            <path d="M-20 4 Q0 10 20 4"/>
          </g>
          <ellipse cx="-7" cy="-11" rx="8" ry="4" transform="rotate(-30 -7 -11)" fill="#ffffff" opacity="0.17"/>
        </g>
      </g>
      <circle cx="64" cy="78.5" r="17" fill="url(#${id}-shade)"/>
      <circle cx="64" cy="78.5" r="17" fill="none" stroke="${p.globeOutline}" stroke-width="2.2"/>
      <path d="M48.5 69.5 C54 61.5 74 61.5 79.5 69.5" fill="none" stroke="${p.cable}" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }

  function initPage() {
    document.querySelectorAll('[data-big-logo]').forEach((node) => {
      node.innerHTML = buildBig(node.dataset.bigLogo);
    });

    document.querySelectorAll('[data-icon-logo]').forEach((node) => {
      node.innerHTML = buildIcon(node.dataset.iconLogo);
    });

    const motionToggle = document.querySelector('#motion-toggle');
    if (motionToggle) {
      motionToggle.addEventListener('click', () => {
        const paused = document.body.classList.toggle('motion-off');
        motionToggle.setAttribute('aria-pressed', String(paused));
        const label = motionToggle.querySelector('.toggle-label');
        if (label) label.textContent = paused ? '播放动效' : '暂停动效';
      });
    }

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-download]');
      if (!trigger) return;

      const [scheme, type] = trigger.dataset.download.split('-');
      const source = type === 'big' ? buildBig(scheme) : buildIcon(scheme);
      const blob = new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${source}`], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `hongkuang-logo-${scheme}-${type}.svg`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
  } else {
    initPage();
  }
})();
