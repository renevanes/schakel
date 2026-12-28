/**
 * Elke startvraag krijgt een eigen tekening, in drie beeldstijlen (beeld.ts). Hier staat Speels, voor Gewone woorden;
 * Helder en Schema staan in start-art-helder.ts en start-art-schema.ts. Alleen het relevante onderdeel beweegt.
 */
import { huidigBeeld, type Beeld } from './beeld.ts';
import { HELDER } from './start-art-helder.ts';
import { PAPIER, SCHEMA } from './start-art-schema.ts';
const ink = '#183347', aqua = '#52dec5', gold = '#ffbf40', coral = '#ff795d', blue = '#65bafa', lilac = '#b39bff';
const phone = (x: number, colour: string, screen: string) => `<g transform="translate(${x} 12)">
  <rect x="2" y="3" width="43" height="76" rx="9" fill="${ink}"/>
  <rect width="43" height="76" rx="9" fill="#fff"/><rect x="4" y="5" width="35" height="60" rx="5" fill="${colour}"/>
  <path d="M17 8h9M16 70h11"/>${screen}</g>`;
const wheel = (x: number) => `<circle cx="${x}" cy="74" r="13" fill="${ink}"/><circle cx="${x}" cy="74" r="7" fill="#e1edf0"/>`;
const dots = (x: number, y: number, n: number, step: number) => Array.from({ length: n }, (_, i) =>
  `<circle class="sq-dot" style="animation-delay:${i * 110}ms" cx="${x + i * step}" cy="${y}" r="3.6" fill="${ink}" stroke="none"/>`).join('');
const beads = (x: number, y: number, n: number, color: string) => Array.from({ length: n }, (_, i) =>
  `<rect x="${x + i * 13}" y="${y}" width="12" height="17" rx="5" fill="${color}"/>`).join('');

const scenes = {
  chat: `<path d="M69 40V24"/><circle cx="69" cy="21" r="5" fill="${gold}"/>
    <rect x="22" y="51" width="94" height="21" rx="7" fill="${aqua}"/>
    <rect x="31" y="36" width="76" height="49" rx="17" fill="#88b9c9"/>
    <rect x="31" y="33" width="76" height="48" rx="17" fill="#fff"/>
    <rect x="39" y="41" width="60" height="32" rx="12" fill="${ink}"/>
    <path d="M53 53v5m32-5v5M63 61q6 7 12 0" stroke="${aqua}" stroke-width="4"/>
    <path d="M109 12h52q10 0 10 10v17q0 10-10 10h-38l-14 11V49q-10 0-10-10V22q0-10 10-10Z" fill="${gold}"/>${dots(120,31,3,15)}`,
  bits: `<path d="M79 67h42l4 15H75z" fill="#95b5ce"/><rect x="60" y="80" width="80" height="8" rx="4" fill="white"/>
    <rect x="39" y="16" width="122" height="56" rx="9" fill="#7897ad"/><rect x="39" y="12" width="122" height="56" rx="9" fill="#fff"/>
    <rect x="46" y="19" width="108" height="42" rx="5" fill="${ink}"/>
    ${[0,1,1,0,1].map((bit,i) => `<g transform="translate(${56+i*19} 26)" stroke="${bit?aqua:'#add5e4'}" stroke-width="3">
      ${bit?'<path d="M1 4l5-4v16m-5 0h10"/>':'<rect width="11" height="16" rx="5"/>'}
      <path class="sq-dot" style="animation-delay:${i*120}ms" d="M2 25h7" stroke-width="5" stroke="${bit?gold:'#526c7c'}"/></g>`).join('')}
    <path d="M23 27l6 4m-11 9h9m144-9 6-4m-4 13h9" stroke-width="3"/>`,
  bericht: `<path d="M55 51H145" stroke-dasharray="3 7"/>
    ${phone(12,blue,'<path d="M10 24h22v14H20l-5 5v-5h-5z" fill="white"/>')}
    ${phone(143,aqua,'<path d="M14 34l6 6 10-13" stroke-width="4"/>')}
    <g class="sq-send"><rect x="78" y="32" width="44" height="30" rx="5" fill="${gold}"/>
    <path d="M80 35l20 15 20-15M81 59l12-12m26 12-12-12"/><path d="M70 39h-6m6 8H59"/></g>`,
  robot: `<path d="M15 81h28m79 0h39" stroke-dasharray="4 6"/>
    <path d="M158 66c-5-7-18-22-18-33a18 18 0 0 1 36 0c0 11-13 26-18 33Z" fill="${coral}"/>
    <circle cx="158" cy="33" r="7" fill="white"/>
    <g class="sq-drive"><path d="M59 37V22"/><circle cx="59" cy="18" r="5" fill="${gold}"/>
    <rect x="48" y="30" width="62" height="29" rx="10" fill="#fff"/>
    <rect x="67" y="36" width="37" height="16" rx="6" fill="${ink}"/><path d="M79 42v4m14-4v4" stroke="${aqua}" stroke-width="4"/>
    <rect x="34" y="56" width="92" height="17" rx="8" fill="${gold}"/>${wheel(55)}${wheel(104)}</g>`,
  geluid: `<rect x="58" y="12" width="78" height="76" rx="8" fill="${ink}"/><rect x="66" y="12" width="76" height="76" rx="8" fill="${gold}"/>
    <circle cx="104" cy="28" r="8" fill="white"/><circle cx="104" cy="60" r="21" fill="${ink}"/>
    <circle class="sq-beat" cx="104" cy="60" r="12" fill="${aqua}"/>
    <path class="sq-waves" d="M44 38q-12 12 0 24M34 28q-21 22 0 44m121-34q12 12 0 24m10-34q21 22 0 44" stroke-width="4"/>`,
  plant: `<path d="M87 64V30M87 51 71 35m16 6 17-17" stroke-width="4"/>
    <path d="M84 43Q55 48 53 18q29 1 31 25Zm6-9Q88 9 121 9q-3 27-31 25Z" fill="#70d886"/>
    <path d="M50 54h79l-9 34H59Z" fill="${coral}"/><rect x="45" y="49" width="88" height="12" rx="4" fill="#ffb57d"/>
    <path d="M110 70V39h13v31" fill="${ink}"/><circle cx="116.5" cy="46" r="3" fill="${aqua}" stroke="none"/>
    <path class="sq-drip" d="M151 22s-10 14-10 19a10 10 0 0 0 20 0c0-5-10-19-10-19Z" fill="${blue}"/>`,
  pc: `<rect x="42" y="12" width="117" height="78" rx="6" fill="${ink}"/><rect x="49" y="19" width="81" height="62" rx="3" fill="#5bba9d"/>
    <path d="M136 12v78M145 43h6m-6 7h6m-6 7h6" stroke="white"/><circle cx="148" cy="28" r="5" fill="${gold}"/>
    <circle cx="76" cy="44" r="19" fill="white"/>
    <path class="sq-fan" fill="${blue}" d="M76 44q-16-19 0-14l0 14q19-16 14 0H76q16 19 0 14V44q-19 16-14 0Z"/>
    <rect x="58" y="67" width="63" height="8" rx="2" fill="${gold}"/><path d="M106 29v27m11-27v27" stroke-width="6"/>`,
  slot: `<path d="M77 46V34a23 23 0 0 1 46 0v12" stroke-width="13"/><path d="M77 46V34a23 23 0 0 1 46 0v12" stroke="#fff" stroke-width="7"/>
    <rect x="61" y="39" width="78" height="49" rx="8" fill="${gold}"/><rect x="44" y="50" width="112" height="26" rx="13" fill="white"/>${dots(62,63,6,15)}`,
  stem: `${phone(97,lilac,'<rect x="16" y="20" width="11" height="21" rx="5" fill="white"/><path d="M11 35a10.5 10.5 0 0 0 21 0M21 46v6m-5 0h10"/>')}
    ${[7,17,28,12,22,10].map((h,i) => `<path class="sq-wave" style="animation-delay:${i*90}ms" d="M${34+i*10} ${49-h}v${2*h}" stroke="${i===2?ink:'#15878e'}" stroke-width="5"/>`).join('')}
    <path d="M152 32l9-7m-8 20h15m-16 13 9 7" stroke-width="4"/>`,
  telraam: `<rect x="36" y="13" width="128" height="74" rx="5" fill="#feb577"/><path d="M45 21h110v58H45z" fill="#fff7e2"/>
    <path d="M45 31h110M45 50h110M45 69h110"/>${beads(47,23,2,coral)}<g class="sq-slide">${beads(115,23,1,coral)}</g>${beads(128,23,2,coral)}
    ${beads(47,42,4,blue)}${beads(141,42,1,blue)}${beads(47,61,1,aqua)}${beads(102,61,4,aqua)}`,
  volgorde: `${[lilac,blue,gold].map((c,i) => `<g transform="translate(53 ${12+i*25})">
    <path d="M0 0h12l4 5h10l4-5h60v25H30l-4 5H16l-4-5H0Z" fill="${c}"/>
    <path d="M15 15h15m12 0h31" stroke-width="4"/>
    <path class="sq-dot" style="animation-delay:${i*310}ms" d="M-21 6l12 8-12 8Z" fill="${ink}"/></g>`).join('')}`,
  video: `<rect x="26" y="36" width="142" height="46" rx="8" fill="${lilac}"/><rect x="39" y="25" width="118" height="54" rx="8" fill="#fff"/>
    <rect x="54" y="14" width="90" height="62" rx="8" fill="${ink}"/><path d="M90 27l23 13-23 13Z" fill="#fff"/>
    <path d="M66 64h65" stroke="#748c9a" stroke-width="4"/><path class="sq-progress" d="M66 64h48" stroke="${aqua}" stroke-width="4"/>
    <path d="M148 58c-14-14-29 3-17 15l17 15 17-15c12-12-3-29-17-15Z" fill="${coral}"/>`,
  stroom: `<path d="M46 88l3-54h2l3 54Z" fill="#fff"/><path d="M54 80H131" stroke-width="3"/>${dots(66,80,5,14)}
    <g class="sq-fan"><circle cx="50" cy="34" r="27" stroke="none"/>
    ${[0,120,240].map((a) => `<path transform="rotate(${a} 50 34)" d="M50 34q6-13 0-27q-6 15 0 27Z" fill="${blue}"/>`).join('')}
    <circle cx="50" cy="34" r="4" fill="${gold}"/></g>
    <rect x="128" y="30" width="50" height="50" rx="10" fill="${ink}"/><rect x="132" y="26" width="50" height="50" rx="10" fill="${gold}"/>
    <circle cx="157" cy="51" r="16" fill="#fff"/><circle cx="151" cy="51" r="3" fill="${ink}"/><circle cx="163" cy="51" r="3" fill="${ink}"/>`,
  grafiek: `<rect x="34" y="14" width="104" height="76" rx="8" fill="${ink}"/><rect x="38" y="10" width="104" height="76" rx="8" fill="#fff"/>
    <path d="M52 22v54h80" stroke-width="3"/>
    ${[[60,12,aqua],[76,20,aqua],[92,30,blue],[108,42,blue]].map(([x,h,c]) => `<rect x="${x}" y="${76-+h}" width="11" height="${h}" rx="2" fill="${c}" stroke="none"/>`).join('')}
    <path d="M58 70q30-4 44-20t26-28" stroke="${coral}" stroke-width="3.5"/>${dots(66,30,3,12)}
    <circle cx="166" cy="34" r="18" fill="${gold}"/><path d="M158 42l16-16" stroke-width="3"/><circle cx="160" cy="28" r="3"/><circle cx="172" cy="40" r="3"/>
    <rect x="152" y="60" width="30" height="22" rx="5" fill="${lilac}"/><path d="M159 71h16" stroke="#fff" stroke-width="3"/>`,
};

export type QuestionArt = keyof typeof scenes;
/** Alle drie de stijlen tekenen dezelfde vragen. */
export const QUESTION_ARTS = Object.keys(scenes) as QuestionArt[];
export function questionArt(key: QuestionArt, beeld: Beeld = huidigBeeld()): string {
  if (beeld === 'helder') return `<svg class="sq-art beeld-helder" viewBox="0 0 200 100" fill="none" stroke="#183347" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" font-family="sans-serif" aria-hidden="true">${HELDER[key]()}</svg>`;
  if (beeld === 'schema') return `<svg class="sq-art beeld-schema" viewBox="0 0 200 100" fill="none" stroke="#2a3946" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" font-family="monospace" aria-hidden="true">${PAPIER}${SCHEMA[key]()}</svg>`;
  return `<svg class="sq-art" viewBox="0 0 200 100" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <ellipse cx="100" cy="88" rx="72" ry="5" fill="${ink}" opacity=".13" stroke="none"/>${scenes[key]}</svg>`;
}

/** Dezelfde volgorde als in De seinlamp. Van de plus via de knop en de stroomrem naar het lampje en terug. */
export function signalLamp(): string {
  return `<svg class="signal" viewBox="0 0 360 164" aria-hidden="true" fill="none" stroke="#092636" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <defs>
      <linearGradient id="signal-case" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#a1c9d6"/></linearGradient>
      <radialGradient id="signal-light"><stop stop-color="#c3ff80"/><stop offset="1" stop-color="#32fead" stop-opacity="0"/></radialGradient>
    </defs>
    <path d="M47 64V48Q47 36 59 36H239Q249 36 249 46V118Q249 125 256 125H275" stroke="#ff896e" stroke-width="5"/>
    <path d="M47 124v10q0 12 12 12h235q14 0 14-14v-12" stroke="#81c6e4" stroke-width="5"/>
    <g transform="translate(24 52)">
      <rect x="14" width="18" height="14" rx="3" fill="url(#signal-case)"/>
      <rect y="8" width="46" height="71" rx="7" fill="#192d3e"/>
      <path d="M0 37V15a7 7 0 0 1 7-7h32a7 7 0 0 1 7 7v22Z" fill="#ffc34c"/>
      <path d="M6 17v12" stroke="white" opacity=".7"/><path d="M17 23h12m-6-6v12"/><path d="M17 62h12" stroke="#fff"/>
    </g>
    <rect x="90" y="26" width="74" height="44" rx="10" fill="#426278"/>
    <rect x="90" y="21" width="74" height="41" rx="10" fill="url(#signal-case)"/>
    <path d="M90 36h16m42 0h16" stroke="#cc4739" stroke-width="4"/>
    <rect x="105" y="29" width="44" height="24" rx="8" fill="#183347"/>
    <g class="signal-key"><rect x="108" y="12" width="38" height="29" rx="8" fill="#dc752b"/>
      <rect x="108" y="10" width="38" height="20" rx="8" fill="#ffca52"/><path d="M116 16h18" stroke="#fff4b7"/></g>
    <rect x="189" y="26" width="43" height="20" rx="8" fill="#ffe5ae"/>
    <path d="M198 29v14m8-14v14" stroke="#d43d2d" stroke-width="5"/><path d="M214 29v14" stroke="#8c5122" stroke-width="5"/><path d="M224 29v14" stroke="#d39a1c"/>
    <path class="signal-rays" d="M113 100h85m-8-8 8 8-8 8" stroke="#c9ffac"/>
    <circle class="signal-rays" cx="291" cy="85" r="67" fill="url(#signal-light)" stroke="none"/>
    <path class="signal-rays" d="M291 37V20m30 30 12-15m-70 13-9-13m78 40 16-6m-15 33 11 4" stroke="#ecff99" stroke-width="4"/>
    <path d="M275 105v20m33-20v20" stroke="#c5e1e9" stroke-width="6"/>
    <path class="signal-lens" d="M260 108V80a31 31 0 0 1 62 0v28Z" fill="#3ba688"/>
    <path d="M269 80q0-16 16-21" stroke="#d2ffed" stroke-width="6"/>
    <path d="M277 106V92l7 6m20 8V89l-11 9" stroke="#19585a" opacity=".55" stroke-width="5"/>
    <rect x="254" y="104" width="74" height="11" rx="5" fill="#99efcb"/>
  </svg>`;
}
