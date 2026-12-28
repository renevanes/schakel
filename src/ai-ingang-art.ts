/**
 * De plaatjes bij de zes ingangen van Alles over AI (wens Rene, 24 dec 2026): op Start en op het onderwerpscherm AI.
 * Net als de startvragen in drie beeldstijlen (beeld.ts): Speels en Helder staan hier, Technisch toont het schema van het pad.
 * Het hoofdonderwerp staat in het midden (x 40 tot 160): op een telefoon snijdt de opmaak de zijkanten eraf.
 * De achtergrond loopt aan alle kanten door, zodat elk vak helemaal gevuld is; het vak zelf snijdt hem af (landing.css).
 */
import { huidigBeeld, type Beeld } from './beeld.ts';
import type { AiIngang } from './content/ai-ingangen.ts';
import { PAD_SCHEMA } from './path-art-schema.ts';
import { schemaSvg } from './schema-teken.ts';

type Key = AiIngang['key'];
const I = '#183347', W = '#fff', G = '#f2b440', Q = '#5f7886', S2 = '#c4d6de', OK = '#2f9e57';
/** Per ingang de achtergrond, een lichte tint en de kleur van het pad. */
const KLEUR: Record<Key, readonly [achter: string, tint: string, accent: string]> = {
  gebruiken: ['#f1e7f5', '#dcc4e6', '#8a4b9e'],
  begrijpen: ['#dff0f1', '#b2dade', '#0f7c86'],
  werk: ['#e1edf4', '#b7d3e2', '#2c6e8f'],
  wereld: ['#f7e9e1', '#ebc9b5', '#a0522d'],
  bouwen: ['#e3f1e8', '#b5dac2', '#2d7a4f'],
  techniek: ['#deecf1', '#a9cddb', '#155e75'],
};
const schaduw = (x: number, y: number, rx: number): string => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="4" fill="${I}" opacity=".12" stroke="none"/>`;
const vink = (x: number, y: number, r = 9): string => `<circle cx="${x}" cy="${y}" r="${r}" fill="${OK}" stroke="${W}" stroke-width="2"/><path d="M${x - r * 0.4} ${y}l${r * 0.3} ${r * 0.35} ${r * 0.55}-${r * 0.7}" stroke="${W}" stroke-width="2.2"/>`;
/** Een regel tekst als streep. */
const regel = (x: number, y: number, w: number, c: string, d = 3.4): string => `<path d="M${x} ${y}h${w}" stroke="${c}" stroke-width="${d}"/>`;
/** Een vierpuntige ster: hier hielp AI mee. */
const ster = (x: number, y: number, r: number, c = G): string => `<path d="M${x} ${y - r}q${r * 0.18} ${r * 0.82} ${r} ${r}q-${r * 0.82} ${r * 0.18}-${r} ${r}q-${r * 0.18}-${r * 0.82}-${r}-${r}q${r * 0.82}-${r * 0.18} ${r}-${r}Z" fill="${c}" stroke="none"/>`;

/** Een netwerk in lagen; de route die het antwoord geeft licht op. */
const LAGEN: readonly (readonly number[])[] = [[32, 60, 88], [22, 47, 73, 98], [32, 60, 88]];
const X = [58, 100, 142];
const ROUTE = [1, 2, 0];
const netwerk = (a: string, tint: string, r: number): string => {
  let dun = '', dik = '';
  for (let l = 0; l < 2; l++) LAGEN[l].forEach((y1, i) => LAGEN[l + 1].forEach((y2, j) => {
    const d = `M${X[l]} ${y1}L${X[l + 1]} ${y2}`;
    if (i === ROUTE[l] && j === ROUTE[l + 1]) dik += d; else dun += d;
  }));
  return `<path d="${dun}" stroke="${tint}" stroke-width="1.5"/><path d="${dik}" stroke="${G}" stroke-width="4"/>` +
    LAGEN.map((ys, l) => ys.map((y, i) => `<circle cx="${X[l]}" cy="${y}" r="${r}" fill="${i === ROUTE[l] ? G : l === 1 ? a : W}" stroke="${i === ROUTE[l] ? I : a}"/>`).join('')).join('');
};
/** Eén laag van een model, schuin van boven gezien, met een rooster van getallen als kleur. */
const plaat = (y: number, a: string, w: readonly number[]): string => {
  const p = (u: number, v: number): string => (100 + (u - v) * 13).toFixed(1) + ' ' + (y + (u + v) * 6).toFixed(1);
  const vlak = (u: number, v: number, d: number, extra: string): string => `<path d="M${p(u, v)}L${p(u + d, v)}L${p(u + d, v + d)}L${p(u, v + d)}Z" ${extra}/>`;
  return `<path d="M${p(0, 4)}L${p(4, 4)}L${p(4, 0)}v5L${100} ${y + 53}L48 ${y + 29}Z" fill="${a}" stroke="${I}" stroke-width="1.4"/>` + vlak(0, 0, 4, `fill="${W}" stroke="${I}" stroke-width="1.4"`) +
    w.map((o, i) => (o ? vlak((i % 4) + 0.1, Math.floor(i / 4) + 0.1, 0.8, `fill="${o > 1 ? G : a}" fill-opacity="${o > 1 ? 1 : o}" stroke="none"`) : '')).join('');
};
/** De wereldbol met Europa en Afrika in het midden, en lijnen tussen plekken. */
const bol = (zee: string, land: string): string => `<circle cx="100" cy="60" r="45" fill="${zee}"/>
  <path d="M83 55l7-5 13 1 5 4 9 0 5 9 8 3-7 11-3 10-7 9-6 1-5-11 0-10-5-6-10 1-7-7Z" fill="${land}" stroke="none"/>
  <path d="M84 45l3-7 6-2 2-7 6-5 4 3-3 6 6 1 8-6 10 3 6 8 3 9-10 1-7-3-5 4-8-4-5 3-6-2-5 2Z" fill="${land}" stroke="none"/>
  <path d="M126 49l14 2 3 7-6 4-8-6ZM59 42l9-6 3 6-7 8-7 1ZM57 66l10 3 4 8-6 11-6-8Z" fill="${land}" stroke="none"/><circle cx="100" cy="60" r="45"/>`;
const plekken = (a: string): string => `<path d="M65 74Q74 34 98 38M98 38Q124 18 136 55M98 38Q122 52 113 82" stroke="${a}" stroke-width="2.2"/>` +
  [[65, 74], [98, 38], [136, 55], [113, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.4" fill="${G}" stroke="${I}" stroke-width="1.6"/>`).join('');
const weegschaal = (x: number, y: number, vul: string): string => `<path d="M${x} ${y}v38M${x - 9} ${y + 38}h18M${x - 14} ${y + 5}h28"/><path d="M${x - 14} ${y + 5}l-7 14h14ZM${x + 14} ${y + 5}l-7 14h14Z" fill="${vul}"/>`;
const cursor = (x: number, y: number): string => `<path d="M${x} ${y}v17l4.6-4 3.4 7 4-2-3.4-7h6Z" fill="${I}" stroke="${W}" stroke-width="1.6"/>`;
const loep = (x: number, y: number, r: number, inhoud: string): string => `<path d="M${x + r * 0.72} ${y + r * 0.72}l13 13" stroke="${I}" stroke-width="7"/><circle cx="${x}" cy="${y}" r="${r}" fill="${W}" stroke="${I}" stroke-width="3.4"/>${inhoud}`;

const HELDER: Record<Key, (tint: string, a: string) => string> = {
  /* Een gesprek met een chatbot; de loep kijkt een regel van het antwoord na. */
  gebruiken: (t, a) => `${schaduw(100, 112, 62)}<rect x="42" y="9" width="116" height="100" rx="9" fill="${W}"/><path d="M42 24h116" stroke="${S2}"/>
    ${[51, 58, 65].map((x) => `<circle cx="${x}" cy="16.5" r="2" fill="${t}" stroke="none"/>`).join('')}
    <path d="M92 31h50a7 7 0 0 1 7 7v13H92a7 7 0 0 1-7-7v-6a7 7 0 0 1 7-7Z" fill="${a}" stroke="none"/>${regel(94, 38, 44, W, 2.8)}${regel(94, 44.5, 28, W, 2.8)}
    ${ster(55, 63, 7)}${regel(67, 62, 58, Q, 3)}${regel(67, 71, 46, Q, 3)}<rect x="63" y="76" width="52" height="9" rx="2" fill="${G}" opacity=".45" stroke="none"/>${regel(67, 80.5, 44, I, 3)}${regel(67, 90, 30, Q, 3)}
    ${loep(126, 80, 18, regel(116, 74, 20, G, 5) + `<path d="M118 84l5 5 11-11" stroke="${OK}" stroke-width="3.6"/>`)}`,
  /* Van beeldpunten, door een netwerk, naar een woord. */
  begrijpen: (t, a) => `${[0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1, 1, 1].map((on, i) => `<rect x="${7 + (i % 4) * 8}" y="${40 + Math.floor(i / 4) * 8}" width="7" height="7" rx="1.2" fill="${on ? I : W}" stroke="none"/>`).join('')}
    ${netwerk(a, '#8fbcc2', 8)}
    <path d="M154 32h6" stroke="${G}" stroke-width="4"/><rect x="163" y="18" width="30" height="28" rx="7" fill="${W}"/><path d="M172.5 27q5-5 9.5 0 1.5 4-9.5 11h11" stroke="${I}" stroke-width="3"/>
    <rect x="163" y="54" width="30" height="13" rx="5" fill="${t}" stroke="none"/><rect x="163" y="82" width="30" height="13" rx="5" fill="${t}" stroke="none"/>`,
  /* Een werkplek: AI vult een stuk van het verslag in, jij keurt het goed. */
  werk: (t, a) => `<path d="M-600 101h1400v620H-600Z" fill="${t}" stroke="none"/><path d="M-600 101h1400" stroke="${a}" opacity=".5"/>
    <path d="M12 101V72h16v29Z" fill="${W}"/><path d="M20 72V50m0 14q-11-2-11-13 11 1 11 13Zm0-8q11-2 11-14-11 2-11 14Z" fill="#8cc79d" stroke="#3d8a5a"/>
    <rect x="48" y="15" width="104" height="76" rx="6" fill="${I}"/><rect x="53" y="20" width="94" height="66" rx="2" fill="${W}" stroke="none"/><path d="M36 92h128l-7 9H43Z" fill="${S2}"/><path d="M89 92h22" stroke="${I}" stroke-width="3"/>
    ${regel(60, 29, 30, I, 4)}${regel(60, 38, 45, S2, 3)}${regel(60, 45, 38, S2, 3)}<rect x="57" y="51" width="54" height="28" rx="3" fill="${t}" stroke="${a}" stroke-width="1.6"/>${regel(63, 58, 41, a, 3)}${regel(63, 65, 36, a, 3)}${regel(63, 72, 24, a, 3)}
    <path d="M118 20v66" stroke="${S2}" stroke-width="1.4"/>${ster(132.5, 35, 9)}${regel(125, 51, 15, S2, 3)}${regel(125, 58, 11, S2, 3)}${vink(132.5, 73, 8.5)}
    <path d="M172 82h16v14a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5Zm16 4h3a4 4 0 0 1 0 9h-3" fill="${W}"/><path d="M177 76q-3-4 0-8m6 8q-3-4 0-8" stroke="${Q}" stroke-width="1.6"/>`,
  /* De aarde met verbindingen, tussen eerlijkheid (weegschaal) en energie (windmolen). */
  wereld: (t, a) => `${bol('#fffaf6', '#e0ad90')}${plekken(a)}${weegschaal(25, 42, t)}
    <path d="M173 98l3-42h2l3 42Z" fill="${W}"/>${[0, 120, 240].map((d) => `<path d="M177 53q-5-13 0-24 4 11 0 24Z" fill="${t}" transform="rotate(${d + 20} 177 53)"/>`).join('')}<circle cx="177" cy="53" r="3" fill="${I}" stroke="none"/>`,
  /* Een AI-hulp als bouwwerk: blokken die je aan elkaar klikt, en een meter die het meet. */
  bouwen: (t, a) => `${Array.from({ length: 120 }, (_, i) => `<circle cx="${-90 + (i % 20) * 20}" cy="${10 + Math.floor(i / 20) * 20}" r="1.1" fill="${t}" stroke="none"/>`).join('')}
    <path d="M100 33v14M84 73v7q0 4-6 4h-9v4M116 73v7q0 4 6 4h9v4" stroke="${a}" stroke-width="3"/>
    <rect x="68" y="9" width="64" height="24" rx="6" fill="${W}"/><path d="M76 15h13v9h-6l-4 4v-4h-3Z" fill="${a}" stroke="none"/>${regel(96, 18, 28, Q, 3)}${regel(96, 25, 18, S2, 3)}
    <rect x="60" y="47" width="80" height="27" rx="6" fill="${a}"/>${ster(76, 60.5, 9)}${regel(92, 57, 38, W, 3.4)}${regel(92, 65, 25, t, 3.4)}
    <rect x="46" y="88" width="46" height="23" rx="6" fill="${W}"/><rect x="53" y="94" width="15" height="11" rx="1.5" fill="${t}" stroke-width="1.5"/><path d="M53 95l7.5 5 7.5-5" stroke-width="1.5"/>${regel(75, 99.5, 10, S2, 3)}
    <rect x="108" y="88" width="46" height="23" rx="6" fill="none" stroke="${a}" stroke-dasharray="4 4"/><g transform="rotate(-7 135 90)"><rect x="112" y="82" width="46" height="23" rx="6" fill="${W}"/><ellipse cx="126" cy="89" rx="6" ry="2.5" fill="${t}" stroke-width="1.5"/><path d="M120 89v9q6 4 12 0v-9" stroke-width="1.5"/>${regel(140, 93.5, 11, S2, 3)}</g>${cursor(149, 96)}
    <path d="M165 60a14 14 0 0 1 28 0Z" fill="${W}"/><path d="M169 58a10 10 0 0 1 14-8" stroke="${G}" stroke-width="3"/><path d="M179 59l6-7"/>`,
  /* Een taalmodel opengewerkt: lagen vol getallen, met één spoor dat erdoorheen loopt. */
  techniek: (t, a) => `${schaduw(100, 113, 50)}${plaat(58, a, [.2, .5, .1, .3, .7, 0, .4, .2, .1, .3, 2, .6, .4, .1, .5, .2])}<path d="M100 73v15" stroke="${G}" stroke-width="3" stroke-dasharray="3 4"/>
    ${plaat(33, a, [.5, .1, .3, .2, .2, 2, .1, .6, .4, .3, .7, .1, .1, .5, .2, .3])}${plaat(8, a, [.1, .4, .2, .6, .3, .1, .5, .2, .6, .2, 2, .3, .2, .7, .1, .4])}
    ${[[12, 30, .9], [12, 44, .4], [12, 58, .7], [12, 72, .2]].map(([x, y, o]) => `<rect x="${x}" y="${y}" width="17" height="11" rx="2" fill="${a}" fill-opacity="${o}" stroke-width="1.4"/>`).join('')}<path d="M34 56h8m-4-4 4 4-4 4" stroke="${Q}"/>
    <path d="M158 56h8m-4-4 4 4-4 4" stroke="${Q}"/>${[8, 20, 12, 5].map((h, i) => `<rect x="${172 + i * 6}" y="${68 - h}" width="4.5" height="${h}" rx="1" fill="${i === 1 ? G : t}" stroke-width="1.2"/>`).join('')}`,
};

/** Een vriendelijk robothoofd voor Speels. */
const robot = (x: number, y: number, a: string, blij = true): string => `<path d="M${x} ${y - 20}v-9"/><circle cx="${x}" cy="${y - 32}" r="4.5" fill="${G}"/>
  <rect x="${x - 33}" y="${y - 8}" width="8" height="17" rx="4" fill="${a}"/><rect x="${x + 25}" y="${y - 8}" width="8" height="17" rx="4" fill="${a}"/><rect x="${x - 28}" y="${y - 21}" width="56" height="42" rx="15" fill="${W}"/>
  <rect x="${x - 21}" y="${y - 14}" width="42" height="28" rx="11" fill="${I}"/><path d="M${x - 9} ${y - 5}v4m18-4v4M${x - 6} ${y + 5}q6 ${blij ? 6 : 0} 12 0" stroke="#7df0da" stroke-width="3.6"/>`;
const gezicht = (x: number, y: number): string => `<path d="M${x - 3.5} ${y - 2}v1.500m7-1.500v1.500M${x - 3} ${y + 3}q3 3 6 0" stroke-width="2"/>`;

const SPEELS: Record<Key, (tint: string, a: string) => string> = {
  gebruiken: (t, a) => `${schaduw(88, 110, 42)}<path d="M66 106q0-16 22-16t22 16Z" fill="${a}"/>${robot(88, 68, a)}
    <path d="M112 8h44q9 0 9 9v14q0 9-9 9h-22l-13 10v-10h-9q-9 0-9-9V17q0-9 9-9Z" fill="${G}"/>${regel(115, 20, 38, I, 4)}${regel(115, 29, 24, I, 4)}
    ${loep(134, 79, 16, `<path d="M126 79l6 6 10-11" stroke="${OK}" stroke-width="5"/>`)}<circle cx="24" cy="40" r="8" fill="${t}"/><circle cx="184" cy="66" r="6" fill="${t}"/>`,
  begrijpen: (t, a) => `${netwerk(a, '#8fbcc2', 10)}${LAGEN.map((ys, l) => gezicht(X[l], ys[ROUTE[l]])).join('')}
    <circle cx="20" cy="60" r="10" fill="${t}"/><path d="M168 32h6"/><circle cx="184" cy="32" r="10" fill="${G}"/><path d="M180 32l3 3 5-6"/>`,
  werk: (t, a) => `<path d="M-600 100h1400v620H-600Z" fill="${t}" stroke="none"/><path d="M-600 100h1400"/>${robot(126, 50, a)}<path d="M104 100q0-24 22-24t22 24Z" fill="${a}"/>
    <path d="M52 100q0-30 24-30t24 30Z" fill="${G}"/><circle cx="76" cy="50" r="18" fill="#f3c9a5"/><path d="M58 48q-2-20 18-20t18 20q-8-9-18-9t-18 9Z" fill="${I}"/><path d="M70 50v3m12-3v3M71 59q5 5 10 0"/>
    <path d="M80 82h40l4 22H76Z" fill="${W}"/><circle cx="100" cy="93" r="3" fill="${a}" stroke="none"/><path d="M170 82h15v12q0 6-7.5 6t-7.5-6Zm15 3q8 0 0 9" fill="${W}"/>`,
  wereld: (t, a) => `${bol('#bfe6f5', '#7ecb8f')}<path d="M86 60v5m28-5v5M90 77q10 9 20 0" stroke-width="4"/>
    <path d="M62 34Q100-8 138 34" stroke="${a}" stroke-dasharray="1 7" stroke-width="4"/><circle cx="62" cy="36" r="6" fill="${G}"/><circle cx="138" cy="36" r="6" fill="${G}"/>
    ${weegschaal(25, 42, t)}<path d="M176 96V60m0 22q-15-2-15-18 15 1 15 18Zm0-10q0-17 15-18 0 16-15 18Z" fill="#7ecb8f"/>`,
  bouwen: (t, a) => `${schaduw(100, 112, 50)}<rect x="66" y="82" width="68" height="28" rx="10" fill="${a}"/><circle cx="86" cy="96" r="5" fill="${G}"/><circle cx="114" cy="96" r="5" fill="${W}"/><path d="M92 76h16v8H92Z" fill="${S2}"/>
    ${robot(100, 54, a)}<path d="M146 88l20-26" stroke="${I}" stroke-width="10"/><path d="M146 88l20-26" stroke="${G}" stroke-width="5"/><path d="M175 47a11 11 0 1 0 5 13l-9-3Z" fill="${G}"/>
    <rect x="16" y="82" width="30" height="24" rx="6" fill="${t}"/><path d="M24 82v-5h14v5" fill="${W}"/><circle cx="30" cy="38" r="9" fill="${G}"/><circle cx="30" cy="38" r="3" fill="${W}"/>`,
  techniek: (t, a) => `${schaduw(100, 113, 46)}<rect x="58" y="70" width="84" height="38" rx="15" fill="${W}"/><rect x="68" y="77" width="64" height="24" rx="10" fill="${I}"/><path d="M88 85v4m24-4v4M94 94q6 5 12 0" stroke="#7df0da" stroke-width="3.6"/>
    ${[0, 1, 2].map((i) => `<rect x="${64 + i * 3}" y="${54 - i * 19}" width="${72 - i * 6}" height="13" rx="6.5" fill="${[a, G, t][i]}"/>${[0, 1, 2, 3].map((k) => `<circle cx="${79 + k * 14}" cy="${60.5 - i * 19}" r="2.6" fill="${i ? I : W}" stroke="none"/>`).join('')}`).join('')}
    <path d="M150 62q12-8 0-20m0 0 6 1m-6-1 1 6M50 24q-12 8 0 20m0 0-6-1m6 1-1-6" stroke="${a}"/><circle cx="24" cy="80" r="8" fill="${t}"/><circle cx="178" cy="24" r="8" fill="${G}"/>`,
};

/** De paden achter de ingangen: hun padkaart en padpagina tonen dezelfde tekening. */
const PAD = { 'ai-gebruiken': 'gebruiken', ai: 'begrijpen', 'ai-werk': 'werk', 'ai-wereld': 'wereld', 'ai-bouwen': 'bouwen', 'ai-binnen': 'techniek' } as const satisfies Record<string, Key>;
export type AiPad = keyof typeof PAD;
export const isAiPad = (k: string): k is AiPad => k in PAD;

const teken = (key: Key, cls: string, beeld: Beeld): string => {
  const [achter, tint, accent] = KLEUR[key], speels = beeld === 'speels';
  return `<svg class="${cls} ai-tekening beeld-${beeld}" viewBox="0 0 200 120" fill="none" stroke="${I}" stroke-width="${speels ? 2.6 : 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">` +
    `<rect x="-600" y="-600" width="1400" height="1320" fill="${achter}" stroke="none"/><circle cx="100" cy="60" r="56" fill="${W}" opacity=".5" stroke="none"/>${(speels ? SPEELS : HELDER)[key](tint, accent)}</svg>`;
};
/** De tekening van een AI-pad; het schema voor Technisch kiest path-art.ts zelf. */
export const aiPadArt = (k: AiPad, cls: string, beeld: Beeld = huidigBeeld()): string => teken(PAD[k], cls, beeld);
export const aiIngangArt = (i: AiIngang, beeld: Beeld = huidigBeeld()): string =>
  beeld === 'schema' ? schemaSvg('ai-art', PAD_SCHEMA[i.pad]()) : teken(i.key, 'ai-art', beeld);
