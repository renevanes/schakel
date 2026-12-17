/**
 * Metingen bewaren en lezen: het proefje bij de kijkles Een grafiek lezen. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten en de metingen staan in content/sensor-data-lessen.ts.
 */
import { DAG, SDATA_CHAPTER, SDATA_LESSONS, UITSCHIETER, average } from './content/sensor-data-lessen';
import { icon } from './icons';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import './sensor-data.css';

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

const SDATA_SET: KijkSet = {
  lessons: SDATA_LESSONS, chapter: SDATA_CHAPTER, home: '#pad-sensoren', widgets: { 'data-dag': dag },
  cover: () => '',
  end: t('Je weet nu hoe je een grafiek van metingen leest: het verloop, het gemiddelde, een uitschieter en een as die misleidt. In de volgende lessen maak je zelf zo’n grafiek.'),
};
export const renderSensorDataLesson = (slug: string): void => renderKijkLesson(SDATA_SET, slug);
