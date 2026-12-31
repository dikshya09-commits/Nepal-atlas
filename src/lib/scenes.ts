// @ts-nocheck — procedural SVG generator ported 1:1 from the prototype (pure string building).
/* NEPAL ATLAS — illustration engine. Used as the fallback whenever a real photo is missing. */
/* NEPAL ATLAS — procedural illustration engine.
   Artifact pages cannot load remote photos, so every "photograph" is a layered SVG scene
   generated from a destination's palette. In production, swap scene() for <img> photography. */
let curId = 'sc';
const rng = s => { s = (s % 2147483646) + 1; return () => (s = s * 16807 % 2147483647) / 2147483647; };
export const hash = (str: string | number): number => { let h = 7; for (const c of String(str)) h = (h * 31 + c.charCodeAt(0)) % 99991; return h; };

function ridge(r, y, amp, n, sharp, peaks = 2.2) {
  const ph = r() * 6, pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = -20 + t * 840;
    const base = Math.pow(Math.abs(Math.sin(t * Math.PI * peaks + ph)), sharp);
    const h = amp * (0.25 + 0.75 * base) * (0.75 + 0.25 * r());
    pts.push(`${x.toFixed(1)},${(y - h).toFixed(1)}`);
  }
  return `M-20,520 L${pts.join(' L')} L820,520Z`;
}
const lg = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;

function sky(p, id) {
  return { defs: lg(id + 's', [[0, p[0]], [1, p[1]]]) + `<radialGradient id="${id}g"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`,
    body: `<rect width="800" height="500" fill="url(#${id}s)"/><circle cx="560" cy="150" r="180" fill="url(#${id}g)" opacity=".55"/><circle cx="560" cy="150" r="26" fill="#fff" opacity=".7"/>` };
}
function snowy(r, id, p, y, amp, n, sharp) {
  return { defs: lg(id, [[0, '#ffffff'], [0.42, p[2]], [1, p[3]]]), body: `<path d="${ridge(r, y, amp, n, sharp, 1.6)}" fill="url(#${id})"/>` };
}
let mi = 0;
function mist(y, h, op = .55) { const g = curId + 'mi' + (++mi); return `<defs>${lg(g, [[0, '#fff', 0], [.5, '#fff', op], [1, '#fff', 0]])}</defs><rect x="-10" y="${y - h * .4}" width="820" height="${h * 1.8}" fill="url(#${g})"/>`; }
function pagoda(x, y, s, c) {
  let o = '', w = 46 * s, yy = y;
  o += `<rect x="${x - 16 * s}" y="${y - 10 * s}" width="${32 * s}" height="${10 * s}" fill="${c}"/>`;
  for (let i = 0; i < 3; i++) {
    const rw = w - i * 12 * s;
    o += `<path d="M${x - rw},${yy - 10 * s} L${x + rw},${yy - 10 * s} L${x + rw * .45},${yy - 26 * s} L${x - rw * .45},${yy - 26 * s}Z" fill="${c}"/>`;
    o += `<rect x="${x - rw * .32}" y="${yy - 38 * s}" width="${rw * .64}" height="${12 * s}" fill="${c}"/>`;
    yy -= 28 * s;
  }
  o += `<path d="M${x - 3 * s},${yy - 10 * s} L${x},${yy - 30 * s} L${x + 3 * s},${yy - 10 * s}Z" fill="${c}"/>`;
  return o;
}
function stupa(x, y, s, c, accent) {
  return `<rect x="${x - 120 * s}" y="${y - 22 * s}" width="${240 * s}" height="${22 * s}" fill="${c}" opacity=".9"/>
  <path d="M${x - 95 * s},${y - 22 * s} A${95 * s},${80 * s} 0 0 1 ${x + 95 * s},${y - 22 * s}Z" fill="#fbf8f2"/>
  <rect x="${x - 20 * s}" y="${y - 128 * s}" width="${40 * s}" height="${28 * s}" fill="${accent}"/>
  <path d="M${x - 9 * s},${y - 114 * s} q4,-4 8,0 M${x + 2 * s},${y - 114 * s} q4,-4 8,0" stroke="#22324a" stroke-width="${2.2 * s}" fill="none"/>
  <path d="M${x - 18 * s},${y - 128 * s} L${x},${y - 210 * s} L${x + 18 * s},${y - 128 * s}Z" fill="${accent}" opacity=".9"/>
  ${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${x - (17 - i * 2) * s}" x2="${x + (17 - i * 2) * s}" y1="${y - (138 + i * 10) * s}" y2="${y - (138 + i * 10) * s}" stroke="#fff" stroke-opacity=".5" stroke-width="${1.2 * s}"/>`).join('')}`;
}
function flags(x1, y1, x2, y2, n) {
  const cols = ['#2f6fb5', '#f4f1ea', '#c8392b', '#2f8a4e', '#e3b52b']; let o = `<path d="M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + 30} ${x2},${y2}" stroke="#555" stroke-width="1" fill="none"/>`;
  for (let i = 1; i < n; i++) {
    const t = i / n, x = x1 + (x2 - x1) * t, y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * ((y1 + y2) / 2 + 30) + t * t * y2;
    o += `<rect x="${x - 5}" y="${y}" width="10" height="13" fill="${cols[i % 5]}" transform="rotate(${(t - .5) * 18} ${x} ${y})"/>`;
  }
  return o;
}
function tree(x, y, s, c) { return `<rect x="${x - 2 * s}" y="${y - 40 * s}" width="${4 * s}" height="${40 * s}" fill="${c}"/><circle cx="${x}" cy="${y - 52 * s}" r="${20 * s}" fill="${c}"/><circle cx="${x - 14 * s}" cy="${y - 40 * s}" r="${14 * s}" fill="${c}"/><circle cx="${x + 14 * s}" cy="${y - 42 * s}" r="${15 * s}" fill="${c}"/>`; }
function house(x, y, s, c, lit) {
  return `<rect x="${x}" y="${y - 50 * s}" width="${44 * s}" height="${50 * s}" fill="${c}"/><path d="M${x - 6 * s},${y - 50 * s} L${x + 22 * s},${y - 66 * s} L${x + 50 * s},${y - 50 * s}Z" fill="${c}" opacity=".85"/>` +
    [0, 1].map(i => `<rect x="${x + (8 + i * 18) * s}" y="${y - 38 * s}" width="${9 * s}" height="${12 * s}" fill="${lit}"/>`).join('');
}

const kinds = {
  peaks(r, p, id) {
    const a = snowy(r, id + 'a', p, 300, 210, 46, 1.6), b = snowy(r, id + 'b', [p[0], p[1], p[2], p[3]], 360, 120, 30, 1.2);
    return { defs: a.defs + b.defs + lg(id + 'n', [[0, p[3]], [1, p[4]]]),
      body: a.body + mist(250, 70, .35) + `<g opacity=".9">${b.body}</g><path d="${ridge(r, 450, 70, 20, 1)}" fill="url(#${id}n)"/><path d="${ridge(r, 505, 40, 16, 1)}" fill="${p[4]}"/>` };
  },
  lake(r, p, id) {
    const a = snowy(r, id + 'a', p, 290, 190, 44, 1.7);
    const hills = ridge(r, 360, 60, 18, 1);
    return { defs: a.defs + lg(id + 'w', [[0, p[1]], [.5, p[0]], [1, p[3]]]),
      body: a.body + mist(250, 60, .35) + `<path d="${hills}" fill="${p[3]}"/><rect y="355" width="800" height="145" fill="url(#${id}w)"/>
      <svg x="0" y="356" width="800" height="144" viewBox="0 356 800 144" overflow="hidden"><g transform="translate(0,712) scale(1,-1)" opacity=".22">${a.body}</g></svg>
      ${[380, 405, 432, 462].map((y, i) => `<line x1="${120 + i * 70}" x2="${260 + i * 90}" y1="${y}" y2="${y}" stroke="#fff" stroke-opacity=".5"/>`).join('')}
      <path d="M440,420 q30,10 60,0 l-6,8 h-48z" fill="${p[4]}"/><line x1="470" y1="420" x2="470" y2="398" stroke="${p[4]}" stroke-width="2"/>
      <path d="${ridge(r, 520, 40, 12, 1)}" fill="${p[4]}" opacity=".9"/>` };
  },
  temple(r, p, id) {
    const hills = ridge(r, 300, 90, 20, 1.2);
    let roofs = '';
    for (let i = 0; i < 7; i++) roofs += pagoda(60 + i * 115 + r() * 20, 430 - r() * 10, .7 + r() * .55, p[4]);
    return { defs: lg(id + 'h', [[0, p[2]], [1, p[3]]]),
      body: `<path d="${hills}" fill="url(#${id}h)" opacity=".8"/>` + mist(300, 60, .4) + `<g opacity=".55">${[0, 1, 2, 3, 4, 5].map(i => pagoda(110 + i * 130, 395, .5, p[3])).join('')}</g>` + roofs + `<rect y="428" width="800" height="72" fill="${p[4]}"/>${flags(40, 300, 420, 270, 14)}` };
  },
  stupa(r, p, id) {
    return { defs: lg(id + 'g', [[0, p[2]], [1, p[3]]]),
      body: `<path d="${ridge(r, 380, 50, 18, 1)}" fill="${p[2]}"/>` + mist(330, 50, .45) + stupa(400, 440, 1.1, p[3], p[5]) + flags(400, 210, 40, 360, 16) + flags(400, 210, 780, 360, 16) +
        `<rect y="440" width="800" height="60" fill="url(#${id}g)"/>${tree(110, 450, .9, p[4])}${tree(700, 452, 1.1, p[4])}` };
  },
  jungle(r, p, id) {
    let trees = ''; for (let i = 0; i < 16; i++) trees += tree(-10 + i * 55 + r() * 20, 370 + r() * 20, .8 + r() * .7, p[3]);
    let grass = ''; for (let i = 0; i < 90; i++) { const x = r() * 820, h = 30 + r() * 50; grass += `<path d="M${x},500 q${4 - r() * 8},${-h / 2} ${10 - r() * 20},${-h}" stroke="${p[4]}" stroke-width="2.4" fill="none"/>`; }
    return { defs: lg(id + 'r', [[0, p[1]], [1, p[0]]]),
      body: `<path d="${ridge(r, 300, 60, 16, 1)}" fill="${p[2]}" opacity=".7"/>` + mist(280, 60, .5) + trees + `<path d="M-20,430 C200,400 400,450 820,415 L820,470 C500,490 300,450 -20,480Z" fill="url(#${id}r)"/>
      <path d="M520,430 c4,-26 30,-34 56,-30 c12,-12 22,-10 26,2 l8,-6 l-2,12 c8,8 6,22 -2,26 h-10 v-8 h-44 v8 h-12 c-12,-2 -20,-2 -20,-4z" fill="${p[4]}"/>` + grass };
  },
  desert(r, p, id) {
    let cols = ''; for (let i = 0; i < 26; i++) { const x = i * 32 + r() * 10, h = 80 + r() * 120; cols += `<path d="M${x},${430 - h} q14,-10 28,0 L${x + 32},440 L${x - 4},440Z" fill="${i % 2 ? p[3] : p[4]}" opacity="${.75 + r() * .25}"/>`; }
    let wall = `<rect x="300" y="390" width="220" height="44" fill="#d9c7a7"/>`; for (let i = 0; i < 8; i++) wall += `<rect x="${305 + i * 27}" y="${370 - r() * 20}" width="22" height="40" fill="${i % 3 ? '#e8dac0' : '#b9553f'}"/>`;
    const a = snowy(r, id + 'a', ['', '', '#eef2f6', p[2]], 250, 120, 30, 1.4);
    return { defs: a.defs + lg(id + 'd', [[0, p[2]], [1, p[3]]]),
      body: a.body + `<path d="${ridge(r, 330, 80, 14, .8)}" fill="url(#${id}d)"/>` + cols + wall + `<rect y="436" width="800" height="64" fill="${p[4]}"/>` };
  },
  ridge(r, p, id) {
    const a = snowy(r, id + 'a', p, 250, 140, 40, 1.6);
    let houses = ''; for (let i = 0; i < 9; i++) houses += house(150 + i * 58, 382 - Math.sin(i / 8 * Math.PI) * 18, .9 + r() * .3, p[4], p[5]);
    return { defs: a.defs, body: a.body + mist(230, 70, .45) + `<path d="${ridge(r, 330, 50, 18, 1)}" fill="${p[3]}" opacity=".75"/><path d="M-20,520 L-20,410 Q400,330 820,410 L820,520Z" fill="${p[4]}"/>` + houses + tree(80, 420, 1, p[4]) + tree(730, 420, 1.2, p[4]) };
  },
  plains(r, p, id) {
    let domes = ''; [[260, 1], [330, 1.25], [400, 1.6], [470, 1.25], [540, 1]].forEach(([x, s]) => { domes += `<rect x="${x - 22 * s}" y="${330 - 40 * s}" width="${44 * s}" height="${40 * s + 40}" fill="#fbf7ef"/><path d="M${x - 24 * s},${330 - 40 * s} q${24 * s},${-50 * s} ${48 * s},0z" fill="#fbf7ef"/><line x1="${x}" x2="${x}" y1="${330 - 80 * s}" y2="${330 - 100 * s}" stroke="${p[5]}" stroke-width="3"/>`; });
    let arches = ''; for (let i = 0; i < 9; i++) arches += `<path d="M${226 + i * 40},372 v-22 q10,-14 20,0 v22z" fill="${p[3]}" opacity=".5"/>`;
    return { defs: lg(id + 'w', [[0, p[1]], [1, p[0]]]),
      body: `<rect y="360" width="800" height="20" fill="${p[2]}"/>` + domes + `<rect x="220" y="330" width="360" height="45" fill="#f6efe2"/>` + arches + `<rect y="375" width="800" height="125" fill="url(#${id}w)"/><svg x="0" y="375" width="800" height="125" viewBox="0 375 800 125" overflow="hidden"><g transform="translate(0,750) scale(1,-1)" opacity=".2">${domes}</g></svg>` + tree(80, 380, 1.1, p[4]) + tree(720, 380, 1, p[4]) };
  }
};

/* overlays for experiences and stays */
const overlays = {
  Paragliding: (p) => `<g transform="translate(560 140)"><path d="M-70,0 Q0,-40 70,0 Q0,-22 -70,0Z" fill="${p[5]}"/><path d="M-66,0 L0,70 M66,0 L0,70 M-30,-12 L0,70 M30,-12 L0,70" stroke="#333" stroke-width=".8"/><circle cx="0" cy="74" r="6" fill="#222"/></g>`,
  'Mountain Flights': () => `<g transform="translate(520 120) rotate(-8)"><path d="M0,0 h120 q14,0 14,8 q0,8 -14,8 h-120z M40,8 l20,-34 h12 l-8,34z M40,10 l20,30 h12 l-8,-30z M8,8 l-8,-18 h8 l12,18z" fill="#fff"/></g>`,
  Rafting: (p) => `<g transform="translate(360 455)"><ellipse rx="70" ry="14" fill="${p[5]}"/>${[-40, -12, 16, 44].map(x => `<circle cx="${x}" cy="-18" r="7" fill="#222"/><line x1="${x}" y1="-14" x2="${x + 20}" y2="10" stroke="#222" stroke-width="2"/>`).join('')}</g>`,
  Trekking: () => `<path d="M80,500 C200,460 260,470 330,430 S480,390 560,360" stroke="#fff" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" fill="none" opacity=".9"/><g transform="translate(318 430)"><circle r="6" cy="-30" fill="#222"/><path d="M-6,-22 h12 l3,22 h-18z" fill="#B95A42"/><line x1="-3" y1="0" x2="-6" y2="16" stroke="#222" stroke-width="3"/><line x1="3" y1="0" x2="6" y2="16" stroke="#222" stroke-width="3"/></g>`,
  Mountaineering: () => `<path d="M560,160 l-40,60 l30,-10 l-30,70" stroke="#fff" stroke-width="2" stroke-dasharray="6 6" fill="none"/><path d="M556,150 v-28 l24,8 l-24,8" fill="#B95A42"/>`,
  'Jungle Safari': (p) => `<g transform="translate(160 440)"><rect x="0" y="-40" width="120" height="34" rx="6" fill="#4a5a3a"/><rect x="10" y="-62" width="96" height="24" fill="none" stroke="#2a2a2a" stroke-width="3"/><circle cx="25" cy="0" r="12" fill="#222"/><circle cx="95" cy="0" r="12" fill="#222"/></g>`,
  Photography: () => `<g transform="translate(600 360)" stroke="#fff" stroke-width="2" fill="none" opacity=".85"><rect x="-40" y="-28" width="80" height="56" rx="8"/><circle r="17"/><rect x="18" y="-38" width="16" height="10"/></g>`,
  'Spiritual Experiences': () => `<g opacity=".9">${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${300 + i * 50} 455)"><path d="M-8,0 q8,-26 16,0z" fill="#ffd27a"/><rect x="-9" y="0" width="18" height="10" fill="#8a5a2b"/></g>`).join('')}</g>`,
  'Cultural Tours': () => '', 'Local Food Tours': () => ''
};

export function scene(kind: string, pal: string[], seed: string | number = 1, opts: Record<string, unknown> = {}): string {
  const id = 'sc' + hash(kind + '|' + seed + '|' + pal.join('') + '|' + JSON.stringify(opts)); curId = id; mi = 0; const r = rng(hash(seed) + kind.length * 101);
  const s = sky(pal, id), k = (kinds[kind] || kinds.peaks)(r, pal, id);
  const ov = opts.overlay && overlays[opts.overlay] ? overlays[opts.overlay](pal) : '';
  const lodge = opts.stay ? `<g transform="translate(${opts.flip ? 140 : 470} 500)"><rect x="0" y="-120" width="230" height="120" fill="${pal[4]}"/><path d="M-16,-120 L115,-176 L246,-120Z" fill="${pal[3]}"/>${[0, 1, 2, 3].map(i => [0, 1].map(j => `<rect x="${18 + i * 52}" y="${-102 + j * 46}" width="30" height="30" fill="${pal[5]}" opacity=".95"/>`).join('')).join('')}<rect x="96" y="-44" width="38" height="44" fill="${pal[1]}"/></g>` : '';
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${(opts.label || '').replace(/"/g, '&quot;')}"><defs>${s.defs}${k.defs}</defs>${s.body}${k.body}${ov}${lodge}</svg>`;
}

/* plates for the food section — top-down illustrated dishes */
const plates = {
  'dal-bhat': [['c', 400, 250, 80, '#fbf7ee'], ['c', 545, 175, 52, '#e0a93a'], ['c', 560, 330, 46, '#5f8a3a'], ['c', 250, 330, 40, '#b8452e'], ['c', 255, 165, 40, '#c97a2a'], ['e', 410, 380, 70, 18, '#e9d6a2']],
  thakali: [['c', 400, 250, 84, '#7a5a3a'], ['c', 550, 170, 48, '#3c2a1e'], ['c', 565, 320, 44, '#4f7a2e'], ['c', 240, 320, 42, '#c9a23a'], ['c', 250, 170, 40, '#8a3a22'], ['c', 400, 400, 22, '#f0d070']],
  momo: [['m', 330, 200], ['m', 420, 180], ['m', 500, 230], ['m', 300, 290], ['m', 390, 280], ['m', 480, 320], ['m', 370, 370], ['c', 600, 380, 42, '#d4552a']],
  'samay-baji': [['c', 400, 250, 70, '#efe4c8'], ['c', 520, 160, 36, '#3a2a1e'], ['c', 560, 270, 36, '#a6421f'], ['c', 280, 160, 30, '#f5d65a'], ['c', 260, 300, 38, '#c98a3a'], ['c', 440, 380, 32, '#e1c27a'], ['c', 330, 390, 22, '#7a9a3a']],
  choila: [['b', 330, 210, '#7a2a18'], ['b', 420, 250, '#8a3018'], ['b', 360, 310, '#6e2614'], ['b', 470, 190, '#7d2c18'], ['c', 560, 330, 50, '#efe4c8'], ['c', 250, 330, 24, '#5f8a3a']],
  'sel-roti': [['r', 340, 210, 70], ['r', 460, 290, 70], ['r', 330, 360, 50]],
  chatamari: [['c', 400, 250, 150, '#efe0b5'], ['c', 400, 250, 150, 'url(#dots)'], ['c', 360, 220, 30, '#f5d65a'], ['c', 450, 300, 14, '#c9392b'], ['c', 330, 300, 12, '#c9392b'], ['c', 470, 200, 12, '#5f8a3a']],
  yomari: [['y', 320, 230], ['y', 470, 220], ['y', 400, 340]],
  gundruk: [['c', 400, 250, 120, '#6b5a22'], ['c', 400, 250, 120, 'url(#leaf)'], ['c', 360, 220, 12, '#d9a441'], ['c', 450, 290, 10, '#d9a441']],
  dhido: [['c', 380, 250, 80, '#8a6a3a'], ['c', 545, 175, 46, '#5f7a2e'], ['c', 545, 330, 46, '#c9a23a'], ['c', 250, 300, 36, '#3c2a1e'], ['c', 380, 250, 20, '#f0d070']]
};
export function plate(id: string, bg = "#173D35"): string {
  const it = plates[id] || plates['dal-bhat'];
  const shapes = it.map(([t, x, y, a, b, c]) => {
    if (t === 'c') return `<circle cx="${x}" cy="${y}" r="${a}" fill="${b}"/>`;
    if (t === 'e') return `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
    if (t === 'm') return `<g transform="translate(${x} ${y})"><circle r="36" fill="#f7efe0"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<path d="M0,-4 q${(Math.cos(k * .785) * 14).toFixed(1)},${(Math.sin(k * .785) * 6 - 6).toFixed(1)} ${(Math.cos(k * .785) * 24).toFixed(1)},${(Math.sin(k * .785) * 22).toFixed(1)}" stroke="#ddd0b4" stroke-width="2" fill="none"/>`).join('')}<circle cy="-4" r="6" fill="#efe3c8"/></g>`;
    if (t === 'b') return `<rect x="${x - 30}" y="${y - 22}" width="60" height="44" rx="12" fill="${a}" transform="rotate(${x % 40 - 20} ${x} ${y})"/>`;
    if (t === 'r') return `<circle cx="${x}" cy="${y}" r="${a}" fill="none" stroke="#b5702a" stroke-width="${a * .45}"/><circle cx="${x}" cy="${y}" r="${a}" fill="none" stroke="#d9a050" stroke-width="${a * .2}"/>`;
    if (t === 'y') return `<path d="M${x - 50},${y} q50,-70 100,0 q-30,30 -70,26 l-38,20z" fill="#f2ead8"/><circle cx="${x + 30}" cy="${y - 6}" r="4" fill="#7a4a1e"/>`;
    return '';
  }).join('');
  return `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of ${id.replace(/-/g, ' ')}"><defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="3" fill="#a8562a" opacity=".55"/></pattern><pattern id="leaf" width="30" height="16" patternUnits="userSpaceOnUse"><path d="M0,8 q15,-10 30,0 q-15,10 -30,0" fill="#4a3f14"/></pattern><radialGradient id="pl"><stop offset=".8" stop-color="#d7cdb8"/><stop offset="1" stop-color="#9c937f"/></radialGradient></defs>
  <rect width="800" height="500" fill="${bg}"/><circle cx="400" cy="250" r="235" fill="#000" opacity=".2" transform="translate(10 14)"/><circle cx="400" cy="250" r="232" fill="url(#pl)"/><circle cx="400" cy="250" r="200" fill="#e9e2d2"/>${shapes}</svg>`;
}

