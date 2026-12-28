import { reducedMotion } from './display-settings.ts';
/** Lesmodellen, geen bedradingsschema’s: echte lesuitgangen sturen de getekende wereld. */
import type { Lesson } from './content/types.ts';
import { num, type Leds, type State } from './core.ts';
import { t } from './i18n.ts';
import { samWalker } from './sam.ts';
import { motionMark } from './learning-motion.ts';
import './lesson-scenes.css';

export const sceneKeys = {
  'de-traplamp':'stairs', 'je-eerste-lampje':'torch', 'de-seinlamp':'bell',
  'de-onzichtbare-vinger':'valve', 'het-nachtlampje':'night', 'het-alarm':'alarm',
  'het-geheime-slot':'safe', 'het-slot-zonder-chip':'safe', 'de-omkeerder':'fridge',
  'het-rustlampje':'stop', 'de-bel-voor-en-achter':'stop', 'de-traplamp-zonder-chip':'stairs', 'de-traplamp-uit-vier-nen-poorten':'stairs', 'optellen-zonder-chip':'halfadd', 'onthouden-zonder-chip':'printer', 'de-tikker-zonder-555':'bike', 'de-volle-opteller-zonder-chip':'fulladd', 'het-poortje-zonder-chip':'bus', 'het-cijferblokje-zonder-chip':'segments', 'de-toetsenchip-zonder-chip':'keys', 'de-vertaler-zonder-chip':'decode', 'de-kiezer-zonder-chip':'tv', 'de-stappenteller-zonder-chip':'ring', 'op-en-af-tellen-zonder-chip':'score', 'de-teller-zonder-chip':'score', 'een-geheugen-met-twee-plekken':'memory', 'het-geheugenvakje-zonder-chip':'memory', 'het-lampje-dat-onthoudt':'printer',
  'het-geheugenvakje':'memory', 'het-getal-dat-blijft-staan':'register',
  'de-tikker':'bike', 'de-teller':'score',
  'optellen-met-lampjes':'halfadd', 'drie-ingangen':'fulladd', 'twee-kolommen':'carry',
  'de-rekenmachine':'calc', 'plus-en-min':'calc', 'rekenen-tot-255':'calc',
  'eerste-programma':'program', 'cijfers-op-een-schermpje':'segments',
  'de-telmachine':'accumulate', 'keer-met-de-tikker':'multiply',
} as const;
export type Kind = typeof sceneKeys[keyof typeof sceneKeys];
export const sceneKind = (slug: string): Kind | undefined => sceneKeys[slug as keyof typeof sceneKeys];
export type StairFloor = 'up' | 'down';
export type Walk = false | number;
export const SAM_WALK_MS = 2400;
type Gesture = false | 'reach' | 'clicked';
const SAM_REACH_MS = 330, SAM_HOLD_MS = 360;
const floorFor = (key: 'A' | 'B'): StairFloor => key === 'A' ? 'down' : 'up';

/** Laat beide lesweergaven dezelfde volgorde gebruiken: lopen, reiken, omschakelen. */
export function samStairAction(host: HTMLElement, draw: () => void, flip: (key: 'A' | 'B') => void, target = '[data-stair-switch]') {
  let floor: StairFloor = 'down', from: StairFloor = floor, start: number | undefined;
  let gesture: Gesture = false, arrived = false, busy = false;
  const show = () => {
    const active = document.activeElement as HTMLElement | null;
    const key = active && host.contains(active) && active.hasAttribute('data-stair-switch') ? active.dataset.in : undefined;
    const selector = key === 'A' || key === 'B' ? '[data-stair-switch][data-in="'+key+'"]' : undefined;
    draw();
    if (selector) host.querySelector<HTMLElement>(selector)?.focus({preventScroll:true});
  };
  const cancel = () => {
    if (!busy) return;
    clearTimeout(timer);
    if (!arrived) floor = from;
    busy = false; gesture = false; start = undefined;
  };
  let timer: ReturnType<typeof setTimeout>;
  const inScene = () => {
    if (!host.isConnected || !host.querySelector(target)?.getClientRects().length) {
      cancel();
      if (host.isConnected && host.querySelector(target)) show();
      return false;
    }
    return true;
  };
  return {
    get floor() { return floor; },
    get walk() { return samWalkElapsed(start); },
    get gesture() { return gesture; },
    get arrived() { return arrived; },
    cancel,
    start(key: 'A' | 'B') {
      if (busy) return;
      from = floor; floor = floorFor(key); arrived = false;
      const toggle = () => { flip(key); arrived = true; };
      if (reducedMotion()) {
        toggle(); show(); return;
      }
      busy = true;
      const reach = () => {
        if (!inScene()) return;
        start = undefined; gesture = 'reach'; show();
        timer = setTimeout(() => {
          if (!inScene()) return;
          toggle(); gesture = 'clicked'; show();
          timer = setTimeout(() => {
            cancel();
            if (host.isConnected && host.querySelector(target)) show();
          }, SAM_HOLD_MS);
        }, SAM_REACH_MS);
      };
      if (from === floor) reach();
      else { start = performance.now(); show(); timer = setTimeout(reach, SAM_WALK_MS); }
    },
  };
}
export function samWalkElapsed(start: number | undefined, now=performance.now()): Walk {
  if (start === undefined || now >= start + SAM_WALK_MS) return false;
  return Math.max(0, Math.floor(now-start));
}

const bg = '<path class="scene-floor" d="M0 193H420v47H0z"/><path class="scene-edge" d="M0 193h420"/>';
const light = (x: number,y: number,on = false, green = false) => '<g'+motionMark('lamp',on)+(green?' class="scene-green"':'')+' transform="translate('+x+' '+y+')"><circle class="scene-halo" r="44"/><path class="scene-rays" d="M0-21v-8m18 13 6-5m-6 28 7 3M-18-16l-6-5m6 28-7 3M0 20v8"/><circle class="scene-bulb" r="12"/></g>';
const switchPlate = (x: number,y: number,on: boolean,clicked: boolean) =>
  '<g transform="translate('+x+' '+y+')">' +
  (clicked ? '<rect class="stair-contact" x="-4" y="-4" width="39" height="49" rx="9"/>' : '') +
  '<rect class="scene-shell" width="31" height="41" rx="6"/><path class="scene-rocker" d="M7 '+(on?26:16)+'l17 '+(on?'-10':'10')+'"/><text x="15.5" y="52" text-anchor="middle" class="scene-n">'+Number(on)+'</text></g>';
const numbers = (n: number,width: number) => n.toString(2).padStart(width,'0');
const display = (x: number,y: number, w: number, value: string, key = 'result') => '<rect class="scene-screen" x="'+x+'" y="'+y+'" width="'+w+'" height="61" rx="9"/><text class="scene-digits"'+motionMark(key,Number(value))+' x="'+(x+w/2)+'" y="'+(y+41)+'" text-anchor="middle">'+value+'</text>';
const parts = ['M184 60h52', 'M246 70v38', 'M246 128v38', 'M184 176h52', 'M174 128v38', 'M174 70v38', 'M184 118h52'];
const buttonArt = (x: number, y: number, on: boolean, key: string, label: string) =>
  '<g transform="translate('+x+' '+y+')"><rect x="-24" y="-8" width="48" height="24" rx="8" class="scene-shell"/>'+
  '<g'+motionMark(key,on)+' class="scene-plunger '+(on?'down':'up')+'"><rect x="-17" y="-17" width="34" height="14" rx="6" class="scene-panel"/></g>'+
  '<text y="38" class="scene-caption">'+label+'</text></g>';
const note = (x: number, y: number, label: string) => '<text x="'+x+'" y="'+y+'" class="scene-caption">'+label+'</text>';
const street = (dark: boolean, on: boolean) =>
  '<g class="night-world '+(dark?'dark':'day')+'"'+motionMark('weather',dark)+'>'+
  '<rect width="420" height="194" fill="#172f54"/>'+
  '<g class="night-starry"><path class="scene-stars" d="M37 33h2m56-15h2m33 33h2m142-25h2m21 44h2m74-56h2m20 61h2"/>'+
  '<path d="M337 33a24 24 0 1 0 25 30 25 25 0 0 1-25-30z" fill="#ffeeaa"/></g>'+
  '<g class="night-daylight"><rect width="420" height="194" fill="#589daf"/>'+
  '<circle class="night-sun" cx="334" cy="57" r="24" fill="#ffe1a0"/>'+
  '<path d="M32 52h47m-34 9h43m190 25h37" stroke="#f4ead7" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>'+
  '<path d="M0 119q65-41 119-5 63-3 95 18 105-55 206-11v74H0z" fill="#3c685f"/>'+
  '<path d="M15 140v-25l21-17 22 17v25m12 0v-33l18-14 18 14v33m206 0v-22l28-22 28 22v22" fill="#30465b"/>'+
  '<path d="M0 160q93-20 177-12t243 0v48H0z" fill="#536374"/>'+
  '<path d="M10 178h44m23 0h44m23 0h44m23 0h44m23 0h44m23 0h44" stroke="#ac9e85" stroke-width="2"/>'+
  '<path class="scene-line" d="M145 168V69q0-12 12-12h63"/><path class="scene-panel" d="M214 53h38l-8 17h-25z"/>'+
  '<path class="night-beam" d="M222 75 158 166h155L244 75z"/>'+light(233,75,on)+
  '<rect x="223" y="46" width="20" height="7" rx="3" class="night-sensor"/>'+
  '<path d="M198 32h27l6 13" fill="none" stroke="#d6f7ef" stroke-width="1.5"/>'+note(148,36,t('Lichtsensor'))+'</g>';
const stair = (a: boolean,b: boolean,floor: StairFloor,walk: Walk,gesture: Gesture) => {
  const edge = 'M22 193h110v-14h17v-14h17v-14h17v-14h17v-14h17v-14h17V95h17V81h17V67h130';
  const risers = Array.from({length:9},(_,i) => '<path d="M'+(132+17*i)+' '+(179-i*14)+'l8 6h13l-8-6z"/>').join('');
  return '<defs>'+
    '<linearGradient id="stairs-wall" x2="1" y2="1"><stop stop-color="#213553"/><stop offset="1" stop-color="#4f536b"/></linearGradient>'+
    '<radialGradient id="stairs-warm" cx=".49" cy=".27" r=".66"><stop stop-color="#ffce88" stop-opacity=".85"/><stop offset=".46" stop-color="#f8a65f" stop-opacity=".48"/><stop offset="1" stop-color="#f5a657" stop-opacity="0"/></radialGradient>'+
    '<linearGradient id="stairs-oak" x2="1" y2="1"><stop stop-color="#b47960"/><stop offset=".57" stop-color="#885958"/><stop offset="1" stop-color="#52384e"/></linearGradient>'+
    '<linearGradient id="stairs-floor" x2="0" y2="1"><stop stop-color="#554758"/><stop offset="1" stop-color="#211e34"/></linearGradient>'+
    '<clipPath id="stairs-room"><rect x="14" y="12" width="392" height="186" rx="13"/></clipPath>'+
    '<radialGradient id="stairs-shade"><stop stop-color="#fff5c3"/><stop offset="1" stop-color="#f7ad5c"/></radialGradient>'+
    '</defs><rect x="14" y="12" width="392" height="192" rx="13" fill="#162137" stroke="#647591" stroke-width="2"/>'+
    '<g clip-path="url(#stairs-room)"><rect x="15" y="13" width="392" height="182" fill="url(#stairs-wall)"/>'+
    '<path d="M23 27h373v130H23z" fill="#a5a9c7" opacity=".055"/><path d="M15 102h391m-391 67h391" stroke="#798296" opacity=".24"/>'+
    '<g class="stair-window"><rect x="283" y="16" width="59" height="38" rx="6" fill="#122842" stroke="#8699ac" stroke-width="2"/>'+
    '<circle cx="327" cy="27" r="6" fill="#e1dec9"/><path d="M287 48l10-8 9 2 7-5 24 11z" fill="#456677"/><path d="M312.5 17v35m-28-18h56" stroke="#8fa3b6"/></g>'+
    '<g class="stair-picture" transform="translate(129 46) rotate(-5)"><rect width="37" height="34" rx="3" fill="#b78161" stroke="#e8b279"/><rect x="4" y="4" width="29" height="26" fill="#e4bd8e"/><path d="M5 26l9-10 5 5 5-10 8 15z" fill="#668585"/><circle cx="12" cy="11" r="3" fill="#d28969"/></g>'+
    '<path d="M45 191V108q0-9 9-9h35q9 0 9 9v83z" fill="#263951" stroke="#798598" stroke-width="2"/>'+
    '<rect x="51" y="106" width="41" height="81" rx="3" fill="#344c60"/><path d="M55 115h33v39H55z" fill="#39576a"/><circle cx="84" cy="162" r="2.9" fill="#e8b383"/>'+
    '<rect x="14" y="23" width="392" height="173" class="stair-wall-glow" fill="url(#stairs-warm)"/>'+
    '<path class="stair-beam" d="M192 55 96 198h235L219 55Z"/>'+
    '<path d="'+edge+'v130H22Z" fill="url(#stairs-oak)"/>'+
    '<g class="stair-risers">'+risers+'</g><path class="stair-edge" d="'+edge+'"/>'+
    '<path d="M16 193h390v25H16Z" fill="url(#stairs-floor)"/><path d="M19 203h385m-373 8h346" stroke="#b48d84" opacity=".25"/>'+
    '<path d="M238 196h88l12 9h-108z" fill="#ba746c" opacity=".66"/><path d="M252 200h61" stroke="#f4ba80" opacity=".67"/>'+
    '<g class="stair-rail"><path d="M141 133v43m40-76v43m36-70v43m37-72v42m34-43v26"/><path class="stair-handrail" d="M125 142 267 30h8"/></g>'+
    '<g transform="translate(371 156)"><path d="M11 20Q-2 17 0 3q11 0 13 12 0-17 13-21 4 14-10 22" fill="#7fa598"/><path d="M3 19h23l-4 18H7z" fill="#e5a078"/><path d="M4 23h21" stroke="#f0c4a0"/></g>'+
    '</g><path d="M205 14v24" stroke="#cbd2e0" stroke-width="2"/>'+
    '<path class="stair-lamp" d="M189 57l9-18h14l9 18z"/><path d="M188 57h34" stroke="#e1b987" stroke-width="2"/>'+
    light(205,65)+switchPlate(28,125,a,gesture==='clicked' && floor==='down')+switchPlate(355,19,b,gesture==='clicked' && floor==='up')+
    '<g class="scene-walker '+floor+(walk!==false?' walking':'')+'"'+(walk!==false?' style="--sam-delay:-'+walk+'ms"':'')+'>'+
    '<ellipse cx="0" cy="0" rx="10" ry="3" fill="#121a2a" opacity=".5"/>'+samWalker(floor==='down',gesture)+'</g>';
};
/** Een lampje dat los van de rest aan of uit staat, voor tekeningen met meer lampjes. */
const dot = (x: number, y: number, on: boolean, key: string, r = 11) => '<circle'+motionMark(key,on)+' cx="'+x+'" cy="'+y+'" r="'+r+'" class="'+(on?'scene-litFixed':'scene-dot')+'"/>';
const wire = (d: string, on: boolean) => '<path class="scene-line'+(on?' scene-wire-on':'')+'" d="'+d+'"/>';
const label = (x: number, y: number, text: string, anchor: 'start' | 'middle' = 'middle', cls = 'scene-caption') => '<text x="'+x+'" y="'+y+'" class="'+cls+'" style="text-anchor:'+anchor+'">'+text+'</text>';
const anyLit = (out: Leds, n: number) => Array.from({length:n},(_,i)=>!!out['D'+(i+1)]).some(Boolean);
const bitsValue = (out: Leds, prefix: string, width: number) =>
  Array.from({length:width},(_,i)=>Number(!!out[prefix+(i+1)])<<i).reduce((a,b)=>a+b,0);

export function sceneReading(slug: string, s: State, out: Leds): { input:number; output:number; line:string } | undefined {
  switch (sceneKind(slug)) {
    case 'memory': return {input:Number(!!s.D),output:Number(!!(slug==='een-geheugen-met-twee-plekken'?out.D3:out.D1)),line:''};
    case 'register': return {input:num(s,'A'),output:bitsValue(out,'Q',4),line:''};
    /* De teller zonder chip en Op en af tellen zonder chip tellen met de knop TEL, op de lampjes D1 (1) en D2 (2). */
    case 'score': return {input:Number(!!(s.tick||s.S)),output:bitsValue(out,'Q',4)||bitsValue(out,'D',2),line:''};
    case 'halfadd':
    case 'fulladd':
    case 'carry':
    case 'calc': {
      const kind=sceneKind(slug);
      const a=kind==='halfadd'||kind==='fulladd'?Number(!!s.A):num(s,'A');
      const b=kind==='halfadd'||kind==='fulladd'?Number(!!s.B):num(s,'B');
      const c=kind==='fulladd'?Number(!!s.C):undefined;
      const sub=kind==='calc' && !!s.M;
      const result=kind==='halfadd'?Number(!!out.S)+2*Number(!!out.C):
        kind==='fulladd'?Number(!!(out.S??out.D1))+2*Number(!!(out.H??out.D2)):
        kind==='carry'?Number(!!out.S)+2*Number(!!out.T)+4*Number(!!out.H):
        bitsValue(out,'S',slug==='rekenen-tot-255'?8:4)+(sub?0:16*Number(!!out.C4)+256*Number(!!out.C8));
      return {input:a,output:result,line:a+(sub?' − ':' + ')+b+(c===undefined?'':' + '+c)};
    }
    case 'accumulate': case 'multiply': return { input:num(s,'B'), output:bitsValue(out,'R',8), line:'' };
    case 'program': return {input:Number(!!out.A0)+2*Number(!!out.A1),output:Number(!!out.D0)+2*Number(!!out.D1),line:''};
    default: return undefined;
  }
}
/**
 * Optellen als een som onder elkaar, zoals op papier (wens Rene, 14 dec 2026: het plaatje bij Proberen was te kaal).
 * Bovenaan de waarde van elke kolom, dan A en B in enen en nullen, daarboven de één die doorschuift, en onder de streep de uitkomst.
 * De uitkomst komt van de echte lampjes; de doorschuivende enen worden alleen getekend als ze met die uitkomst kloppen.
 */
export function sumColumns(slug: string, s: State, out: Leds): { width: number; a: number; b: number; carryIn: number; sub: boolean; result: number; carries: number[] } {
  const kind = sceneKind(slug);
  const width = kind === 'halfadd' || kind === 'fulladd' ? 1 : kind === 'carry' ? 2 : slug === 'rekenen-tot-255' ? 8 : 4;
  const a = width === 1 ? Number(!!s.A) : num(s, 'A'), b = width === 1 ? Number(!!s.B) : num(s, 'B');
  const carryIn = kind === 'fulladd' ? Number(!!s.C) : 0, sub = kind === 'calc' && !!s.M;
  const result = sceneReading(slug, s, out)!.output;
  const carries: number[] = [];
  let c = carryIn;
  for (let i = 0; i < width; i++) { carries.push(c); c = ((a >> i) & 1) + ((b >> i) & 1) + c > 1 ? 1 : 0; }
  carries.push(c);
  return { width, a, b, carryIn, sub, result, carries: sub || a + b + carryIn !== result ? [] : carries };
}
function columnSum(slug: string, kind: Kind, s: State, out: Leds): string {
  const { width, a, b, sub, result, carries } = sumColumns(slug, s, out);
  const cols = width + (sub ? 0 : 1), cw = Math.min(46, 268 / cols), right = 332, x = (i: number) => right - cw * (i + 0.5);
  const row = (y: number, v: number, n: number, cls: string, key: string) => Array.from({ length: n }, (_, i) =>
    '<text x="' + x(i) + '" y="' + y + '" class="' + cls + '"' + motionMark(key + i, (v >> i) & 1) + '>' + ((v >> i) & 1) + '</text>').join('');
  const weights = Array.from({ length: cols }, (_, i) => '<text x="' + x(i) + '" y="38" class="sum-w">' + (1 << i) + '</text>').join('');
  const carry = carries.map((c, i) => c && i < width ? '<g class="sum-c"' + motionMark('carry' + i, 1) + '><circle cx="' + x(i) + '" cy="58" r="9"/><text x="' + x(i) + '" y="63">1</text></g>' : '').join('');
  const label = (y: number, text: string) => '<text x="20" y="' + y + '" class="sum-l">' + text + '</text>';
  const value = (y: number, v: number, cls = 'sum-v') => '<text x="404" y="' + y + '" class="' + cls + '">' + v + '</text>';
  const shown = sub ? result % (1 << width) : result;
  return '<rect class="scene-shell" x="8" y="10" width="404" height="196" rx="15"/>' + weights +
    (carry ? '<text x="20" y="63" class="sum-l small">' + t('onthoud') + '</text>' + carry : '') +
    label(96, 'A') + row(96, a, width, 'sum-d', 'a') + value(96, a) +
    label(128, (sub ? '− ' : '+ ') + 'B') + row(128, b, width, 'sum-d', 'b') + value(128, b) +
    (kind === 'fulladd' && s.C ? '<text x="' + (x(0) + 22) + '" y="66" class="sum-l small">C</text>' : '') +
    '<path class="sum-line" d="M' + (right - cw * cols - 4) + ' 142H' + (right + 4) + '"/>' +
    label(176, '=') + row(176, shown, cols, 'sum-d sum-r', 'r') + value(176, shown, 'sum-v sum-r');
}
const skin = (slug: string, kind: Kind, s: State, out: Leds, floor: StairFloor, walk: Walk, gesture: Gesture, clockPreview: boolean): string => {
  const d=!!out.D1;
  switch (kind) {
    case 'stairs': return stair(!!s.A,!!s.B,floor,walk,gesture);
    case 'torch': return '<path class="scene-light-fan" d="M214 78 420 24v151l-206-49Z"/><rect x="50" y="83" width="142" height="42" rx="13" class="scene-shell"/><path d="M177 83l38-15v72l-38-15z" class="scene-panel"/><rect x="100" y="76" width="34" height="12" rx="4" class="scene-accent"/>'+light(223,104,d)+'<path class="scene-edge" d="M50 154h173"/>';
    case 'bell': return '<path class="scene-wall" d="M53 19h286v177H53z"/><path d="M87 194V34h132v160" class="scene-panel"/><path class="scene-line" d="M99 181V45h108v136M183 108h9"/><rect x="245" y="77" width="42" height="59" rx="9" class="scene-shell"/>'+light(266,108,d)+'<path'+motionMark('bell-sound',d)+' class="scene-rays bell-ring" d="M304 98q18 10 0 20m12-29q28 19 0 38"/>'+buttonArt(80,125,!!s.S,'bell-button',t('Knop'));
    case 'valve': {
      const flow=!!s.S;
      return '<path d="M46 69h329m-329 93h113l53-93" class="scene-track"/>'+
        '<path'+motionMark('valve-signal',flow)+' d="M75 162h84l41-72" class="valve-signal '+(flow?'lit':'')+'"/>'+
        '<path'+motionMark('valve-power',d)+' d="M47 69h329" class="valve-power '+(d?'lit':'')+'"/>'+
        '<rect x="171" y="37" width="92" height="63" rx="14" class="scene-shell"/>'+
        '<path class="scene-rocker scene-lever '+(d?'closed':'open')+'"'+motionMark('valve',d)+' d="M186 70h58"/>'+
        '<circle cx="186" cy="70" r="4" class="scene-accent"/><circle cx="244" cy="70" r="4" class="scene-accent"/>'+
        light(349,69,d)+buttonArt(69,145,flow,'valve-button',t('Knop'))+
        note(116,131,t('Stuurstroom'))+note(105,44,t('Stroom voor het lampje'));
    }
    case 'night': return street(!!s.N,d);
    case 'alarm': return '<path class="scene-wall" d="M86 89l122-67 120 67v104H86z"/><path class="scene-line" d="M67 98 208 20l139 78"/><path class="scene-shell" d="M126 192v-81h50v81z"/>'+
      '<g class="alarm-edge"'+motionMark('alarm-door',!!s.A)+'>'+(s.A?'<path class="scene-panel" d="M128 113h46v78h-46z"/><circle class="scene-accent" cx="164" cy="151" r="3"/>':'<path class="scene-open" d="M128 113l-22 8v68l22 4z"/>')+'</g>'+
      '<rect class="scene-shell" x="226" y="109" width="62" height="43" rx="2"/>'+
      '<g class="alarm-edge"'+motionMark('alarm-window',!!s.B)+'>'+(s.B?'<path class="scene-window" d="M230 113h54v35h-54z"/><path class="scene-line" d="M257 113v35m-27-17h54"/>':'<path class="scene-window" d="M230 113l-18 7v40l18-12m54-35 18 7v40l-18-12z"/>')+light(208,72,d)+'<path class="scene-rays" d="M225 63q12 9 0 18m10-26q23 17 0 34"/>';
    case 'safe': return '<rect x="88" y="31" width="242" height="159" rx="17" class="scene-shell"/>'+
      '<rect x="105" y="49" width="206" height="116" rx="10" class="scene-screen"/>'+
      '<g class="safe-leaf '+(d?'open':'shut')+'"'+motionMark('safe-door',d)+'><rect x="106" y="49" width="205" height="116" rx="6" class="scene-door"/>'+
      '<path d="M259 80v38" class="scene-line"/></g>'+buttonArt(152,134,!!s.A,'safe-a','A')+
      buttonArt(266,134,!!s.B,'safe-b','B')+light(208,79,d,true);
    case 'fridge': return '<rect x="132" y="24" width="148" height="172" rx="12" class="scene-shell"/>'+
      '<path class="scene-screen" d="M145 40h131v139H145z"/><path class="scene-line" d="M149 93h123m-123 38h123"/>'+light(212,61,d)+
      '<g class="safe-leaf '+(d?'open':'shut')+'"'+motionMark('fridge-door',d)+'><rect x="141" y="34" width="139" height="151" rx="10" class="scene-door"/>'+
      '<path class="scene-rocker" d="M263 72v35"/></g>'+buttonArt(337,132,!!s.S,'fridge-button',t('Knop'));
    case 'stop': return '<rect x="93" y="34" width="234" height="139" rx="18" class="scene-shell"/>'+
      buttonArt(140,106,!!s.A,'stop-a','A')+buttonArt(280,106,!!s.B,'stop-b','B')+light(210,101,d);
    case 'printer': return '<g class="printer-sheet"'+motionMark('sheet',d)+'><path d="M141 95V29h141v66M150 140l-12 44h146l-12-44" class="scene-paper"/><path class="scene-line" d="M162 49h97m-97 15h79m-78 94h97m-99 11h81"/></g><rect x="94" y="88" width="232" height="65" rx="12" class="scene-shell"/><path class="scene-edge" d="M121 133h178"/>'+light(281,108,d)+buttonArt(49,120,!!s.A,'printer-on',t('AAN'))+buttonArt(371,120,!!s.B,'printer-off',t('UIT'));
    case 'memory': case 'register': {
      const isBit=kind==='memory';
      const {input:load,output:kept}=sceneReading(slug,s,out)!;
      return '<path class="scene-track" d="M146 93h135"/><path'+motionMark('copy',!!s.S)+' class="scene-live motion-copy" d="M146 93h135"/><path class="scene-line" d="M242 83l14 10-14 10"/>'+
        display(33,62,132,numbers(load,isBit?1:4),'input')+display(254,62,132,numbers(kept,isBit?1:4),'saved')+
        '<text class="scene-caption" x="99" y="153">'+t('Invoer')+'</text><text class="scene-caption" x="320" y="153">'+t('Bewaard')+'</text>'+
        (slug==='een-geheugen-met-twee-plekken'?label(210,40,t('Plek')+' '+Number(!!s.A)):'');
    }
    case 'bike': return '<g class="bike-wheel"><circle cx="90" cy="143" r="42"/><circle cx="326" cy="143" r="42"/></g><path class="bike-wheel" d="M90 101v84m-42-42h84M326 101v84m-42-42h84"/><path class="scene-line" d="M90 143l60-82 53 82H90l143-57 93 57-29-102h-35m-111 21-18-21h32"/><path class="scene-panel" d="M303 51h25v20h-25z"/>'+light(329,61,d);
    case 'program': {
      const reading=sceneReading(slug,s,out)!;
      const instructions = [t('LADEN'),t('ERBIJ'),t('TONEN'),t('STOP')];
      return '<path class="scene-track" d="M66 58h289"/>'+
        instructions.map((op,i)=>'<rect'+motionMark('instruction-'+i,!!out['P'+(i+1)])+' x="'+(23+i*100)+'" y="35" width="92" height="46" rx="8" class="'+(out['P'+(i+1)]?'scene-litFixed':'scene-shell')+'"/><text x="'+(69+i*100)+'" y="64" class="'+(out['P'+(i+1)]?'scene-caption scene-selected':'scene-caption')+'">'+op+'</text>').join('')+
        display(43,102,135,String(reading.input),'work')+display(241,102,135,String(reading.output),'screen')+
        '<text x="110.5" y="182" class="scene-caption">'+t('Werkbakje')+'</text><text x="308.5" y="182" class="scene-caption">'+t('Scherm')+'</text>';
    }
    case 'tv': {
      // Kies 0 kiest de spelcomputer (A), Kies 1 de kabel (B).
      const pickB=!!s.S, a=!!s.A, b=!!s.B;
      return '<rect x="22" y="26" width="120" height="58" rx="10" class="scene-shell"/>'+dot(48,55,a,'tv-a',9)+label(98,61,'A')+
        '<rect x="22" y="122" width="120" height="58" rx="10" class="scene-shell"/>'+dot(48,151,b,'tv-b',9)+label(98,157,'B')+
        label(82,104,t('Spelcomputer'),'middle','scene-n')+label(82,200,t('Kabel'),'middle','scene-n')+
        wire('M142 55h40l38 48',!pickB&&a)+wire('M142 151h40l38-48',pickB&&b)+
        '<circle cx="220" cy="103" r="7" class="scene-accent"/>'+
        '<path class="scene-rocker"'+motionMark('tv-pick',pickB)+' d="M220 103 '+(pickB?'190 140':'190 66')+'"/>'+
        label(220,150,t('Kies')+' '+Number(pickB),'middle','scene-n')+
        wire('M227 103h50',d)+
        '<rect x="277" y="48" width="122" height="96" rx="10" class="scene-shell"/><rect x="288" y="58" width="100" height="76" rx="6" class="'+(d?'scene-litFixed':'scene-screen')+'"'+motionMark('tv-screen',d)+'/>'+
        '<path class="scene-line" d="M318 144l-8 20m48-20 8 20M300 166h76"/>'+label(338,190,t('Scherm'));
    }
    case 'decode': {
      const n=Number(!!s.A)+2*Number(!!s.B);
      return label(92,48,t('Getal'))+display(30,60,124,String(n),'decode-in')+
        label(92,148,numbers(n,2),'middle','scene-n')+
        [0,1,2,3].map(i=>{ const on=!!out['D'+(i+1)], y=52+i*42;
          return wire('M154 90Q200 90 230 '+y+'H282',on)+dot(296,y,on,'decode-'+i)+label(320,y+6,String(i),'start'); }).join('');
    }
    case 'keys': {
      const n=Number(!!out.D1)+2*Number(!!out.D2);
      return '<rect x="20" y="58" width="208" height="92" rx="14" class="scene-shell"/>'+
        buttonArt(62,96,!!s.A,'key-1','1')+buttonArt(124,96,!!s.B,'key-2','2')+buttonArt(186,96,!!s.C,'key-3','3')+
        '<path class="scene-line" d="M232 104h22m-10-9 10 9-10 9"/>'+
        display(266,74,116,String(n),'key-number')+label(324,160,t('Nummer'))+label(324,180,numbers(n,2),'middle','scene-n');
    }
    case 'ring': {
      const steps=[t('Inweken'),t('Wassen'),t('Spoelen'),t('Centrifugeren')];
      return '<rect x="20" y="40" width="122" height="146" rx="12" class="scene-shell"/><path class="scene-line" d="M20 66h122"/>'+
        '<circle cx="81" cy="124" r="40" class="scene-screen"/><circle cx="81" cy="124" r="27" class="scene-panel"/>'+
        steps.map((name,i)=>{ const on=!!out['D'+(i+1)], y=44+i*42; return dot(184,y,on,'ring-'+i)+label(206,y+6,i+' · '+name,'start'); }).join('')+
        '<path class="scene-line" d="M168 170h-6q-8 0-8-8V52q0-8 8-8h2m-6-7 7 7-7 7"/>';
    }
    case 'bus': {
      const o1=!!s.E, o2=!!s.F, b1=!!s.A, b2=!!s.B;
      const gate = (y1: number, y2: number, open: boolean, key: string) => open ? '<path class="scene-rocker"'+motionMark(key,open)+' d="M200 '+y1+'V'+y2+'"/>' :
        '<path class="scene-rocker"'+motionMark(key,open)+' d="M200 '+y1+'l22 '+(y2-y1)/2+'"/>';
      return '<rect x="22" y="22" width="124" height="56" rx="10" class="scene-shell"/>'+dot(50,50,b1,'bus-a',9)+label(102,47,t('Zender 1'),'middle','scene-n')+label(102,66,(o1?t('Open'):t('Dicht')),'middle','scene-n')+
        '<rect x="22" y="138" width="124" height="56" rx="10" class="scene-shell"/>'+dot(50,166,b2,'bus-b',9)+label(102,163,t('Zender 2'),'middle','scene-n')+label(102,182,(o2?t('Open'):t('Dicht')),'middle','scene-n')+
        wire('M146 50h54v14',o1&&b1)+gate(64,90,o1,'bus-gate-1')+wire('M200 90v18',o1&&b1)+
        wire('M146 166h54v-14',o2&&b2)+gate(152,126,o2,'bus-gate-2')+wire('M200 126v-18',o2&&b2)+
        '<path class="scene-track" d="M170 108h176"/>'+wire('M170 108h176',d)+label(258,98,t('Bus'),'middle','scene-n')+
        dot(366,108,d,'bus-out',13)+label(366,148,t('Ontvanger'));
    }
    case 'halfadd': case 'fulladd': case 'carry': case 'calc': return columnSum(slug,kind,s,out);
    case 'segments': {
      const shown = slug==='het-cijferblokje-zonder-chip' ? Number(!!s.A)+2*Number(!!s.B) : num(s,'A');
      return '<rect x="151" y="36" width="118" height="160" rx="18" class="scene-screen"/>'+
        parts.map((path,i) => {
          const key = 'N.'+'abcdefg'[i], on = !!out[key];
          return '<path'+motionMark('segment-'+i,on)+' class="display-segment'+(on?' lit':'')+'" d="'+path+'"/>';
        }).join('')+
        note(85,92,t('Invoer'))+display(32,101,106,numbers(shown,4),'bits')+
        (shown>9?note(337,124,t('Scherm leeg')):'');
    }
    case 'accumulate': case 'multiply': {
      const kept=bitsValue(out,'R',8), b=num(s,'B'), k=bitsValue(out,'K',8);
      return '<rect class="scene-shell" x="31" y="21" width="358" height="172" rx="18"/>'+
        note(108,55,t('Invoer'))+note(311,55,t('Bewaard'))+
        display(53,66,110,String(b),'input')+display(256,66,110,String(kept),'saved')+
        '<path class="scene-track" d="M173 96h70"/><path'+motionMark('transfer',kept)+' class="scene-ledger-arrow" d="M176 96h67m-13-10 13 10-13 10"/>'+
        (kind==='multiply'?note(210,166,t('Tellerstand')+': '+k):note(210,166,s.M?'−':'+'));
    }
    case 'score': {
      const {output:score}=sceneReading(slug,s,out)!;
      const bits = slug === 'de-teller' ? '<g class="score-bits">' +
        '<circle cx="117" cy="175" r="7" class="score-dot score-clock"' + motionMark('score-clock', !!out.T) + '/>' +
        '<text class="scene-caption" x="117" y="199" text-anchor="middle">' + t('Tik') + '</text>' +
        [4, 3, 2, 1].map((n, k) => '<g transform="translate(' + (165 + k * 43) + ' 175)"><circle r="7" class="score-dot score-bit"' + motionMark('score-bit-' + n, !!out['Q' + n]) + '/>' +
          '<text class="scene-caption" x="0" y="24" text-anchor="middle">' + (1 << (n - 1)) + '</text></g>').join('') + '</g>' : '';
      if (slug === 'de-teller' && clockPreview) {
        const high = !!out.T;
        return '<rect x="31" y="30" width="358" height="123" rx="14" class="scene-shell"/>' +
          '<path class="score-wave-base" d="M57 105h31V79h39v26h31"/>' +
          '<path class="score-wave-live"' + motionMark('clock-golf', high) + ' d="' + (high ? 'M88 105V79h39' : 'M127 79v26h31') + '"/>' +
          '<path class="scene-line" d="M169 93h27m-8-7 8 7-8 7"/>' +
          '<text x="108" y="133" text-anchor="middle" class="scene-caption">' + t('Kloksignaal') + '</text>' +
          display(211,56,151,String(score).padStart(2,'0')) +
          '<text x="286" y="137" text-anchor="middle" class="scene-caption">' + t('Tellerstand') + '</text>' + bits;
      }
      return '<path class="scene-line" d="M95 158v37m230-37v37"/><rect x="69" y="27" width="282" height="135" rx="14" class="scene-shell"/>'+
        display(132,60,156,String(score).padStart(2,'0'))+'<text class="scene-caption" x="210" y="143">'+t('Tellerstand')+'</text>' + bits;
    }
  }
};
export function sceneActive(kind: Kind, st: State, out: Leds): boolean {
  return kind==='memory'||kind==='register' ? !!st.S : kind==='score' ? !!(st.tick||st.S) : kind==='decode'||kind==='ring' ? anyLit(out,4) : kind==='keys' ? anyLit(out,2) : !!out.D1;
}

/** De knoppen buiten het SVG blijven native knoppen; het beeld is aanvullend op de geschreven status. */
export function lessonScene(L: Lesson, s: State, out: Leds, floor: StairFloor='down', walk: Walk=false,interactive=true,gesture: Gesture=false,arrived=false,clockPreview=false): string {
  const kind=sceneKind(L.slug);
  if (!kind) return '';
  const on=sceneActive(kind,s,out);
  const busy = walk!==false || !!gesture;
  const stairButton = (id: 'A' | 'B', label: string, pressed: boolean) =>
    '<button type="button" class="btn stair-switch'+(busy && floorFor(id)===floor?' is-target':'')+
    '" aria-pressed="'+pressed+'"'+(busy?' aria-disabled="true"':'')+' data-stair-switch data-in="'+id+'"><span>'+label+
    '</span><b class="stair-state">'+(pressed?t('1 = aan'):t('0 = uit'))+'</b></button>';
  const stairKeys=kind==='stairs' && interactive ?
    '<div class="stair-controls">'+stairButton('A',t('Schakelaar beneden'),!!s.A)+
    stairButton('B',t('Schakelaar boven'),!!s.B)+'</div>'+
    '<figcaption><span data-sam-position role="status">'+ samPosition(floor,walk!==false,gesture,arrived)+'</span> <b role="status">'+(on?t('Lamp aan'):t('Lamp uit'))+'</b></figcaption>' : '';
  const reading=sceneReading(L.slug,s,out);
  const caption = !reading ? '' :
    '<figcaption>'+ (kind==='program' ? t('Werkbakje')+': '+reading.input+' · '+t('Scherm')+': ' :
      kind==='memory'||kind==='register'||kind==='accumulate'||kind==='multiply' ? t('Invoer')+': '+reading.input+' · '+t('Bewaard')+': ' :
      kind==='score' ? t('Tellerstand')+': ' : reading.line+' · '+t('Uitkomst op de lampjes')+': ') +reading.output+'</figcaption>';
  return '<figure class="lesson-scene lesson-scene-'+kind+(on?' active':'')+'" data-lesson-scene><svg viewBox="0 0 420 218" aria-hidden="true" focusable="false">'+bg+skin(L.slug,kind,s,out,floor,walk,gesture,clockPreview)+'</svg>'+stairKeys+caption+'</figure>';
}


function samPosition(floor: StairFloor, moving: boolean, gesture: Gesture, arrived: boolean): string {
  if (moving) return floor==='up'?t('Sam loopt naar boven.'):t('Sam loopt naar beneden.');
  if (arrived) return floor==='up'?t('Sam heeft de schakelaar boven omgezet.'):t('Sam heeft de schakelaar beneden omgezet.');
  if (gesture) return t('Sam reikt naar de schakelaar.');
  return floor==='up'?t('Sam staat boven.'):t('Sam staat beneden.');
}

/** In Leren staat dezelfde proef, maar zonder de voortgang van een bouwles te wijzigen. */
export function mountStairScene(host: HTMLElement, lesson: Lesson): void {
  let st: State = {};
  const draw = () => { host.innerHTML = lessonScene(lesson, st, lesson.logic(st), sam.floor, sam.walk, true, sam.gesture, sam.arrived); };
  const sam = samStairAction(host, draw, key => { st = {...st,[key]:!st[key]}; });
  host.onclick = e => {
    const key = (e.target as Element).closest<HTMLButtonElement>('[data-stair-switch]')?.dataset.in;
    if (key === 'A' || key === 'B') sam.start(key);
  };
  draw();
}
