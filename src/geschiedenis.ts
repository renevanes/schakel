/**
 * Hoe de computer ontstond: de proefjes op het scherm en de tijdlijn op het voorblad (#geschiedenis-*).
 * Het lesscherm zelf is renderKijkLesson uit pc.ts. Teksten staan in content/geschiedenis-lessen.ts, de rekenregels in geschiedenis-core.ts.
 */
import { GESCHIEDENIS_CHAPTER, GESCHIEDENIS_LESSONS, RUIT, TIJD, TURING_START } from './content/geschiedenis-lessen';
import { booleLamp, sameCard, tapeValue, turingStart, turingStep, turnWheel, type Turing } from './geschiedenis-core';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import type { PcLesson } from './content/pc-lessen';
import { icon } from './icons';
import { lang, t } from './i18n';
import './verhaal.css';
import './geschiedenis.css';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];

/** Les 1: drie tandwielen met tien standen. Tik een wiel een tand verder, of tik Plus 1. */
const tandwielen: Widget = {
  html: () => '<div class="gs-wheels" data-wheels></div><div class="row"><button type="button" class="btn" data-plus>' + icon('plus') + t('Plus 1') + '</button><button type="button" class="btn ghost" data-reset>' + icon('undo') + t('Opnieuw') + '</button></div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    const START = [0, 9, 7], NAMES = [t('honderdtallen'), t('tientallen'), t('enen')];
    let digits = [...START], pushed: number[] = [];
    const box = root.querySelector<HTMLElement>('[data-wheels]')!, out = root.querySelector<HTMLElement>('[data-out]')!;
    const draw = (msg: string) => {
      box.innerHTML = digits.map((d, i) => '<button type="button" class="gs-wheel' + (pushed.includes(i) ? ' moved' : '') + '" data-wheel="' + i + '" aria-label="' + NAMES[i] + ': ' + d + '">' +
        '<svg viewBox="0 0 60 60" aria-hidden="true"><g style="transform:rotate(' + d * 36 + 'deg);transform-origin:30px 30px">' + Array.from({ length: 10 }, (_, k) => '<rect x="27" y="2" width="6" height="9" rx="1" transform="rotate(' + k * 36 + ' 30 30)"/>').join('') + '<circle cx="30" cy="30" r="20"/></g></svg><b>' + d + '</b><small>' + NAMES[i] + '</small></button>').join('');
      out.textContent = msg;
    };
    const turn = (i: number) => {
      const r = turnWheel(digits, i);
      pushed = Array.from({ length: r.carries }, (_, k) => i - 1 - k).filter((k) => k >= 0);
      digits = r.digits;
      draw(r.carries >= 2 ? t('Twee wielen schoven tegelijk door. Zo deed het gewichtje van Pascal het ook.') : r.carries === 1 ? t('Doorschuiven: het wiel links ervan ging één tand verder.') : t('Het getal is nu ') + digits.join('') + '.');
      if (r.carries >= 2) done();
    };
    box.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-wheel]'); if (b) turn(+b.dataset.wheel!); };
    root.querySelector<HTMLElement>('[data-plus]')!.onclick = () => turn(digits.length - 1);
    root.querySelector<HTMLElement>('[data-reset]')!.onclick = () => { digits = [...START]; pushed = []; draw(t('Het getal is nu ') + digits.join('') + '.'); };
    draw(t('Het getal is nu ') + digits.join('') + '.');
  },
};

/** Les 2: pons gaatjes in vijf kaarten en zie wat het getouw weeft. */
const ponskaart: Widget = {
  html: () => '<div class="gs-loom"><div><b>' + t('Kaarten') + '</b><div class="gs-card" data-card role="group" aria-label="' + t('Kaarten met gaatjes') + '"></div></div>' +
    '<div class="gs-cloths"><div><b>' + t('Het getouw weeft') + '</b><div class="gs-cloth" data-cloth aria-hidden="true"></div></div><div><b>' + t('Het ruitje') + '</b><div class="gs-cloth gs-target" data-goal aria-hidden="true"></div></div></div></div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    const card = RUIT.map((row) => [...row].map(() => 0));
    const cloth = (rows: number[][]) => rows.map((r) => r.map((c) => '<i' + (c ? ' class="up"' : '') + '></i>').join('')).join('');
    root.querySelector('[data-goal]')!.innerHTML = cloth(RUIT.map((r) => [...r].map(Number)));
    const draw = (focus?: string) => {
      root.querySelector('[data-card]')!.innerHTML = card.map((r, i) => r.map((c, k) => '<button type="button" class="gs-hole' + (c ? ' on' : '') + '" data-hole="' + i + ',' + k + '" aria-pressed="' + (c === 1) + '" aria-label="' + t('Kaart ') + (i + 1) + ', ' + t('plek ') + (k + 1) + '"></button>').join('')).join('');
      root.querySelector('[data-cloth]')!.innerHTML = cloth(card);
      const ok = sameCard(card, RUIT);
      root.querySelector('[data-out]')!.textContent = ok ? t('Gelukt: het getouw weeft het ruitje.') : t('Gaatjes: ') + card.flat().filter(Boolean).length + t('. Een gaatje laat een draad omhoog gaan.');
      if (focus) root.querySelector<HTMLElement>('[data-hole="' + focus + '"]')?.focus();
      if (ok) done();
    };
    root.querySelector<HTMLElement>('[data-card]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-hole]');
      if (!b) return;
      const [i, k] = b.dataset.hole!.split(',').map(Number);
      card[i][k] ^= 1; draw(b.dataset.hole);
    };
    draw();
  },
};

/** Les 3: twee schakelaars achter elkaar of naast elkaar, en een tabel per manier. */
const boole: Widget = {
  html: () => '<div class="pace-toggle" role="group" aria-label="' + t('Hoe zitten de schakelaars?') + '"><button type="button" data-mode="serie" aria-pressed="true">' + t('Achter elkaar') + '</button><button type="button" data-mode="parallel" aria-pressed="false">' + t('Naast elkaar') + '</button></div>' +
    '<div class="gs-boole"><button type="button" class="vh-switch" data-sw="0"><span class="vh-knob"></span><small>A</small></button><button type="button" class="vh-switch" data-sw="1"><span class="vh-knob"></span><small>B</small></button><span class="vh-lamp" data-lamp><i></i><small>' + t('Lampje') + '</small></span></div>' +
    '<div class="gs-tables" data-tables></div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    let parallel = false;
    const sw = [false, false], seen = { serie: new Set<string>(), parallel: new Set<string>() };
    const table = (par: boolean) => {
      const s = par ? seen.parallel : seen.serie;
      return '<table class="vak-table"><caption>' + (par ? t('Naast elkaar') : t('Achter elkaar')) + '</caption><thead><tr><th>A</th><th>B</th><th>' + t('Lampje') + '</th></tr></thead><tbody>' +
        [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => { const k = a + '' + b; return '<tr><td>' + a + '</td><td>' + b + '</td><td>' + (s.has(k) ? (booleLamp(par, !!a, !!b) ? '1' : '0') : '?') + '</td></tr>'; }).join('') + '</tbody></table>';
    };
    const draw = () => {
      const on = booleLamp(parallel, sw[0], sw[1]);
      (parallel ? seen.parallel : seen.serie).add(+sw[0] + '' + +sw[1]);
      root.querySelectorAll<HTMLElement>('[data-sw]').forEach((b, i) => { b.classList.toggle('on', sw[i]); b.setAttribute('aria-pressed', String(sw[i])); b.querySelector('small')!.textContent = (i ? 'B' : 'A') + ': ' + (sw[i] ? t('dicht') : t('open')); });
      root.querySelectorAll<HTMLElement>('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.mode === 'parallel') === parallel)));
      root.querySelector('[data-lamp]')!.classList.toggle('on', on);
      root.querySelector('[data-lamp] small')!.textContent = t('Lampje') + ': ' + (on ? t('aan') : t('uit'));
      root.querySelector('[data-tables]')!.innerHTML = table(false) + table(true);
      const full = seen.serie.size === 4 && seen.parallel.size === 4;
      root.querySelector('[data-out]')!.textContent = full ? t('Achter elkaar is EN, naast elkaar is OF. Dat zag Shannon ook.') : parallel ? t('Naast elkaar: de stroom heeft twee wegen.') : t('Achter elkaar: de stroom moet door allebei.');
      if (full) done();
    };
    root.onclick = (e) => {
      const el = e.target as HTMLElement, s = el.closest<HTMLElement>('[data-sw]'), m = el.closest<HTMLElement>('[data-mode]');
      if (s) { sw[+s.dataset.sw!] = !sw[+s.dataset.sw!]; draw(); }
      else if (m) { parallel = m.dataset.mode === 'parallel'; draw(); }
    };
    draw();
  },
};

/** Les 4: een Turingmachine die één optelt. Tik een vakje om het getal te veranderen, of Doe een stap. */
const turing: Widget = {
  html: () => '<div class="gs-tape" data-tape role="group" aria-label="' + t('De strook') + '"></div><div class="row"><button type="button" class="btn" data-step>' + icon('play') + t('Doe een stap') + '</button><button type="button" class="btn ghost" data-reset>' + icon('undo') + t('Opnieuw') + '</button></div>' +
    '<table class="vak-table gs-rules"><caption>' + t('De regels') + '</caption><thead><tr><th>' + t('Leest') + '</th><th>' + t('Schrijft') + '</th><th>' + t('Dan') + '</th></tr></thead><tbody><tr data-rule="1"><td>1</td><td>0</td><td>' + t('naar links') + '</td></tr><tr data-rule="0"><td>' + t('0 of leeg') + '</td><td>1</td><td>' + t('stop') + '</td></tr></tbody></table><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    let start = [...TURING_START], m: Turing = turingStart(start);
    const draw = (focus?: number) => {
      const cells = (m.head < 0 ? ['_'] : []).concat(m.tape.map(String));
      const at = m.head < 0 ? 0 : m.head + (cells.length - m.tape.length);
      root.querySelector('[data-tape]')!.innerHTML = cells.map((c, i) => '<button type="button" class="gs-cell' + (i === at ? ' kop' : '') + '" data-cell="' + (i - (cells.length - m.tape.length)) + '" aria-label="' + t('Vakje ') + (i + 1) + ': ' + (c === '_' ? t('leeg') : c) + (i === at ? ', ' + t('hier staat de kop') : '') + '"' + (c === '_' ? ' disabled' : '') + '>' + (c === '_' ? '' : c) + '</button>').join('');
      root.querySelectorAll<HTMLElement>('[data-rule]').forEach((r) => r.classList.toggle('now', !!m.last && String(m.last.read) === r.dataset.rule));
      root.querySelector<HTMLButtonElement>('[data-step]')!.disabled = m.stopped;
      const v = tapeValue(start);
      root.querySelector('[data-out]')!.textContent = m.stopped
        ? t('Klaar: ') + v + t(' plus 1 is ') + tapeValue(m.tape) + t(', met ') + m.carries + t(' keer doorschuiven.')
        : m.last ? t('De kop las een ') + m.last.read + t(', schreef een ') + m.last.wrote + t(' en schuift naar links.') : t('Op de strook staat ') + v + t('. De kop begint rechts.');
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-cell="' + focus + '"]')?.focus();
      if (m.stopped && m.carries >= 2) done();
    };
    root.querySelector<HTMLElement>('[data-step]')!.onclick = () => { m = turingStep(m); draw(); };
    root.querySelector<HTMLElement>('[data-reset]')!.onclick = () => { m = turingStart(start); draw(); };
    root.querySelector<HTMLElement>('[data-tape]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-cell]');
      if (!b || b.hasAttribute('disabled')) return;
      const i = +b.dataset.cell!;
      start = [...m.tape];
      start[i] ^= 1; m = turingStart(start); draw(i);
    };
    draw();
  },
};

/** De tijdlijn op het voorblad: alle lessen van de route op volgorde van hun jaar, met deze les gemarkeerd. */
export function tijdlijn(L: PcLesson): string {
  const items = GESCHIEDENIS_LESSONS.filter((x) => TIJD[x.slug]).map((x) => ({ slug: x.slug, ...TIJD[x.slug] }));
  return '<ol class="gs-time" aria-label="' + t('Tijdlijn') + '">' + items.map((x) => '<li' + (x.slug === L.slug ? ' class="now" aria-current="step"' : '') + '><b>' + x.jaar + '</b><small>' + w(x.label) + '</small></li>').join('') + '</ol>';
}

const GESCHIEDENIS_SET: KijkSet = {
  lessons: GESCHIEDENIS_LESSONS, chapter: GESCHIEDENIS_CHAPTER, home: '#pad-computer', widgets: { tandwielen, ponskaart, boole, turing },
  cover: tijdlijn,
  end: t('Je weet nu welke ideeën van tandwielen, gaatjes, waar en niet waar en relais een computer maakten. Je ziet ze allemaal terug in wat je zelf bouwt.'),
};
export const renderGeschiedenisLesson = (slug: string): void => renderKijkLesson(GESCHIEDENIS_SET, slug);
