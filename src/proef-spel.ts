/**
 * Twee eenvoudige proefjes zonder eigen code: een sorteerspel en een volgordespel, uit een beschrijving (Proef in content/pad-verhaal.ts).
 * Gebruikt door de verhalen vooraan elk pad (verhaal.ts) en door de AI-paden in gewone woorden (ai.ts).
 */
import type { Proef } from './content/pad-verhaal';
import type { Widget } from './pc';
import { lang, t } from './i18n';
import './verhaal.css';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Een vaste, door elkaar gehusselde volgorde (elke keer hetzelfde), nooit de goede volgorde zelf; gelijk aan shuffled in content/pad-verhaal.ts. */
function shuffled(n: number): number[] {
  const out = Array.from({ length: n }, (_, i) => i);
  let seed = n * 7 + 3;
  for (let i = n - 1; i > 0; i--) { seed = (seed * 9301 + 49297) % 233280; const j = Math.floor((seed / 233280) * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  if (out.every((x, i) => x === i)) out.reverse();
  return out;
}

/** Het proefje bij een sorteer- of volgordeproef. */
export const proefSpel = (p: Extract<Proef, { soort: 'sorteer' | 'volgorde' }>): Widget => (p.soort === 'sorteer' ? sorteer(p) : volgorde(p));
/** Alle proefjes van een hoofdstuk, op naam, voor de lijst widgets van een pad. */
export const proefSpellen = (x: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>>): Record<string, Widget> => Object.fromEntries(Object.entries(x).map(([k, p]) => [k, proefSpel(p)]));


/** Sorteerspel: elk stukje hoort in één bak. Eén stukje tegelijk; een goede keuze schuift het in de bak. */
export const sorteer = (p: Extract<Proef, { soort: 'sorteer' }>): Widget => ({
  html: () => '<div class="vh-sort"><p class="vh-kicker" data-count></p><p class="vh-item" data-item aria-live="polite"></p><p class="vh-ask">' + w(p.vraag) + '</p><div class="vh-bins" data-bins>' +
    p.bakken.map((b, i) => '<button type="button" class="btn" data-noicon data-bin="' + i + '">' + w(b) + '</button>').join('') + '</div><p class="say" role="status" data-say></p>' +
    '<div class="vh-sorted">' + p.bakken.map((b, i) => '<div><b>' + w(b) + '</b><ul data-in="' + i + '"></ul></div>').join('') + '</div></div>',
  mount: (root, done) => {
    const order = shuffled(p.items.length);
    let at = 0;
    const item = root.querySelector<HTMLElement>('[data-item]')!, say = root.querySelector<HTMLElement>('[data-say]')!, count = root.querySelector<HTMLElement>('[data-count]')!;
    const show = () => {
      count.textContent = Math.min(at + 1, p.items.length) + t(' van ') + p.items.length;
      if (at < p.items.length) { item.textContent = w(p.items[order[at]][0]); return; }
      item.textContent = t('Alles staat op de goede plek.');
      root.querySelectorAll<HTMLButtonElement>('[data-bin]').forEach((b) => (b.disabled = true));
      done();
    };
    root.querySelector<HTMLElement>('[data-bins]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-bin]');
      if (!b || at >= p.items.length) return;
      const [txt, bin] = p.items[order[at]];
      if (+b.dataset.bin! !== bin) { say.textContent = t('Nog niet goed. Kies een andere.'); return; }
      say.textContent = t('Goed.');
      root.querySelector<HTMLElement>('[data-in="' + bin + '"]')!.insertAdjacentHTML('beforeend', '<li>' + esc(w(txt)) + '</li>');
      at++; show();
    };
    show();
  },
});

/** Volgordespel: tik de stappen aan in de goede volgorde. */
export const volgorde = (p: Extract<Proef, { soort: 'volgorde' }>): Widget => ({
  html: () => '<ol class="vh-order" data-done></ol><div class="vh-pick" data-pick>' + shuffled(p.stappen.length).map((i) => '<button type="button" class="btn" data-noicon data-step="' + i + '">' + w(p.stappen[i]) + '</button>').join('') + '</div><p class="say" role="status" data-say></p>',
  mount: (root, done) => {
    let next = 0;
    const list = root.querySelector<HTMLElement>('[data-done]')!, say = root.querySelector<HTMLElement>('[data-say]')!;
    root.querySelector<HTMLElement>('[data-pick]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-step]');
      if (!b) return;
      if (+b.dataset.step! !== next) { say.textContent = t('Die komt later. Wat gebeurt er eerst?'); return; }
      list.insertAdjacentHTML('beforeend', '<li>' + esc(w(p.stappen[next])) + '</li>');
      b.remove(); next++;
      say.textContent = next === p.stappen.length ? t('Alles staat op volgorde.') : t('Goed. Wat komt daarna?');
      if (next === p.stappen.length) done();
    };
  },
});

