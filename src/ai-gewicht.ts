/** De proefjes van Van gewicht naar fout (17-22). De rekenregels staan in ai-gewicht-core.ts. */
import { DAL_GEWICHTEN, DOEL_MIN, DUW, DUW_GEWICHTEN, GEWICHT_BEGIN, GEWICHT_MAX, RITTEN, RIT_KM, ernaast, goedeKant, ritFout, zegt } from './ai-gewicht-core.ts';
import { fmt, stepper } from './ai-motor.ts';
import { t } from './i18n.ts';
import { icon } from './icons.ts';
import type { Widget } from './pc.ts';

const knopVan = (e: Event): HTMLElement | null => (e.target as HTMLElement).closest<HTMLElement>('button');
const min = (n: number): string => '<b>' + fmt(n) + ' min</b>';

export const GEWICHT_WIDGETS: Record<string, Widget> = {
  gewichtDraaien: {
    html: () => '<div class="ai-knobs" data-knop></div><ul class="gw-ritten" data-ritten></ul><p data-say role="status"></p>',
    mount: (root, done) => {
      let w = GEWICHT_BEGIN;
      const draw = (focus?: string) => {
        root.querySelector('[data-knop]')!.innerHTML = '<label><span>' + t('Gewicht') + '</span>' + stepper('w', fmt(w), t('Gewicht')) + '</label>';
        root.querySelector('[data-ritten]')!.innerHTML = RITTEN.map((km) => {
          const m = zegt(km, w), raak = km === RITTEN[RITTEN.length - 1] && m === DOEL_MIN;
          return '<li' + (raak ? ' class="raak"' : '') + '><span>' + km + ' km × ' + fmt(w) + '</span><i style="width:' + (m / (RITTEN[RITTEN.length - 1] * GEWICHT_MAX)) * 100 + '%"></i>' + min(m) + '</li>';
        }).join('');
        const klaar = zegt(RITTEN[RITTEN.length - 1], w) === DOEL_MIN;
        root.querySelector('[data-say]')!.textContent = klaar ? t('Gelukt. Je draaide aan één getal, en alle drie de antwoorden veranderden mee.') : zegt(RITTEN[RITTEN.length - 1], w) > DOEL_MIN ? t('Bij 5 kilometer zegt het model nog te veel minuten.') : t('Bij 5 kilometer zegt het model nu te weinig minuten.');
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
        if (klaar) done();
      };
      root.onclick = (e) => {
        const b = knopVan(e);
        if (!b || !(b.dataset.up || b.dataset.dn)) return;
        w = Math.max(0, Math.min(GEWICHT_MAX, w + (b.dataset.up ? 1 : -1)));
        draw(b.dataset.up ? 'up="w"' : 'dn="w"');
      };
      draw();
    },
  },
  dalTekenen: {
    html: () => '<div class="gw-kies" role="group" aria-label="' + t('Gewicht') + '">' + DAL_GEWICHTEN.map((w) => '<button type="button" class="chip" data-w="' + w + '" aria-pressed="false">' + w + '</button>').join('') + '</div><div data-plot></div><p class="pc-big" data-uit role="status"></p><p data-say></p>',
    mount: (root, done) => {
      const gezien = new Set<number>();
      let nu = 0;
      const X = (w: number): number => 34 + (w - 1) * 31, Y = (f: number): number => 140 - f * 3.3;
      const draw = () => {
        const punten = DAL_GEWICHTEN.filter((w) => gezien.has(w)), alles = punten.length === DAL_GEWICHTEN.length;
        let d = '';
        if (alles) for (let w = 1; w <= 7.001; w += 0.1) d += (d ? 'L' : 'M') + X(w).toFixed(1) + ' ' + Y(ritFout(w)).toFixed(1);
        root.querySelector('[data-plot]')!.innerHTML = '<svg class="ai-plot" viewBox="0 0 240 168" aria-hidden="true" focusable="false"><path d="M16 146H232M16 146V8" class="axis"/>' +
          '<text x="128" y="16" class="lbl">' + t('hoogte = fout') + '</text><text x="128" y="167" class="lbl">' + t('gewicht') + '</text>' + (d ? '<path d="' + d + '" class="curve"/>' : '') +
          DAL_GEWICHTEN.map((w) => '<text x="' + X(w) + '" y="156" class="lbl">' + w + '</text>').join('') +
          punten.map((w) => '<circle cx="' + X(w) + '" cy="' + Y(ritFout(w)) + '" r="' + (w === nu ? 7 : 5) + '" class="' + (w === nu ? 'ball' : 'pt') + '"/>').join('') + '</svg>';
        root.querySelectorAll<HTMLElement>('[data-w]').forEach((b) => { b.setAttribute('aria-pressed', String(+b.dataset.w! === nu)); b.classList.toggle('on', +b.dataset.w! === nu); });
        root.querySelector('[data-uit]')!.innerHTML = nu ? t('Model zegt: ') + min(zegt(RIT_KM, nu)) + ' · ' + t('ernaast: ') + '<b>' + ernaast(nu) + '</b> · ' + t('fout: ') + '<b>' + ernaast(nu) + ' × ' + ernaast(nu) + ' = ' + ritFout(nu) + '</b>' : t('Kies een gewicht.');
        root.querySelector('[data-say]')!.textContent = alles ? t('Dit is het dal. De bodem ligt bij gewicht 4: daar klopt het model precies.') : gezien.size + t(' van 7 gewichten geprobeerd.');
        if (alles) done();
      };
      root.onclick = (e) => { const b = knopVan(e); if (!b?.dataset.w) return; nu = +b.dataset.w; gezien.add(nu); draw(); };
      draw();
    },
  },
  duwtje: {
    html: () => '<p class="vh-kicker" data-tel></p><p class="pc-big" data-nu></p><p class="pc-big" data-na role="status"></p><div class="row" data-knoppen></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let k = 0, geduwd = false, goed = false;
      const say = root.querySelector<HTMLElement>('[data-say]')!;
      const regel = (w: number): string => t('Gewicht ') + '<b>' + fmt(w) + '</b> · ' + t('ernaast: ') + '<b>' + fmt(ernaast(w)) + '</b> · ' + t('fout: ') + '<b>' + fmt(ritFout(w)) + '</b>';
      const draw = () => {
        const w = DUW_GEWICHTEN[k], klaar = goed && k === DUW_GEWICHTEN.length - 1;
        root.querySelector('[data-tel]')!.textContent = k + 1 + t(' van ') + DUW_GEWICHTEN.length;
        root.querySelector('[data-nu]')!.innerHTML = regel(w);
        root.querySelector('[data-na]')!.innerHTML = geduwd ? regel(w + DUW) : '';
        root.querySelector('[data-knoppen]')!.innerHTML = klaar ? '' : goed ? '<button type="button" class="btn" data-volgende>' + icon('next') + t('Volgend gewicht') + '</button>'
          : geduwd ? '<button type="button" class="btn" data-kant="-1">' + icon('minus') + t('Maak kleiner') + '</button><button type="button" class="btn" data-kant="1">' + icon('plus') + t('Maak groter') + '</button>'
            : '<button type="button" class="btn" data-duw>' + icon('next') + t('Geef een duwtje') + '</button>';
        if (klaar) done();
      };
      root.onclick = (e) => {
        const b = knopVan(e);
        if (!b) return;
        const kant = goedeKant(DUW_GEWICHTEN[k]);
        if ('duw' in b.dataset) { geduwd = true; say.textContent = t('Vergelijk de twee fouten. Welke kant moet het gewicht op?'); }
        else if (b.dataset.kant) {
          goed = +b.dataset.kant === kant;
          say.textContent = !goed ? t('Nog niet. Kijk of de fout door het duwtje groter of kleiner werd.') : kant < 0 ? t('Goed. Door het duwtje omhoog steeg de fout, dus het gewicht moet kleiner.') : t('Goed. Door het duwtje omhoog daalde de fout, dus het gewicht moet groter.');
        } else if ('volgende' in b.dataset) { k++; geduwd = goed = false; say.textContent = ''; }
        else return;
        draw();
        root.querySelector<HTMLElement>('[data-knoppen] button')?.focus();
      };
      draw();
    },
  },
};
