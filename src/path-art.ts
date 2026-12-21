/**
 * Plaatjes bij de leerpaden, voor de Startpagina en de pagina Lessen.
 * Eén getekend tafereel per pad, met vaste kleuren zodat het in licht en donker hetzelfde oogt.
 * De lampjes gloeien zacht (class="glow"); met minder beweging aan staan ze stil.
 */
import type { PadKleur } from './paths';
import { huidigBeeld } from './beeld';
import { PAD_SCHEMA } from './path-art-schema';
import { papier } from './schema-teken';

const leds = (xs: number[], y: number, colors: string[]): string => xs.map((x, i) =>
  '<g class="glow" style="animation-delay:' + (i * 0.35).toFixed(2) + 's"><circle cx="' + x + '" cy="' + y + '" r="9" fill="' + colors[i % colors.length] + '" opacity=".28"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="' + colors[i % colors.length] + '"/></g>').join('');

const holes = (x0: number, y0: number, cols: number, rows: number, step = 8): string => {
  let s = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += '<rect x="' + (x0 + c * step) + '" y="' + (y0 + r * step) + '" width="2.6" height="2.6" rx=".6" fill="#b9b2a2"/>';
  return s;
};

const ART: Record<Exclude<PadKleur, 'maken'>, string> = {
  /* Een prikbord met blokjes, draadjes en een rij brandende lampjes. */
  computer:
    '<rect x="14" y="22" width="172" height="86" rx="8" fill="#efe9dc" stroke="#cfc6b3"/>' +
    '<path d="M22 30h156M22 100h156" stroke="#d64541" stroke-width="2"/><path d="M22 35h156M22 95h156" stroke="#2f62c4" stroke-width="2"/>' +
    holes(26, 44, 19, 6) + '<rect x="96" y="44" width="6" height="46" fill="#ddd5c4"/>' +
    '<rect x="42" y="56" width="34" height="20" rx="2" fill="#22262b"/><rect x="118" y="56" width="34" height="20" rx="2" fill="#22262b"/>' +
    '<path d="M50 56c0-14 22-14 30-26M138 76c4 10 18 10 24 20M62 76c6 12 40 12 56 0" fill="none" stroke="#e08a1e" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M70 56c4-12 30-12 40-24" fill="none" stroke="#2f9e57" stroke-width="2.4" stroke-linecap="round"/>' +
    leds([60, 84, 108, 132], 14, ['#ffc23a']),
  /* Een micro:bit met een hartje van lampjes en twee programmeerblokken. */
  programmeren:
    '<rect x="40" y="16" width="120" height="88" rx="12" fill="#18323a"/>' +
    [[0, 1], [0, 3], [1, 0], [1, 2], [1, 4], [2, 0], [2, 4], [3, 1], [3, 3], [4, 2]].map(([r, c]) => '<g class="glow" style="animation-delay:' + ((r + c) * 0.15).toFixed(2) + 's"><circle cx="' + (76 + c * 12) + '" cy="' + (32 + r * 11) + '" r="4.2" fill="#ff5a4a"/></g>').join('') +
    [0, 1, 2, 3, 4].flatMap((r) => [0, 1, 2, 3, 4].map((c) => '<circle cx="' + (76 + c * 12) + '" cy="' + (32 + r * 11) + '" r="2" fill="#3c5a62"/>')).join('') +
    '<circle cx="56" cy="56" r="8" fill="#26444c" stroke="#8fa7ad" stroke-width="2"/><circle cx="144" cy="56" r="8" fill="#26444c" stroke="#8fa7ad" stroke-width="2"/>' +
    [0, 1, 2, 3, 4].map((i) => '<rect x="' + (52 + i * 22) + '" y="92" width="' + (i % 2 ? 8 : 14) + '" height="12" rx="2" fill="#d8a83a"/>').join('') +
    '<rect x="4" y="22" width="34" height="14" rx="5" fill="#7a3fb8"/><rect x="10" y="40" width="28" height="14" rx="5" fill="#9a64d4"/><rect x="162" y="66" width="34" height="14" rx="5" fill="#7a3fb8"/>',
  /* Een robotauto die naar een vlag rijdt, met een stippellijn erachter. */
  robots:
    '<path d="M18 98c30-30 70 10 112-14" fill="none" stroke="#c4501b" stroke-width="2.4" stroke-dasharray="5 6" stroke-linecap="round" opacity=".7"/>' +
    '<rect x="58" y="44" width="76" height="40" rx="12" fill="#f07a3c"/><rect x="72" y="34" width="48" height="16" rx="4" fill="#18323a"/>' +
    leds([84, 96, 108], 42, ['#ff5a4a']) +
    '<circle cx="74" cy="88" r="13" fill="#2a2e33"/><circle cx="74" cy="88" r="5" fill="#8c939b"/><circle cx="120" cy="88" r="13" fill="#2a2e33"/><circle cx="120" cy="88" r="5" fill="#8c939b"/>' +
    '<circle cx="138" cy="58" r="6" fill="#e6f4f3" stroke="#2a2e33" stroke-width="2"/><circle cx="138" cy="72" r="6" fill="#e6f4f3" stroke="#2a2e33" stroke-width="2"/>' +
    '<path d="M168 100V30" stroke="#5a5f66" stroke-width="3" stroke-linecap="round"/><path d="M168 30l22 9-22 9z" fill="#2f9e57"/>',
  /* Een plant in een pot met een vochtsensor in de grond, druppels en een zon. */
  sensoren:
    '<g class="glow"><circle cx="164" cy="26" r="16" fill="#ffc23a" opacity=".3"/><circle cx="164" cy="26" r="10" fill="#ffc23a"/></g>' +
    '<path d="M70 82h64l-8 30H78z" fill="#c96f3b"/><rect x="66" y="76" width="72" height="10" rx="3" fill="#d9844f"/>' +
    '<path d="M102 76V44" stroke="#2f8a3c" stroke-width="4" stroke-linecap="round"/><path d="M102 56c-22 0-28-16-26-24 14 0 26 8 26 24zM102 48c20 0 28-14 26-22-14 0-26 8-26 22z" fill="#3fae52"/>' +
    '<rect x="116" y="58" width="16" height="26" rx="2" fill="#2f62c4"/><path d="M120 84v14M128 84v14" stroke="#c9ccd1" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M40 46c0 6-8 6-8 0 0-4 4-10 4-10s4 6 4 10zM28 66c0 6-8 6-8 0 0-4 4-10 4-10s4 6 4 10zM52 70c0 6-8 6-8 0 0-4 4-10 4-10s4 6 4 10z" fill="#4aa3e0"/>',
  /* Een Pico op het prikbord met een stoplicht van drie lampjes. */
  pico:
    '<rect x="12" y="40" width="176" height="70" rx="8" fill="#efe9dc" stroke="#cfc6b3"/>' + holes(20, 48, 21, 7) +
    '<rect x="24" y="58" width="96" height="36" rx="4" fill="#1f7a45"/><rect x="16" y="68" width="12" height="16" rx="2" fill="#c9ccd1"/><rect x="64" y="66" width="18" height="18" rx="2" fill="#22262b"/>' +
    Array.from({ length: 11 }, (_, i) => '<circle cx="' + (34 + i * 8) + '" cy="62" r="1.8" fill="#e6c25a"/><circle cx="' + (34 + i * 8) + '" cy="90" r="1.8" fill="#e6c25a"/>').join('') +
    '<path d="M114 62c10-14 20-14 30-24M114 70c14-8 30-8 44-30M114 78c18 0 40-4 56-38" fill="none" stroke="#e08a1e" stroke-width="2.2" stroke-linecap="round"/>' +
    leds([144, 158, 172], 30, ['#2fb457', '#ffc23a', '#ff5a4a']),
  /* Een ESP32 met wifi-golven en een telefoon met een lampknop. */
  esp32:
    '<rect x="12" y="58" width="112" height="52" rx="8" fill="#efe9dc" stroke="#cfc6b3"/>' + holes(20, 66, 13, 5) +
    '<rect x="26" y="70" width="74" height="28" rx="3" fill="#1d1f24"/><rect x="30" y="74" width="26" height="20" rx="2" fill="#8c939b"/><path d="M62 76h30v4H66v4h26v4H66v4h26" fill="none" stroke="#e6c25a" stroke-width="1.6"/>' +
    '<path d="M48 50a20 20 0 0 1 28 0M54 42a32 32 0 0 1 40 0M42 58a10 10 0 0 1 16 0" fill="none" stroke="#2f62c4" stroke-width="2.6" stroke-linecap="round" transform="translate(4 0)"/>' +
    '<rect x="140" y="18" width="46" height="92" rx="8" fill="#22262b"/><rect x="145" y="26" width="36" height="72" rx="3" fill="#e6f4f3"/>' +
    '<rect x="150" y="34" width="26" height="6" rx="2" fill="#b9c4c6"/><rect x="150" y="46" width="18" height="5" rx="2" fill="#b9c4c6"/>' +
    '<rect x="150" y="74" width="26" height="14" rx="4" fill="#2f9e57"/>' + leds([163], 60, ['#ffc23a']),
  /* Een klein netwerk van neuronen: drie ingangen, twee lagen en één uitgang die gloeit, met een tekstballon. */
  ai:
    '<rect x="128" y="10" width="62" height="34" rx="10" fill="#e6f4f3" stroke="#0f7c86" stroke-width="2"/><path d="M140 44l-6 10 14-10" fill="#e6f4f3" stroke="#0f7c86" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M138 22h40M138 32h26" stroke="#0f7c86" stroke-width="3" stroke-linecap="round"/>' +
    '<g stroke="#9aa7b3" stroke-width="1.6" opacity=".8">' + [40, 70, 100].flatMap((y1) => [52, 88].map((y2) => '<path d="M30 ' + y1 + 'L80 ' + y2 + '"/>')).join('') + [52, 88].map((y) => '<path d="M80 ' + y + 'L130 70"/>').join('') + '</g>' +
    [40, 70, 100].map((y) => '<circle cx="30" cy="' + y + '" r="9" fill="#2b3640"/>').join('') + [52, 88].map((y) => '<circle cx="80" cy="' + y + '" r="10" fill="#0f7c86"/>').join('') +
    leds([130], 70, ['#ffc23a']),
  /* AI goed gebruiken: een chatvenster met een vraag, een antwoord met vinkje en een vergrootglas. */
  'ai-gebruiken':
    '<rect x="18" y="14" width="120" height="92" rx="10" fill="#f6eff9" stroke="#8a4b9e" stroke-width="2"/>' +
    '<rect x="62" y="26" width="66" height="16" rx="8" fill="#8a4b9e"/><rect x="28" y="50" width="84" height="14" rx="7" fill="#e5d3ec"/><rect x="28" y="70" width="60" height="14" rx="7" fill="#e5d3ec"/>' +
    '<circle cx="112" cy="88" r="11" fill="#2f9e57"/><path d="M106 88l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="168" cy="62" r="20" fill="none" stroke="#2b3640" stroke-width="5"/><path d="M182 77l16 16" stroke="#2b3640" stroke-width="7" stroke-linecap="round"/>' +
    leds([168], 62, ['#ffc23a']),
  /* AI in je werk: een werktas met een chatballon erboven. */
  'ai-werk':
    '<rect x="40" y="52" width="110" height="62" rx="8" fill="#e6f0f6" stroke="#2c6e8f" stroke-width="2.5"/>' +
    '<path d="M76 52V42a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v10M40 76h110" fill="none" stroke="#2c6e8f" stroke-width="2.5"/>' +
    '<rect x="86" y="70" width="18" height="12" rx="2" fill="#2c6e8f"/>' +
    '<path d="M150 14h56a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6h-34l-12 10v-10h-10a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z" fill="#fff" stroke="#2b3640" stroke-width="2"/>' +
    '<path d="M160 28h40M160 38h28" stroke="#2c6e8f" stroke-width="3" stroke-linecap="round"/>' +
    leds([178], 33, ['#ffc23a']),
  /* AI en de wereld: een wereldbol met een weegschaal ervoor. */
  'ai-wereld':
    '<circle cx="84" cy="62" r="44" fill="#fbefe8" stroke="#a0522d" stroke-width="2.5"/>' +
    '<path d="M40 62h88M84 18c-14 12-20 27-20 44s6 32 20 44M84 18c14 12 20 27 20 44s-6 32-20 44M48 40h72M48 84h72" fill="none" stroke="#a0522d" stroke-width="1.6" opacity=".7"/>' +
    '<path d="M168 30v66M150 104h36M140 42h56" stroke="#2b3640" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M140 42l-12 24h24zM196 42l-12 24h24z" fill="#e8c9b8" stroke="#2b3640" stroke-width="2" stroke-linejoin="round"/>' +
    leds([168], 30, ['#ffc23a']),
  /* AI van binnen: een rooster van getallen tussen twee lagen neuronen, met een vergrootglas. */
  'ai-binnen':
    '<g stroke="#9aa7b3" stroke-width="1.4" opacity=".8">' + [30, 60, 90].flatMap((y1) => [30, 60, 90].map((y2) => '<path d="M30 ' + y1 + 'L150 ' + y2 + '"/>')).join('') + '</g>' +
    '<rect x="62" y="22" width="56" height="76" rx="6" fill="#eef6f8" stroke="#155e75" stroke-width="2"/>' +
    ['0,4', '-1,2', '0,9', '2,1', '-0,3', '1,7'].map((v, i) => '<text x="90" y="' + (38 + i * 11) + '" text-anchor="middle" font-size="9" font-family="monospace" fill="#155e75">' + v + '</text>').join('') +
    [30, 60, 90].map((y) => '<circle cx="30" cy="' + y + '" r="9" fill="#2b3640"/>').join('') + [30, 60, 90].map((y) => '<circle cx="150" cy="' + y + '" r="9" fill="#155e75"/>').join('') +
    '<circle cx="168" cy="92" r="16" fill="none" stroke="#2b3640" stroke-width="4"/><path d="M180 104l12 12" stroke="#2b3640" stroke-width="6" stroke-linecap="round"/>' +
    leds([150], 30, ['#ffc23a']),
  /* AI bouwen en inzetten: een chatvenster met een tandwiel, een moersleutel en een vinkje. */
  'ai-bouwen':
    '<rect x="20" y="16" width="110" height="88" rx="10" fill="#f1f7f3" stroke="#2d7a4f" stroke-width="2"/><rect x="20" y="16" width="110" height="16" rx="8" fill="#2d7a4f"/>' +
    '<rect x="32" y="42" width="62" height="12" rx="6" fill="#d5e9dc"/><rect x="56" y="62" width="62" height="12" rx="6" fill="#2d7a4f"/><rect x="32" y="82" width="46" height="12" rx="6" fill="#d5e9dc"/>' +
    '<circle cx="160" cy="44" r="18" fill="#2b3640"/><circle cx="160" cy="44" r="7" fill="#f1f7f3"/>' +
    [0, 45, 90, 135, 180, 225, 270, 315].map((a) => '<rect x="156" y="20" width="8" height="8" rx="1" fill="#2b3640" transform="rotate(' + a + ' 160 44)"/>').join('') +
    '<path d="M146 106l28-28" stroke="#c4501b" stroke-width="7" stroke-linecap="round"/><circle cx="178" cy="74" r="8" fill="none" stroke="#c4501b" stroke-width="5"/>' +
    '<circle cx="118" cy="98" r="11" fill="#2f9e57"/><path d="M112 98l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  /* Een open pc-kast met moederbord, geheugenlatjes, een koeler en een schroevendraaier. */
  samenstellen:
    '<rect x="30" y="12" width="96" height="100" rx="6" fill="#2b3640"/><rect x="38" y="20" width="80" height="84" rx="3" fill="#1f5c45"/>' +
    '<circle cx="66" cy="44" r="14" fill="#8c939b"/><circle cx="66" cy="44" r="6" fill="#c9ccd1"/>' +
    '<rect x="90" y="28" width="5" height="34" rx="1" fill="#2f9e57"/><rect x="100" y="28" width="5" height="34" rx="1" fill="#2f9e57"/>' +
    '<rect x="44" y="74" width="68" height="10" rx="2" fill="#22262b"/><rect x="50" y="90" width="40" height="5" rx="2" fill="#e6c25a"/>' +
    '<path d="M140 104l34-34" stroke="#c4501b" stroke-width="9" stroke-linecap="round"/><path d="M174 70l14-14" stroke="#9aa7b3" stroke-width="4" stroke-linecap="round"/>' +
    leds([108], 98, ['#2fb457']),
  /* Twee computers met pakketjes over een lijn, en een slotje. */
  netwerk:
    '<rect x="10" y="40" width="50" height="36" rx="4" fill="#2b3640"/><rect x="15" y="45" width="40" height="24" rx="2" fill="#7fb8ef"/><rect x="26" y="78" width="18" height="6" fill="#2b3640"/>' +
    '<rect x="140" y="40" width="50" height="36" rx="4" fill="#2b3640"/><rect x="145" y="45" width="40" height="24" rx="2" fill="#7fb8ef"/><rect x="156" y="78" width="18" height="6" fill="#2b3640"/>' +
    '<path d="M60 58H140" stroke="#9aa7b3" stroke-width="2" stroke-dasharray="4 4"/>' + [74, 96, 118].map((x) => '<rect x="' + (x - 6) + '" y="52" width="12" height="12" rx="2" fill="#e8a10c"/>').join('') +
    '<rect x="88" y="16" width="24" height="18" rx="3" fill="#2f9e57"/><path d="M93 16v-5a7 7 0 0 1 14 0v5" fill="none" stroke="#2f9e57" stroke-width="3"/>' + leds([165], 100, ['#2fb457']),
  /* Een radio met een luidspreker en een antenne, geluidsgolven, en een klein tv-scherm met een golf erop. */
  apparaten:
    '<path d="M40 34L70 10" stroke="#2b3640" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="10" r="3" fill="#2b3640"/>' +
    '<rect x="14" y="34" width="90" height="62" rx="8" fill="#8a6500"/><circle cx="44" cy="65" r="20" fill="#2b3640"/><circle cx="44" cy="65" r="8" fill="#5b6470"/>' +
    '<rect x="72" y="46" width="24" height="10" rx="2" fill="#e6f4f3"/><path d="M78 46v10" stroke="#c4501b" stroke-width="2"/><circle cx="84" cy="78" r="6" fill="#c9ccd1"/>' +
    '<path d="M110 54a14 14 0 0 1 0 22M118 46a26 26 0 0 1 0 38" fill="none" stroke="#9aa7b3" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="134" y="30" width="56" height="42" rx="4" fill="#2b3640"/><rect x="139" y="35" width="46" height="32" rx="2" fill="#7fb8ef"/>' +
    '<path d="M142 51q5-12 10 0t10 0t10 0t10 0" fill="none" stroke="#14202b" stroke-width="2"/><rect x="155" y="74" width="14" height="6" fill="#2b3640"/>' + leds([162], 100, ['#ffc23a']),
  /* Een kluis met een draaislot, een sleutel en een rij geheimschrift die van letters naar bits gaat. */
  beveiliging:
    '<rect x="18" y="22" width="84" height="76" rx="6" fill="#4a5a6e"/><rect x="26" y="30" width="68" height="60" rx="4" fill="#2b3640"/>' +
    '<circle cx="60" cy="60" r="18" fill="#c9ccd1"/><circle cx="60" cy="60" r="6" fill="#4a5a6e"/>' + [0, 60, 120, 180, 240, 300].map((d) => '<path d="M60 44v5" stroke="#4a5a6e" stroke-width="2" transform="rotate(' + d + ' 60 60)"/>').join('') +
    '<circle cx="132" cy="36" r="10" fill="none" stroke="#e8a10c" stroke-width="5"/><path d="M142 36h40M170 36v9M178 36v7" stroke="#e8a10c" stroke-width="5" stroke-linecap="round"/>' +
    '<g font-family="monospace" font-size="13" font-weight="700"><text x="118" y="72" fill="#2b3640">HALLO</text><text x="118" y="92" fill="#4a5a6e">KDOOR</text></g>' + leds([186], 100, ['#2fb457']),
  /* Een zon, een windmolen en een zonnepaneel, een draad naar een huisje en een batterij die vol raakt. */
  energie:
    '<circle cx="30" cy="26" r="12" fill="#ffc23a"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map((d) => '<path d="M30 8v-4" stroke="#e8a10c" stroke-width="3" stroke-linecap="round" transform="rotate(' + d + ' 30 26)"/>').join('') +
    '<path d="M8 104h184" stroke="#2b3640" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M66 104l3-62h4l3 62z" fill="#e6e8eb"/><circle cx="71" cy="40" r="4" fill="#2b3640"/>' + [0, 120, 240].map((d) => '<path d="M71 40q7-14 0-30q-7 16 0 30z" fill="#c9ccd1" transform="rotate(' + d + ' 71 40)"/>').join('') +
    '<path d="M92 92l12-22h34l-12 22z" fill="#2f5d8f"/><path d="M98 81h34M110 70l-6 22M122 70l-6 22" stroke="#7fb8ef" stroke-width="1.5"/><path d="M114 92v12" stroke="#2b3640" stroke-width="3"/>' +
    '<path d="M144 104V72l20-16 20 16v32z" fill="#b03a2e"/><rect x="157" y="82" width="14" height="22" rx="2" fill="#2b3640"/>' +
    '<rect x="150" y="18" width="34" height="18" rx="3" fill="#2b3640"/><rect x="184" y="23" width="4" height="8" rx="1" fill="#2b3640"/><rect x="153" y="21" width="22" height="12" rx="1" fill="#2fb457"/>' +
    '<path d="M76 100h68" stroke="#e8a10c" stroke-width="2" stroke-dasharray="4 4"/>' + leds([164], 66, ['#ffc23a']),
  /* Een raket die opstijgt boven de bolle aarde, met een satelliet in een baan en de Maan. */
  ruimtevaart:
    '<rect x="8" y="8" width="184" height="104" rx="10" fill="#1d2140"/>' + [[24, 22], [60, 14], [150, 20], [176, 46], [36, 58], [112, 12]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="1.6" fill="#fff6d0"/>').join('') +
    '<circle cx="168" cy="26" r="11" fill="#e9e6d8"/><circle cx="164" cy="23" r="2.5" fill="#cfcabb"/><circle cx="171" cy="30" r="2" fill="#cfcabb"/>' +
    '<path d="M8 100q92-34 184 0v2a10 10 0 0 1-10 10H18a10 10 0 0 1-10-10z" fill="#2f7fc1"/><path d="M40 98q18-10 34-6t28 2v14H40z" fill="#2fb457"/>' +
    '<ellipse cx="100" cy="72" rx="78" ry="22" fill="none" stroke="#7fb8ef" stroke-width="1.5" stroke-dasharray="4 4"/>' +
    '<g transform="rotate(-20 150 62)"><rect x="142" y="56" width="16" height="12" rx="2" fill="#c9ccd1"/><rect x="124" y="58" width="16" height="8" fill="#e8a10c"/><rect x="160" y="58" width="16" height="8" fill="#e8a10c"/></g>' +
    '<path d="M72 30c7 6 10 16 10 28v14H62V58c0-12 3-22 10-28z" fill="#f2f2f2"/><circle cx="72" cy="50" r="4" fill="#7fb8ef"/>' +
    '<path d="M62 62l-8 12v6l8-4zM82 62l8 12v6l-8-4z" fill="#c4501b"/><path d="M65 72q7 22 14 0z" fill="#ffc23a"/><path d="M68 72q4 12 8 0z" fill="#fff6d0"/>',
  /* Een grafiek met een kromme die stijgt, de verhouding van een scherm, een macht en een procentteken. */
  wiskunde:
    '<rect x="10" y="10" width="112" height="94" rx="6" fill="#f4f6e6"/><path d="M24 22v68h90" stroke="#2b3640" stroke-width="3" stroke-linecap="round" fill="none"/>' +
    [[32, 14], [50, 24], [68, 36], [86, 52]].map(([x, h]) => '<rect x="' + x + '" y="' + (90 - h) + '" width="12" height="' + h + '" rx="2" fill="#c9d86a"/>').join('') +
    '<path d="M28 84q40-6 58-30t26-34" fill="none" stroke="#5c6b00" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="134" y="16" width="56" height="32" rx="3" fill="#2b3640"/><rect x="137" y="19" width="50" height="26" rx="1" fill="#7fb8ef"/>' +
    '<g font-family="sans-serif" font-weight="700"><text x="162" y="36" font-size="11" fill="#14202b" text-anchor="middle">16:9</text><text x="140" y="82" font-size="22" fill="#5c6b00">2</text><text x="153" y="70" font-size="13" fill="#5c6b00">10</text><text x="176" y="96" font-size="18" fill="#2b3640">%</text></g>' + leds([112], 20, ['#ffc23a']),
};

/** Het plaatje van een pad, als losse SVG. Het is versiering: de naam van het pad staat er altijd naast. */
export const pathArt = (key: PadKleur): string => {
  const k = key === 'maken' ? 'programmeren' : key, schema = huidigBeeld() === 'schema' ? PAD_SCHEMA[k] : undefined;
  /* Technisch tekent een schema (path-art-schema.ts); Speels en Helder tonen allebei dit tafereel. Zie beeld.ts. */
  if (schema) return schemaSvg('path-art', schema());
  return '<svg class="path-art" viewBox="0 0 200 120" aria-hidden="true" focusable="false">' + ART[k] + '</svg>';
};
/** Een schema op ruitjespapier, in de maat van de plaatjes bij paden en routes. */
export const schemaSvg = (cls: string, body: string): string =>
  '<svg class="' + cls + ' beeld-schema" viewBox="0 0 200 120" fill="none" stroke="#2a3946" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" font-family="monospace" aria-hidden="true" focusable="false">' + papier(200, 120) + body + '</svg>';
