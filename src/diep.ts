/**
 * Nog dieper: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten en gegevens staan in content/diep-lessen.ts, de rekenregels in diep-core.ts.
 */
import { CHIP_YEARS, DIEP_CHAPTER, DIEP_LESSONS } from './content/diep-lessen';
import type { Words } from './content/pc-lessen';
import { coil, conducts, glow, isNpn, lcdDark, lcdMatches, pencilMilliamp, pencilOhm, readEeprom, readSram, relayLamp, switchPower, wiringGate, writeBit, type Cells, type Layer, type Wiring } from './diep-core';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import './diep.css';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const num = (n: number, digits = 0): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: digits });
const range = (key: string, label: string, min: number, max: number, value: number): string =>
  '<label class="field pc-range"><span>' + label + ' <b data-show="' + key + '">' + value + '</b></span><input type="range" min="' + min + '" max="' + max + '" step="1" value="' + value + '" data-' + key + '></label>';
const lamp = (on: number): string => '<span class="diep-lamp" style="--glow:' + Math.min(1, on) + '" aria-hidden="true"></span>';
const GLOW = (): Record<string, string> => ({ uit: t('Het lampje is uit.'), zwak: t('Het lampje gloeit zwak. In het donker zie je het.'), goed: t('Het lampje brandt goed.') });
const GATE = (): Record<string, string> => ({ EN: t('EN (AND)'), OF: t('OF (OR)'), NIET: t('NIET (NOT)') });

const WIDGETS: Record<string, Widget> = {
  pencil: {
    html: () => range('cm', t('Lengte van de streep in cm:'), 1, 10, 5) + range('layers', t('Zo vaak eroverheen gekleurd:'), 1, 6, 1) +
      '<div class="diep-row"><svg class="diep-paper" viewBox="0 0 220 60" aria-hidden="true"><rect x="2" y="2" width="216" height="56" rx="4"/><rect data-line x="10" y="22" height="16" rx="3"/></svg><span data-lamp></span></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const cm = root.querySelector<HTMLInputElement>('[data-cm]')!, layers = root.querySelector<HTMLInputElement>('[data-layers]')!;
      const show = () => {
        const L = +cm.value, n = +layers.value, ohm = pencilOhm(L, n), mA = pencilMilliamp(L, n);
        root.querySelector('[data-show="cm"]')!.textContent = String(L);
        root.querySelector('[data-show="layers"]')!.textContent = String(n);
        const line = root.querySelector<SVGRectElement>('[data-line]')!;
        line.setAttribute('width', String(L * 20)); line.style.opacity = String(0.25 + n * 0.12);
        root.querySelector('[data-lamp]')!.innerHTML = lamp(mA / 3);
        root.querySelector('[data-out]')!.innerHTML = t('Stroomrem: ') + '<b>' + num(ohm) + ' Ω</b> · ' + t('stroom: ') + '<b>' + num(mA, 2) + ' mA</b><br>' + GLOW()[glow(mA)];
        if (glow(mA) === 'goed') done();
      };
      cm.oninput = show; layers.oninput = show; show();
    },
  },
  clips: {
    html: () => '<div class="pace-toggle" role="group" aria-label="' + t('Hoe zitten de schakelaars?') + '"><button type="button" data-wire="serie" aria-pressed="true">' + t('Achter elkaar') + '</button><button type="button" data-wire="naast" aria-pressed="false">' + t('Naast elkaar') + '</button></div>' +
      '<div class="row diep-switches"><button type="button" class="btn" data-sw="0" aria-pressed="false"></button><button type="button" class="btn" data-sw="1" aria-pressed="false"></button></div><div class="diep-row"><span data-lamp></span><p class="pc-big" data-out role="status"></p></div>',
    mount: (root, done) => {
      let wiring: Wiring = 'serie';
      const sw = [false, false];
      const show = () => {
        root.querySelectorAll<HTMLElement>('[data-wire]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.wire === wiring)));
        root.querySelectorAll<HTMLElement>('[data-sw]').forEach((b, i) => { b.setAttribute('aria-pressed', String(sw[i])); b.textContent = (i ? 'B' : 'A') + ': ' + (sw[i] ? t('dicht') : t('open')); });
        const on = relayLamp(wiring, sw[0], sw[1]);
        root.querySelector('[data-lamp]')!.innerHTML = lamp(on ? 1 : 0);
        root.querySelector('[data-out]')!.textContent = (on ? t('Het lampje brandt.') : t('Het lampje is uit.')) + ' ' + t('Dit is ') + GATE()[wiringGate(wiring)] + '.';
        if (wiring === 'naast' && on && sw[0] !== sw[1]) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.wire) wiring = b.dataset.wire as Wiring;
        if (b.dataset.sw) sw[+b.dataset.sw] = !sw[+b.dataset.sw];
        show();
      };
      show();
    },
  },
  relay: {
    html: () => range('turns', t('Windingen:'), 20, 400, 60) + range('bat', t('AA-batterijen:'), 1, 3, 3) +
      '<div class="diep-row"><svg class="diep-coil" viewBox="0 0 220 70" aria-hidden="true"><rect x="10" y="30" width="150" height="10" rx="2" class="nail"/><g data-turns></g><path data-clip class="clip" d="M172 30h36a6 6 0 0 1 0 12h-30"/></svg></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const turns = root.querySelector<HTMLInputElement>('[data-turns]')!, bat = root.querySelector<HTMLInputElement>('[data-bat]')!;
      const show = () => {
        const n = +turns.value, b = +bat.value, c = coil(n, b);
        root.querySelector('[data-show="turns"]')!.textContent = String(n);
        root.querySelector('[data-show="bat"]')!.textContent = String(b);
        const k = Math.max(3, Math.round(n / 12));
        root.querySelector('g[data-turns]')!.innerHTML = Array.from({ length: k }, (_, i) => '<rect x="' + (14 + i * (140 / k)) + '" y="24" width="' + Math.max(2, 140 / k - 2) + '" height="22" rx="2" class="turn' + (c.hot ? ' hot' : '') + '"/>').join('');
        root.querySelector('[data-clip]')!.setAttribute('transform', c.pulls ? 'translate(-10 0)' : '');
        root.querySelector('[data-out]')!.innerHTML = t('Stroom: ') + '<b>' + num(c.amp, 2) + ' A</b> · ' + t('kracht: ') + '<b>' + num(c.pull) + '</b> ' + t('ampère-windingen') + '<br>' +
          (c.pulls ? t('De paperclip klikt naar de spijker.') : t('Te zwak: de paperclip blijft liggen.')) + ' ' + (c.hot ? t('Pas op: de draad wordt heet. Neem meer windingen.') : t('De draad blijft koel genoeg.'));
        if (c.pulls && !c.hot) done();
      };
      turns.oninput = show; bat.oninput = show; show();
    },
  },
  relaygate: {
    html: () => '<div class="pace-toggle diep-wiring" role="group" aria-label="' + t('Hoe zitten de contacten?') + '"><button type="button" data-wire="serie" aria-pressed="true">' + t('Achter elkaar') + '</button><button type="button" data-wire="naast" aria-pressed="false">' + t('Naast elkaar') + '</button><button type="button" data-wire="rust" aria-pressed="false">' + t('Rustcontact van A') + '</button></div>' +
      '<table class="diep-table"><thead><tr><th>A</th><th>B</th><th>' + t('Lampje') + '</th></tr></thead><tbody data-rows></tbody></table><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let wiring: Wiring = 'serie';
      const found = new Set<Wiring>();
      const show = () => {
        found.add(wiring);
        root.querySelectorAll<HTMLElement>('[data-wire]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.wire === wiring)));
        root.querySelector('[data-rows]')!.innerHTML = [[false, false], [true, false], [false, true], [true, true]].map(([a, b]) => '<tr><td>' + +a + '</td><td>' + +b + '</td><td>' + (relayLamp(wiring, a, b) ? t('aan') : t('uit')) + '</td></tr>').join('');
        root.querySelector('[data-out]')!.textContent = t('Dit is ') + GATE()[wiringGate(wiring)] + '. ' + t('Gevonden: ') + found.size + t(' van ') + 3 + '.';
        if (found.size === 3) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-wire]'); if (b) { wiring = b.dataset.wire as Wiring; show(); } };
      show();
    },
  },
  doping: {
    html: () => '<div class="diep-layers" data-layers></div><div class="row"><button type="button" class="btn" data-base aria-pressed="false"></button></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const layers: Layer[] = ['N', 'N', 'N'];
      let base = false;
      const NAMES = () => [t('collector'), t('basis'), t('emitter')];
      const show = () => {
        root.querySelector('[data-layers]')!.innerHTML = layers.map((l, i) => '<button type="button" class="diep-layer is-' + l.toLowerCase() + '" data-layer="' + i + '"><b>' + l + '</b><span>' + NAMES()[i] + '</span></button>').join('');
        const bb = root.querySelector<HTMLElement>('[data-base]')!;
        bb.setAttribute('aria-pressed', String(base)); bb.textContent = base ? t('Stroompje op de basis: aan') : t('Stroompje op de basis: uit');
        const flows = conducts(layers, base), npn = isNpn(layers), pnp = layers.join('') === 'PNP';
        root.querySelector('[data-out]')!.textContent = npn ? (flows ? t('NPN: de basis zet de weg open. Er loopt stroom.') : t('NPN: de P-laag houdt de stroom tegen. Geef de basis een stroompje.')) :
          pnp ? t('PNP: ook een stroomdeurtje, maar dat werkt andersom. Maak er NPN van.') : flows ? t('Dit is gewoon een draadje: de stroom loopt altijd. Je kunt niets openen of sluiten.') : t('Deze laagjes houden de stroom altijd tegen.');
        if (npn && base) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.layer) { const i = +b.dataset.layer; layers[i] = layers[i] === 'N' ? 'P' : 'N'; }
        if ('base' in b.dataset) base = !base;
        show();
      };
      show();
    },
  },
  shrink: {
    html: () => range('year', t('Jaar:'), 0, CHIP_YEARS.length - 1, 0).replace('<b data-show="year">0</b>', '<b data-show="year"></b>') + '<p class="pc-big" data-out role="status"></p><div class="diep-dots" data-dots aria-hidden="true"></div>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-year]')!;
      const show = () => {
        const c = CHIP_YEARS[+input.value];
        root.querySelector('[data-show="year"]')!.textContent = String(c.year);
        root.querySelector('[data-out]')!.innerHTML = w(c.what) + ': <b>' + num(c.count) + '</b> ' + t('stroomdeurtjes');
        /* Elk stipje is tien keer zoveel als het vorige: de schaal groeit mee. */
        root.querySelector('[data-dots]')!.innerHTML = Array.from({ length: Math.round(Math.log10(c.count)) }, () => '<i></i>').join('');
        if (c.count > 1e9) done();
      };
      input.oninput = show; show();
    },
  },
  lcd: {
    html: () => '<div class="diep-row"><div class="diep-lcd" data-grid role="group" aria-label="' + t('Puntjes van één letter') + '"></div><button type="button" class="btn" data-filter aria-pressed="true"></button></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      const grid = Array.from({ length: 8 }, () => Array<boolean>(5).fill(false));
      let top = true;
      const show = () => {
        root.querySelector('[data-grid]')!.innerHTML = grid.map((row, r) => row.map((v, k) => '<button type="button" class="diep-dot' + (lcdDark(v, top) ? ' dark' : '') + '" data-dot="' + r + ',' + k + '" aria-pressed="' + v + '" aria-label="' + t('Puntje ') + (r * 5 + k + 1) + '"></button>').join('')).join('');
        const fb = root.querySelector<HTMLElement>('[data-filter]')!;
        fb.setAttribute('aria-pressed', String(top)); fb.textContent = top ? t('Bovenste filter: erop') : t('Bovenste filter: eraf');
        const n = grid.flat().filter(Boolean).length, ok = lcdMatches(grid);
        root.querySelector('[data-out]')!.textContent = !top ? t('Zonder bovenste filter zie je niets: het kristal draait het licht wel, maar niets houdt het tegen.') :
          ok ? t('Dat is een L! Zo zet de chip achter het glas elke letter neer.') : n + t(' puntjes onder spanning, en die zijn donker.');
        if (top && ok) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.dot) { const [r, k] = b.dataset.dot.split(',').map(Number); grid[r][k] = !grid[r][k]; }
        if ('filter' in b.dataset) top = !top;
        show();
      };
      show();
    },
  },
  eeprom: {
    html: () => '<div class="row"><button type="button" class="btn" data-write="0">' + t('Schrijf 0') + '</button><button type="button" class="btn" data-write="1">' + t('Schrijf 1') + '</button><button type="button" class="btn" data-power aria-pressed="true"></button></div>' +
      '<div class="diep-cells"><div class="diep-cell" data-cell="sram"></div><div class="diep-cell" data-cell="eeprom"></div></div><p class="pc-big" data-out role="status"></p>',
    mount: (root, done) => {
      let c: Cells = { eeprom: false, sram: 1, power: true };
      let wrote0 = false, cycled = false;
      const bit = (b: 0 | 1 | null): string => (b === null ? '–' : String(b));
      const show = () => {
        const pb = root.querySelector<HTMLElement>('[data-power]')!;
        pb.setAttribute('aria-pressed', String(c.power)); pb.textContent = c.power ? t('Stroom: aan') : t('Stroom: uit');
        root.querySelectorAll<HTMLButtonElement>('[data-write]').forEach((b) => (b.disabled = !c.power));
        root.querySelector('[data-cell="sram"]')!.innerHTML = '<b>' + t('Werkgeheugen (SRAM)') + '</b><span class="diep-bit">' + bit(readSram(c)) + '</span><small>' + (c.sram === null ? t('leeg: zonder stroom vergeten') : t('vastgehouden met stroom')) + '</small>';
        root.querySelector('[data-cell="eeprom"]')!.innerHTML = '<b>EEPROM</b><span class="diep-gate' + (c.eeprom ? ' full' : '') + '" aria-hidden="true">' + (c.eeprom ? '<i></i><i></i><i></i><i></i>' : '') + '</span><span class="diep-bit">' + bit(readEeprom(c)) + '</span><small>' + (c.eeprom ? t('elektronen op de zwevende poort') : t('zwevende poort leeg')) + '</small>';
        root.querySelector('[data-out]')!.textContent = !c.power ? t('De stroom is eraf. Zet hem weer aan en lees beide vakjes.') :
          wrote0 && cycled && readEeprom(c) === 0 ? t('De EEPROM weet het nog: 0. Het werkgeheugen is het kwijt.') : t('Lees: werkgeheugen ') + bit(readSram(c)) + t(', EEPROM ') + bit(readEeprom(c)) + '.';
        if (c.power && wrote0 && cycled && readEeprom(c) === 0) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.write) { const v = +b.dataset.write as 0 | 1; c = writeBit(c, v); wrote0 = v === 0; cycled = false; }
        if ('power' in b.dataset) { c = switchPower(c); if (!c.power && wrote0) cycled = true; }
        show();
      };
      show();
    },
  },
};

const DIEP_SET: KijkSet = {
  lessons: DIEP_LESSONS, chapter: DIEP_CHAPTER, home: '#pad-computer', widgets: WIDGETS,
  cover: () => '',
  end: t('Je bent nu helemaal onderaan: van zand en potlood tot de chip, het glas en het geheugen dat blijft. Alles wat je in Schakel bouwde, rust op deze schakelaars.'),
};
export const renderDiepLesson = (slug: string): void => renderKijkLesson(DIEP_SET, slug);
