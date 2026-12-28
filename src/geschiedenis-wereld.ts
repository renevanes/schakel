import { lang } from './i18n.ts';
import type { Widget } from './pc.ts';
const w = (nl: string,en: string): string => lang === 'en' ? en : nl;
export const draaiTrommel = (pos: number) => (pos + 1) % 6;
export const trommelVak = [3, 5, 2, 0, 7, 1];
export const pulsenPerSeconde = (ms: number) => 1000 / ms;
export const golfSom = (bits: boolean[]) => bits.reduce((a,b) => a + (b ? 1 : -1), 0);
export interface FlashStand { oud: boolean; a2: boolean; b: boolean }
export type FlashActie = 'a' | 'b' | 'wis' | 'reset';
export const flashBegin = (): FlashStand => ({ oud: true, a2: false, b: false });
export function flashStap(x: FlashStand, actie: FlashActie): FlashStand {
  if (actie === 'reset') return flashBegin();
  if (actie === 'a') return { ...x, a2: true };
  if (actie === 'b') return x.oud ? { ...x, b: true } : x;
  return { ...x, oud: false };
}
export const flashGelukt = (x: FlashStand) => !x.oud && x.a2 && x.b;
const knop = (actie: string, label: string) => '<button class="btn ghost" type="button" data-actie="' + actie + '">' + label + '</button>';
const widget = (knoppen: () => string, start: (draw: (text: string, visual?: string) => void, done: () => void) => (a: string) => void): Widget => ({
  html: () => '<div data-model aria-hidden="true"></div><p data-result role="status"></p><div class="row">'+knoppen()+'</div>',
  mount(root, done) {
    const draw = (result: string, visual = '') => {
      root.querySelector('[data-model]')!.innerHTML = visual;
      root.querySelector('[data-result]')!.textContent = result;
    };
    const next = start(draw, done);
    root.querySelectorAll<HTMLButtonElement>('[data-actie]').forEach(b => {
      b.onclick = () => {
        next(b.dataset.actie!);
        if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed') !== 'true'));
      };
    });
  },
});
const strip = (cells: (number|string)[], active: number) => '<svg viewBox="0 0 300 60" width="100%">' + cells.map((c,i) => {
  const x = 25 + i * (250/(Math.max(cells.length,2)-1));
  return (i===active ? '<path d="M'+(x-5)+' 12h10l-5 8z" fill="currentColor"/>' : '') + '<rect x="'+(x-19)+'" y="24" width="38" height="27" rx="3" fill="none" stroke="currentColor"/><text x="'+x+'" y="43" fill="currentColor" text-anchor="middle" font-size="15">'+c+'</text>';
}).join('') + '</svg>';
export const trommelWereld = widget(() => knop('draai',w('Draai één vak','Turn one slot'))+knop('lees',w('Lees vak','Read slot')), (draw,done) => {
  let pos = 0, gelukt = false;
  const show = (msg = '') => draw(w('Vak onder de kop: ','Slot at the head: ')+(pos+1)+'. '+msg,strip([1,2,3,4,5,6],pos));
  show();
  return a => {
    if (a==='draai') { pos=draaiTrommel(pos); show(); }
    else if (pos===3) { show(w('Gelezen: ','Read: ')+trommelVak[pos]); if (!gelukt) { gelukt=true; done(); } }
    else show(w('Nog niet vak 4. Draai verder.','Not slot 4 yet. Keep turning.'));
  };
});
export const muziekWereld = widget(() => [1,2,4,5].map(ms => knop(String(ms),ms+' ms')).join(''), (draw,done) => {
  let gelukt=false;
  const show = (ms: number) => {
    const ticks = Array.from({length: Math.floor(12/ms)+1},(_,i) => 14+i*ms*22);
    draw(pulsenPerSeconde(ms)+' Hz · '+w('tussen twee tikken: ','between pulses: ')+ms+' ms',
      '<svg viewBox="0 0 300 65" width="100%"><path d="M14 48H278" stroke="currentColor"/>'+ticks.map(x=>'<path d="M'+x+' 48v-32h4v32" fill="none" stroke="currentColor" stroke-width="2"/>').join('')+'</svg>');
  };
  show(4);
  return a => { const ms=Number(a); show(ms); if (pulsenPerSeconde(ms)===500 && !gelukt) {gelukt=true;done();} };
});
export const parametronWereld = widget(() => [1,2,3].map(i=>knop(String(i),w('Verschuif golf ','Shift wave ')+i).replace('type="button"','type="button" aria-pressed="false"')).join(''), (draw,done) => {
  const bits = [false,false,false]; const plekken = new Set<number>(); let gelukt=false;
  const show = () => {
    const som = golfSom(bits); if(som===1) plekken.add(bits.indexOf(false));
    const sinus = (minus:boolean, y:number) => '<path d="'+Array.from({length:97},(_,i)=>(i?'L':'M')+(6+i*3)+' '+(y+(-1)**Number(minus)*7*Math.sin(i*Math.PI/12)).toFixed(2)).join('')+'" fill="none" stroke="currentColor"/>';
    draw(bits.map(Number).join(' + ')+w(' · uitgang: ',' · output: ')+Number(som>0)+w(' · gevonden: ',' · found: ')+Math.min(plekken.size,2)+'/2',
      '<svg viewBox="0 0 300 93" width="100%">'+bits.map((b,i)=>sinus(!b,12+i*20)).join('')+'<path d="M6 63H294" stroke="currentColor" stroke-dasharray="3 4"/>'+sinus(som<=0,78)+'</svg>');
    if(plekken.size>=2 && !gelukt){gelukt=true;done();}
  };
  show(); return a=>{bits[+a-1]=!bits[+a-1];show();};
});
export const flashWereld = widget(() => knop('a',w('Schrijf A2','Write A2'))+knop('b',w('Kopieer B','Copy B'))+knop('wis',w('Wis oud blok','Erase old block'))+knop('reset',w('Begin opnieuw','Start again')), (draw,done) => {
  let x=flashBegin(), gelukt=false; const show = () => draw(
    w('Oud: ','Old: ')+(x.oud?'A · B':'— · —')+w(' | Nieuw: ',' | New: ')+(x.a2?'A2':'—')+' · '+(x.b?'B':'—')+
    (!x.oud && !x.b ? w(' · B is gewist.',' · B was erased.') : ''),
    strip([x.oud?'A':'—',x.oud?'B':'—', x.a2?'A2':'—',x.b?'B':'—'],-1));
  show(); return a => {x=flashStap(x,a as FlashActie);show();if(flashGelukt(x)&&!gelukt){gelukt=true;done();}};
});
