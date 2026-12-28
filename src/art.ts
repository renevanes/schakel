/** Tekeningen van de echte onderdelen, zodat je ze herkent als je ze in je hand hebt. */
import { t } from './i18n.ts';

const CHIP: Record<string, [label: string, legs: number]> = { c161: ['74HC161', 8], c4511: ['74HC4511', 8], c14: ['74HC14', 7], c4017: ['74HC4017', 8], c00: ['74HC00', 7], c08: ['74HC08', 7], c86: ['74HC86', 7], c74: ['74HC74', 7], c283: ['74HC283', 8], c555: ['NE555', 4], c32: ['74HC32', 7], c192: ['74HC192', 8], c193: ['74HC193', 8], c157: ['74HC157', 8], c138: ['74HC138', 8], c148: ['74HC148', 8], lcd: ['LCD 16×2', 8], c245: ['74HC245', 10], sram: ['AS6C1008', 16], eeprom: ['AT28C256', 14], c393: ['LM393', 4] };
const KIND: Record<string, string> = { wire: 'wire', led: 'led', res: 'res', btn: 'btn', npn: 'npn', chip: 'chip', power: 'pwr', cap: 'cap', ldr: 'ldr', seg: 'seg', pot: 'pot', buzzer: 'buzzer' }

const INK = 'var(--ink)', METAL = '#9aa1a9';
const leg = (d: string) => '<path d="' + d + '" fill="none" stroke="' + METAL + '" stroke-width="3" stroke-linecap="round"/>';
const sign = (x: number, y: number, s: string) => '<text x="' + x + '" y="' + y + '" font-size="15" font-weight="700" text-anchor="middle" fill="' + INK + '">' + s + '</text>';

function chip(label: string, legs: number): string {
  /* Veel pootjes passen alleen als ze dichter op elkaar staan. De geheugenchip (16 per kant) is ook breder. */
  const step = Math.min(10, 84 / legs), wide = legs >= 16, x = wide ? 30 : 40, w = wide ? 60 : 40;
  const top = 45 - (legs * step) / 2, h = legs * step, mid = x + w / 2;
  const pins = Array.from({ length: legs }, (_, i) => leg('M' + (x - 7) + ' ' + (top + step / 2 + i * step) + 'h9M' + (x + w - 2) + ' ' + (top + step / 2 + i * step) + 'h9')).join('');
  return pins + '<rect x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" rx="3" fill="#20252b"/>' +
    '<path d="M' + (mid - 6) + ' ' + top + 'a6 6 0 0 0 12 0z" fill="#59616b"/><circle cx="' + (x + 7) + '" cy="' + (top + 9) + '" r="2.2" fill="#8a929b"/>' +
    '<text x="' + mid + '" y="46" font-size="9" font-weight="700" fill="#e9eff4" text-anchor="middle" transform="rotate(90 ' + mid + ' 45)" style="font-family:var(--mono)">' + label + '</text>';
}

const DRAW: Record<string, () => string> = {
  bb: () => {
    let dots = '';
    for (let r = 0; r < 8; r++) for (const x of [34, 40, 46, 52, 58, 72, 78, 84, 90, 96]) dots += '<circle cx="' + (x - 5) + '" cy="' + (17 + r * 8) + '" r="1.5" fill="#3a3f46"/>';
    for (let r = 0; r < 8; r++) for (const x of [14, 20, 100, 106]) dots += '<circle cx="' + x + '" cy="' + (17 + r * 8) + '" r="1.5" fill="#3a3f46"/>';
    return '<rect x="6" y="8" width="108" height="74" rx="5" fill="#eeeae0" stroke="' + METAL + '"/><rect x="57" y="10" width="6" height="70" fill="#d5cebf"/>' +
      '<path d="M11 12v66M97 12v66" stroke="#c93434" stroke-width="1.5"/><path d="M23 12v66M109 12v66" stroke="#2459b8" stroke-width="1.5"/>' + dots;
  },
  wire: () => leg('M22 70v-12M98 70v-12') + '<path d="M22 58C22 10 98 10 98 58" fill="none" stroke="#e8730c" stroke-width="5" stroke-linecap="round"/><rect x="18" y="50" width="8" height="12" rx="2" fill="#20252b"/><rect x="94" y="50" width="8" height="12" rx="2" fill="#20252b"/>',
  led: () => leg('M52 44v40M68 44v26') + '<path d="M44 46V28a16 16 0 0 1 32 0v18z" fill="#e23b3b"/><path d="M42 44h30l6 0v6H42z" fill="#b92d2d"/><path d="M72 44h6v6h-6z" fill="#8f2020"/>' + sign(40, 82, '+') + sign(80, 70, '−'),
  res: () => leg('M8 45h28M84 45h28') + '<rect x="34" y="34" width="52" height="22" rx="10" fill="#d9c08c"/>' +
    '<rect x="42" y="34" width="5" height="22" fill="#d22b2b"/><rect x="52" y="34" width="5" height="22" fill="#d22b2b"/><rect x="62" y="34" width="5" height="22" fill="#7a4a1e"/><rect x="75" y="34" width="5" height="22" fill="#c8a020"/>',
  btn: () => leg('M40 30h-10v-8M80 30h10v-8M40 60h-10v8M80 60h10v8') + '<rect x="38" y="23" width="44" height="44" rx="4" fill="#20252b"/><circle cx="60" cy="45" r="13" fill="#3b7de2"/><circle cx="60" cy="45" r="13" fill="none" stroke="#1b4fa0" stroke-width="2"/>',
  npn: () => leg('M48 50v32M60 50v32M72 50v32') + '<path d="M40 52V30a20 20 0 0 1 40 0v22z" fill="#20252b"/><rect x="43" y="22" width="34" height="30" fill="#2f363e"/>' +
    '<text x="60" y="41" font-size="8" font-weight="700" fill="#e9eff4" text-anchor="middle" style="font-family:var(--mono)">BC547</text>',
  pot: () => leg('M48 56v26M60 56v26M72 56v26') + '<rect x="38" y="30" width="44" height="28" rx="3" fill="#2d6fd6"/><circle cx="60" cy="32" r="14" fill="#f2f2ef" stroke="#c9ccd1" stroke-width="2"/><path d="M60 32l7-9" stroke="#20252b" stroke-width="3" stroke-linecap="round"/>',
  cer: () => leg('M52 45v38M68 45v38') + '<circle cx="60" cy="35" r="18" fill="#b97a3a"/><text x="60" y="39" text-anchor="middle">104</text>',
  cap: () => leg('M52 56v28M68 56v16') + '<rect x="42" y="10" width="36" height="48" rx="5" fill="#27425f"/><rect x="66" y="10" width="12" height="48" rx="3" fill="#c9d3dd"/>' +
    '<path d="M70 20h4M70 32h4M70 44h4" stroke="#27425f" stroke-width="2"/>' + sign(40, 84, '+') + sign(80, 76, '−'),
  ldr: () => leg('M52 50v32M68 50v32') + '<circle cx="60" cy="34" r="20" fill="#d9c08c" stroke="#a88f5c" stroke-width="2"/><path d="M48 26h20v5H52v5h16v5H50" fill="none" stroke="#b5482c" stroke-width="2.5"/>',
  buzzer: () => leg('M52 60v24M68 60v14') + '<rect x="36" y="22" width="48" height="40" rx="6" fill="#20252b"/><ellipse cx="60" cy="24" rx="24" ry="9" fill="#2f363e"/><circle cx="60" cy="24" r="3.5" fill="#0d0f12"/>' + sign(40, 84, '+') + sign(80, 76, '−'),
  seg: () => leg('M44 70v12M52 70v12M60 70v12M68 70v12M76 70v12') + '<rect x="38" y="6" width="44" height="64" rx="3" fill="#20252b"/>' +
    '<path d="M50 14h20M72 17v18M72 41v18M50 62h20M48 41v18M48 17v18M50 38h20" stroke="#e23b3b" stroke-width="4" stroke-linecap="round"/><circle cx="77" cy="63" r="2.4" fill="#e23b3b"/>',
  pwr: () => '<rect x="22" y="18" width="76" height="46" rx="4" fill="#1f5f3b"/><rect x="14" y="30" width="22" height="22" rx="2" fill="#c9d3dd" stroke="' + METAL + '"/><rect x="18" y="36" width="10" height="10" fill="#59616b"/>' +
    '<circle cx="62" cy="34" r="5" fill="#e23b3b"/>' + leg('M78 64v14M90 64v14') + '<text x="66" y="56" font-size="11" font-weight="700" fill="#e9eff4" style="font-family:var(--mono)">5V</text>' + sign(78, 90, '+') + sign(90, 90, '−'),
};

DRAW.meter = () => '<rect x="30" y="6" width="46" height="78" rx="7" fill="#e8b21c"/><rect x="36" y="12" width="34" height="17" rx="2" fill="#c9d8c2"/>' +
  '<text x="53" y="25" font-size="10" font-weight="700" text-anchor="middle" fill="#20252b" style="font-family:var(--mono)">5 V</text>' +
  '<circle cx="53" cy="50" r="11" fill="#20252b"/><path d="M53 50l-6-7" stroke="#e9eff4" stroke-width="3" stroke-linecap="round"/>' +
  '<circle cx="43" cy="74" r="3.5" fill="#20252b"/><circle cx="63" cy="74" r="3.5" fill="#e23b3b"/>' +
  '<path d="M63 74C82 80 90 48 101 30" fill="none" stroke="#e23b3b" stroke-width="3" stroke-linecap="round"/><path d="M43 74C58 92 96 86 106 64" fill="none" stroke="#20252b" stroke-width="3" stroke-linecap="round"/>' +
  leg('M101 30l5-9M106 64l6-6');

const how = (kind: string): string => ({
  bb: t('Een rode en een blauwe lijn langs de rand, en een gleuf in het midden.'), wire: t('Een pinnetje aan elke kant. De kleur maakt niet uit.'),
  led: t('De lange poot is plus. Het kapje heeft één platte kant: daar zit min.'), res: t('Een staafje met gekleurde ringen. De waarde staat ook op het papieren strookje.'),
  btn: t('Een vierkant blokje met een ronde knop en vier pootjes.'), npn: t('Een zwart dopje met één platte kant. Daar staat BC547 op.'),
  chip: t('Een zwart blokje met een inkeping aan één kant en de naam bovenop.'), cap: t('Een rond busje. De lichte streep en de korte poot zijn de min-kant.'),
  ldr: t('Een plat schijfje met een kronkellijn erop.'), buzzer: t('Een zwart rond busje met een gaatje bovenin. Het lange pootje en het plusje op de sticker zijn plus.'), seg: t('Een zwart blokje met een 8 en een puntje erop, en vijf pootjes aan twee kanten.'), pwr: t('Een plaatje met een USB-aansluiting, of een houder met drie batterijen.'),
}[kind] ?? '');

/** De soort tekening bij een onderdeel uit de onderdelenlijst (bb, led, c08, …). */
const kindOf = (partId: string): string => (CHIP[partId] ? 'chip' : partId === 'dupont' ? 'wire' : partId);

function svg(kind: string, partId?: string): string {
  const body = kind === 'chip' ? chip(...(CHIP[partId ?? ''] ?? CHIP.c08)) : DRAW[kind]?.() ?? '';
  return body ? '<svg class="art" viewBox="0 0 120 90" aria-hidden="true">' + body + '</svg>' : '';
}

/** Klein plaatje voor in een lijst. */
export function thumb(partId: string, ohms?: number, color?: string): string {
  let image = svg(kindOf(partId), partId);
  if (partId === 'res' && ohms) {
    const colors = ['#191919','#7a4a1e','#d22b2b','#e97924','#e6bb23','#31834c'];
    const digits = String(ohms);
    const bands = [Number(digits[0]), Number(digits[1]), digits.length - 2];
    let i = 0;
    image = image.replace(/(x="(?:42|52|62)" y="34" width="5" height="22" fill=")[^"]+/g,
      (_, start) => start + colors[bands[i++]]);
  }
  if (partId === 'led' && color && color !== 'red') {
    image = image.replace(/#e23b3b|#8f2020|#b92d2d/g, color === 'green' ? '#21824c' : '#dbac1a');
  }
  return image;
}

/** Groot plaatje met de uitleg hoe je het onderdeel herkent. Voor de rondleiding: soort = het type op het bord. */
export function figure(boardType: string | undefined, chipType?: string): string {
  const kind = boardType ? KIND[boardType] ?? '' : 'bb';
  const partId = chipType ? Object.keys(CHIP).find((id) => CHIP[id][0] === chipType) : undefined;
  const picture = svg(kind, partId);
  return picture ? '<figure class="real">' + picture + '<figcaption><b>' + t('Zo herken je het echte onderdeel') + '</b> ' + how(kind) + '</figcaption></figure>' : '';
}


/** Het plaatje bij een onderdeel op het bord, voor de onderdelenlijst van het proefbord. */
export function partArt(p: { t: string; type?: string; ohm?: number; color?: string; uf?: number }): string {
  if (p.t === 'chip') return svg('chip', Object.keys(CHIP).find((id) => CHIP[id][0] === p.type));
  if (p.t === 'res') return thumb('res', p.ohm);
  if (p.t === 'led') return thumb('led', undefined, p.color);
  if (p.t === 'cap') return svg(p.uf !== undefined && p.uf < 1 ? 'cer' : 'cap');
  return svg(KIND[p.t] ?? p.t);
}
