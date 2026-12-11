/**
 * Het eindproject van het AI-pad: teken je eigen voorbeelden, deel ze in oefenen en toetsen, train een netwerk
 * en verklaar de uitslag. Het project staat in store.aiProject en is te delen met een link.
 */
import { PROJ_HIDDEN, PROJ_MIN_TEST, PROJ_MIN_TRAIN, PROJ_NAMES, PROJ_RATES, PROJ_ROUNDS, gridToPx, projCounts, projDecode, projEncode, projGuess, projReady, projScore, projTrain, pxToGrid, type Project } from './ai-core';
import type { Net } from './ai-nn';
import { fmt } from './ai-motor';
import { icon } from './icons';
import { lang, t } from './i18n';
import type { Widget } from './pc';
import { linkTo, sharePanel, wireShare } from './share';
import { save, store } from './shared';

const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const fresh = (): Project => ({ names: PROJ_NAMES.map((x) => x[lang === 'en' ? 1 : 0]), ex: [] });
/** Het project van deze gebruiker, of een nieuw. */
export const loadProject = (): Project => (store.aiProject && projDecode(store.aiProject)) || fresh();
/** Een gedeeld project overnemen uit een link. Geeft false als de tekst kapot is. */
export function importProject(code: string): boolean { const p = projDecode(code); if (!p) return false; store.aiProject = projEncode(p); save(); return true; }
/** Een kleine tekening van 5 bij 5 als plaatje. */
const thumb = (px: number): string => '<svg viewBox="0 0 5 5" aria-hidden="true" focusable="false">' + pxToGrid(px).map((v, i) => v ? '<rect x="' + (i % 5) + '" y="' + Math.floor(i / 5) + '" width="1" height="1"/>' : '').join('') + '</svg>';
const select = (key: string, values: number[], cur: number, label: string, show: (v: number) => string): string => '<label class="field"><span>' + label + '</span><select data-set="' + key + '">' + values.map((v, i) => '<option value="' + i + '"' + (i === cur ? ' selected' : '') + '>' + show(v) + '</option>').join('') + '</select></label>';

export const EIND_WIDGETS: Record<string, Widget> = {
  eindproject: {
    html: () => '<h3>' + t('1. Kies drie soorten') + '</h3><div class="ai-names" data-names></div>' +
      '<h3>' + t('2. Teken voorbeelden') + '</h3><div class="ai-pixrow"><div class="ai-pix ai-draw" data-grid role="group" aria-label="' + t('Tekenvel van 5 bij 5 puntjes') + '"></div><div class="stack" data-side></div></div>' +
      '<div class="row"><button type="button" class="btn primary" data-keep="o">' + icon('plus') + t('Bewaar om te oefenen') + '</button><button type="button" class="btn" data-keep="t">' + icon('target') + t('Bewaar om te toetsen') + '</button><button type="button" class="btn" data-clear>' + icon('undo') + t('Maak leeg') + '</button></div>' +
      '<div class="ai-sets" data-sets></div>' +
      '<h3>' + t('3. Stel in en train') + '</h3><div class="ai-settings" data-settings></div><div class="row"><button type="button" class="btn primary" data-train>' + icon('play') + t('Train het netwerk') + '</button><button type="button" class="btn" data-share>' + icon('share') + t('Deel je project') + '</button></div>' +
      '<p class="pc-big" data-result role="status"></p><p data-explain></p><div data-sharebox></div>',
    mount: (root, done) => {
      const p = loadProject(), grid = Array(25).fill(0) as number[];
      let kind = 0, hidden = 2, rate = 2, rounds = 1, net: Net | null = null, stale = true;
      const keep = () => { store.aiProject = projEncode(p); save(); };
      const names = () => { root.querySelector('[data-names]')!.innerHTML = p.names.map((n, i) => '<label class="field"><span>' + t('Soort ') + (i + 1) + '</span><input type="text" maxlength="16" value="' + esc(n) + '" data-name="' + i + '"></label>').join(''); };
      const side = () => {
        const g = net && !stale ? projGuess(net, grid) : -1;
        root.querySelector('[data-side]')!.innerHTML = '<p class="ai-words" role="group" aria-label="' + t('Dit is een') + '">' + p.names.map((n, i) => '<button type="button" class="chip" data-kind="' + i + '" aria-pressed="' + (i === kind) + '">' + esc(n || t('Soort ') + (i + 1)) + '</button>').join('') + '</p>' +
          (g >= 0 ? '<p>' + t('Het netwerk denkt: ') + '<b>' + esc(p.names[g]) + '</b></p>' : '');
      };
      const drawGrid = (focus?: number) => {
        root.querySelector('[data-grid]')!.innerHTML = grid.map((v, i) => '<button type="button" class="ai-dot' + (v ? ' on' : '') + '" data-px="' + i + '" aria-pressed="' + (v === 1) + '" aria-label="' + t('Puntje ') + (i + 1) + '"></button>').join('');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-px="' + focus + '"]')?.focus();
      };
      const sets = () => {
        const counts = projCounts(p);
        root.querySelector('[data-sets]')!.innerHTML = p.names.map((n, c) => '<div class="ai-set"><b>' + esc(n) + '</b> <small>' + counts[c].train + ' ' + t('oefenen') + ' · ' + counts[c].test + ' ' + t('toetsen') + '</small><div class="ai-thumbs">' +
          p.ex.map((e, i) => [e, i] as const).filter(([e]) => e.c === c).map(([e, i]) => '<button type="button" class="ai-thumb' + (e.test ? ' test' : '') + '" data-del="' + i + '" aria-label="' + (e.test ? t('Toetsvoorbeeld') : t('Oefenvoorbeeld')) + ', ' + t('haal weg') + '">' + thumb(e.px) + '</button>').join('') + '</div></div>').join('') +
          '<p class="note">' + t('Nodig: per soort minstens ') + PROJ_MIN_TRAIN + t(' om te oefenen en ') + PROJ_MIN_TEST + t(' om te toetsen. Tik op een tekening om hem weg te halen.') + '</p>';
        root.querySelector<HTMLButtonElement>('[data-train]')!.disabled = !projReady(p);
      };
      const settings = () => {
        root.querySelector('[data-settings]')!.innerHTML = select('hidden', PROJ_HIDDEN, hidden, t('Verborgen neuronen'), (v) => (v ? String(v) : t('geen'))) + select('rate', PROJ_RATES, rate, t('Leersnelheid'), (v) => fmt(v, 1)) + select('rounds', PROJ_ROUNDS, rounds, t('Rondes'), String);
      };
      const result = () => {
        const out = root.querySelector('[data-result]')!, ex = root.querySelector('[data-explain]')!;
        if (!net || stale) { out.textContent = projReady(p) ? (net ? t('Je voorbeelden of instellingen zijn veranderd. Train opnieuw.') : t('Klaar om te trainen.')) : ''; ex.textContent = ''; return; }
        const s = projScore(net, p), tr = s.train[0] / s.train[1], te = s.test[0] / s.test[1];
        out.innerHTML = t('Oefenen: ') + '<b>' + s.train[0] + '/' + s.train[1] + '</b> ' + t('goed') + ' · ' + t('Toetsen: ') + '<b>' + s.test[0] + '/' + s.test[1] + '</b> ' + t('goed');
        ex.textContent = tr < 0.9 ? t('Het netwerk kent zelfs zijn oefenvoorbeelden niet goed. Probeer meer rondes, een andere leersnelheid of meer verborgen neuronen.')
          : te < 0.7 ? t('Het kent de oefenvoorbeelden, maar niet de toets: het heeft ze uit zijn hoofd geleerd (overleren). Teken meer en verschillendere voorbeelden, of neem minder neuronen.')
            : t('Het herkent ook tekeningen die het nooit zag. Teken nu iets nieuws en kijk wat het denkt.');
      };
      const all = () => { side(); sets(); result(); };
      root.oninput = (e) => { const i = (e.target as HTMLElement).closest<HTMLInputElement>('[data-name]'); if (i) { p.names[+i.dataset.name!] = i.value.slice(0, 16); keep(); side(); sets(); } };
      root.onchange = (e) => {
        const s = (e.target as HTMLElement).closest<HTMLSelectElement>('[data-set]');
        if (!s) return;
        if (s.dataset.set === 'hidden') hidden = +s.value; else if (s.dataset.set === 'rate') rate = +s.value; else rounds = +s.value;
        stale = true; all();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.px) { const i = +b.dataset.px; grid[i] = 1 - grid[i]; drawGrid(i); side(); }
        else if (b.dataset.kind) { kind = +b.dataset.kind; side(); root.querySelector<HTMLElement>('[data-kind="' + kind + '"]')?.focus(); }
        else if ('clear' in b.dataset) { grid.fill(0); drawGrid(); side(); }
        else if (b.dataset.keep) {
          if (!grid.some(Boolean)) { root.querySelector('[data-result]')!.textContent = t('Teken eerst iets.'); return; }
          p.ex.push({ px: gridToPx(grid), c: kind, test: b.dataset.keep === 't' }); keep(); stale = true;
          grid.fill(0); drawGrid(); all();
        } else if (b.dataset.del) { p.ex.splice(+b.dataset.del, 1); keep(); stale = true; all(); }
        else if ('train' in b.dataset) {
          if (!projReady(p)) return;
          net = projTrain(p, PROJ_HIDDEN[hidden], PROJ_RATES[rate], PROJ_ROUNDS[rounds]); stale = false; all(); done();
        } else if ('share' in b.dataset) {
          const box = root.querySelector<HTMLElement>('[data-sharebox]')!;
          box.innerHTML = p.ex.length ? sharePanel(linkTo('ai-eindproject-deel-' + projEncode(p)), t('Mijn eigen netwerk in Schakel')) : '<p class="note">' + t('Teken eerst een paar voorbeelden.') + '</p>';
          wireShare(box);
        }
      };
      names(); drawGrid(); settings(); all();
    },
  },
};
