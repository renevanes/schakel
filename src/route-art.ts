/**
 * Plaatjes bij de routes (Kies je route op Lessen, en de kop van een routepagina).
 * Elke route heeft een eigen tafereel bij zijn vraag, zodat geen twee kaarten hetzelfde plaatje tonen en een route
 * niet lijkt op het pad met dezelfde kleur (wens Rene, 18 dec 2026). Zelfde maat en stijl als `path-art.ts`:
 * vaste kleuren, lampjes die zacht gloeien (class="glow"), en het is versiering: de naam staat er altijd naast.
 */

import { huidigBeeld } from './beeld.ts';
import { schemaSvg } from './schema-teken.ts';
import { ROUTE_SCHEMA } from './path-art-schema.ts';

const glow = (x: number, y: number, c: string, i = 0): string =>
  '<g class="glow" style="animation-delay:' + (i * 0.35).toFixed(2) + 's"><circle cx="' + x + '" cy="' + y + '" r="9" fill="' + c + '" opacity=".28"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="' + c + '"/></g>';

/** Een scherm met voet: x, y = linksboven, b x h = buitenmaat. */
const screen = (x: number, y: number, b: number, h: number, inner = '#e6f4f3'): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + b + '" height="' + h + '" rx="4" fill="#2b3640"/><rect x="' + (x + 5) + '" y="' + (y + 5) + '" width="' + (b - 10) + '" height="' + (h - 10) + '" rx="2" fill="' + inner + '"/>';

const pins = (x0: number, y0: number, n: number, step: number, vertical: boolean, len = 6): string =>
  Array.from({ length: n }, (_, i) => vertical
    ? '<rect x="' + x0 + '" y="' + (y0 + i * step) + '" width="' + len + '" height="3" rx="1" fill="#c9ccd1"/>'
    : '<rect x="' + (x0 + i * step) + '" y="' + y0 + '" width="3" height="' + len + '" rx="1" fill="#c9ccd1"/>').join('');

export const ROUTE_ART: Record<string, string> = {
  /* Van chip tot chatbot: een chip links, een rij signalen naar een netwerk, en een tekstballon rechts. */
  'ai-van-chip-tot-chatbot':
    pins(24, 42, 5, 9, true, 7) + pins(69, 42, 5, 9, true, 7) +
    '<rect x="30" y="36" width="40" height="48" rx="4" fill="#22262b"/><circle cx="37" cy="43" r="2.4" fill="#5b6470"/><text x="50" y="66" text-anchor="middle" font-family="monospace" font-size="9" font-weight="700" fill="#9aa7b3">AI</text>' +
    '<path d="M78 60h18" stroke="#9aa7b3" stroke-width="2" stroke-dasharray="3 3"/>' +
    '<g stroke="#9aa7b3" stroke-width="1.4" opacity=".8"><path d="M100 46l22 14M100 74l22-14M100 46l22 28M100 74l22-28M122 46l20 14M122 74l20-14"/></g>' +
    '<circle cx="100" cy="46" r="6" fill="#2b3640"/><circle cx="100" cy="74" r="6" fill="#2b3640"/><circle cx="122" cy="46" r="6" fill="#0f7c86"/><circle cx="122" cy="74" r="6" fill="#0f7c86"/>' +
    glow(142, 60, '#ffc23a') +
    '<rect x="150" y="18" width="44" height="30" rx="9" fill="#e6f4f3" stroke="#0f7c86" stroke-width="2"/><path d="M158 48l-4 9 12-9" fill="#e6f4f3" stroke="#0f7c86" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="162" cy="33" r="3" fill="#0f7c86"/><circle cx="172" cy="33" r="3" fill="#0f7c86"/><circle cx="182" cy="33" r="3" fill="#0f7c86"/>',
  /* AI op het werk: een laptop op een bureau met een chatvenster, een kopje en een vinkje bij het antwoord. */
  'ai-op-het-werk':
    '<rect x="8" y="98" width="184" height="6" rx="3" fill="#b9a88a"/>' +
    '<rect x="40" y="20" width="104" height="70" rx="6" fill="#2b3640"/><rect x="46" y="26" width="92" height="58" rx="3" fill="#f4f7f8"/>' +
    '<path d="M30 90h124l-8 8H38z" fill="#5b6470"/>' +
    '<rect x="52" y="32" width="50" height="12" rx="5" fill="#cfe7e5"/><rect x="80" y="50" width="52" height="12" rx="5" fill="#0f7c86"/><rect x="52" y="68" width="40" height="10" rx="5" fill="#cfe7e5"/>' +
    '<circle cx="132" cy="73" r="8" fill="#2f9e57"/><path d="M128 73l3 3 5-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M160 74h20v20a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6z" fill="#e8a10c"/><path d="M180 80a6 6 0 0 1 0 10" fill="none" stroke="#e8a10c" stroke-width="3"/>' +
    '<path d="M166 66c0-5 4-5 4-10M174 66c0-5 4-5 4-10" fill="none" stroke="#9aa7b3" stroke-width="2" stroke-linecap="round"/>',
  /* Beveiliging: een schild met een slot voor een server; aanvallen (rode pijlen) ketsen erop af. */
  beveiliging:
    '<rect x="132" y="22" width="52" height="80" rx="5" fill="#2b3640"/>' +
    [0, 1, 2, 3].map((i) => '<rect x="138" y="' + (30 + i * 18) + '" width="40" height="12" rx="2" fill="#3d4b59"/>').join('') +
    [0, 1, 2, 3].map((i) => glow(170, 36 + i * 18, i === 2 ? '#ffc23a' : '#2fb457', i)).join('') +
    '<path d="M100 18l32 12v28c0 22-14 36-32 44-18-8-32-22-32-44V30z" fill="#1d6fc0"/><path d="M100 26l24 9v23c0 17-10 28-24 35z" fill="#3b8be0" opacity=".55"/>' +
    '<rect x="89" y="54" width="22" height="18" rx="3" fill="#f4f7f8"/><path d="M94 54v-6a6 6 0 0 1 12 0v6" fill="none" stroke="#f4f7f8" stroke-width="3"/><circle cx="100" cy="62" r="2.5" fill="#1d6fc0"/>' +
    '<g stroke="#d64541" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 40h40l8 8M54 48l-2-9M62 48l-9 1"/><path d="M14 84h40l8-8M54 76l-2 9M62 76l-9-1"/></g>' +
    '<g stroke="#e8a10c" stroke-width="2.4" stroke-linecap="round"><path d="M66 38l-8-4M66 86l-8 4M64 62h-9"/></g>',
  /* Geheimschrift en certificaten: een envelop met een zegel en een getekend bewijs met een rozet. */
  'geheimschrift-en-certificaten':
    '<rect x="14" y="40" width="92" height="62" rx="5" fill="#f4f7f8" stroke="#9aa7b3" stroke-width="2"/><path d="M14 44l46 34 46-34" fill="none" stroke="#9aa7b3" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="60" cy="76" r="11" fill="#c0392b"/><path d="M55 76h10M60 71v10" stroke="#f2b8b1" stroke-width="2" stroke-linecap="round"/>' +
    '<g font-family="monospace" font-size="10" font-weight="700" fill="#4a5a6e"><text x="18" y="30">X7#Q9!</text><text x="62" y="22">%k2@</text></g>' +
    '<rect x="116" y="14" width="74" height="92" rx="4" fill="#fbf6e9" stroke="#c9b37a" stroke-width="2"/><rect x="122" y="20" width="62" height="80" rx="2" fill="none" stroke="#e1cf9c" stroke-width="1.4"/>' +
    '<path d="M130 32h46M134 42h38M130 52h46M136 60h34" stroke="#b6a27a" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M146 82l-6 18 7-4 4 7 2-17M160 82l6 18-7-4-4 7-2-17" fill="#2f62c4"/><circle cx="153" cy="78" r="11" fill="#e8a10c"/><circle cx="153" cy="78" r="6" fill="none" stroke="#fbf6e9" stroke-width="1.6"/>',
  /* Inloggen op het werk: een inlogvenster met wachtwoordpuntjes en een toegangspas aan een koord. */
  'inloggen-op-het-werk':
    screen(14, 16, 108, 82, '#f4f7f8') + '<rect x="58" y="98" width="20" height="8" fill="#2b3640"/>' +
    '<circle cx="68" cy="36" r="9" fill="#4a5a6e"/><path d="M54 56a14 12 0 0 1 28 0z" fill="#4a5a6e"/>' +
    '<rect x="30" y="62" width="76" height="12" rx="3" fill="#fff" stroke="#c9ccd1"/>' + [0, 1, 2, 3, 4, 5].map((i) => '<circle cx="' + (38 + i * 9) + '" cy="68" r="2.4" fill="#2b3640"/>').join('') +
    '<rect x="40" y="80" width="56" height="10" rx="3" fill="#4a5a6e"/>' +
    '<path d="M160 6l-8 40M160 6l8 40" stroke="#c0392b" stroke-width="3" fill="none"/>' +
    '<rect x="136" y="44" width="48" height="64" rx="6" fill="#f4f7f8" stroke="#4a5a6e" stroke-width="2"/><rect x="152" y="40" width="16" height="8" rx="2" fill="#9aa7b3"/>' +
    '<rect x="146" y="56" width="28" height="24" rx="3" fill="#cfd6dd"/><circle cx="160" cy="64" r="5" fill="#4a5a6e"/><path d="M151 78a9 7 0 0 1 18 0z" fill="#4a5a6e"/>' +
    '<path d="M146 88h28M146 96h18" stroke="#9aa7b3" stroke-width="3" stroke-linecap="round"/>',
  /* Digitaal veilig werken: een telefoon met een nepbericht aan een vishaak (rood kruis) en een map op slot. */
  'digitaal-veilig':
    '<path d="M60 4v26a10 10 0 0 1-20 0" fill="none" stroke="#5b6470" stroke-width="3" stroke-linecap="round"/><path d="M40 30l-4-5" stroke="#5b6470" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="16" y="38" width="64" height="44" rx="4" fill="#fff4e0" stroke="#e8a10c" stroke-width="2"/><path d="M16 42l32 22 32-22" fill="none" stroke="#e8a10c" stroke-width="2" stroke-linejoin="round"/>' +
    '<circle cx="76" cy="82" r="12" fill="#d64541"/><path d="M71 77l10 10M81 77l-10 10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="96" y="20" width="42" height="84" rx="7" fill="#22262b"/><rect x="100" y="28" width="34" height="66" rx="3" fill="#e6f4f3"/>' +
    '<rect x="104" y="34" width="26" height="8" rx="2" fill="#f2c9c5"/><rect x="104" y="46" width="26" height="8" rx="2" fill="#cfe7e5"/><rect x="104" y="58" width="26" height="8" rx="2" fill="#cfe7e5"/>' +
    '<path d="M150 50h16l6 6h20v46h-42z" fill="#e8b23a"/><rect x="150" y="60" width="42" height="42" rx="3" fill="#f2c55a"/>' +
    '<rect x="162" y="74" width="18" height="16" rx="3" fill="#1d6fc0"/><path d="M166 74v-5a5 5 0 0 1 10 0v5" fill="none" stroke="#1d6fc0" stroke-width="2.6"/>',
  /* Computerwetenschap: een stroomschema met een keuze (ruit), en een eindeloze lus voor wat een computer niet kan uitrekenen. */
  computerwetenschap:
    '<rect x="16" y="12" width="56" height="20" rx="10" fill="#18505f"/><text x="44" y="26" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#e6f4f3">START</text>' +
    '<path d="M44 32v10" stroke="#5b6470" stroke-width="2"/><path d="M40 40l4 5 4-5" fill="#5b6470"/>' +
    '<path d="M44 46l24 18-24 18-24-18z" fill="#e8a10c"/><text x="44" y="68" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#2b3640">?</text>' +
    '<path d="M44 82v10" stroke="#5b6470" stroke-width="2"/><rect x="18" y="94" width="52" height="18" rx="3" fill="#2f9e57"/><path d="M36 103l5 5 9-9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M68 64h22" stroke="#5b6470" stroke-width="2"/><path d="M88 60l5 4-5 4" fill="#5b6470"/>' +
    '<rect x="96" y="52" width="40" height="24" rx="3" fill="#2f62c4"/><text x="116" y="68" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#e6f4f3">n+1</text>' +
    '<path d="M116 52V40h-72" fill="none" stroke="#5b6470" stroke-width="2" stroke-dasharray="4 3"/>' +
    '<path d="M150 64c0-14 18-14 24 0s24 14 24 0-18-14-24 0-24 14-24 0z" fill="none" stroke="#d64541" stroke-width="4" stroke-linecap="round" transform="translate(-6 0)"/>',
  /* Datacenters: rijen serverkasten met lampjes, koele lucht ertussen en de wolk die erop draait. */
  datacenters:
    '<path d="M70 26a14 14 0 0 1 26-8 12 12 0 0 1 22 6 10 10 0 0 1-2 20H74a10 10 0 0 1-4-18z" fill="#dbe7f3" stroke="#9fb6cc" stroke-width="2"/>' +
    '<path d="M96 46v10" stroke="#9fb6cc" stroke-width="2" stroke-dasharray="3 3"/>' +
    [14, 60, 106, 152].map((x, k) => '<rect x="' + x + '" y="56" width="36" height="56" rx="3" fill="#2b3640"/>' +
      [0, 1, 2, 3, 4].map((r) => '<rect x="' + (x + 4) + '" y="' + (60 + r * 10) + '" width="28" height="7" rx="1" fill="#3d4b59"/><circle cx="' + (x + 27) + '" cy="' + (63.5 + r * 10) + '" r="1.6" fill="' + ((r + k) % 3 === 0 ? '#ffc23a' : '#2fb457') + '"/>').join('')).join('') +
    '<g stroke="#4aa3e0" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"><path d="M54 74q-2 4 0 8t0 8"/><path d="M100 74q-2 4 0 8t0 8"/><path d="M146 74q-2 4 0 8t0 8"/></g>',
  /* Hoe software werkt: een idee (lampje) wordt code in een venster en dan een app op een telefoon. */
  'hoe-software-werkt':
    glow(30, 34, '#ffc23a') + '<path d="M22 34a8 8 0 1 1 16 0c0 4-3 6-3 10h-10c0-4-3-6-3-10z" fill="#ffd668" opacity=".9"/><rect x="25" y="46" width="10" height="6" rx="1.5" fill="#8c939b"/>' +
    '<path d="M44 40h12" stroke="#9a64d4" stroke-width="2.4" stroke-linecap="round"/><path d="M54 36l5 4-5 4" fill="#9a64d4"/>' +
    '<rect x="64" y="14" width="78" height="66" rx="5" fill="#1d1f24"/><rect x="64" y="14" width="78" height="12" rx="5" fill="#3d4148"/>' +
    '<circle cx="72" cy="20" r="2" fill="#ff5a4a"/><circle cx="79" cy="20" r="2" fill="#ffc23a"/><circle cx="86" cy="20" r="2" fill="#2fb457"/>' +
    '<path d="M72 36h20M76 46h34M76 56h26M72 66h14" stroke-width="3.2" stroke-linecap="round" stroke="#9a64d4"/><path d="M96 36h22M106 56h18" stroke-width="3.2" stroke-linecap="round" stroke="#e6c25a"/>' +
    '<path d="M146 62h10" stroke="#9a64d4" stroke-width="2.4" stroke-linecap="round"/><path d="M154 58l5 4-5 4" fill="#9a64d4"/>' +
    '<rect x="162" y="44" width="32" height="64" rx="6" fill="#22262b"/><rect x="166" y="52" width="24" height="46" rx="2" fill="#efe6f8"/>' +
    '<rect x="170" y="58" width="7" height="7" rx="2" fill="#7a3fb8"/><rect x="179" y="58" width="7" height="7" rx="2" fill="#2f9e57"/><rect x="170" y="67" width="7" height="7" rx="2" fill="#e8a10c"/><rect x="179" y="67" width="7" height="7" rx="2" fill="#2f62c4"/>',
  /* Data begrijpen: een staafgrafiek met een vergrootglas, en een rij enen en nullen waar de cijfers vandaan komen. */
  'data-begrijpen':
    '<path d="M24 12v84h112" fill="none" stroke="#5b6470" stroke-width="2.4" stroke-linecap="round"/>' +
    [[34, 60], [56, 40], [78, 70], [100, 28]].map(([x, y], i) => '<rect x="' + x + '" y="' + y + '" width="16" height="' + (96 - y) + '" rx="2" fill="' + ['#3fae52', '#2f8a3c', '#7cc98a', '#2f8a3c'][i] + '"/>').join('') +
    '<path d="M42 54L64 34 86 64 108 22" fill="none" stroke="#e8a10c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="150" cy="48" r="22" fill="#e6f4f3" fill-opacity=".6" stroke="#2b3640" stroke-width="5"/><path d="M166 64l18 18" stroke="#2b3640" stroke-width="8" stroke-linecap="round"/>' +
    '<path d="M140 52l6-8 6 4 8-10" fill="none" stroke="#2f8a3c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<text x="24" y="112" font-family="monospace" font-size="11" font-weight="700" fill="#5b8a63">0110 1011 0010 1101</text>',
  /* Energie en slim wonen: een huis met zonnepanelen, de zon, een thuisaccu en een stekker met een lampje. */
  'energie-en-slim-wonen':
    '<g class="glow"><circle cx="28" cy="24" r="16" fill="#ffc23a" opacity=".3"/><circle cx="28" cy="24" r="10" fill="#ffc23a"/></g>' +
    '<path d="M50 60l50-40 50 40" fill="#b5532a"/><rect x="58" y="58" width="84" height="50" fill="#efe1c6"/>' +
    '<g transform="rotate(-38.7 75 44)"><rect x="64" y="38" width="34" height="11" rx="1" fill="#1f3c66"/><path d="M75 38v11M86 38v11M64 43.5h34" stroke="#7fb8ef" stroke-width="1"/></g>' +
    '<rect x="68" y="68" width="22" height="18" rx="2" fill="#7fb8ef"/><path d="M79 68v18M68 77h22" stroke="#efe1c6" stroke-width="2"/>' +
    '<rect x="104" y="76" width="20" height="32" rx="2" fill="#8a6500"/><circle cx="119" cy="92" r="1.8" fill="#e6c25a"/>' +
    '<path d="M44 36l18 12" stroke="#ffc23a" stroke-width="2" stroke-dasharray="3 3"/>' +
    '<rect x="160" y="62" width="26" height="46" rx="4" fill="#2b3640"/><rect x="167" y="57" width="12" height="6" rx="1.5" fill="#2b3640"/>' +
    '<rect x="164" y="90" width="18" height="14" rx="1.5" fill="#2fb457"/><rect x="164" y="78" width="18" height="10" rx="1.5" fill="#2fb457"/><rect x="164" y="68" width="18" height="8" rx="1.5" fill="#3d4b59"/>' +
    '<path d="M142 98h18" stroke="#e8a10c" stroke-width="2.4" stroke-linecap="round"/>' + glow(150, 90, '#ffc23a', 1),
  /* Natuurkunde achter techniek: een hoefijzermagneet met veldlijnen, een golf die naar een lampje loopt, en een spoel met stroom. */
  'natuurkunde':
    '<path d="M22 30v34a22 22 0 0 0 44 0V30" fill="none" stroke="#c8402e" stroke-width="12"/><path d="M22 30v10M66 30v10" stroke="#e6e9ee" stroke-width="12"/>' +
    '<path d="M16 22c0-14 56-14 56 0M8 18c0-24 72-24 72 0" fill="none" stroke="#9aa3ad" stroke-width="1.6" stroke-dasharray="3 3"/>' +
    '<path d="M84 60q8-16 16 0t16 0 16 0 16 0" fill="none" stroke="#2f62c4" stroke-width="3" stroke-linecap="round"/><path d="M146 56l6 4-6 4" fill="#2f62c4"/>' +
    '<circle cx="172" cy="48" r="14" fill="#fff4cc" stroke="#2b3640" stroke-width="2.4"/><path d="M166 62h12v8h-12z" fill="#5b6470"/><path d="M167 50l3-4 2 4 3-4" fill="none" stroke="#e8a10c" stroke-width="2"/>' +
    '<path d="M78 98h8M86 92v12M96 92v12M106 92v12M116 92v12M126 92v12M126 98h8" stroke="#b07a1e" stroke-width="3" stroke-linecap="round"/><path d="M84 92h46" stroke="#5b6470" stroke-width="2"/>' + glow(172, 48, '#ffc23a', 1),
};

/** Het plaatje van een route; valt terug op niets als een route (nog) geen eigen tafereel heeft. */
export const routeArt = (key: string): string => {
  const schema = huidigBeeld() === 'schema' ? ROUTE_SCHEMA[key] : undefined;
  /* Technisch tekent een schema (path-art-schema.ts); Speels en Helder tonen allebei dit tafereel. Zie beeld.ts. */
  if (schema) return schemaSvg('path-art route-art', schema());
  return ROUTE_ART[key] ? '<svg class="path-art route-art" viewBox="0 0 200 120" aria-hidden="true" focusable="false">' + ROUTE_ART[key] + '</svg>' : '';
};
