/** Lesmodellen, geen bedradingsschema’s: echte lesuitgangen sturen de getekende wereld. */
import type { Lesson } from './content/types';
import { num, type Leds, type State } from './core';
import { t } from './i18n';
import { samWalker } from './sam';
import './lesson-scenes.css';

export const sceneKeys = {
  'de-traplamp':'stairs', 'je-eerste-lampje':'torch', 'de-seinlamp':'bell',
  'de-onzichtbare-vinger':'valve', 'het-nachtlampje':'night', 'het-alarm':'alarm',
  'het-geheime-slot':'safe', 'het-slot-zonder-chip':'safe', 'de-omkeerder':'fridge',
  'het-rustlampje':'stop', 'het-lampje-dat-onthoudt':'printer',
  'het-geheugenvakje':'memory', 'het-getal-dat-blijft-staan':'register',
  'de-tikker':'bike', 'de-teller':'score',
  'optellen-met-lampjes':'halfadd', 'drie-ingangen':'fulladd', 'twee-kolommen':'carry',
  'de-rekenmachine':'calc', 'plus-en-min':'calc', 'rekenen-tot-255':'calc',
  'eerste-programma':'program',
} as const;
export type Kind = typeof sceneKeys[keyof typeof sceneKeys];
export const sceneKind = (slug: string): Kind | undefined => sceneKeys[slug as keyof typeof sceneKeys];
export type StairFloor = 'up' | 'down';
export type Walk = false | number;
export const SAM_WALK_MS = 2400;
type Gesture = false | 'reach' | 'clicked';
const SAM_REACH_MS = 330, SAM_HOLD_MS = 360;
const arrivalSwitch = (floor: StairFloor) => floor === 'up' ? 'B' : 'A';

/** Laat beide lesweergaven dezelfde volgorde gebruiken: lopen, reiken, omschakelen. */
export function samStairAction(host: HTMLElement, draw: () => void, flip: (key: 'A' | 'B') => void) {
  let floor: StairFloor = 'down', from: StairFloor = floor, start: number | undefined;
  let gesture: Gesture = false, arrived = false, busy = false;
  const show = () => {
    const active = document.activeElement as HTMLElement | null;
    const selector = active && host.contains(active) ?
      'sceneWalk' in active.dataset ? '[data-scene-walk]' :
        active.dataset.in === 'A' || active.dataset.in === 'B' ? '[data-in="'+active.dataset.in+'"]' : undefined : undefined;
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
    if (!host.isConnected || !host.querySelector('[data-scene-walk]')?.getClientRects().length) {
      cancel();
      if (host.isConnected && host.querySelector('[data-scene-walk]')) show();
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
    start() {
      if (busy) return;
      from = floor; floor = floor === 'down' ? 'up' : 'down'; arrived = false;
      const toggle = () => { flip(arrivalSwitch(floor)); arrived = true; };
      if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) {
        toggle(); show(); return;
      }
      busy = true; start = performance.now(); show();
      timer = setTimeout(() => {
        if (!inScene()) return;
        start = undefined; gesture = 'reach'; show();
        timer = setTimeout(() => {
          if (!inScene()) return;
          toggle(); gesture = 'clicked'; show();
          timer = setTimeout(() => {
            cancel();
            if (host.isConnected && host.querySelector('[data-scene-walk]')) show();
          }, SAM_HOLD_MS);
        }, SAM_REACH_MS);
      }, SAM_WALK_MS);
    },
  };
}
export function samWalkElapsed(start: number | undefined, now=performance.now()): Walk {
  if (start === undefined || now >= start + SAM_WALK_MS) return false;
  return Math.max(0, Math.floor(now-start));
}

const bg = '<path class="scene-floor" d="M0 193H420v47H0z"/><path class="scene-edge" d="M0 193h420"/>';
const light = (x: number,y: number) => '<g transform="translate('+x+' '+y+')"><circle class="scene-halo" r="44"/><path class="scene-rays" d="M0-21v-8m18 13 6-5m-6 28 7 3M-18-16l-6-5m6 28-7 3M0 20v8"/><circle class="scene-bulb" r="12"/></g>';
const switchPlate = (x: number,y: number,on: boolean,clicked: boolean) =>
  '<g transform="translate('+x+' '+y+')">' +
  (clicked ? '<rect class="stair-contact" x="-4" y="-4" width="39" height="49" rx="9"/>' : '') +
  '<rect class="scene-shell" width="31" height="41" rx="6"/><path class="scene-rocker" d="M7 '+(on?26:16)+'l17 '+(on?'-10':'10')+'"/><text x="15.5" y="52" text-anchor="middle" class="scene-n">'+Number(on)+'</text></g>';
const numbers = (n: number,width: number) => n.toString(2).padStart(width,'0');
const display = (x: number,y: number, w: number, value: string) => '<rect class="scene-screen" x="'+x+'" y="'+y+'" width="'+w+'" height="61" rx="9"/><text class="scene-digits" x="'+(x+w/2)+'" y="'+(y+41)+'" text-anchor="middle">'+value+'</text>';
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
const bitsValue = (out: Leds, prefix: string, width: number) =>
  Array.from({length:width},(_,i)=>Number(!!out[prefix+(i+1)])<<i).reduce((a,b)=>a+b,0);

export function sceneReading(slug: string, s: State, out: Leds): { input:number; output:number; line:string } | undefined {
  switch (sceneKind(slug)) {
    case 'memory': return {input:Number(!!s.D),output:Number(!!out.D1),line:''};
    case 'register': return {input:num(s,'A'),output:bitsValue(out,'Q',4),line:''};
    case 'score': return {input:Number(!!s.tick),output:bitsValue(out,'Q',4),line:''};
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
        kind==='fulladd'?Number(!!out.S)+2*Number(!!out.H):
        kind==='carry'?Number(!!out.S)+2*Number(!!out.T)+4*Number(!!out.H):
        bitsValue(out,'S',slug==='rekenen-tot-255'?8:4)+(sub?0:16*Number(!!out.C4)+256*Number(!!out.C8));
      return {input:a,output:result,line:a+(sub?' − ':' + ')+b+(c===undefined?'':' + '+c)};
    }
    case 'program': return {input:Number(!!out.A0)+2*Number(!!out.A1),output:Number(!!out.D0)+2*Number(!!out.D1),line:''};
  }
}
const skin = (slug: string, kind: Kind, s: State, out: Leds, floor: StairFloor, walk: Walk, gesture: Gesture): string => {
  const d=!!out.D1;
  switch (kind) {
    case 'stairs': return stair(!!s.A,!!s.B,floor,walk,gesture);
    case 'torch': return '<path class="scene-light-fan" d="M214 78 420 24v151l-206-49Z"/><rect x="50" y="83" width="142" height="42" rx="13" class="scene-shell"/><path d="M177 83l38-15v72l-38-15z" class="scene-panel"/><rect x="100" y="76" width="34" height="12" rx="4" class="scene-accent"/>'+light(223,104)+'<path class="scene-edge" d="M50 154h173"/>';
    case 'bell': return '<path class="scene-wall" d="M53 19h286v177H53z"/><path d="M87 194V34h132v160" class="scene-panel"/><path class="scene-line" d="M99 181V45h108v136M183 108h9"/><rect x="245" y="77" width="42" height="59" rx="9" class="scene-shell"/>'+light(266,108)+'<path class="scene-rays" d="M304 98q18 10 0 20m12-29q28 19 0 38"/>';
    case 'valve': return '<path d="M46 69h329m-329 93h112l52-93" class="scene-track"/><path d="M46 69h329m-329 93h112l52-93" class="scene-live"/><rect x="171" y="37" width="78" height="73" rx="16" class="scene-shell"/><path class="scene-rocker" d="'+(d?'M186 70h48':'M186 70l45-22')+'"/><circle cx="186" cy="70" r="4" class="scene-accent"/><circle cx="234" cy="70" r="4" class="scene-accent"/>'+light(349,69)+'<rect x="50" y="144" width="40" height="33" rx="9" class="scene-panel"/>';
    case 'night': return '<g class="scene-day"><rect width="420" height="194" fill="#438b9d"/><circle cx="331" cy="45" r="23" fill="#ffe1a0"/><path d="M0 154q83-72 162 0 99-84 258 1v42H0z" fill="#54977a"/></g><g class="scene-night"><circle cx="329" cy="45" r="25" fill="#f3e8b3"/><circle cx="339" cy="37" r="21" fill="#102b46"/><path class="scene-stars" d="M48 30h2m69 25h2m141-30h2m106 58h2m-301 13h2"/></g><path class="scene-line" d="M145 196V60h75"/><path class="scene-panel" d="M214 53h38l-8 17h-25z"/><path class="stair-beam" d="M217 72l-78 121h170L245 72z"/>'+light(233,75);
    case 'alarm': return '<path class="scene-wall" d="M86 89l122-67 120 67v104H86z"/><path class="scene-line" d="M67 98 208 20l139 78"/><path class="scene-shell" d="M126 192v-81h50v81z"/>'+
      (s.A?'<path class="scene-panel" d="M128 113h46v78h-46z"/><circle class="scene-accent" cx="164" cy="151" r="3"/>':'<path class="scene-open" d="M128 113l-22 8v68l22 4z"/>')+
      '<rect class="scene-shell" x="226" y="109" width="62" height="43" rx="2"/>'+
      (s.B?'<path class="scene-window" d="M230 113h54v35h-54z"/><path class="scene-line" d="M257 113v35m-27-17h54"/>':'<path class="scene-window" d="M230 113l-18 7v40l18-12m54-35 18 7v40l-18-12z"/>')+light(208,72);
    case 'safe': return '<rect x="88" y="31" width="242" height="152" rx="17" class="scene-shell"/><rect x="105" y="48" width="208" height="118" rx="10" class="scene-screen"/><path class="scene-door" d="'+(d?'M105 48 59 63v94l46 9V48Z':'M106 49h205v116H106Z')+'"/>'+[[-1,156,!!s.A],[1,264,!!s.B]].map(([,x,yes])=>'<circle cx="'+x+'" cy="107" r="17" class="'+(yes?'scene-litFixed':'scene-shell')+'"/><path d="M'+(Number(x)-7)+' 107h14" class="scene-rocker"/>').join('')+light(207,87);
    case 'fridge': return '<rect x="132" y="25" width="157" height="168" rx="14" class="scene-shell"/><path class="scene-screen" d="M145 40h131v139H145z"/><path class="scene-line" d="M149 93h123m-123 38h123"/>'+(d?light(212,61)+'<path class="scene-door" d="M136 40 77 54v116l59 10z"/>':'<rect x="141" y="34" width="139" height="151" rx="10" class="scene-door"/><path class="scene-rocker" d="M161 72v35"/>');
    case 'stop': return '<rect x="93" y="34" width="234" height="139" rx="18" class="scene-shell"/>'+[140,280].map((x,i)=>'<circle cx="'+x+'" cy="103" r="34" class="scene-panel"/><circle cx="'+x+'" cy="'+(s[i?'B':'A']?'105':'98')+'" r="24" class="scene-red"/>').join('')+light(210,101);
    case 'printer': return '<path d="M141 95V29h141v66M150 140l-12 44h146l-12-44" class="scene-paper"/><path class="scene-line" d="M162 49h97m-97 15h79m-78 94h97m-99 11h81"/><rect x="94" y="88" width="232" height="65" rx="12" class="scene-shell"/><path class="scene-edge" d="M121 133h178"/>'+light(281,108);
    case 'memory': case 'register': {
      const isBit=kind==='memory';
      const {input:load,output:kept}=sceneReading(slug,s,out)!;
      return '<path class="scene-track" d="M146 93h135"/><path class="scene-live" d="M146 93h135"/><path class="scene-line" d="M242 83l14 10-14 10"/>'+
        display(33,62,132,numbers(load,isBit?1:4))+display(254,62,132,numbers(kept,isBit?1:4))+
        '<text class="scene-caption" x="99" y="153">'+t('Invoer')+'</text><text class="scene-caption" x="320" y="153">'+t('Bewaard')+'</text>';
    }
    case 'bike': return '<g class="bike-wheel"><circle cx="90" cy="143" r="42"/><circle cx="326" cy="143" r="42"/><path d="M90 101v84m-42-42h84m194-42v84m-42-42h84"/></g><path class="scene-line" d="M90 143l60-82 53 82H90l143-57 93 57-29-102h-35m-111 21-18-21h32"/><path class="scene-panel" d="M303 51h25v20h-25z"/>'+light(329,61);
    case 'program': {
      const reading=sceneReading(slug,s,out)!;
      const instructions = [t('LADEN'),t('ERBIJ'),t('TONEN'),t('STOP')];
      return '<path class="scene-track" d="M66 58h289"/>'+
        instructions.map((op,i)=>'<rect x="'+(23+i*100)+'" y="35" width="92" height="46" rx="8" class="'+(out['P'+(i+1)]?'scene-litFixed':'scene-shell')+'"/><text x="'+(69+i*100)+'" y="64" class="'+(out['P'+(i+1)]?'scene-caption scene-selected':'scene-caption')+'">'+op+'</text>').join('')+
        display(43,102,135,String(reading.input))+display(241,102,135,String(reading.output))+
        '<text x="110.5" y="182" class="scene-caption">'+t('Werkbakje')+'</text><text x="308.5" y="182" class="scene-caption">'+t('Scherm')+'</text>';
    }
    case 'halfadd': case 'fulladd': case 'carry': case 'calc': {
      const {line,output}=sceneReading(slug,s,out)!;
      const carrying=!!(out.K||out.H||out.C||out.C4||(!s.M&&out.C8));
      return '<rect class="scene-shell" x="48" y="26" width="324" height="159" rx="15"/>'+
        '<text x="210" y="57" class="scene-caption">'+line+'</text>'+
        display(135,72,150,String(output))+
        '<text x="210" y="163" class="scene-caption">'+t('Uitkomst op de lampjes')+'</text>'+
        (carrying ? '<path class="scene-line" d="M103 94h-28m0 0 11-9m-11 9 11 9"/><circle cx="103" cy="94" r="13" class="scene-litFixed"/><text x="103" y="99" class="scene-caption scene-selected">1</text>' : '');
    }
    case 'score': {
      const {output:score}=sceneReading(slug,s,out)!;
      return '<path class="scene-line" d="M95 158v37m230-37v37"/><rect x="69" y="27" width="282" height="135" rx="14" class="scene-shell"/>'+
        display(132,60,156,String(score).padStart(2,'0'))+'<text class="scene-caption" x="210" y="143">'+t('Tellerstand')+'</text>';
    }
  }
};
export function sceneActive(kind: Kind, st: State, out: Leds): boolean {
  return kind==='memory'||kind==='register' ? !!st.S : kind==='score' ? !!st.tick : !!out.D1;
}

/** De knoppen buiten het SVG blijven native knoppen; het beeld is aanvullend op de geschreven status. */
export function lessonScene(L: Lesson, s: State, out: Leds, floor: StairFloor='down', walk: Walk=false,interactive=true,gesture: Gesture=false,arrived=false): string {
  const kind=sceneKind(L.slug);
  if (!kind) return '';
  const on=sceneActive(kind,s,out);
  const stairButton = (id: string, label: string, pressed: boolean) =>
    '<button type="button" class="btn stair-switch" aria-pressed="'+pressed+'" data-in="'+id+'"><span>'+label+
    '</span><b class="stair-state">'+(pressed?t('1 = aan'):t('0 = uit'))+'</b></button>';
  const stairKeys=kind==='stairs' && interactive ?
    '<div class="stair-controls">'+stairButton('A',t('Schakelaar beneden'),!!s.A)+
    stairButton('B',t('Schakelaar boven'),!!s.B)+
    '<button type="button" class="btn primary" data-scene-walk'+(walk!==false || gesture?' aria-disabled="true"':'')+'>'+ (walk!==false?t('Sam loopt…'):gesture?t('Sam schakelt…'):samWalkButton(floor))+'</button></div>'+
    '<figcaption><span data-sam-position role="status">'+ samPosition(floor,walk!==false,gesture,arrived)+'</span> <b role="status">'+(on?t('Lamp aan'):t('Lamp uit'))+'</b></figcaption>' : '';
  const reading=sceneReading(L.slug,s,out);
  const caption = !reading ? '' :
    '<figcaption>'+ (kind==='program' ? t('Werkbakje')+': '+reading.input+' · '+t('Scherm')+': ' :
      kind==='memory'||kind==='register' ? t('Invoer')+': '+reading.input+' · '+t('Bewaard')+': ' :
      kind==='score' ? t('Tellerstand')+': ' : reading.line+' · '+t('Uitkomst op de lampjes')+': ') +reading.output+'</figcaption>';
  return '<figure class="lesson-scene lesson-scene-'+kind+(on?' active':'')+'" data-lesson-scene><svg viewBox="0 0 420 218" aria-hidden="true" focusable="false">'+bg+skin(L.slug,kind,s,out,floor,walk,gesture)+'</svg>'+stairKeys+caption+'</figure>';
}

const samWalkButton = (floor: StairFloor) => floor==='down'?t('Naar boven en omschakelen'):t('Naar beneden en omschakelen');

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
    const b = (e.target as Element).closest<HTMLButtonElement>('button');
    if (!b) return;
    if ('sceneWalk' in b.dataset) {
      sam.start();
    } else if (b.dataset.in === 'A' || b.dataset.in === 'B') {
      const key=b.dataset.in;
      st={...st,[key]:!st[key]}; draw();
      host.querySelector<HTMLButtonElement>('[data-in="'+key+'"]')?.focus({preventScroll:true});
    }
  };
  draw();
}
