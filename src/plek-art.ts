/**
 * De tekeningen van Om je heen (src/content/plekken.ts): vier plekken met dingen waar je op tikt.
 * Elk ding is een eigen groep met dezelfde sleutel als in plekken.ts. Als tegel (zonder links) is het dezelfde tekening.
 */
import type { Plek, PlekKey } from './content/plekken.ts';

const ink = '#183347', aqua = '#52dec5', gold = '#ffbf40', coral = '#ff795d', blue = '#65bafa', lilac = '#b39bff', wit = '#fff', grijs = '#c9d6dd', groen = '#6cc48a';
const r = (x: number, y: number, w: number, h: number, fill: string, rx = 4, extra = ''): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + fill + '"' + extra + '/>';
const c = (x: number, y: number, s: number, fill: string, extra = ''): string => '<circle cx="' + x + '" cy="' + y + '" r="' + s + '" fill="' + fill + '"' + extra + '/>';
const p = (d: string, fill = 'none', extra = ''): string => '<path d="' + d + '" fill="' + fill + '"' + extra + '/>';
const kaal = ' stroke="none"';

const ACHTER: Record<PlekKey, string> = {
  thuis: r(0, 0, 400, 300, '#e4eff2', 0, kaal) + r(0, 212, 400, 88, '#e6d3b8', 0, kaal) + p('M0 212H400') +
    r(62, 152, 122, 60, '#b9cdd6', 2) + r(60, 146, 126, 8, wit, 2) + p('M92 158v50') + r(240, 172, 146, 34, '#c79a6b', 4) + p('M313 172v34M252 206v8M374 206v8') +
    '<ellipse cx="272" cy="262" rx="66" ry="17" fill="#c79a6b"/>' + p('M236 276v14M308 276v14'),
  straat: r(0, 0, 400, 300, '#d6eefa', 0, kaal) + p('M0 206q60-22 130-10t140-4 130 6V300H0Z', '#a9d8a2', kaal) + r(0, 210, 400, 38, '#8b9aa5', 0, kaal) + p('M200 230h22m18 0h22m18 0h22m18 0h22m18 0h22M10 230h22m18 0h22m18 0h22', 'none', ' stroke="#fff"') +
    r(0, 248, 400, 52, '#c9bfae', 0, kaal) + p('M0 292H400M0 296H400') + p('M40 60q6-14 20-8 12-12 22 2 12 0 10 10H38q-4-2 2-4Z', wit, kaal + ' transform="translate(60 -26)"') + p('M40 60q6-14 20-8 12-12 22 2 12 0 10 10H38q-4-2 2-4Z', wit, kaal + ' transform="translate(228 6)"'),
  werk: r(0, 0, 400, 300, '#eceaf5', 0, kaal) + r(0, 210, 400, 90, '#cfc8e0', 0, kaal) + p('M0 210H400') + r(84, 174, 230, 8, '#c79a6b', 2) + p('M94 182v40M304 182v40'),
  ruimte: r(0, 0, 400, 300, '#12213a', 0, kaal) + [[110, 18], [150, 98], [292, 20], [390, 14], [204, 74], [80, 92], [310, 126], [190, 170], [396, 122], [88, 180], [320, 222], [240, 220]].map(([x, y]) => c(x, y, 1.6, wit, kaal)).join('') +
    p('M-20 300Q200 190 420 300Z', '#2f7fc1', ' stroke="#8fd0ff"') + p('M60 276q40-24 70-16t26 24q-40 14-96 16ZM250 254q44-4 76 20l-60 14q-30-16-16-34Z', groen, kaal),
};

const DINGEN: Record<PlekKey, Record<string, string>> = {
  thuis: {
    koelkast: r(10, 90, 46, 122, wit, 6) + p('M10 132H56M48 104v18M48 142v26') + r(17, 100, 14, 10, gold, 2) + r(20, 116, 9, 9, coral, 2),
    magnetron: r(72, 48, 62, 38, '#6f8796', 5) + r(77, 53, 38, 28, ink, 3) + p('M84 71q4-8 8 0t8 0 8 0', 'none', ' stroke="' + gold + '"') + c(125, 59, 3, aqua) + c(125, 71, 3, wit) + p('M66 88h74'),
    kookplaat: r(68, 142, 50, 5, ink, 2) + p('M76 120h34v18q0 4-4 4H80q-4 0-4-4Z', coral) + p('M110 126h12M74 120h38') + p('M86 114q-4-5 0-9m8 9q-4-5 0-9m8 9q-4-5 0-9'),
    kraan: p('M134 146h36l-4 12h-28Z', grijs) + p('M150 146v-24q0-10 10-10t8 10', 'none', ' stroke-width="6"') + p('M150 146v-24q0-10 10-10t8 10', 'none', ' stroke="' + grijs + '" stroke-width="2.5"') + p('M168 127v14', 'none', ' stroke="' + blue + '" stroke-width="3.5"') + p('M143 124h8'),
    wasmachine: r(126, 159, 50, 52, wit, 4) + p('M126 170H176') + c(151, 191, 14, blue) + p('M139 194q6-6 12 0t12 0') + c(134, 165, 2, coral) + p('M160 165h10'),
    lamp: p('M212 0v26') + p('M196 46a16 20 0 0 1 32 0Z', gold) + p('M203 46q9 12 18 0', wit) + p('M190 58l-5 5M212 62v8M234 58l5 5', 'none', ' stroke="#e09a12"'),
    stopcontact: r(194, 160, 34, 34, wit, 6) + c(211, 177, 11, '#dfe8ec') + c(206.5, 177, 2, ink) + c(215.5, 177, 2, ink),
    tv: r(252, 56, 116, 66, ink, 5) + p('M258 62h104v54H258Z', '#1d4d6b', kaal) + p('M258 116l28-30 20 18 18-24 38 36Z', aqua, kaal) + c(344, 74, 7, gold, kaal) + p('M310 122v0M300 122h20'),
    router: r(332, 154, 44, 16, wit, 4) + p('M340 154v-18M368 154v-18') + c(341, 162, 2, groen) + c(349, 162, 2, groen) + c(357, 162, 2, gold) + p('M348 142q6-6 12 0M344 136q10-10 20 0'),
    afstandsbediening: '<g transform="rotate(-14 272 252)">' + r(244, 243, 56, 17, ink, 7) + c(253, 251.5, 3, coral, kaal) + c(265, 251.5, 2.2, wit, kaal) + c(273, 251.5, 2.2, wit, kaal) + c(281, 251.5, 2.2, wit, kaal) + c(289, 251.5, 2.2, aqua, kaal) + '</g>' + p('M304 236q6 3 6 9M309 229q10 5 10 15', 'none', ' stroke="' + coral + '" stroke-dasharray="3 4"'),
  },
  straat: {
    windmolen: p('M40 82l-4 122h12L44 82Z', wit) + '<g class="plek-draai">' + p('M42 80q-6-18 0-40 6 22 0 40Zq18-4 35 11-22 5-35-11Zq-12 14-35 11 13-19 35-11Z', wit) + '</g>' + c(42, 80, 4, coral),
    vliegtuig: p('M158 42q-2-7 8-8h50q18 0 24 9-6 7-24 7h-48q-8 0-10-8Z', wit) + p('M188 46l-14 16h10l22-16M194 34l-10-13h9l17 13M163 35l-9-14h9l13 13', blue) + p('M222 40h7', 'none') + [184, 194, 204, 212].map((x) => c(x, 41, 1.5, ink, kaal)).join(''),
    zonnepaneel: r(96, 144, 70, 62, '#f3dcc0', 2) + p('M88 146l14-44h58l14 44Z', '#a8553f') + p('M104 138l9-29h40l9 29Z', '#1d4d8b') + p('M122 109l-5 29M144 109l5 29M108 124h50', 'none', ' stroke="#9fd0ff" stroke-width="1.5"') + r(122, 172, 18, 34, '#8a5a3c', 2) + r(102, 156, 14, 14, blue, 2) + r(146, 156, 14, 14, blue, 2),
    pinnen: r(190, 128, 78, 78, '#fbe8d8', 2) + p('M186 128l6-16h74l6 16Z', coral) + p('M202 112l-3 16M218 112l-1 16M240 112l1 16M256 112l3 16') + r(196, 140, 34, 42, blue, 2) + r(204, 156, 17, 24, ink, 3) + r(207, 159, 11, 7, aqua, 1, kaal) + p('M208 171h9M208 175h9', 'none', ' stroke="#fff" stroke-width="1.5"') + p('M208 150l14-6 4 7-14 6Z', gold) + r(238, 142, 22, 64, '#8a5a3c', 2),
    stoplicht: p('M304 180v28') + r(292, 128, 24, 54, ink, 7) + c(304, 138, 6.5, coral) + c(304, 155, 6.5, '#7d6a3a') + c(304, 172, 6.5, '#33604a'),
    zendmast: p('M362 62l-16 146h32ZM357 104h10M354 132h16M351 160h22M357 104l13 28-19 28 24 26M367 104l-13 28 19 28-24 26', 'none') + r(355, 48, 5, 18, wit, 2) + r(364, 48, 5, 18, wit, 2) + p('M348 48q-7 9 0 18M341 42q-11 15 0 30M376 48q7 9 0 18M383 42q11 15 0 30', 'none', ' stroke="' + coral + '"'),
    auto: p('M158 244v-12q0-8 12-9l12-13q3-3 8-3h26q5 0 8 4l11 12q12 1 12 10v11Z', coral) + p('M184 222l9-10h9v10ZM207 212h10l9 10h-19Z', '#d6eefa') + c(178, 245, 8, ink) + c(178, 245, 3, grijs) + c(227, 245, 8, ink) + c(227, 245, 3, grijs) + c(245, 233, 2.5, gold),
    fiets: c(300, 242, 13, 'none') + c(348, 242, 13, 'none') + p('M300 242l12-22h26l10 22M312 220l12 22 14-22M324 242h-24M312 220l-3-7h-7M338 220l-3-9h8', 'none', ' stroke="#0d6e8c" stroke-width="3"') + r(314, 224, 9, 14, gold, 2) + c(324, 242, 3.5, wit),
    trein: p('M0 250H200', 'none', ' stroke-width="1.5"') + p('M96 250l-9 8 9 7M80 265h22') + p('M10 292v-20q0-7 7-7h150q18 2 22 22v5Z', gold) + p('M10 282H187', 'none', ' stroke="#1d4d8b" stroke-width="4"') + r(20, 269, 22, 9, '#d6eefa', 2) + r(50, 269, 22, 9, '#d6eefa', 2) + r(80, 269, 22, 9, '#d6eefa', 2) + r(110, 269, 22, 9, '#d6eefa', 2) + p('M160 269h10q8 1 12 9h-22Z', '#d6eefa') + [30, 52, 140, 164].map((x) => c(x, 292, 4, ink)).join(''),
  },
  werk: {
    deur: r(12, 70, 48, 140, '#9b7bd0', 3) + r(20, 80, 32, 40, '#d6eefa', 2) + c(52, 146, 3, gold) + r(66, 132, 14, 24, ink, 3) + c(73, 138, 2.5, groen, kaal) + p('M70 146h6m-6 4h6', 'none', ' stroke="#fff" stroke-width="1.5"'),
    grafiek: r(94, 36, 86, 58, wit, 3) + p('M104 44v40h66') + r(110, 68, 9, 16, blue, 1) + r(125, 60, 9, 24, blue, 1) + r(140, 52, 9, 32, blue, 1) + p('M108 64l18-9 16-8 20-6m-7-1 7 1-3 6', 'none', ' stroke="' + coral + '"'),
    vergadering: r(204, 36, 92, 56, ink, 4) + [[209, aqua], [239, gold], [269, lilac]].map(([x, k]) => r(+x, 44, 24, 28, '#2d5570', 3, kaal) + c(+x + 12, 54, 5, k as string, kaal) + p('M' + (+x + 4) + ' 72q8-13 16 0Z', k as string, kaal)).join('') + p('M212 82h40m8 0h20', 'none', ' stroke="' + aqua + '"'),
    laptop: r(98, 126, 58, 38, ink, 4) + r(102, 130, 50, 30, '#d6eefa', 2, kaal) + p('M90 172l8-8h58l8 8Z', grijs) + r(120, 143, 14, 11, gold, 2) + p('M122 143v-3a5 5 0 0 1 10 0v3'),
    bericht: r(182, 124, 26, 48, ink, 5) + r(185, 129, 20, 36, wit, 2, kaal) + p('M188 134h14v9h-14ZM188 134l7 5 7-5', coral, ' stroke-width="1.5"') + p('M188 150h14m-14 5h9', 'none', ' stroke-width="1.5"') + c(208, 124, 7, coral) + p('M208 120v4m0 3v.2', 'none', ' stroke="#fff"'),
    chatbot: r(230, 110, 72, 48, ink, 4) + r(234, 114, 64, 40, wit, 2, kaal) + p('M266 158v14M252 173h28') + p('M240 120h30v12h-20l-6 5v-5h-4Z', gold, ' stroke-width="1.5"') + p('M292 135h-32v12h22l6 5v-5h4Z', aqua, ' stroke-width="1.5"') + p('M246 126h16M266 141h18', 'none', ' stroke-width="1.5"'),
    server: r(328, 68, 56, 142, '#33475a', 4) + [76, 98, 120, 142, 164, 186].map((y, i) => r(334, y, 44, 16, '#52687b', 2) + c(340, y + 8, 2.2, i % 3 === 1 ? gold : groen, kaal) + c(347, y + 8, 2.2, groen, kaal) + p('M355 ' + (y + 8) + 'h18', 'none', ' stroke="#c9d6dd" stroke-width="1.5"')).join(''),
    printer: p('M44 232h48v16H44Z', wit) + r(30, 246, 76, 30, '#8296a3', 5) + p('M42 268h52l5 18H37Z', wit) + p('M48 275h38m-40 5h30', 'none', ' stroke-width="1.5"') + c(96, 254, 2.5, groen, kaal),
    robotarm: r(300, 276, 44, 12, '#52687b', 3) + p('M322 276l-10-28 36-20 18 16', 'none', ' stroke-width="11"') + p('M322 276l-10-28 36-20 18 16', 'none', ' stroke="' + gold + '" stroke-width="7"') + c(312, 248, 6, wit) + c(348, 228, 6, wit) + p('M366 244l-6 10m6-10 10 4M360 254l4 5m12-11 1 8') + r(360, 266, 18, 18, coral, 2),
  },
  ruimte: {
    zon: c(18, 16, 46, gold, ' stroke="#ffdf95"') + p('M70 30l10 4M58 52l8 8M34 66l3 11', 'none', ' stroke="' + gold + '" stroke-width="4"') + p('M34 2q20 14 12 34', 'none', ' stroke="#e87b2c"'),
    ster: p('M242 12l5 16 16 5-16 5-5 16-5-16-16-5 16-5Z', wit, ' stroke="' + blue + '"'),
    satelliet: r(134, 50, 24, 22, grijs, 3) + r(100, 53, 30, 16, '#2b63a8', 1) + r(162, 53, 30, 16, '#2b63a8', 1) + p('M110 53v16M120 53v16M172 53v16M182 53v16M130 61h4m24 0h4') + p('M140 72q6 8 12 0M146 76v6', gold),
    maan: c(346, 66, 34, '#dfe3e8') + c(336, 54, 7, '#b9c1c9') + c(358, 72, 9, '#b9c1c9') + c(338, 82, 5, '#b9c1c9') + c(362, 48, 4, '#b9c1c9'),
    telescoop: '<g transform="rotate(-18 138 134)">' + r(108, 122, 52, 24, grijs, 3) + p('M160 120l12-5v38l-12-5Z', aqua) + r(98, 126, 10, 16, '#7d93a1', 2) + r(120, 146, 24, 8, '#2b63a8', 1) + r(120, 114, 24, 8, '#2b63a8', 1) + '</g>',
    station: r(222, 108, 56, 14, wit, 6) + r(242, 98, 14, 34, wit, 4) + [204, 214, 278, 288].map((x) => r(x, 92, 8, 20, '#2b63a8', 1) + r(x, 118, 8, 20, '#2b63a8', 1)).join('') + p('M204 115h18m56 0h18') + c(249, 115, 3, gold),
    mars: c(360, 174, 25, '#d8693f') + p('M338 168q16-8 24 0t20-4M344 188q14-6 28 0', 'none', ' stroke="#a8472a"') + p('M350 152q10-5 20 0Z', wit),
    puin: p('M232 182l12-6 6 10-10 6ZM276 172l14 4-6 10-12-4Z', grijs) + r(256, 190, 14, 8, '#2b63a8', 1) + c(264, 178, 4, gold) + p('M292 196l8 6m-8 0 8-6', 'none', ' stroke="#c9d6dd"') + p('M226 200q36 12 74-28', 'none', ' stroke="#7f97b8" stroke-dasharray="2 6"'),
    raket: p('M44 108q18 22 18 52v38H26v-38q0-30 18-52Z', wit) + p('M26 176l-9 22v10l9-6ZM62 176l9 22v10l-9-6Z', coral) + c(44, 154, 8, blue) + p('M44 108q8 9 12 20H32q4-11 12-20Z', coral) + p('M32 200h24l-5 18q-3 14-7 26-4-12-7-26Z', gold),
    poollicht: p('M128 246q8-24 4-38 14 10 22-2 8 12 22 2 10 8 24 0-4 18 4 36-38-12-76 2Z', '#57e39a', ' stroke="#b6ffd8" opacity=".8"') + p('M144 238v-20m18 16v-22m18 22v-20', 'none', ' stroke="#d9ffe9"'),
  },
};

const wd = (x: readonly [string, string], en: boolean): string => x[en ? 1 : 0];

/** De tekening. Met links zijn de dingen aan te tikken en staan er nummers bij, zonder is het een plaatje voor een tegel. */
export function plekArt(plek: Plek, en: boolean, links?: (les: string) => string): string {
  const dingen = plek.dingen.map((d, i) => {
    const g = DINGEN[plek.key][d.key] ?? '', [x, y, w, h] = d.vak;
    if (!links) return g;
    const mx = Math.max(11, x + 9), my = Math.max(11, y + 9);
    return '<a class="plek-ding" href="' + links(d.les) + '" data-ding="' + d.key + '" aria-label="' + wd(d.naam, en) + '">' + r(x, y, w, h, 'transparent', 8, ' class="plek-vak"') + g +
      '<g class="plek-nr">' + c(mx, my, 9, wit) + '<text x="' + mx + '" y="' + (my + 3.8) + '" text-anchor="middle">' + (i + 1) + '</text></g></a>';
  }).join('');
  return '<svg class="plek-art" viewBox="0 0 400 300" fill="none" stroke="' + ink + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"' + (links ? ' role="group" aria-label="' + wd(plek.titel, en) + '"' : ' aria-hidden="true"') + '>' + ACHTER[plek.key] + dingen + '</svg>';
}
/** Voor de test: heeft elk ding een tekening? */
export const heeftArt = (plek: PlekKey, ding: string): boolean => !!DINGEN[plek][ding];
