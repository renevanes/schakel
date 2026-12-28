/**
 * Vakroute Computer bouwen: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten staan in content/vak-lessen.ts, de rekenregels in vak-core.ts.
 */
import { VAK_CHAPTER, VAK_LESSONS } from './content/vak-lessen.ts';
import { BUS_GOAL, CAPS, UART_GOAL, WIDTHS, bitsToCode, traceOhm, traceOk, uartBytes, charge, halfTime, lockStep, rcOk, tau, COUNTDOWN, DIVIDER_GOAL, MAJORITY, OPS, TIMING_GATES, bandwidth, clockNs, divider, dividerOk, encode, formula, gateCount, memBytes, mhz, nandCmos, places, rowBits, timingOk, CLK_Q_NS, SETUP_NS, GATE_NS } from './vak-core.ts';
import { lang, t } from './i18n.ts';
import { renderKijkLesson, type KijkSet, type Widget } from './pc.ts';
import { VOEDING_WIDGETS } from './voeding.ts';
import { ANALOOG_WIDGETS } from './analoog.ts';
import { FPGA_WIDGETS } from './fpga.ts';
import { QUANTUM_WIDGETS } from './quantum.ts';
import './vak.css';

const num = (n: number, digits = 0): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const range = (key: string, label: string, min: number, max: number, value: number): string =>
  '<label class="field pc-range"><span>' + label + ' <b data-show="' + key + '">' + value + '</b></span><input type="range" min="' + min + '" max="' + max + '" step="1" value="' + value + '" data-' + key + '></label>';

/** De spanningsdeler als tekening: 5 V bovenaan, twee stroomremmen en de min onderaan, met de spanning in het midden. */
function dividerSvg(r1: number, r2: number, out: number): string {
  const rect = (y: number, label: string) => '<rect x="44" y="' + y + '" width="22" height="40" rx="3" class="vak-r"/><text x="74" y="' + (y + 25) + '">' + label + '</text>';
  return '<svg class="vak-divider" viewBox="0 0 220 150" aria-hidden="true"><path d="M55 14V24M55 64V86M55 126V136M55 75H120" class="vak-wire"/>' +
    '<text x="66" y="16">5 V</text>' + rect(24, num(r1) + ' kΩ') + rect(86, num(r2) + ' kΩ') + '<circle cx="55" cy="75" r="4" class="vak-dot"/>' +
    '<text x="126" y="80" class="vak-out">' + num(out, 2) + ' V</text><path d="M43 136H67" class="vak-wire"/><text x="72" y="140">0 V</text></svg>';
}

const WIDGETS: Record<string, Widget> = {
  ...ANALOOG_WIDGETS,
  ...FPGA_WIDGETS,
  ...QUANTUM_WIDGETS,
  spanningsval: VOEDING_WIDGETS.spanningsval,
  condensatorPiek: VOEDING_WIDGETS.condensatorPiek,
  ledPuls: VOEDING_WIDGETS.ledPuls,
  deler: {
    html: () => range('r1', t('Bovenste stroomrem in kΩ:'), 1, 30, 10) + range('r2', t('Onderste stroomrem in kΩ:'), 1, 30, 10) +
      '<div class="vak-row"><span data-svg></span><p class="pc-big" data-out role="status"></p></div>',
    mount: (root, done) => {
      const a = root.querySelector<HTMLInputElement>('[data-r1]')!, b = root.querySelector<HTMLInputElement>('[data-r2]')!;
      const show = () => {
        const r1 = +a.value, r2 = +b.value, d = divider(r1, r2);
        root.querySelector('[data-show="r1"]')!.textContent = String(r1);
        root.querySelector('[data-show="r2"]')!.textContent = String(r2);
        root.querySelector('[data-svg]')!.innerHTML = dividerSvg(r1, r2, d.out);
        const ok = dividerOk(r1, r2);
        root.querySelector('[data-out]')!.innerHTML = t('In het midden: ') + '<b>' + num(d.out, 2) + ' V</b><br>' + t('Stroom: ') + num(d.mA, 2) + ' mA · ' + t('warmte: ') + num(d.mW, 2) + ' mW<br>' +
          (ok ? t('Gelukt: genoeg voor een chip van 3,3 volt.') : d.out > DIVIDER_GOAL[1] ? t('Te hoog: maak de bovenste stroomrem groter of de onderste kleiner.') : t('Te laag: maak de onderste stroomrem groter of de bovenste kleiner.'));
        if (ok) done();
      };
      a.oninput = show; b.oninput = show; show();
    },
  },
  kaart: {
    html: () => '<p class="pc-big" data-out role="status"></p><table class="vak-table"><thead><tr><th>A</th><th>B</th><th>C</th><th>' + t('Uitgang') + '</th></tr></thead><tbody data-rows></tbody></table>',
    mount: (root, done) => {
      const table = [0, 0, 0, 0, 0, 0, 0, 0];
      const show = (focus?: number) => {
        root.querySelector('[data-rows]')!.innerHTML = table.map((v, r) => '<tr>' + rowBits(r).map((b) => '<td>' + b + '</td>').join('') +
          '<td><button type="button" class="btn vak-bit" data-row="' + r + '" aria-pressed="' + (v === 1) + '" aria-label="' + t('Uitgang in rij ') + (r + 1) + ': ' + v + '">' + v + '</button></td></tr>').join('');
        const n = gateCount(table), same = table.every((v, r) => v === MAJORITY[r]);
        root.querySelector('[data-out]')!.innerHTML = t('Kortste formule: ') + '<b>' + formula(table) + '</b><br>' + t('Poorten nodig: ') + n +
          (same ? '<br>' + t('Dit is de meerderheid: drie EN-poorten en één OF-poort.') : '');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-row="' + focus + '"]')?.focus();
        if (same) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-row]'); if (b) { const r = +b.dataset.row!; table[r] ^= 1; show(r); } };
      show();
    },
  },
  timing: {
    html: () => range('gates', t('Poorten achter elkaar:'), 1, TIMING_GATES, 5) +
      '<div class="pace-toggle" role="group" aria-label="' + t('Tussenregister') + '"><button type="button" data-split="0" aria-pressed="true">' + t('Eén stuk') + '</button><button type="button" data-split="1" aria-pressed="false">' + t('Twee stukken') + '</button></div>' +
      '<div class="vak-time" data-bar aria-hidden="true"></div><p class="note">' + t('Blauw: van tik tot uitgang van het vakje. Geel: één poort. Groen: klaarzetten vóór de volgende tik.') + '</p><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const g = root.querySelector<HTMLInputElement>('[data-gates]')!;
      let split = false;
      const show = () => {
        const n = +g.value, ns = clockNs(n, split), f = mhz(ns), per = split ? Math.ceil(n / 2) : n;
        root.querySelector('[data-show="gates"]')!.textContent = String(n);
        root.querySelectorAll<HTMLElement>('[data-split]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.split === '1') === split)));
        const seg = (cls: string, len: number, label: string) => '<span class="' + cls + '" style="flex:' + len + '">' + label + '</span>';
        root.querySelector('[data-bar]')!.innerHTML = seg('q', CLK_Q_NS, String(CLK_Q_NS)) + Array.from({ length: per }, () => seg('g', GATE_NS, String(GATE_NS))).join('') + seg('s', SETUP_NS, String(SETUP_NS));
        const ok = timingOk(n, split);
        root.querySelector('[data-out]')!.innerHTML = t('Kortste kloktijd: ') + '<b>' + CLK_Q_NS + ' + ' + per * GATE_NS + ' + ' + SETUP_NS + ' = ' + ns + ' ns</b><br>' + t('Klok: ') + '<b>' + num(f, 1) + ' MHz</b>' +
          (split ? '<br>' + t('Eén antwoord duurt nu twee tikken: ') + num(2 * ns) + ' ns.' : '') +
          (ok ? '<br>' + t('Gelukt: acht poorten en toch meer dan 12 MHz.') : n === TIMING_GATES ? '<br>' + t('Nog te langzaam voor 12 MHz.') : '');
        if (ok) done();
      };
      g.oninput = show;
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-split]'); if (b) { split = b.dataset.split === '1'; show(); } };
      show();
    },
  },
  cmos: {
    html: () => '<div class="row diep-switches"><button type="button" class="btn" data-in="0" aria-pressed="false"></button><button type="button" class="btn" data-in="1" aria-pressed="false"></button></div><span data-svg></span><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const x = [0, 0], seen = new Set<string>();
      const sw = (cx: number, cy: number, open: boolean, p: boolean, label: string) => '<rect x="' + (cx - 18) + '" y="' + (cy - 14) + '" width="36" height="28" rx="5" class="vak-fet' + (open ? ' on' : '') + (p ? ' p' : '') + '"/><text x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle">' + label + '</text>';
      const show = (focus?: number) => {
        const r = nandCmos(x[0], x[1]);
        seen.add(x.join(''));
        root.querySelectorAll<HTMLElement>('[data-in]').forEach((b, i) => { b.setAttribute('aria-pressed', String(x[i] === 1)); b.textContent = (i ? 'B' : 'A') + ': ' + x[i]; });
        root.querySelector('[data-svg]')!.innerHTML = '<svg class="vak-cmos" viewBox="0 0 220 200" aria-hidden="true"><path d="M40 14H180M70 14V30M150 14V30M70 58V80H150V58M110 80V96M110 124V140M110 168V186M40 186H180M110 88H196" class="vak-wire"/>' +
          '<text x="12" y="18">+</text><text x="12" y="190">−</text>' + sw(70, 44, r.pA, true, 'A') + sw(150, 44, r.pB, true, 'B') + sw(110, 110, r.nA, false, 'A') + sw(110, 154, r.nB, false, 'B') +
          '<circle cx="110" cy="88" r="4" class="vak-dot"/><text x="200" y="80" class="vak-out">' + r.out + '</text></svg>';
        root.querySelector('[data-out]')!.innerHTML = t('Uitgang: ') + '<b>' + r.out + '</b> · ' + (r.out ? t('er staat een weg naar de plus open.') : t('beide deurtjes naar de min staan open.')) + '<br>' + t('Geprobeerd: ') + seen.size + t(' van 4 standen.');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-in="' + focus + '"]')?.focus();
        if (seen.size === 4) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-in]'); if (b) { const i = +b.dataset.in!; x[i] ^= 1; show(i); } };
      show();
    },
  },
  codeer: {
    html: () => '<p class="pc-big" data-out role="status"></p><ol class="vak-prog" data-prog></ol>',
    mount: (root, done) => {
      const picked: (number | undefined)[] = COUNTDOWN.map(() => undefined);
      const opName = (op: number) => t(OPS[op]);
      const line = ([op, place]: [number, number]) => opName(op) + (op === 0 || op === 5 ? '' : (op === 6 || op === 7 ? t(' naar plek ') : t(' plek ')) + place);
      /* Drie keuzes per regel: het goede getal en twee bekende vergissingen (opdracht en plek omgedraaid, of plek vergeten). */
      const options = ([op, place]: [number, number]): number[] => {
        const right = encode(op, place), wrong = [16 * place + op, op * 10 + place, right + 16, op + place].filter((v) => v !== right && v >= 0 && v < 256);
        const opts = [right, ...[...new Set(wrong)].slice(0, 2)];
        return opts.sort((a, b) => ((a * 7) % 5) - ((b * 7) % 5) || a - b);
      };
      const show = (focus?: string) => {
        root.querySelector('[data-prog]')!.innerHTML = COUNTDOWN.map((c, i) => '<li><span>' + line(c) + '</span> ' + options(c).map((v) =>
          '<button type="button" class="btn vak-bit" data-line="' + i + '" data-v="' + v + '" aria-pressed="' + (picked[i] === v) + '">' + v + '</button>').join('') +
          (picked[i] === undefined ? '' : picked[i] === encode(...c) ? ' ✓' : ' ✗') + '</li>').join('');
        const good = picked.filter((v, i) => v === encode(...COUNTDOWN[i])).length;
        root.querySelector('[data-out]')!.innerHTML = t('Goed vertaald: ') + good + t(' van ') + COUNTDOWN.length + (good === COUNTDOWN.length ? '<br>' + t('Gelukt: 30, 80, 63, 113, 0. Dit typte je ook in je computer op het scherm.') : '');
        if (focus) root.querySelector<HTMLElement>(focus)?.focus();
        if (good === COUNTDOWN.length) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-line]'); if (b) { picked[+b.dataset.line!] = +b.dataset.v!; show('[data-line="' + b.dataset.line + '"][data-v="' + b.dataset.v + '"]'); } };
      show();
    },
  },
  bus: {
    html: () => range('lines', t('Adresdraden:'), 4, 32, 8) +
      '<div class="pace-toggle" role="group" aria-label="' + t('Datadraden') + '">' + [8, 16, 32, 64].map((v) => '<button type="button" data-width="' + v + '" aria-pressed="' + (v === 8) + '">' + v + '</button>').join('') + '</div>' +
      '<p class="note">' + t('Kies het aantal datadraden.') + '</p><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const lines = root.querySelector<HTMLInputElement>('[data-lines]')!;
      let width = 8;
      const bytes = (b: number) => (b >= 2 ** 30 ? num(b / 2 ** 30) + ' GiB' : b >= 2 ** 20 ? num(b / 2 ** 20) + ' MiB' : b >= 1024 ? num(b / 1024) + ' KiB' : num(b) + ' bytes');
      const show = () => {
        const n = +lines.value, size = memBytes(n, width);
        root.querySelector('[data-show="lines"]')!.textContent = String(n);
        root.querySelectorAll<HTMLElement>('[data-width]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.width! === width)));
        const ok = size === BUS_GOAL;
        root.querySelector('[data-out]')!.innerHTML = t('Plekken: ') + '2<sup>' + n + '</sup> = <b>' + num(places(n)) + '</b><br>' + t('Geheugen: ') + num(places(n)) + ' × ' + width / 8 + ' bytes = <b>' + bytes(size) + '</b><br>' +
          t('Per seconde bij 10 MHz: ') + num(bandwidth(width, 10) / 1e6) + t(' miljoen bytes') + (ok ? '<br>' + t('Gelukt: precies 65 536 bytes.') : '');
        if (ok) done();
      };
      lines.oninput = show;
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-width]'); if (b) { width = +b.dataset.width!; show(); } };
      show();
    },
  },
  rc: {
    html: () => range('rk', t('Stroomrem in kΩ:'), 1, 100, 47) +
      '<div class="pace-toggle vak-caps" role="group" aria-label="' + t('Condensator in µF') + '">' + CAPS.map((c) => '<button type="button" data-cap="' + c + '" aria-pressed="' + (c === 22) + '">' + num(c, c % 1 ? 1 : 0) + '</button>').join('') + '</div>' +
      '<p class="note">' + t('Kies de condensator in microfarad (µF).') + '</p><span data-svg></span><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const r = root.querySelector<HTMLInputElement>('[data-rk]')!;
      let cap = 22;
      const show = () => {
        const rk = +r.value, h = halfTime(rk, cap), T = 2, x = (s: number) => 30 + (s / T) * 180, y = (v: number) => 110 - v * 18;
        root.querySelector('[data-show="rk"]')!.textContent = String(rk);
        root.querySelectorAll<HTMLElement>('[data-cap]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.cap! === cap)));
        const pts = Array.from({ length: 61 }, (_, i) => { const s = (i / 60) * T; return x(s).toFixed(1) + ' ' + y(charge(s, rk, cap)).toFixed(1); }).join('L');
        const hx = x(Math.min(h, T));
        root.querySelector('[data-svg]')!.innerHTML = '<svg class="vak-rc" viewBox="0 0 220 130" aria-hidden="true"><path d="M30 20V110H212" class="vak-wire thin"/>' +
          '<path d="M30 ' + y(2.5) + 'H212" class="vak-half"/><path d="M' + x(0.45) + ' 20H' + x(0.55) + 'V110H' + x(0.45) + 'Z" class="vak-goal"/>' +
          '<path d="M' + pts + '" class="vak-curve"/>' + (h <= T ? '<circle cx="' + hx + '" cy="' + y(2.5) + '" r="4" class="vak-dot"/>' : '') +
          '<text x="4" y="24">5 V</text><text x="4" y="' + (y(2.5) + 4) + '">' + num(2.5, 1) + '</text><text x="30" y="124">0 s</text><text x="' + x(1) + '" y="124" text-anchor="middle">1 s</text><text x="212" y="124" text-anchor="end">2 s</text></svg>';
        const ok = rcOk(rk, cap);
        root.querySelector('[data-out]')!.innerHTML = t('Tijdconstante: ') + num(rk) + ' kΩ × ' + num(cap, cap % 1 ? 1 : 0) + ' µF = <b>' + num(tau(rk, cap), 2) + ' s</b><br>' +
          t('Half vol na 0,69 × ') + num(tau(rk, cap), 2) + ' = <b>' + num(h, 2) + ' s</b><br>' +
          (ok ? t('Gelukt: de chip ziet na ongeveer een halve seconde een 1.') : h < 0.45 ? t('Te snel: kies een grotere stroomrem of condensator.') : t('Te langzaam: kies een kleinere stroomrem of condensator.'));
        if (ok) done();
      };
      r.oninput = show;
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-cap]'); if (b) { cap = +b.dataset.cap!; show(); } };
      show();
    },
  },
  toestand: {
    html: () => '<div class="row diep-switches"><button type="button" class="btn" data-knock="1">' + t('Klop 1') + '</button><button type="button" class="btn" data-knock="0">' + t('Klop 0') + '</button><button type="button" class="btn ghost" data-reset>' + t('Opnieuw') + '</button></div>' +
      '<span data-svg></span><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const names = [t('niets goed'), t('1 goed'), t('1 0 goed'), t('open')];
      let state = 0, wrong = false, last = '', finished = false;
      const show = (focus?: string) => {
        const pos = [[34, 50], [92, 50], [150, 50], [204, 50]];
        root.querySelector('[data-svg]')!.innerHTML = '<svg class="vak-fsm" viewBox="0 0 240 100" aria-hidden="true"><defs><marker id="vak-pijl" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#6b7580"/></marker></defs>' +
          '<path d="M52 50H72M110 50H130M168 50H184" class="vak-arrow"/><path d="M140 66Q92 96 42 68" class="vak-arrow back"/>' +
          pos.map(([x, yy], i) => '<circle cx="' + x + '" cy="' + yy + '" r="18" class="vak-state' + (i === state ? ' on' : '') + (i === 3 ? ' end' : '') + '"/><text x="' + x + '" y="' + (yy + 5) + '" text-anchor="middle">' + i + '</text>').join('') +
          '<text x="62" y="42" text-anchor="middle">1</text><text x="120" y="42" text-anchor="middle">0</text><text x="176" y="42" text-anchor="middle">1</text><text x="92" y="96" text-anchor="middle">0</text></svg>';
        root.querySelector('[data-out]')!.innerHTML = t('Toestand: ') + '<b>' + state + ' · ' + names[state] + '</b>' + (last ? '<br>' + last : '') +
          (state === 3 ? '<br>' + (wrong ? t('Gelukt: het slot is open, ook na een fout klopje.') : t('Open. Probeer het nog eens met een fout klopje onderweg.')) : '');
        if (focus) root.querySelector<HTMLElement>(focus)?.focus();
        if (state === 3 && wrong && !finished) { finished = true; done(); }
      };
      root.onclick = (e) => {
        const el = e.target as HTMLElement;
        if (el.closest('[data-reset]')) { state = 0; last = ''; show('[data-reset]'); return; }
        const b = el.closest<HTMLElement>('[data-knock]');
        if (!b) return;
        const bit = +b.dataset.knock!, from = state === 3 ? 0 : state, to = lockStep(from, bit);
        if (to !== from + 1) wrong = true;
        last = t('Regel uit de tabel: ') + from + ' + ' + bit + ' → ' + to;
        state = to;
        show('[data-knock="' + bit + '"]');
      };
      show();
    },
  },
  spoor: {
    html: () => '<div class="pace-toggle vak-caps vak-wid" role="group" aria-label="' + t('Breedte in mm') + '">' + WIDTHS.map((v) => '<button type="button" data-wid="' + v + '" aria-pressed="' + (v === 0.3) + '">' + num(v, v < 1 ? 2 : 0).replace(/0$/, '') + '</button>').join('') + '</div>' +
      '<p class="note">' + t('Kies de breedte van het spoor in millimeter.') + '</p>' + range('len', t('Lengte in cm:'), 5, 40, 10) + '<span data-svg></span><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const len = root.querySelector<HTMLInputElement>('[data-len]')!;
      let wid = 0.3;
      const show = () => {
        const l = +len.value, r = traceOhm(wid, l), drop = r * 1, h = Math.max(3, Math.min(24, wid * 12));
        root.querySelector('[data-show="len"]')!.textContent = String(l);
        root.querySelectorAll<HTMLElement>('[data-wid]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.wid! === wid)));
        root.querySelector('[data-svg]')!.innerHTML = '<svg class="vak-rc" viewBox="0 0 300 70" aria-hidden="true"><rect x="0" y="4" width="300" height="56" rx="6" fill="#2e6b3a"/>' +
          '<rect x="14" y="' + (32 - h / 2) + '" width="' + (20 + (l / 40) * 250) + '" height="' + h + '" rx="2" fill="#d9a441"/><circle cx="14" cy="32" r="9" fill="#d9a441"/><circle cx="' + (34 + (l / 40) * 250) + '" cy="32" r="9" fill="#d9a441"/></svg>';
        const ok = traceOk(wid, l);
        root.querySelector('[data-out]')!.innerHTML = t('Weerstand: ') + '<b>' + num(r, 3) + ' Ω</b><br>' + t('Bij 1 ampère valt weg: ') + '<b>' + num(drop, 3) + ' V</b> · ' + t('warmte: ') + num(drop * 1000) + ' mW<br>' +
          (ok ? t('Gelukt: een lang spoor met weinig verlies.') : l < 20 ? t('Maak het spoor minstens 20 cm lang.') : t('Te veel verlies: maak het spoor breder.'));
        if (ok) done();
      };
      len.oninput = show;
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-wid]'); if (b) { wid = +b.dataset.wid!; show(); } };
      show();
    },
  },
  uart: {
    html: () => '<div class="vak-uart" data-bits></div><span data-svg></span><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const bits = [0, 0, 0, 0, 0, 0, 0, 0];
      const show = (focus?: number) => {
        const frame = [0, ...bits, 1], code = bitsToCode(bits), ch = code >= 32 && code < 127 ? String.fromCharCode(code) : '';
        root.querySelector('[data-bits]')!.innerHTML = '<span class="vak-fixed">' + t('start') + '<b>0</b></span>' +
          bits.map((b, i) => '<button type="button" class="btn vak-bit" data-bit="' + i + '" aria-pressed="' + (b === 1) + '" aria-label="' + t('Databit ') + (i + 1) + ', ' + t('waarde ') + 2 ** i + ': ' + b + '"><small>' + 2 ** i + '</small>' + b + '</button>').join('') +
          '<span class="vak-fixed">' + t('stop') + '<b>1</b></span>';
        const y = (b: number) => (b ? 14 : 44), x = (i: number) => 10 + i * 28;
        root.querySelector('[data-svg]')!.innerHTML = '<svg class="vak-rc" viewBox="0 0 320 56" aria-hidden="true"><path d="M0 14H10' + frame.map((b, i) => 'V' + y(b) + 'H' + x(i + 1)).join('') + 'V14H320" class="vak-curve"/></svg>';
        root.querySelector('[data-out]')!.innerHTML = t('Getal: ') + bits.map((b, i) => (b ? 2 ** i : 0)).filter(Boolean).join(' + ') + (bits.some(Boolean) ? ' = ' : '') + '<b>' + code + '</b>' +
          (ch ? ' · ' + t('letter: ') + '<b>' + ch + '</b>' : '') + '<br>' + t('Bij 9600 bits per seconde: ') + num(uartBytes(9600)) + t(' letters per seconde') +
          (ch === UART_GOAL ? '<br>' + t('Gelukt: de ontvanger leest een S.') : '');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-bit="' + focus + '"]')?.focus();
        if (ch === UART_GOAL) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-bit]'); if (b) { const i = +b.dataset.bit!; bits[i] ^= 1; show(i); } };
      show();
    },
  },
};

const VAK_SET: KijkSet = {
  lessons: VAK_LESSONS, chapter: VAK_CHAPTER, home: '#pad-computer', widgets: WIDGETS,
  cover: () => '',
  related: (lesson) => {
    const links: Record<string, { href: string; title: readonly [string, string] }> = {
      'vak-spanning-aan-het-eind': { href: '#theorie-stroom-en-spanning', title: ['Stroom en spanning', 'Current and voltage'] },
      'vak-lading-als-buffer': { href: '#theorie-het-emmertje', title: ['Het emmertje en de tik', 'The bucket and the tick'] },
      'vak-het-lampje-dimmen': { href: '#app-getallen-terug-naar-geluid', title: ['Getallen terug naar geluid', 'Numbers back to sound'] },
    };
    const link = links[lesson.slug];
    return link ? [{ href: link.href, title: link.title[lang === 'en' ? 1 : 0] }] : [];
  },
  end: t('Je rekent nu zelf na wat je eerder bouwde: stroom, poorten en tijd. Zo werkt een ontwerper van elektronica ook.'),
};
export const renderVakLesson = (slug: string): void => renderKijkLesson(VAK_SET, slug);
