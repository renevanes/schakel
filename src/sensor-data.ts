/**
 * Metingen bewaren en lezen: het proefje bij de kijkles Een grafiek lezen. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten en de metingen staan in content/sensor-data-lessen.ts.
 */
import { DAG, SDATA_CHAPTER, SDATA_LESSONS, UITSCHIETER, average } from './content/sensor-data-lessen';
import { DB_RIJEN, DB_ZOEKEN, TEKEN_VOORBEELDEN, VALKUIL_ZINNEN } from './content/data-lessen';
import { twoWayWidget } from './kijk-widgets';
import { icon } from './icons';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import './sensor-data.css';

const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: 1 });

/** Een dag temperatuur als grafiek. Drie knoppen: het gemiddelde erbij, de uitschieter weg, en de as vanaf 0 of ingezoomd. */
const dag: Widget = {
  html: () => '<svg class="sd-graph" viewBox="0 0 300 170" role="img" aria-label="' + t('Grafiek van de temperatuur op één dag') + '" data-graph></svg><p class="pc-big" data-avg aria-live="polite"></p>' +
    '<div class="row sd-buttons"><button type="button" class="btn" aria-pressed="false" data-t="avg">' + icon('scales') + t('Toon het gemiddelde') + '</button><button type="button" class="btn" aria-pressed="false" data-t="out">' + icon('eraser') + t('Laat uitschieter weg') + '</button><button type="button" class="btn" aria-pressed="false" data-t="zero">' + icon('zoomout') + t('As vanaf 0') + '</button></div><p data-say role="status"></p>',
  mount: (root, done) => {
    const on = { avg: false, out: false, zero: false }, tried = new Set<string>();
    const draw = () => {
      const pts = DAG.map((v, i) => [i, v] as const).filter(([i]) => !(on.out && i === UITSCHIETER)), vals = pts.map(([, v]) => v), mean = average(vals);
      const lo = on.zero ? 0 : Math.min(...vals) - 1, hi = Math.max(...vals) + 1;
      const x = (i: number) => 40 + (i * 248) / (DAG.length - 1), y = (v: number) => 140 - ((v - lo) / (hi - lo)) * 124;
      const ticks = [lo, Math.round((lo + hi) / 2), hi];
      root.querySelector('[data-graph]')!.innerHTML = '<path class="sd-axis" d="M38 14V142H292"/>' + ticks.map((v) => '<text class="sd-label" x="32" y="' + (y(v) + 4).toFixed(1) + '">' + Math.round(v) + '°</text>').join('') +
        [0, 3, 6, 9].map((i) => '<text class="sd-label mid" x="' + x(i).toFixed(1) + '" y="160">' + i * 2 + t(' uur') + '</text>').join('') +
        (on.avg ? '<path class="sd-mean" d="M38 ' + y(mean).toFixed(1) + 'H292"/>' : '') +
        '<polyline class="sd-line" points="' + pts.map(([i, v]) => x(i).toFixed(1) + ',' + y(v).toFixed(1)).join(' ') + '"/>' +
        pts.map(([i, v]) => '<circle class="sd-dot' + (i === UITSCHIETER ? ' out' : '') + '" r="' + (i === UITSCHIETER ? 5 : 3.5) + '" cx="' + x(i).toFixed(1) + '" cy="' + y(v).toFixed(1) + '"/>').join('');
      root.querySelector('[data-avg]')!.textContent = on.avg ? t('Gemiddeld ') + num(mean) + t(' graden, van ') + vals.length + t(' metingen') : t('Laagste ') + Math.min(...vals) + t(' graden, hoogste ') + Math.max(...vals) + t(' graden');
      root.querySelectorAll<HTMLElement>('[data-t]').forEach((b) => b.setAttribute('aria-pressed', String(on[b.dataset.t as keyof typeof on])));
    };
    const said: Record<keyof typeof on, () => string> = {
      avg: () => on.avg ? t('De stippellijn is het gemiddelde. Een deel van de metingen ligt erboven, een deel eronder.') : t('Het gemiddelde is weg. De lijn zelf laat zien wanneer het warm of koud was.'),
      out: () => on.out ? t('Zonder de meting van 34 graden zakt het gemiddelde. Weglaten mag alleen als je zeker weet dat het een meetfout was, en je zegt dat je het deed.') : t('De uitschieter is terug: om 12 uur scheen de zon op de sensor.'),
      zero: () => on.zero ? t('Vanaf 0 gemeten lijkt het verschil tussen nacht en middag veel kleiner. Het zijn dezelfde metingen.') : t('Ingezoomd lijken kleine verschillen groot. Kijk altijd naar de getallen bij de as.'),
    };
    root.querySelector<HTMLElement>('.sd-buttons')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-t]');
      if (!b) return;
      const k = b.dataset.t as keyof typeof on;
      on[k] = !on[k]; tried.add(k); draw();
      root.querySelector('[data-say]')!.textContent = said[k]();
      if (tried.size === 3) done();
    };
    draw();
  },
};

/** Database-index: vergelijk zoeken door één miljoen rijen zonder en met register. */
const dataIndex: Widget = {
  html: () => '<div class="row" data-db-list>' + DB_ZOEKEN.map((z, i) => '<button type="button" class="chip" data-db="' + i + '" aria-pressed="false">' + w(z.naam) + '</button>').join('') + '</div>' +
    '<div class="card stack" data-db-out aria-live="polite"><p class="note">' + t('Kies een zoekopdracht hierboven.') + '</p></div><p data-say role="status"></p>',
  mount: (root, done) => {
    const seen = new Set<number>();
    root.querySelector<HTMLElement>('[data-db-list]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-db]');
      if (!b) return;
      const i = +b.dataset.db!, z = DB_ZOEKEN[i];
      seen.add(i);
      root.querySelectorAll<HTMLElement>('[data-db]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.db! === i)));
      const factor = Math.round(z.rij / z.metIndex);
      root.querySelector('[data-db-out]')!.innerHTML = '<p><b>' + w(z.naam) + '</b> (' + num(DB_RIJEN) + ' ' + t('rijen') + ')</p>' +
        '<p>' + t('Zonder register: ') + '<b>' + num(z.rij) + ' ' + t('stappen') + '</b></p>' +
        '<p>' + t('Met register (index): ') + '<b>' + z.metIndex + ' ' + t('stappen') + '</b> · ' + num(factor) + t(' keer sneller') + '</p>';
      root.querySelector('[data-say]')!.textContent = seen.size === DB_ZOEKEN.length
        ? t('Alle drie vergeleken: met een geordend register slaat de database bijna alles over.')
        : t('Bekeken: ') + seen.size + t(' van ') + DB_ZOEKEN.length + '.';
      if (seen.size === DB_ZOEKEN.length) done();
    };
  },
};

/** Valkuilen met cijfers: oorzaak of samenhang/misleiding. */
const dataValkuil: Widget = twoWayWidget(
  VALKUIL_ZINNEN.map((x) => ({ what: x.what, yes: x.oorzaak })),
  ['check', () => t('Echte oorzaak')],
  ['x', () => t('Valkuil')],
  () => t('Alles goed. Je onderscheidt oorzaak van samenhang en een scheef gemiddelde.'),
);

/** Unicode en UTF-8: bekijk het nummer en het aantal bytes per teken. */
const dataTekens: Widget = {
  html: () => '<div class="row" data-char-list>' + TEKEN_VOORBEELDEN.map((c, i) => '<button type="button" class="chip" data-ch="' + i + '" aria-pressed="false">' + (c.teken === '[smile]' ? icon('star') + t('Emoji') : c.teken) + '</button>').join('') + '</div>' +
    '<div class="card stack" data-char-out aria-live="polite"><p class="note">' + t('Tik op een teken hierboven.') + '</p></div><p data-say role="status"></p>',
  mount: (root, done) => {
    const seen = new Set<number>();
    root.querySelector<HTMLElement>('[data-char-list]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-ch]');
      if (!b) return;
      const i = +b.dataset.ch!, c = TEKEN_VOORBEELDEN[i];
      seen.add(i);
      root.querySelectorAll<HTMLElement>('[data-ch]').forEach((x) => x.setAttribute('aria-pressed', String(+x.dataset.ch! === i)));
      root.querySelector('[data-char-out]')!.innerHTML = '<p><b>' + w(c.naam) + '</b> · <code>' + c.code + '</code></p>' +
        '<p class="pc-big">' + c.bytes + ' ' + (c.bytes === 1 ? t('byte in UTF-8') : t('bytes in UTF-8')) + '</p><p>' + w(c.uitleg) + '</p>';
      root.querySelector('[data-say]')!.textContent = seen.size === TEKEN_VOORBEELDEN.length
        ? t('Alle vijf bekeken: gewone letters kosten 1 byte en elk teken ter wereld heeft zijn eigen nummer.')
        : t('Bekeken: ') + seen.size + t(' van ') + TEKEN_VOORBEELDEN.length + '.';
      if (seen.size === TEKEN_VOORBEELDEN.length) done();
    };
  },
};

const SDATA_SET: KijkSet = {
  lessons: SDATA_LESSONS, chapter: SDATA_CHAPTER, home: '#pad-sensoren',
  widgets: { 'data-dag': dag, 'data-index': dataIndex, 'data-valkuil': dataValkuil, 'data-tekens': dataTekens },
  cover: () => '',
  end: t('Je weet nu hoe je gegevens leest, ordent en bewaart: van grafiek en tabel tot databank en Unicode.'),
};
export const renderSensorDataLesson = (slug: string): void => renderKijkLesson(SDATA_SET, slug);
