/**
 * Ideeën achter de computer: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten en gegevens staan in content/ideeen-lessen.ts, de rekenregels in ideeen-core.ts.
 */
import { ALGO_START, ALGO_STEPS, GRID, GRID_FLIP, GROW_SIZES, GUESS_MAX, IDEEEN_CHAPTER, IDEEEN_LESSONS, PACK_START, PLACES, PROGRAMS, ROADS, ROUTE_FROM, ROUTE_TO, SORT_START, TOWER_DISKS } from './content/ideeen-lessen';
import type { Words } from './content/pc-lessen';
import { badSpot, canMove, growth, inversions, isSorted, move, parity, road, runs, shortest, swapRight, towerMoves } from './ideeen-core';
import { icon } from './icons';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { orderWidget, twoWayWidget } from './kijk-widgets';
import './ideeen.css';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: 0 });
const say = (root: HTMLElement, s: string): void => { root.querySelector('[data-say]')!.textContent = s; };

/** Hoe lang een aantal stappen duurt bij een miljard stappen per seconde, in gewone woorden. log10 is het aantal cijfers van het aantal stappen. */
function took(log10: number): string {
  const sec = log10 - 9;
  if (sec < -3) return t('minder dan een duizendste seconde');
  if (sec < 0) return t('minder dan een seconde');
  const s = 10 ** sec;
  if (s < 120) return num(s) + t(' seconden');
  if (s < 7200) return num(s / 60) + t(' minuten');
  if (s < 172800) return num(s / 3600) + t(' uur');
  const y = s / 31557600;
  if (y < 2) return num(s / 86400) + t(' dagen');
  if (y < 1e10) return num(y) + t(' jaar');
  return t('langer dan het heelal bestaat');
}
/** Een aantal stappen: gewoon uitgeschreven tot een miljoen, daarna als 10 met een macht (10¹² is een 1 met 12 nullen). */
const steps = (log10: number): string => log10 < 6.5 ? num(Math.round(10 ** log10)) : '10<sup>' + num(Math.round(log10)) + '</sup>';

const sorteren: Widget = {
  html: () => '<div class="idee-row" data-row></div><p class="pc-big" data-count aria-live="polite"></p><div class="row"><button type="button" class="btn" data-reset>' + icon('undo') + t('Opnieuw') + '</button></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let a = SORT_START.slice(), swaps = 0;
    const best = inversions(SORT_START);
    const draw = (focus?: number) => {
      root.querySelector('[data-row]')!.innerHTML = a.map((x, i) => '<button type="button" class="idee-num" data-i="' + i + '"' + (i === a.length - 1 ? ' disabled' : '') + ' aria-label="' + t('Wissel ') + x + t(' met zijn buurman rechts') + '">' + x + '</button>').join('');
      root.querySelector('[data-count]')!.textContent = t('Gewisseld: ') + swaps;
      const ok = isSorted(a);
      say(root, ok ? t('Op volgorde in ') + swaps + t(' keer wisselen. Minder dan ') + best + t(' kan niet: zoveel paren stonden verkeerd om.') : t('Tik op een getal om het met zijn buurman rechts te wisselen.'));
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-i="' + focus + '"]')?.focus();
      if (ok) done();
    };
    root.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('button');
      if (!b) return;
      if ('reset' in b.dataset) { a = SORT_START.slice(); swaps = 0; draw(); return; }
      if (isSorted(a)) return;
      const i = +b.dataset.i!; a = swapRight(a, i); swaps++; draw(i);
    };
    draw();
  },
};

const raden: Widget = {
  html: () => '<p>' + t('Het getal ligt tussen ') + '<b data-lo>1</b>' + t(' en ') + '<b data-hi>' + GUESS_MAX + '</b>.</p>' +
    '<div class="row"><span>' + t('Jouw gok') + '</span><span class="stepper"><button type="button" data-dn aria-label="' + t('Minder') + '">' + icon('minus') + '</button><b data-g>50</b><button type="button" data-up aria-label="' + t('Meer') + '">' + icon('plus') + '</button></span></div>' +
    '<div class="row"><button type="button" class="btn" data-mid>' + t('Neem het midden') + '</button><button type="button" class="btn primary" data-try>' + icon('check') + t('Gok') + '</button></div>' +
    '<p class="pc-big" data-said aria-live="polite"></p><p data-say role="status"></p>',
  mount: (root, done) => {
    const secret = 1 + Math.floor(Math.random() * GUESS_MAX);
    let lo = 1, hi = GUESS_MAX, g = 50, tries = 0, found = false;
    const draw = () => {
      root.querySelector('[data-lo]')!.textContent = String(lo);
      root.querySelector('[data-hi]')!.textContent = String(hi);
      root.querySelector('[data-g]')!.textContent = String(g);
    };
    root.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('button');
      if (!b || found) return;
      if ('up' in b.dataset) g = Math.min(GUESS_MAX, g + 1);
      else if ('dn' in b.dataset) g = Math.max(1, g - 1);
      else if ('mid' in b.dataset) g = Math.floor((lo + hi) / 2);
      else if ('try' in b.dataset) {
        tries++;
        const said = g === secret ? t('Goed! Het was ') + secret + '.' : g < secret ? g + t(': hoger') : g + t(': lager');
        root.querySelector('[data-said]')!.textContent = said;
        if (g < secret) lo = Math.max(lo, g + 1); else if (g > secret) hi = Math.min(hi, g - 1);
        if (g === secret) { found = true; say(root, t('Gevonden in ') + tries + t(' gokken. Wie steeds het midden neemt, heeft er nooit meer dan 7 nodig.')); done(); }
        else say(root, t('Gok ') + tries + '. ' + t('Kies weer het midden van wat over is.'));
      }
      draw(); b.focus();
    };
    draw();
  },
};

const route: Widget = {
  html: () => '<div class="idee-map" data-map aria-hidden="true"></div><p class="pc-big" data-path aria-live="polite"></p><p data-next-label>' + t('Ga naar:') + '</p><div class="row" data-next></div>' +
    '<div class="row"><button type="button" class="btn" data-reset>' + icon('undo') + t('Opnieuw') + '</button></div><p data-say role="status"></p>',
  mount: (root, done) => {
    const best = shortest(PLACES.length, ROADS, ROUTE_FROM, ROUTE_TO);
    let path = [ROUTE_FROM];
    const total = () => path.slice(1).reduce((s, p, i) => s + road(ROADS, path[i], p)!, 0);
    const draw = () => {
      const at = path[path.length - 1], used = new Set(path.slice(1).map((p, i) => [path[i], p].sort().join('-')));
      root.querySelector('[data-map]')!.innerHTML = '<svg viewBox="0 0 300 150">' + ROADS.map(([a, b, m]) => {
        const A = PLACES[a], B = PLACES[b];
        return '<line x1="' + A.x + '" y1="' + A.y + '" x2="' + B.x + '" y2="' + B.y + '" class="' + (used.has([a, b].sort().join('-')) ? 'on' : '') + '"/><text x="' + (A.x + B.x) / 2 + '" y="' + ((A.y + B.y) / 2 - 4) + '" class="m">' + m + '</text>';
      }).join('') + PLACES.map((p, i) => '<circle cx="' + p.x + '" cy="' + p.y + '" r="9" class="' + (i === at ? 'here' : path.includes(i) ? 'been' : '') + '"/><text x="' + p.x + '" y="' + (p.y + (p.y < 50 ? -14 : 22)) + '" class="n">' + w(p.name) + '</text>').join('') + '</svg>';
      root.querySelector('[data-path]')!.textContent = path.map((p) => w(PLACES[p].name)).join(' → ') + ' · ' + total() + t(' min');
      const arrived = at === ROUTE_TO;
      root.querySelector('[data-next]')!.innerHTML = arrived ? '' : PLACES.map((p, i) => ({ p, i, m: road(ROADS, at, i) })).filter((x) => x.m !== undefined && !path.includes(x.i))
        .map((x) => '<button type="button" class="btn" data-noicon data-to="' + x.i + '">' + w(x.p.name) + ' (' + x.m + ')</button>').join('');
      root.querySelector<HTMLElement>('[data-next-label]')!.hidden = arrived;
      if (arrived) {
        if (total() === best) { say(root, t('De snelste weg: ') + best + t(' minuten. Een omweg was sneller dan de rechte weg.')); done(); }
        else say(root, t('Aangekomen in ') + total() + t(' minuten. Het kan sneller. Probeer opnieuw.'));
      } else say(root, path.length > 1 && !root.querySelector('[data-to]') ? t('Doodlopend. Probeer opnieuw.') : '');
    };
    root.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('button');
      if (!b) return;
      if ('reset' in b.dataset) path = [ROUTE_FROM]; else if (b.dataset.to) path = [...path, +b.dataset.to];
      draw(); root.querySelector<HTMLElement>('[data-to], [data-reset]')?.focus();
    };
    draw();
  },
};

const inpakken: Widget = {
  html: () => '<div class="idee-dots" data-dots></div><p class="pc-big" data-code aria-live="polite"></p><p data-say role="status"></p>',
  mount: (root, done) => {
    const a = PACK_START.slice();
    const draw = (focus?: number) => {
      root.querySelector('[data-dots]')!.innerHTML = a.map((x, i) => '<button type="button" class="idee-dot' + (x ? ' on' : '') + '" data-i="' + i + '" aria-pressed="' + !!x + '" aria-label="' + t('Puntje ') + (i + 1) + '"></button>').join('');
      const r = runs(a);
      root.querySelector('[data-code]')!.textContent = r.map(([n, x]) => n + ' ' + (x ? t('zwart') : t('wit'))).join(', ');
      const ok = r.length <= 3 && a.includes(1);
      say(root, a.length + t(' puntjes, ingepakt in ') + r.length + t(' stukjes.') + (ok ? ' ' + t('Veel korter, en uitpakken geeft precies dezelfde rij.') : ''));
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-i="' + focus + '"]')?.focus();
      if (ok) done();
    };
    root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-i]'); if (!b) return; const i = +b.dataset.i!; a[i] ^= 1; draw(i); };
    draw();
  },
};

const herstel: Widget = {
  html: () => '<div class="idee-grid" data-grid></div><p data-say role="status"></p>',
  mount: (root, done) => {
    const sent = parity(GRID), g = GRID.slice();
    g[GRID_FLIP] ^= 1;
    let fixed = false;
    const draw = (focus?: number) => {
      const bad = badSpot(g, sent);
      let h = '';
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) { const i = r * 3 + c; h += '<button type="button" class="idee-bit' + (g[i] ? ' on' : '') + '" data-i="' + i + '" aria-label="' + t('Bit rij ') + (r + 1) + t(' kolom ') + (c + 1) + ': ' + g[i] + '">' + g[i] + '</button>'; }
        h += '<span class="idee-check' + (bad.rows.includes(r) ? ' bad' : '') + '">' + sent.rows[r] + '</span>';
      }
      for (let c = 0; c < 3; c++) h += '<span class="idee-check' + (bad.cols.includes(c) ? ' bad' : '') + '">' + sent.cols[c] + '</span>';
      root.querySelector('[data-grid]')!.innerHTML = h + '<span></span>';
      fixed = bad.rows.length === 0 && bad.cols.length === 0;
      say(root, fixed ? t('Alles klopt weer: het bit staat terug, zonder het bericht opnieuw te sturen.') : bad.rows.length + bad.cols.length > 2 ? t('Nu kloppen er meer niet. Zet dat bit terug en zoek waar rood en rood elkaar kruisen.') : t('Een rij en een kolom kloppen niet. Waar kruisen ze?'));
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-i="' + focus + '"]')?.focus();
      if (fixed) done();
    };
    root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-i]'); if (!b || fixed) return; const i = +b.dataset.i!; g[i] ^= 1; draw(i); };
    draw();
  },
};

const groei: Widget = {
  html: () => '<div class="row" data-sizes>' + GROW_SIZES.map((n, i) => '<button type="button" class="chip" data-n="' + i + '" aria-pressed="false">' + num(n) + '</button>').join('') + '</div><table class="idee-grow" data-table></table><p data-say role="status"></p>',
  mount: (root, done) => {
    let k = 0;
    const draw = () => {
      const n = GROW_SIZES[k], g = growth(n);
      root.querySelectorAll<HTMLElement>('[data-n]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.n! === k)));
      const rows: [string, number][] = [[t('Halveren'), Math.log10(g.half)], [t('Eén voor één'), Math.log10(g.one)], [t('Iedereen met iedereen'), Math.log10(g.pairs)], [t('Alle volgordes'), g.allLog10]];
      root.querySelector('[data-table]')!.innerHTML = rows.map(([name, l]) => '<li><b>' + name + '</b><span>' + steps(l) + t(' stappen') + ' · ' + took(l) + '</span></li>').join('');
      say(root, t('Een lijst van ') + num(n) + '.');
      if (k === GROW_SIZES.length - 1) done();
    };
    root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-n]'); if (!b) return; k = +b.dataset.n!; draw(); b.focus(); };
    draw();
  },
};

const toren: Widget = {
  html: () => '<div class="idee-pegs" data-pegs></div><p class="pc-big" data-moves aria-live="polite"></p><div class="row"><button type="button" class="btn" data-reset>' + icon('undo') + t('Opnieuw') + '</button></div><p data-say role="status"></p>',
  mount: (root, done) => {
    const start = (): number[][] => [Array.from({ length: TOWER_DISKS }, (_, i) => TOWER_DISKS - i), [], []];
    let pegs = start(), held = -1, moves = 0;
    const names = [t('Links'), t('Midden'), t('Rechts')];
    const draw = (focus?: number) => {
      root.querySelector('[data-pegs]')!.innerHTML = pegs.map((p, i) => '<button type="button" class="idee-peg' + (held === i ? ' held' : '') + '" data-peg="' + i + '" aria-pressed="' + (held === i) + '" aria-label="' + names[i] + ': ' + (p.length ? p.join(', ') : t('leeg')) + '"><span class="pole"></span>' +
        p.map((d, k) => '<span class="disk" style="width:' + (30 + d * 20) + '%;bottom:' + (8 + k * 22) + 'px"></span>').join('') + '<small>' + names[i] + '</small></button>').join('');
      root.querySelector('[data-moves]')!.textContent = t('Zetten: ') + moves;
      const ok = pegs[2].length === TOWER_DISKS;
      if (ok) { say(root, t('De toren staat in ') + moves + t(' zetten. Het kan in ') + towerMoves(TOWER_DISKS) + '.'); done(); }
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-peg="' + focus + '"]')?.focus();
    };
    root.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('button');
      if (!b) return;
      if ('reset' in b.dataset) { pegs = start(); held = -1; moves = 0; say(root, ''); draw(); return; }
      if (pegs[2].length === TOWER_DISKS) return;
      const i = +b.dataset.peg!;
      if (held < 0) { if (pegs[i].length) { held = i; say(root, t('Tik op het paaltje waar de schijf heen moet.')); } }
      else if (held === i) { held = -1; say(root, ''); }
      else if (canMove(pegs, held, i)) { pegs = move(pegs, held, i); moves++; held = -1; say(root, ''); }
      else { say(root, t('Dat mag niet: nooit een grote schijf op een kleine.')); held = -1; }
      draw(i);
    };
    draw();
  },
};

const WIDGETS: Record<string, Widget> = {
  algoritme: orderWidget(ALGO_STEPS, ALGO_START, () => t('Goed. Zo vind je de grootste, hoe groot de stapel ook is.')),
  sorteren, raden, route, inpakken, herstel, groei, toren,
  stopt: twoWayWidget(PROGRAMS.map((x) => ({ what: x.what, yes: x.stops })), ['check', () => t('Stopt')], ['x', () => t('Stopt nooit')], () => t('Alles goed. Bij deze korte plannen kun je het zien; bij elk programma kan dat niet.')),
};

const IDEEEN_SET: KijkSet = {
  lessons: IDEEEN_LESSONS, chapter: IDEEEN_CHAPTER, home: '#pad-computer', widgets: WIDGETS,
  cover: () => '',
  end: t('Je kent nu de ideeën onder elke computer: algoritmes, zoeken, sorteren, inpakken, fouten herstellen, hoe werk groeit en de grens van wat uit te rekenen is.'),
};
export const renderIdeeenLesson = (slug: string): void => renderKijkLesson(IDEEEN_SET, slug);
