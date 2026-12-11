/**
 * Pc samenstellen: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten en gegevens staan in content/pcbouw-lessen.ts, de rekenregels in pcbouw-core.ts.
 */
import { CABLES, CAUSES, INSTALL_START, INSTALL_STEPS, LAMPS, PCB_CHAPTER, PCB_LESSONS, PLACES, RAM_SLOTS, SAFE_TASKS } from './content/pcbouw-lessen';
import type { Words } from './content/pc-lessen';
import { PASTE_RIGHT, cpuRight, orderRight, slotVerdict } from './pcbouw-core';
import { icon } from './icons';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import './pcbouw.css';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];

/** Kies bij elke regel een plek uit een lijst, en kijk na. */
function matchWidget(rows: { what: Words; right: number }[], options: () => string[]): Widget {
  return {
    html: () => '<ul class="pcb-match" data-rows></ul><div class="row"><button type="button" class="btn primary" data-check>' + icon('check') + t('Kijk na') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const pick: number[] = rows.map(() => -1);
      let marked = false;
      const draw = () => {
        root.querySelector('[data-rows]')!.innerHTML = rows.map((r, i) => '<li class="' + (marked ? (pick[i] === r.right ? 'ok' : 'bad') : '') + '"><label><span>' + w(r.what) + '</span><select data-row="' + i + '"><option value="-1">' + t('Kies…') + '</option>' +
          options().map((o, k) => '<option value="' + k + '"' + (pick[i] === k ? ' selected' : '') + '>' + o + '</option>').join('') + '</select></label></li>').join('');
      };
      root.onchange = (e) => { const s = (e.target as HTMLElement).closest<HTMLSelectElement>('[data-row]'); if (s) { pick[+s.dataset.row!] = +s.value; marked = false; root.querySelector('[data-say]')!.textContent = ''; draw(); root.querySelector<HTMLElement>('[data-row="' + s.dataset.row + '"]')?.focus(); } };
      root.onclick = (e) => {
        if (!(e.target as HTMLElement).closest('[data-check]')) return;
        marked = true; draw();
        const right = rows.filter((r, i) => pick[i] === r.right).length;
        root.querySelector('[data-say]')!.textContent = right === rows.length ? t('Alles goed.') : right + t(' van ') + rows.length + t(' goed. Kijk nog eens naar de rode.');
        if (right === rows.length) done();
      };
      draw();
    },
  };
}

const WIDGETS: Record<string, Widget> = {
  veilig: {
    html: () => '<ul class="pcb-sort" data-sort></ul><div class="row"><button type="button" class="btn primary" data-check>' + icon('check') + t('Kijk na') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const pick: (boolean | undefined)[] = SAFE_TASKS.map(() => undefined);
      let marked = false;
      const draw = (focus?: string) => {
        root.querySelector('[data-sort]')!.innerHTML = SAFE_TASKS.map((x, i) => '<li class="' + (marked && pick[i] !== undefined ? (pick[i] === x.ok ? 'ok' : 'bad') : '') + '"><span>' + w(x.what) + '</span><span class="pcb-bins" role="group" aria-label="' + w(x.what) + '">' +
          '<button type="button" class="chip" data-pick="' + i + ':1" aria-pressed="' + (pick[i] === true) + '">' + icon('check') + t('Doen') + '</button><button type="button" class="chip" data-pick="' + i + ':0" aria-pressed="' + (pick[i] === false) + '">' + icon('x') + t('Niet doen') + '</button></span></li>').join('');
        if (focus) root.querySelector<HTMLElement>('[data-pick="' + focus + '"]')?.focus();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.pick) { const [i, v] = b.dataset.pick.split(':'); pick[+i] = v === '1'; marked = false; root.querySelector('[data-say]')!.textContent = ''; draw(b.dataset.pick); }
        else if ('check' in b.dataset) {
          marked = true; draw();
          const right = SAFE_TASKS.filter((x, i) => pick[i] === x.ok).length;
          root.querySelector('[data-say]')!.textContent = right === SAFE_TASKS.length ? t('Alles goed. Je werkplek is veilig.') : right + t(' van ') + SAFE_TASKS.length + t(' goed. Kijk nog eens naar de rode.');
          if (right === SAFE_TASKS.length) done();
        }
      };
      draw();
    },
  },
  socket: {
    html: () => '<div class="pcb-socket" data-socket></div><div class="row"><button type="button" class="btn" data-turn>' + icon('rotate') + t('Draai een kwartslag') + '</button></div>' +
      '<div class="row" role="group" aria-label="' + t('Koelpasta') + '" data-paste></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let turns = 0, paste = -1;
      const pastes = () => [t('Geen'), t('Een erwtje'), t('Een dikke laag')];
      const draw = () => {
        root.querySelector('[data-socket]')!.innerHTML = '<svg viewBox="0 0 160 160" role="img" aria-label="' + (cpuRight(turns) ? t('De driehoekjes liggen op elkaar') : t('De driehoekjes liggen niet op elkaar')) + '">' +
          '<rect x="10" y="10" width="140" height="140" rx="6" class="sock"/><path d="M16 144 L16 124 L36 144 Z" class="tri"/>' +
          '<g transform="rotate(' + turns * 90 + ' 80 80)"><rect x="34" y="34" width="92" height="92" rx="4" class="cpu"/><rect x="52" y="52" width="56" height="56" rx="3" class="ihs"/><path d="M38 38 L54 38 L38 54 Z" class="tri"/></g>' +
          (paste === 1 ? '<circle cx="80" cy="80" r="6" class="paste"/>' : paste === 2 ? '<rect x="44" y="44" width="72" height="72" rx="6" class="paste"/>' : '') + '</svg>';
        root.querySelector('[data-paste]')!.innerHTML = pastes().map((p, k) => '<button type="button" class="chip" data-p="' + k + '" aria-pressed="' + (paste === k) + '">' + p + '</button>').join('');
        const ok = cpuRight(turns);
        root.querySelector('[data-say]')!.textContent = (ok ? t('De processor ligt goed. ') : t('Het driehoekje van de processor zit nog niet bij dat van de voet. ')) +
          (paste < 0 ? t('Kies nu de koelpasta.') : paste === PASTE_RIGHT ? t('Een erwtje: de koeler drukt het plat.') : paste === 0 ? t('Zonder pasta blijft er lucht over en wordt de processor te heet.') : t('Te veel: het loopt over de rand.'));
        if (ok && paste === PASTE_RIGHT) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if ('turn' in b.dataset) turns = (turns + 1) % 4;
        else if (b.dataset.p) paste = +b.dataset.p;
        draw();
        (b.dataset.p ? root.querySelector<HTMLElement>('[data-p="' + b.dataset.p + '"]') : b)?.focus();
      };
      draw();
    },
  },
  slots: {
    html: () => '<div class="pcb-slots" data-slots></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const on: string[] = [];
      const draw = (focus?: string) => {
        root.querySelector('[data-slots]')!.innerHTML = '<span class="pcb-cpu">CPU</span>' + RAM_SLOTS.map((s) => '<button type="button" class="pcb-slot' + (on.includes(s) ? ' on' : '') + '" data-slot="' + s + '" aria-pressed="' + on.includes(s) + '"><i></i><b>' + s + '</b></button>').join('');
        const v = slotVerdict(on);
        root.querySelector('[data-say]')!.textContent = v === 'leeg' ? t('Nog ') + (2 - on.length) + t(' latje te gaan.') : v === 'goed' ? t('A2 en B2: één latje per kanaal, op de plek uit de handleiding.') :
          v === 'werkt' ? t('Twee kanalen, dat werkt. Maar de handleiding zegt meestal A2 en B2.') : t('Allebei in hetzelfde kanaal: de processor haalt maar één getal tegelijk op.');
        if (focus) root.querySelector<HTMLElement>('[data-slot="' + focus + '"]')?.focus();
        if (v === 'goed') done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-slot]');
        if (!b) return;
        const s = b.dataset.slot!, i = on.indexOf(s);
        if (i >= 0) on.splice(i, 1); else if (on.length < 2) on.push(s);
        draw(s);
      };
      draw();
    },
  },
  kabels: matchWidget(CABLES.map((c) => ({ what: c.what, right: c.place })), () => PLACES.map(w)),
  lampjes: matchWidget(LAMPS.map((c) => ({ what: c.what, right: c.cause })), () => CAUSES.map(w)),
  installeren: {
    html: () => '<ol class="pc-boot" data-order></ol><div class="row"><button type="button" class="btn primary" data-check>' + icon('check') + t('Kijk na') + '</button></div><p class="say" role="status" data-say></p>',
    mount: (root, done) => {
      const order = [...INSTALL_START], list = root.querySelector<HTMLElement>('[data-order]')!;
      let marks: boolean[] | null = null;
      const draw = (focus?: string) => {
        list.innerHTML = order.map((s, i) => '<li class="' + (marks ? (marks[i] ? 'ok' : 'bad') : '') + '"><span>' + w(INSTALL_STEPS[s]) + '</span>' +
          '<button type="button" class="ib" data-move="' + i + ':-1" aria-label="' + t('Omhoog') + '"' + (i === 0 ? ' disabled' : '') + '>' + icon('up') + '</button>' +
          '<button type="button" class="ib" data-move="' + i + ':1" aria-label="' + t('Omlaag') + '"' + (i === order.length - 1 ? ' disabled' : '') + '>' + icon('down') + '</button></li>').join('');
        if (focus) list.querySelector<HTMLElement>('[data-move="' + focus + '"]')?.focus();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.move) {
          const [i, d] = b.dataset.move.split(':').map(Number), j = i + d;
          [order[i], order[j]] = [order[j], order[i]]; marks = null; root.querySelector('[data-say]')!.textContent = '';
          draw(j + ':' + d);
        } else if ('check' in b.dataset) {
          marks = orderRight(order); draw();
          const right = marks.filter(Boolean).length;
          root.querySelector('[data-say]')!.textContent = right === order.length ? t('Alles staat goed. Je pc is klaar.') : right + t(' van ') + order.length + t(' staan goed. Schuif de rode nog eens.');
          if (right === order.length) done();
        }
      };
      draw();
    },
  },
};

const PCB_SET: KijkSet = {
  lessons: PCB_LESSONS, chapter: PCB_CHAPTER, home: '#pad-samenstellen', widgets: WIDGETS,
  cover: () => '',
  end: t('Je hebt alle stappen gezien. Met de handleiding van je moederbord erbij kun je nu zelf een pc in elkaar zetten.'),
};
export const renderPcbLesson = (slug: string): void => renderKijkLesson(PCB_SET, slug);
