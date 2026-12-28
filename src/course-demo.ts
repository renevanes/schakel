import { t } from './i18n.ts';
import { icon } from './icons.ts';
import { toBits } from './theory-core.ts';
import { highlightMotion, motionMark, motionSnapshot } from './learning-motion.ts';

type Command = 'LADEN' | 'ERBIJ' | 'TONEN' | 'STOP';
const commandLabel = (op: Command) => ({
  LADEN:t('LADEN'), ERBIJ:t('ERBIJ'), TONEN:t('TONEN'), STOP:t('STOP'),
})[op];
const orders: readonly (readonly Command[])[] = [['LADEN','ERBIJ','TONEN','STOP'], ['LADEN','TONEN','ERBIJ','STOP']];
export function programState(ticks: number, swapped = false) {
  const order = orders[+swapped];
  let work = 0, display = 0, at = -1;
  for (let i = 0; i < Math.min(ticks, order.length); i++) {
    const command = order[i];
    at = i;
    if (command === 'LADEN') work = 2;
    if (command === 'ERBIJ') work++;
    if (command === 'TONEN') display = work;
  }
  return { order, at, work, display, stopped: at === order.length - 1 };
}

export const symbols: Record<string, string> = {
  schakelaar:'<path d="M5 22h7m16 0h7M12 22l13-10"/><circle cx="12" cy="22" r="2"/><circle cx="28" cy="22" r="2"/>',
  poorten:'<path d="M5 13h8m-8 12h8m14-6h8M13 8h7a11 11 0 0 1 0 22h-7z"/>',
  getallen:'<circle cx="6" cy="20" r="3"/><circle cx="15" cy="20" r="3" fill="currentColor"/><circle cx="24" cy="20" r="3"/><circle cx="33" cy="20" r="3" fill="currentColor"/>',
  opteller:'<path d="M13 13v14m-7-7h14m6-4h9m-9 8h9"/>',
  geheugen:'<rect x="7" y="12" width="26" height="19" rx="4"/><path d="M16 12V8h8v4m-7 9 2 2 5-5"/>',
  klok:'<circle cx="20" cy="20" r="13"/><path d="M20 11v9l6 4m-6-4h.1"/>',
  processor:'<rect x="10" y="10" width="20" height="20" rx="4"/><path d="M16 5v5m8-5v5m-8 20v5m8-5v5M5 16h5m-5 8h5m20-8h5m-5 8h5m-20-4 4 4 6-7"/>',
  programma:'<path d="M13 10h19m-19 10h19m-19 10h12M7 10h.2M7 20h.2M7 30h.2"/>',
};
export const courseSymbol = (key: string) => '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">' + (symbols[key] ?? '') + '</svg>';
const bitLamps = (n: number, width: number, labels?: number[]) => '<div class="lab-lamps">' + toBits(n, width).map((on, i) =>
  '<span class="' + (on ? 'on' : '') + '"' + motionMark('bit-'+i,on) + '><i></i><b>' + Number(on) + '</b>' + (labels ? '<small>' + labels[i] + '</small>' : '') + '</span>').join('') + '</div>';

function diagram(kind: 'switch' | 'and', a: boolean, b: boolean) {
  const dual = kind === 'and';
  const contact = (x: number, on: boolean) => '<g transform="translate('+x+' 51)"><circle r="5"/><circle cx="60" r="5"/>'+
    '<path class="lever '+(on?'closed':'open')+'"' + motionMark('lever-'+x,on) + ' d="M0 0h60"/></g>';
  const closed = a && (!dual || b);
  return '<svg class="lab-circuit ' + (closed ? 'on' : '') + '" viewBox="0 0 340 142" aria-hidden="true">' +
    '<path d="M34 84V51h' + (dual ? 43 : 85) + 'M' + (dual ? 137 : 179) + ' 51H' + (dual ? 185 : 302) +
    (dual ? 'M245 51H302' : '') + 'M302 51V73m0 36v17H34v-25M21 84h26m-20 17h14"/>' +
    contact(dual ? 77 : 119, a) + (dual ? contact(185,b) + '<text x="107" y="23">A</text><text x="215" y="23">B</text>' : '') +
    '<circle class="lab-bulb"' + motionMark('lab-light',closed) + ' cx="302" cy="91" r="18"/><path d="m295 84 14 14m0-14-14 14"/>'+
    '<path class="lab-current"' + motionMark('lab-current',closed) + ' d="M34 84V51h268v22m0 36v17H34v-25"/></svg>';
}

export function mountCourseDemo(root: HTMLElement, key: string): void {
  let a = false, b = false, value = 0, saved = false, ticks = 0, swapped = false, writes = 0;
  const isProgram = ['processor','programma','intro'].includes(key);
  const control = (id: string, label: string, toggle = false, primary = false) => '<button class="btn' + (primary ? ' primary' : '') +
    '" type="button" data-lab="' + id + '"' + (toggle ? ' aria-pressed="false"' : '') + '>' + icon(({ tick: 'clock', reset: 'again', swap: 'swap', save: 'save' } as Record<string, string>)[id] ?? '') + label + '</button>';
  const buttons = isProgram
    ? control('tick', t('Volgende tik'), false, true) + control('reset', t('Opnieuw beginnen')) +
      (key !== 'processor' ? control('swap', t('Andere volgorde'), true) : '')
    : key === 'getallen' ? [8,4,2,1].map(n => control('bit' + n, String(n), true)).join('')
    : key === 'klok' ? control('tick', t('Geef één tik'), false, true) + control('reset', t('Opnieuw beginnen'))
    : key === 'geheugen' ? control('a', t('Invoer'), true) + control('save', t('Bewaar'), false, true)
    : control('a', key === 'schakelaar' ? t('Schakelaar') : 'A', true) + (key === 'schakelaar' ? '' : control('b','B',true));
  root.innerHTML = '<div class="lab-stage"></div><div class="lab-controls">' + buttons + '</div><p class="lab-readout" role="status"></p>';
  const stage = root.querySelector('.lab-stage')!, result = root.querySelector('.lab-readout')!;
  const valueCell = (label: string, value: number, key: string) =>
    '<div><span>'+label+'</span><b class="lab-motion-value"'+motionMark(key,value)+'>'+value+'</b></div>';
  function paint() {
    const before = motionSnapshot(stage);
    let line: string;
    if (isProgram) {
      const { order, at, work, display, stopped } = programState(ticks, swapped);
      stage.innerHTML = '<ol class="lab-commands">' + order.map((op,i) => '<li' + (at === i ? ' aria-current="step"' : '') +
        motionMark('instruction-'+i,at===i) + '><small>' + (i + 1) + '</small>' + commandLabel(op) + '</li>').join('') +
        '</ol><div class="lab-values">' + valueCell(t('Werkbakje'),work,'work') + valueCell(t('Scherm'),display,'screen') + '</div>';
      line = (stopped ? t('Gestopt.') : at < 0 ? t('Klaar voor de eerste opdracht.') : commandLabel(order[at]) + '.') + ' ' +
        t('Werkbakje') + ': ' + work + ' · ' + t('Scherm') + ': ' + display;
    } else if (key === 'schakelaar' || key === 'poorten') {
      const on = a && (key === 'schakelaar' || b);
      stage.innerHTML = diagram(key === 'schakelaar' ? 'switch' : 'and',a,b) + '<p class="lab-legend">' +
        (key === 'schakelaar' ? t('Links staat de batterij, bovenaan de schakelaar en rechts het lampje.') :
          t('Links staat de batterij, bovenaan staan schakelaars A en B en rechts staat het lampje.')) + '</p>';
      line = key === 'schakelaar' ? (a ? t('Dicht: lampje aan (1).') : t('Open: lampje uit (0).')) : 'A = ' + Number(a) + ' · B = ' + Number(b) + ' → ' + t('Uitkomst') + ' = ' + Number(on);
    } else if (key === 'getallen') {
      stage.innerHTML = bitLamps(value,4,[8,4,2,1]);
      line = value.toString(2).padStart(4,'0') + ' → ' + t('Getal') + ': ' + value;
    } else if (key === 'opteller') {
      const sum = Number(a) + Number(b);
      stage.innerHTML = bitLamps(sum,2,[2,1]);
      line = Number(a) + ' + ' + Number(b) + ' → ' + sum.toString(2).padStart(2,'0') + ' (' + t('Getal') + ': ' + sum + ')';
    } else if (key === 'geheugen') {
      stage.innerHTML = '<div class="lab-values">' + valueCell(t('Invoer'),Number(a),'input') +
        '<span class="lab-copy" aria-hidden="true"'+motionMark('copy',writes)+'>→</span>' +
        valueCell(t('Bewaard'),Number(saved),'saved') + '</div>';
      line = t('Invoer') + ': ' + Number(a) + ' · ' + t('Bewaard') + ': ' + Number(saved);
    } else {
      stage.innerHTML = bitLamps(ticks % 16,4,[8,4,2,1]);
      line = t('Tikken') + ': ' + ticks + ' · ' + t('Tellerstand') + ': ' + ticks % 16;
    }
    highlightMotion(stage,before);
    result.textContent = line;
    root.querySelectorAll<HTMLButtonElement>('[aria-pressed]').forEach(button => {
      const id = button.dataset.lab!;
      const pressed = id === 'a' ? a : id === 'b' ? b : id === 'swap' ? swapped : !!(value & Number(id.slice(3)));
      button.setAttribute('aria-pressed', String(pressed));
      if (key === 'schakelaar' && id === 'a') button.textContent = t('Schakelaar') + ' · ' + (pressed ? t('1 = aan') : t('0 = uit'));
    });
  }
  root.addEventListener('click', event => {
    const id = (event.target as Element).closest<HTMLElement>('[data-lab]')?.dataset.lab;
    if (!id) return;
    if (id === 'a') a = !a;
    if (id === 'b') b = !b;
    if (id === 'save') { saved = a; writes++; }
    if (id === 'tick' && (!isProgram || ticks < 4)) ticks++;
    if (id === 'reset') ticks = 0;
    if (id === 'swap') { swapped = !swapped; ticks = 0; }
    if (id.startsWith('bit')) value ^= Number(id.slice(3));
    paint();
  });
  paint();
}
