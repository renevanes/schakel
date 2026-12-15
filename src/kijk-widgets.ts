/**
 * Proefjes die meer kijklessen gebruiken: kiezen uit een lijst, in volgorde zetten en per regel één van twee kiezen.
 * Elke fabriek krijgt zijn gegevens mee en geeft een Widget voor renderKijkLesson (pc.ts).
 */
import type { Words } from './content/pc-lessen';
import { icon } from './icons';
import { lang, t } from './i18n';
import type { Widget } from './pc';
import './pcbouw.css';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];

export /** Kies bij elke regel een plek uit een lijst, en kijk na. */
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


/** Zet regels in de goede volgorde (0, 1, 2, …), beginnend bij start. preview laat zien wat er nu staat. */
export function orderWidget(items: Words[], start: number[], win: () => string, preview?: (order: number[]) => string): Widget {
  return {
    html: () => '<ol class="pc-boot" data-order></ol>' + (preview ? '<p class="pc-big" data-preview></p>' : '') + '<div class="row"><button type="button" class="btn primary" data-check>' + icon('check') + t('Kijk na') + '</button></div><p class="say" role="status" data-say></p>',
    mount: (root, done) => {
      const order = [...start], list = root.querySelector<HTMLElement>('[data-order]')!;
      let marks: boolean[] | null = null;
      const draw = (focus?: string) => {
        list.innerHTML = order.map((s, i) => '<li class="' + (marks ? (marks[i] ? 'ok' : 'bad') : '') + '"><span>' + w(items[s]) + '</span>' +
          '<button type="button" class="ib" data-move="' + i + ':-1" aria-label="' + t('Omhoog') + '"' + (i === 0 ? ' disabled' : '') + '>' + icon('up') + '</button>' +
          '<button type="button" class="ib" data-move="' + i + ':1" aria-label="' + t('Omlaag') + '"' + (i === order.length - 1 ? ' disabled' : '') + '>' + icon('down') + '</button></li>').join('');
        if (preview) root.querySelector('[data-preview]')!.textContent = preview(order);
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
          marks = order.map((s, i) => s === i); draw();
          const right = marks.filter(Boolean).length;
          root.querySelector('[data-say]')!.textContent = right === order.length ? win() : right + t(' van ') + order.length + t(' staan goed. Schuif de rode nog eens.');
          if (right === order.length) done();
        }
      };
      draw();
    },
  };
}

/** Kies per regel één van twee: rows[i].yes is het goede antwoord voor de eerste keuze. */
export function twoWayWidget(rows: { what: Words; yes: boolean }[], yes: [string, () => string], no: [string, () => string], win: () => string): Widget {
  return {
    html: () => '<ul class="pcb-sort" data-sort></ul><div class="row"><button type="button" class="btn primary" data-check>' + icon('check') + t('Kijk na') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const pick: (boolean | undefined)[] = rows.map(() => undefined);
      let marked = false;
      const draw = (focus?: string) => {
        root.querySelector('[data-sort]')!.innerHTML = rows.map((x, i) => '<li class="' + (marked && pick[i] !== undefined ? (pick[i] === x.yes ? 'ok' : 'bad') : '') + '"><span>' + w(x.what) + '</span><span class="pcb-bins" role="group" aria-label="' + w(x.what) + '">' +
          '<button type="button" class="chip" data-pick="' + i + ':1" aria-pressed="' + (pick[i] === true) + '">' + icon(yes[0]) + yes[1]() + '</button><button type="button" class="chip" data-pick="' + i + ':0" aria-pressed="' + (pick[i] === false) + '">' + icon(no[0]) + no[1]() + '</button></span></li>').join('');
        if (focus) root.querySelector<HTMLElement>('[data-pick="' + focus + '"]')?.focus();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.pick) { const [i, v] = b.dataset.pick.split(':'); pick[+i] = v === '1'; marked = false; root.querySelector('[data-say]')!.textContent = ''; draw(b.dataset.pick); }
        else if ('check' in b.dataset) {
          marked = true; draw();
          const right = rows.filter((x, i) => pick[i] === x.yes).length;
          root.querySelector('[data-say]')!.textContent = right === rows.length ? win() : right + t(' van ') + rows.length + t(' goed. Kijk nog eens naar de rode.');
          if (right === rows.length) done();
        }
      };
      draw();
    },
  };
}

/** Rondes waarin je steeds één getal uit vaste keuzes kiest. */
export function keuzeRondes(n: number, vraag: (i: number) => string, goed: (i: number) => number, keuzes: number[], toon: (v: number) => string, fout: string, goedTekst: (i: number) => string, klaar: string): Widget {
  return {
    html: () => '<p class="pc-big" data-q role="status"></p><div class="row" data-opts role="group" aria-label="' + t('Keuzes') + '"></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let ronde = 0;
      const draw = () => {
        root.querySelector('[data-q]')!.textContent = ronde >= n ? '' : vraag(ronde);
        root.querySelector('[data-opts]')!.innerHTML = ronde >= n ? '' : keuzes.map((k) => '<button type="button" class="chip" data-v="' + k + '">' + toon(k) + '</button>').join('');
      };
      root.querySelector<HTMLElement>('[data-opts]')!.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-v]');
        if (!b) return;
        const say = root.querySelector('[data-say]')!;
        if (Math.abs(+b.dataset.v! - goed(ronde)) > 1e-9) { say.textContent = fout; return; }
        say.textContent = goedTekst(ronde);
        ronde++;
        if (ronde >= n) { say.textContent += ' ' + klaar; done(); }
        draw();
      };
      draw();
    },
  };
}
