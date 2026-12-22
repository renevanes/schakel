/**
 * Hoe de computer ontstond: de proefjes op het scherm en de tijdlijn op het voorblad (#geschiedenis-*).
 * Het lesscherm zelf is renderKijkLesson uit pc.ts. Teksten staan in content/geschiedenis-lessen.ts, de rekenregels in geschiedenis-core.ts.
 */
import { WERELD_BRONNEN } from './content/geschiedenis-wereld';
import { flashWereld, muziekWereld, parametronWereld, trommelWereld } from './geschiedenis-wereld';
import { CHIPS_MOORE, GESCHIEDENIS_CHAPTER, GESCHIEDENIS_LESSONS, ACCU_WH, AANKOMST, DAG_UUR, LETTER_A, PAKKETJES, RINGKERN_DOEL, RUIT, TIJD, TURING_START, VOORPANEEL } from './content/geschiedenis-lessen';
import { OPDRACHTEN, PROGRAMMA_START, batteryHours, booleLamp, postAsk, postStart, postTap, rowValue, coresValue, machineStart, machineStep, mooreCount, readCores, sameCard, tapeValue, turingStart, turingStep, turnWheel, writeCores, type Machine, type Opdracht, type Turing } from './geschiedenis-core';
import { APPARATEN, BLOKKEN, KERNEN, LICHT, LIJN_NM, SOMMEN, TOEKOMST_CHAPTER, TOEKOMST_LESSONS } from './content/toekomst-lessen';
import { blokkenKeuze, halveDraai, isZeker, kansen, lichtScherp, meet, omdraaien, rekenTijd, smalsteLijn, type Qubit } from './geschiedenis-core';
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

/** Les 5: een programma van vier opdrachten in het geheugen. Halen en doen, en een opdracht veranderen. */
const geheugenprogramma: Widget = {
  html: () => '<ol class="gs-mem" data-mem start="0"></ol><div class="row"><button type="button" class="btn" data-step>' + icon('play') + t('Doe een stap') + '</button><button type="button" class="btn ghost" data-reset>' + icon('undo') + t('Opnieuw') + '</button></div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    const NAME: Record<Opdracht, string> = { laad5: t('Zet 5 in het rekenvakje'), plus3: t('Tel er 3 bij op'), min3: t('Trek er 3 af'), keer2: t('Doe het keer 2'), toon: t('Laat het getal zien'), stop: t('Stop') };
    const prog = [...PROGRAMMA_START], runs = new Set<string>();
    let m: Machine = machineStart();
    const draw = (msg?: string, focus?: number) => {
      root.querySelector('[data-mem]')!.innerHTML = prog.map((op, i) => '<li' + (i === m.pc && !m.stopped ? ' class="now"' : '') + '><span>' + t('Plek ') + i + '</span><button type="button" class="btn" data-op="' + i + '" aria-label="' + t('Plek ') + i + ': ' + NAME[op] + t('. Tik om te veranderen.') + '">' + NAME[op] + '</button></li>').join('');
      root.querySelector<HTMLButtonElement>('[data-step]')!.disabled = m.stopped;
      const shown = m.out.length ? t('Op het scherm: ') + m.out.join(', ') + '. ' : '';
      root.querySelector('[data-out]')!.textContent = msg ?? (m.stopped ? shown + t('Het programma is klaar.') : t('Teller op plek ') + m.pc + t(', rekenvakje: ') + m.acc + '. ' + shown);
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-op="' + focus + '"]')?.focus();
    };
    root.querySelector<HTMLElement>('[data-step]')!.onclick = () => {
      m = machineStep(prog, m);
      if (m.stopped) { runs.add(prog.join(',')); if (runs.size >= 2) { draw(t('Twee programma’s gedraaid op dezelfde machine, alleen door een getal in het geheugen te veranderen.')); done(); return; } }
      draw();
    };
    root.querySelector<HTMLElement>('[data-reset]')!.onclick = () => { m = machineStart(); draw(); };
    root.querySelector<HTMLElement>('[data-mem]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-op]');
      if (!b) return;
      const i = +b.dataset.op!;
      prog[i] = OPDRACHTEN[(OPDRACHTEN.indexOf(prog[i]) + 1) % OPDRACHTEN.length];
      m = machineStart(); draw(t('Het programma is veranderd. Laat het opnieuw lopen.'), i);
    };
    draw();
  },
};

/** Les 6: acht ringetjes van een ringkerngeheugen. Lezen wist ze, dus daarna schrijf je terug. */
const ringkern: Widget = {
  html: () => '<div class="gs-cores" data-cores role="group" aria-label="' + t('Acht ringetjes') + '"></div><div class="row"><button type="button" class="btn" data-read>' + icon('eye') + t('Lees') + '</button><button type="button" class="btn" data-back disabled>' + icon('pencil') + t('Schrijf terug') + '</button></div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    let cores = [0, 0, 0, 0, 0, 0, 0, 0], read: number | null = null, readOk = false;
    const back = root.querySelector<HTMLButtonElement>('[data-back]')!;
    const draw = (msg: string, focus?: number) => {
      root.querySelector('[data-cores]')!.innerHTML = cores.map((c, i) => '<button type="button" class="gs-core' + (c ? ' on' : '') + '" data-core="' + i + '" aria-pressed="' + (c === 1) + '" aria-label="' + t('Ringetje ') + 2 ** (7 - i) + ': ' + c + '"><svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="20" rx="13" ry="13"/><path d="' + (c ? 'M20 5a15 15 0 0 1 15 15l3-4M35 20l-4-2' : 'M20 5a15 15 0 0 0-15 15l-3-4M5 20l4-2') + '"/></svg><b>' + c + '</b><small>' + 2 ** (7 - i) + '</small></button>').join('');
      back.disabled = read === null;
      root.querySelector('[data-out]')!.textContent = msg;
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-core="' + focus + '"]')?.focus();
    };
    root.querySelector<HTMLElement>('[data-cores]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-core]');
      if (!b) return;
      cores[+b.dataset.core!] ^= 1; read = null; readOk = false;
      draw(t('In de ringetjes staat ') + coresValue(cores) + '.', +b.dataset.core!);
    };
    root.querySelector<HTMLElement>('[data-read]')!.onclick = () => {
      const r = readCores(cores);
      cores = r.cores; read = r.value; readOk = r.value === RINGKERN_DOEL;
      draw(t('Gelezen: ') + r.value + t('. Alle ringetjes klapten naar 0, dus het getal is nu weg. Schrijf het terug.'));
    };
    back.onclick = () => {
      if (read === null) return;
      cores = writeCores(read); const ok = readOk; read = null;
      draw(ok ? t('Gelukt: 25 gelezen en teruggeschreven. Zo werkte elk ringkerngeheugen bij elke keer lezen.') : t('Teruggeschreven. Probeer het nu met het getal 25.'));
      if (ok) done();
    };
    draw(t('In de ringetjes staat 0.'));
  },
};

/** Les 7: schuif door de jaren en vergelijk de wet van Moore met echte chips. */
const moore: Widget = {
  html: () => '<label class="field pc-range"><span>' + t('Jaar:') + ' <b data-show="jaar">1971</b></span><input type="range" min="1971" max="2021" step="1" value="1971" data-jaar></label><div class="gs-moore" data-bars aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    const input = root.querySelector<HTMLInputElement>('[data-jaar]')!;
    const fmt = (n: number) => Math.round(n).toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');
    const show = () => {
      const jaar = +input.value, n = mooreCount(jaar), real = [...CHIPS_MOORE].reverse().find(([y]) => y <= jaar)!;
      root.querySelector('[data-show="jaar"]')!.textContent = String(jaar);
      const w = (x: number) => Math.max(2, (Math.log10(x) - 3) / (Math.log10(1.2e11) - 3) * 100).toFixed(1) + '%';
      root.querySelector('[data-bars]')!.innerHTML = '<span style="width:' + w(n) + '" class="gs-rule"></span><span style="width:' + w(real[2]) + '" class="gs-real"></span>';
      root.querySelector('[data-out]')!.innerHTML = '<i class="gs-key gs-rule"></i>' + t('Volgens de regel: ') + '<b>' + fmt(n) + '</b>' + t(' transistors') + '<br><i class="gs-key gs-real"></i>' + t('Echte chip: ') + real[1] + ' (' + real[0] + '), ' + fmt(real[2]) + t(' transistors') + (real[2] >= 1e9 ? '<br>' + t('Dat zijn meer transistors op één chip dan er mensen in Europa wonen.') : '');
      if (n > 1e9) done();
    };
    input.oninput = show; show();
  },
};

/** Les 8: het voorpaneel van een vroege thuiscomputer: acht schakelaars, Opslaan, en drie plekken geheugen. */
const voorpaneel: Widget = {
  html: () => '<p class="note" data-goal></p><div class="gs-panel" data-sw role="group" aria-label="' + t('Acht schakelaars') + '"></div><div class="row"><button type="button" class="btn" data-store>' + icon('save') + t('Opslaan') + '</button><button type="button" class="btn ghost" data-reset>' + icon('undo') + t('Naar plek 0') + '</button></div><ol class="gs-mem small" data-mem start="0"></ol><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    const sw = [0, 0, 0, 0, 0, 0, 0, 0], mem: (number | null)[] = VOORPANEEL.map(() => null);
    let at = 0;
    root.querySelector('[data-goal]')!.textContent = t('Het programma: ') + VOORPANEEL.map((v, i) => t('plek ') + i + ' = ' + v).join(', ') + '.';
    const draw = (msg?: string, focus?: number) => {
      const v = coresValue(sw);
      root.querySelector('[data-sw]')!.innerHTML = sw.map((b, i) => '<button type="button" class="vh-switch' + (b ? ' on' : '') + '" data-bit="' + i + '" aria-pressed="' + (b === 1) + '" aria-label="' + t('Schakelaar ') + 2 ** (7 - i) + '"><span class="vh-knob"></span><small>' + 2 ** (7 - i) + '</small></button>').join('');
      root.querySelector('[data-mem]')!.innerHTML = mem.map((x, i) => '<li' + (i === at ? ' class="now"' : '') + (x !== null && x === VOORPANEEL[i] ? ' data-ok' : '') + '><span>' + t('Plek ') + i + '</span><b>' + (x === null ? '–' : x) + '</b></li>').join('');
      root.querySelector<HTMLButtonElement>('[data-store]')!.disabled = at >= mem.length;
      const ok = mem.every((x, i) => x === VOORPANEEL[i]);
      root.querySelector('[data-out]')!.textContent = ok ? t('Gelukt: het programma staat in het geheugen.') : msg ?? t('De schakelaars maken ') + v + t('. Je bent bij plek ') + Math.min(at, mem.length - 1) + '.';
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-bit="' + focus + '"]')?.focus();
      if (ok) done();
    };
    root.querySelector<HTMLElement>('[data-sw]')!.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-bit]'); if (b) { sw[+b.dataset.bit!] ^= 1; draw(undefined, +b.dataset.bit!); } };
    root.querySelector<HTMLElement>('[data-store]')!.onclick = () => {
      if (at >= mem.length) return;
      const v = coresValue(sw); mem[at] = v; at++;
      draw(v === VOORPANEEL[at - 1] ? t('Opgeslagen. Op naar de volgende plek.') : t('Dat getal hoort hier niet. Tik op Naar plek 0 en probeer opnieuw.'));
    };
    root.querySelector<HTMLElement>('[data-reset]')!.onclick = () => { at = 0; draw(); };
    draw();
  },
};

/** Les 9: een letter van vijf bij zeven puntjes. Elke rij is een getal; de letter A staat licht voorgetekend. */
const letterpuntjes: Widget = {
  html: () => '<div class="gs-dots" data-dots role="group" aria-label="' + t('Puntjes van de letter') + '"></div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    const grid = LETTER_A.map(() => [0, 0, 0, 0, 0]);
    const want = (r: number, k: number) => (LETTER_A[r] >> (4 - k)) & 1;
    const draw = (focus?: string) => {
      root.querySelector('[data-dots]')!.innerHTML = grid.map((row, r) => '<div class="gs-dotrow">' + row.map((b, k) => '<button type="button" class="gs-dot' + (b ? ' on' : '') + (want(r, k) ? ' doel' : '') + '" data-dot="' + r + ',' + k + '" aria-pressed="' + (b === 1) + '" aria-label="' + t('Rij ') + (r + 1) + ', ' + t('puntje ') + (k + 1) + (want(r, k) ? ', ' + t('voorgetekend') : '') + '"></button>').join('') + '<b class="gs-rownum' + (rowValue(row) === LETTER_A[r] ? ' ok' : '') + '">' + rowValue(row) + '</b></div>').join('');
      const ok = grid.every((row, r) => rowValue(row) === LETTER_A[r]);
      root.querySelector('[data-out]')!.textContent = ok ? t('Gelukt: de letter A is ') + LETTER_A.join(', ') + t('. Zo stond hij in de tekenchip.') : t('De getallen per rij: ') + grid.map(rowValue).join(', ') + '.';
      if (focus) root.querySelector<HTMLElement>('[data-dot="' + focus + '"]')?.focus();
      if (ok) done();
    };
    root.querySelector<HTMLElement>('[data-dots]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-dot]');
      if (!b) return;
      const [r, k] = b.dataset.dot!.split(',').map(Number);
      grid[r][k] ^= 1; draw(b.dataset.dot);
    };
    draw();
  },
};

/** Les 10: vier pakketjes komen door elkaar binnen, één raakt kwijt. Leg ze op nummer en vraag de ontbrekende opnieuw. */
const pakketjes: Widget = {
  html: () => '<p class="vh-kicker">' + t('Binnengekomen') + '</p><div class="gs-inbox" data-in></div><div class="row"><button type="button" class="btn ghost" data-ask>' + icon('undo') + t('Vraag opnieuw') + '</button></div><p class="vh-kicker">' + t('Het bericht') + '</p><p class="gs-msg" data-msg></p><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    let post = postStart(AANKOMST);
    const text = (n: number) => w(PAKKETJES[n]);
    const draw = (msg: string) => {
      root.querySelector('[data-in]')!.innerHTML = post.arrived.length ? post.arrived.map((n) => '<button type="button" class="gs-packet" data-pk="' + n + '" aria-label="' + t('Pakketje ') + n + ': ' + text(n).trim() + '"><small>' + t('nr. ') + n + '</small><b>' + text(n).trim() + '</b></button>').join('') : '<p class="note">' + t('Geen pakketjes meer.') + '</p>';
      root.querySelector('[data-msg]')!.textContent = post.placed.map(text).join('') || '…';
      root.querySelector('[data-out]')!.textContent = msg;
    };
    root.querySelector<HTMLElement>('[data-in]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-pk]');
      if (!b) return;
      const r = postTap(post, +b.dataset.pk!);
      post = r.post;
      if (post.placed.length === PAKKETJES.length) { draw(t('Gelukt: alle pakketjes liggen op nummer en het bericht is heel.')); done(); return; }
      const next = post.placed.length;
      draw(!post.arrived.includes(next) ? t('Nummer ') + next + t(' is niet binnengekomen. Tik op Vraag opnieuw.') : r.ok ? t('Goed. Nu zoek je nummer ') + next + '.' : t('Dat is nummer ') + b.dataset.pk + t('. Eerst moet nummer ') + next + '.');
    };
    root.querySelector<HTMLElement>('[data-ask]')!.onclick = () => {
      const r = postAsk(post, PAKKETJES.length);
      post = r.post;
      draw(r.asked.length ? t('Opnieuw gevraagd en binnengekomen: nummer ') + r.asked.join(', ') + '.' : t('Er ontbreekt niets.'));
    };
    draw(t('Drie pakketjes zijn binnen. Begin bij nummer 0.'));
  },
};

/** Les 11: de kloksnelheid van een telefoonchip tegen hoe lang de accu meegaat. */
const accu: Widget = {
  html: () => '<label class="field pc-range"><span>' + t('Kloksnelheid:') + ' <b data-show="ghz">1,0</b> ' + t('gigahertz') + '</span><input type="range" min="0.5" max="3" step="0.1" value="1" data-ghz></label><div class="gs-moore" data-bars aria-hidden="true"></div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    const input = root.querySelector<HTMLInputElement>('[data-ghz]')!;
    const fmt = (n: number) => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const show = () => {
      const ghz = Math.round(+input.value * 10) / 10, hours = batteryHours(ghz, ACCU_WH);
      const best = hours >= DAG_UUR && batteryHours(ghz + 0.1, ACCU_WH) < DAG_UUR;
      root.querySelector('[data-show="ghz"]')!.textContent = fmt(ghz);
      root.querySelector('[data-bars]')!.innerHTML = '<span style="width:' + (ghz / 3 * 100).toFixed(1) + '%" class="gs-rule"></span><span style="width:' + Math.min(100, hours / 40 * 100).toFixed(1) + '%" class="gs-real"></span>';
      root.querySelector('[data-out]')!.innerHTML = '<i class="gs-key gs-rule"></i>' + t('Werk: ') + '<b>' + fmt(ghz) + '</b>' + t(' miljard tikken per seconde') + '<br><i class="gs-key gs-real"></i>' + t('Accu: ') + '<b>' + fmt(hours) + '</b>' + t(' uur') +
        '<br>' + (best ? t('Gelukt: sneller kan niet als de accu een hele dag mee moet.') : hours >= DAG_UUR ? t('Dat haalt de dag. Kan het nog wat sneller?') : t('Te snel: de accu is leeg voor het einde van de dag.'));
      if (best) done();
    };
    input.oninput = show; show();
  },
};

/** Waar de computer heen gaat, les 1: teken lijnen van 20 nanometer met drie soorten licht. */
const licht: Widget = {
  html: () => '<div class="row" data-src>' + LICHT.map((l) => '<button type="button" class="btn ghost" data-noicon data-licht="' + l.key + '" aria-pressed="false">' + w(l.naam) + '</button>').join('') + '</div><svg class="gs-litho" viewBox="0 0 220 90" role="img" data-litho></svg><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    const fmt = (n: number) => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');
    const id = 'gs-blur-' + Math.random().toString(36).slice(2, 8);
    const draw = (key?: string) => {
      const l = LICHT.find((x) => x.key === key);
      const blur = l ? Math.min(60, (l.nm / LIJN_NM) * 2.5) : 0;
      const lines = [0, 1, 2, 3].map((i) => '<rect x="' + (30 + i * 44) + '" y="20" width="20" height="56" class="gs-line"/>').join('');
      const svg = root.querySelector('[data-litho]')!;
      svg.setAttribute('aria-label', l ? t('Wat er op het silicium komt met ') + w(l.naam).toLowerCase() : t('Vier lijnen van 20 nanometer die je wilt tekenen'));
      svg.innerHTML = '<defs><filter id="' + id + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="' + blur.toFixed(1) + '"/></filter></defs><rect x="0" y="10" width="220" height="76" rx="6" class="gs-wafer"/>' +
        (l ? '<g filter="url(#' + id + ')">' + lines + '</g>' : '') + [0, 1, 2, 3].map((i) => '<rect x="' + (30 + i * 44) + '" y="20" width="20" height="56" class="gs-target-line"/>').join('');
      root.querySelectorAll<HTMLElement>('[data-licht]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.licht === key)));
      if (!l) { root.querySelector('[data-out]')!.textContent = t('De stippellijnen zijn de lijnen van 20 nanometer die je wilt tekenen. Kies een licht.'); return; }
      const ok = lichtScherp(l.nm, LIJN_NM);
      root.querySelector('[data-out]')!.textContent = t('Golven van ') + fmt(l.nm) + t(' nanometer: zonder trucs is de smalste lijn ongeveer ') + fmt(smalsteLijn(l.nm)) + t(' nanometer. ') + (ok ? t('Gelukt: de lijnen komen scherp en los van elkaar op de chip.') : t('De lijnen lopen in elkaar over. Je hebt kortere golven nodig.'));
      if (ok) done();
    };
    root.querySelector<HTMLElement>('[data-src]')!.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-licht]'); if (b) draw(b.dataset.licht); };
    draw();
  },
};

/** Les 2: 64 sommen op een processor met 4 snelle kernen en op een AI-chip met 64 trage kernen. */
const kernen: Widget = {
  html: () => '<div class="gs-grid" data-grid aria-hidden="true"></div><div class="row">' + KERNEN.map((k) => '<button type="button" class="btn" data-chip="' + k.key + '">' + icon('play') + w(k.naam) + '</button>').join('') + '</div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    const tijden: Record<string, number> = {};
    let busy = false;
    const grid = root.querySelector<HTMLElement>('[data-grid]')!;
    const paint = (n: number) => { grid.innerHTML = Array.from({ length: SOMMEN }, (_, i) => '<i' + (i < n ? ' class="on"' : '') + '></i>').join(''); };
    const result = () => KERNEN.filter((k) => tijden[k.key] !== undefined).map((k) => w(k.naam) + ': ' + tijden[k.key] + t(' tikken')).join(' · ');
    paint(0);
    root.querySelectorAll<HTMLButtonElement>('[data-chip]').forEach((b) => b.onclick = () => {
      if (busy) return;
      const k = KERNEN.find((x) => x.key === b.dataset.chip)!;
      busy = true; let tijd = 0, klaar = 0; paint(0);
      const step = () => {
        if (!root.isConnected) return;
        tijd++;
        if (tijd % k.tik === 0) klaar = Math.min(SOMMEN, klaar + k.kernen);
        paint(klaar);
        root.querySelector('[data-out]')!.textContent = w(k.naam) + t(' rekent: ') + klaar + t(' van ') + SOMMEN + t(' sommen, ') + tijd + t(' tikken.');
        if (klaar < SOMMEN) { setTimeout(step, 120); return; }
        busy = false; tijden[k.key] = rekenTijd(SOMMEN, k.kernen, k.tik);
        const both = KERNEN.every((x) => tijden[x.key] !== undefined);
        root.querySelector('[data-out]')!.textContent = result() + '. ' + (both ? t('De AI-chip is veel eerder klaar, ook al tikt elke kern langzamer: hij doet alle sommen tegelijk.') : t('Laat nu de andere chip rekenen.'));
        if (both) done();
      };
      setTimeout(step, 120);
    });
    root.querySelector('[data-out]')!.textContent = t('Kies een chip om de 64 sommen te laten doen.');
  },
};

/** Les 3: een qubit met halve draai, omdraaien en meten. */
const qubit: Widget = {
  html: () => '<div class="gs-qubit" data-q></div><div class="row"><button type="button" class="btn" data-op="h">' + icon('rotate') + t('Halve draai') + '</button><button type="button" class="btn" data-op="x">' + icon('flip') + t('Omdraaien') + '</button><button type="button" class="btn" data-op="m">' + icon('eye') + t('Meet') + '</button><button type="button" class="btn ghost" data-op="r">' + t('Opnieuw') + '</button></div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    let q: Qubit = [1, 0], ops: string[] = [], gemeten = false, terug = false;
    const pct = (x: number) => Math.round(x * 100) + '%';
    const draw = (msg: string) => {
      const k = kansen(q);
      root.querySelector('[data-q]')!.innerHTML = [0, 1].map((bit) => '<div class="gs-qrow"><b>' + bit + '</b><span class="gs-qbar"><i class="' + (q[bit] < 0 ? 'neg' : 'pos') + '" style="width:' + (Math.abs(q[bit]) * 50).toFixed(1) + '%"></i></span><small>' + (q[bit] < 0 ? t('min') : q[bit] > 0 ? t('plus') : '') + ' · ' + t('kans ') + pct(k[bit]) + '</small></div>').join('');
      root.querySelector('[data-out]')!.textContent = msg;
      if (gemeten && terug) done();
    };
    const state = () => isZeker(q, 0) ? t('Zeker 0.') : isZeker(q, 1) ? t('Zeker 1.') : t('Een mengsel: ') + pct(kansen(q)[0]) + t(' kans op 0 en ') + pct(kansen(q)[1]) + t(' kans op 1.') + (q[1] < 0 ? ' ' + t('Het deel van 1 is min.') : '');
    root.querySelectorAll<HTMLElement>('[data-op]').forEach((b) => b.onclick = () => {
      const op = b.dataset.op!;
      if (op === 'r') { q = [1, 0]; ops = []; draw(t('Weer zeker 0.')); return; }
      if (op === 'm') {
        const mix = !isZeker(q, 0) && !isZeker(q, 1), r = meet(q, Math.random());
        q = r.q; ops = []; if (mix) gemeten = true;
        draw(t('Gemeten: ') + r.uitkomst + '. ' + (mix ? t('Het mengsel koos bij toeval, en blijft nu ') + r.uitkomst + '.' : t('Hij was al zeker, dus er verandert niets.')) + (gemeten && !terug ? ' ' + t('Probeer nu twee halve draaien vanaf zeker 0.') : ''));
        return;
      }
      const was0 = isZeker(q, 0);
      if (was0) ops = [];
      q = op === 'h' ? halveDraai(q) : omdraaien(q); ops.push(op);
      let extra = '';
      if (isZeker(q, 0) && ops.join('') === 'hh') { terug = true; extra = ' ' + t('De delen van 1 doofden elkaar uit: twee halve draaien geven weer zeker 0.') + (gemeten ? '' : ' ' + t('Meet nu ook eens een mengsel.')); }
      draw(state() + extra);
    });
    draw(t('Zeker 0.'));
  },
};

/** Les 4: kies de RISC-V-blokken voor drie apparaten. */
const blokken: Widget = {
  html: () => '<p class="vh-kicker" data-dev></p><p data-doet></p><div class="row" data-blocks>' + BLOKKEN.map((b) => '<button type="button" class="gs-blok" data-blok="' + b.key + '" aria-pressed="false"><b>' + b.key + '</b><small>' + w(b.naam) + '</small></button>').join('') + '</div><div class="row"><button type="button" class="btn" data-check>' + icon('check') + t('Bouw de chip') + '</button></div><p class="pc-big" data-out role="status"></p>',
  mount: (root, done) => {
    let at = 0, chosen = new Set<string>(['I']);
    const draw = (msg: string) => {
      const dev = APPARATEN[Math.min(at, APPARATEN.length - 1)];
      root.querySelector('[data-dev]')!.textContent = t('Apparaat ') + (Math.min(at, APPARATEN.length - 1) + 1) + t(' van ') + APPARATEN.length + ': ' + w(dev.naam);
      root.querySelector('[data-doet]')!.textContent = w(dev.doet);
      root.querySelectorAll<HTMLElement>('[data-blok]').forEach((b) => { const on = chosen.has(b.dataset.blok!); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
      root.querySelector<HTMLButtonElement>('[data-check]')!.disabled = at >= APPARATEN.length;
      root.querySelector('[data-out]')!.textContent = msg;
    };
    root.querySelector<HTMLElement>('[data-blocks]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-blok]');
      if (!b || at >= APPARATEN.length) return;
      const k = b.dataset.blok!;
      if (chosen.has(k)) chosen.delete(k); else chosen.add(k);
      draw(t('Gekozen: ') + (BLOKKEN.filter((x) => chosen.has(x.key)).map((x) => x.key).join(' + ') || t('niets')) + '.');
    };
    root.querySelector<HTMLElement>('[data-check]')!.onclick = () => {
      const dev = APPARATEN[at], r = blokkenKeuze([...chosen], dev.nodig);
      if (r.mist.length) { draw(t('Deze chip kan het werk niet: er mist ') + r.mist.join(', ') + '.'); return; }
      if (r.teVeel.length) { draw(t('Dit werkt, maar ') + r.teVeel.join(', ') + t(' is niet nodig. Zonder wordt de chip kleiner en zuiniger.')); return; }
      at++; chosen = new Set(['I']);
      if (at >= APPARATEN.length) { draw(t('Gelukt: drie chips met precies de blokken die ze nodig hebben.')); done(); return; }
      draw(t('Precies goed. Op naar het volgende apparaat.'));
    };
    draw(t('Het blok I staat al aan. Zet er bij wat dit apparaat nodig heeft.'));
  },
};

/** De tijdlijn op het voorblad: alle lessen van de route op volgorde van hun jaar, met deze les gemarkeerd. */
export function tijdlijn(L: PcLesson): string {
  const items = GESCHIEDENIS_LESSONS.filter((x) => TIJD[x.slug]).map((x) => ({ slug: x.slug, ...TIJD[x.slug] }));
  return '<ol class="gs-time" aria-label="' + t('Tijdlijn') + '">' + items.map((x) => '<li' + (x.slug === L.slug ? ' class="now" aria-current="step"' : '') + '><b>' + x.jaar + '</b><small>' + w(x.label) + '</small></li>').join('') + '</ol>';
}

const GESCHIEDENIS_SET: KijkSet = {
  lessons: GESCHIEDENIS_LESSONS, chapter: GESCHIEDENIS_CHAPTER, home: '#pad-computer', widgets: { tandwielen, ponskaart, boole, turing, geheugenprogramma, ringkern, moore, voorpaneel, letterpuntjes, pakketjes, accu, trommelWereld, muziekWereld, parametronWereld, flashWereld },
  cover: tijdlijn,
  related: L => WERELD_BRONNEN[L.slug] ?? [],
  end: t('Je weet nu welke ideeën een computer maakten, van tandwielen en gaatjes tot de telefoon in je zak. Je ziet ze allemaal terug in wat je zelf bouwt.'),
};
/** Schuif de tijdlijn zo dat deze les in beeld staat; op een smal scherm past niet de hele tijdlijn. */
function centerTimeline(): void {
  const list = document.querySelector<HTMLElement>('.gs-time'), now = list?.querySelector<HTMLElement>('.now');
  if (list && now) list.scrollLeft = now.offsetLeft - list.offsetLeft - (list.clientWidth - now.offsetWidth) / 2;
}
export const renderGeschiedenisLesson = (slug: string): void => { renderKijkLesson(GESCHIEDENIS_SET, slug); requestAnimationFrame(centerTimeline); };

const TOEKOMST_SET: KijkSet = {
  lessons: TOEKOMST_LESSONS, chapter: TOEKOMST_CHAPTER, home: '#pad-computer', widgets: { licht, kernen, qubit, blokken },
  cover: () => '',
  end: t('Je weet nu wat er aan computers verandert: kleinere chips met bijzonder licht, chips voor AI, qubits en zuiniger rekenen. Allemaal bouwen ze op dezelfde bits en poorten die jij gebruikte.'),
};
export const renderToekomstLesson = (slug: string): void => renderKijkLesson(TOEKOMST_SET, slug);
