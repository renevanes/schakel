/**
 * Vakroute Computer bouwen: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten staan in content/vak-lessen.ts, de rekenregels in vak-core.ts.
 */
import { VAK_CHAPTER, VAK_LESSONS } from './content/vak-lessen';
import { DIVIDER_GOAL, MAJORITY, TIMING_GATES, clockNs, divider, dividerOk, formula, gateCount, mhz, rowBits, timingOk, CLK_Q_NS, SETUP_NS, GATE_NS } from './vak-core';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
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
};

const VAK_SET: KijkSet = {
  lessons: VAK_LESSONS, chapter: VAK_CHAPTER, home: '#pad-computer', widgets: WIDGETS,
  cover: () => '',
  end: t('Je rekent nu zelf na wat je eerder bouwde: stroom, poorten en tijd. Zo werkt een ontwerper van elektronica ook.'),
};
export const renderVakLesson = (slug: string): void => renderKijkLesson(VAK_SET, slug);
