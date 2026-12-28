/**
 * Proefjes van de extra route Van computer tot software: één rij getallen op drie manieren lezen,
 * een muur om elke app in het geheugen, en hoeveel beeldjes per seconde een spel haalt.
 * De rekenregels staan in ai-software-core.ts, de teksten in content/software-route-lessen.ts.
 */
import { APP_RANGES, BAD_WRITE, FILE_BYTES, MEMORY_SIZE, READINGS, TARGET_FPS, TRIANGLE_STEPS, asPixels, asSound, asText, fps, gameGoal, msPerFrame, ownerOf, writeAs, type App, type Drawer, type Reading } from './ai-software-core.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';
import type { Widget } from './pc.ts';

const num = (n: number, digits = 0): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: digits });
const count = (n: number): string => n >= 1e6 ? num(n / 1e6, 1) + t(' miljoen') : num(n / 1e3) + t(' duizend');
const APP_NAMES = (): Record<App, string> => ({ muziek: t('Muziek'), browser: t('Browser'), spel: t('Spel') });

export const SOFTWARE_WIDGETS: Record<string, Widget> = {
  bestand: {
    html: () => '<ol class="sw-bytes" data-bytes aria-label="' + t('Zes getallen uit een bestand') + '">' + FILE_BYTES.map((b) => '<li>' + b + '</li>').join('') + '</ol>' +
      '<div class="row sw-pick" role="group" aria-label="' + t('Kies de afspraak') + '">' +
      ([['tekst', 'book', t('Tekst')], ['plaatje', 'eye', t('Plaatje')], ['geluid', 'speak', t('Geluid')]] as [Reading, string, string][]).map(([k, ic, label]) => '<button type="button" class="chip" data-read="' + k + '" aria-pressed="false">' + icon(ic) + label + '</button>').join('') +
      '</div><div class="sw-out" data-out></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const seen = new Set<Reading>();
      const show = (k: Reading) => {
        seen.add(k);
        root.querySelectorAll<HTMLElement>('[data-read]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.read === k)));
        const out = root.querySelector('[data-out]')!;
        if (k === 'tekst') out.innerHTML = '<p class="pc-big sw-word">' + [...asText(FILE_BYTES)].map((c, i) => '<span><b>' + c + '</b><small>' + FILE_BYTES[i] + '</small></span>').join('') + '</p>';
        else if (k === 'plaatje') out.innerHTML = '<div class="sw-pixels">' + asPixels(FILE_BYTES).map(([r, g, b]) => '<span><i style="background:rgb(' + r + ',' + g + ',' + b + ')"></i><small>' + t('rood') + ' ' + r + ' · ' + t('groen') + ' ' + g + ' · ' + t('blauw') + ' ' + b + '</small></span>').join('') + '</div>';
        else {
          const s = asSound(FILE_BYTES), x = (i: number) => 10 + i * 36;
          out.innerHTML = '<svg class="sw-wave" viewBox="0 0 220 110" role="img" aria-label="' + t('Zes metingen van een luidspreker') + '"><path d="M0 55h220" class="mid"/>' +
            s.map((v, i) => '<path d="M' + (x(i) + 8) + ' 55V' + (55 - v * 0.4) + '" class="bar"/>').join('') + '<path d="M' + s.map((v, i) => (x(i) + 8) + ' ' + (55 - v * 0.4)).join('L') + '" class="line"/></svg>';
        }
        const say = { tekst: t('Als tekst is elk getal een letter.'), plaatje: t('Als plaatje zijn elke drie getallen één puntje: rood, groen en blauw.'), geluid: t('Als geluid is elk getal hoe ver de luidspreker uitslaat. 128 is stil.') }[k];
        root.querySelector('[data-say]')!.textContent = say + ' ' + (seen.size === READINGS.length ? t('Alle drie gelezen: dezelfde getallen, drie betekenissen.') : seen.size + t(' van 3 afspraken geprobeerd.'));
        if (seen.size === READINGS.length) done();
      };
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-read]'); if (b) show(b.dataset.read as Reading); };
    },
  },

  geheugen: {
    html: () => '<ol class="sw-mem" data-mem aria-label="' + t('Zestien plekken geheugen') + '"></ol>' +
      '<label class="sw-wall"><input type="checkbox" data-wall checked><span>' + t('Muur om elke app (geheugenbescherming)') + '</span></label>' +
      '<div class="row"><button type="button" class="btn primary" data-write>' + icon('pencil') + t('Spel schrijft fout') + '</button><button type="button" class="btn" data-reset>' + icon('undo') + t('Begin opnieuw') + '</button></div>' +
      '<ul class="sw-apps" data-apps></ul><p data-say role="status"></p>',
    mount: (root, done) => {
      const wall = root.querySelector<HTMLInputElement>('[data-wall]')!;
      let result: ReturnType<typeof writeAs> | undefined;
      const draw = () => {
        const names = APP_NAMES();
        root.querySelector('[data-mem]')!.innerHTML = Array.from({ length: MEMORY_SIZE }, (_, i) => {
          const a = ownerOf(i)!, hit = result && i === BAD_WRITE;
          return '<li class="m-' + a + (hit ? (result!.broken ? ' hit' : ' blocked') : '') + '"><small>' + i + '</small>' + (hit ? (result!.broken ? '✗' : icon('lock')) : '') + '</li>';
        }).join('');
        root.querySelector('[data-apps]')!.innerHTML = (Object.keys(APP_RANGES) as App[]).map((a) => {
          const [from, to] = APP_RANGES[a], up = !result || result.running.includes(a);
          return '<li class="' + (up ? 'ok' : 'bad') + '"><i class="m-' + a + '"></i><b>' + names[a] + '</b> <small>' + t('plek ') + from + '–' + to + '</small> · ' + (up ? t('loopt') : result!.broken === a ? t('kapot') : t('gestopt')) + '</li>';
        }).join('');
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if ('write' in b.dataset) {
          result = writeAs('spel', BAD_WRITE, wall.checked);
          root.querySelector('[data-say]')!.textContent = result.broken
            ? t('Zonder muur schreef het spel in het stuk van de muziek. Nu stopt de muziek, en het spel merkt er niets van.')
            : t('De processor zag dat plek 2 niet bij het spel hoort. Alleen het spel is gestopt; de muziek en de browser lopen door.');
          draw();
          if (!result.broken) done();
        } else if ('reset' in b.dataset) { result = undefined; root.querySelector('[data-say]')!.textContent = ''; draw(); }
      };
      wall.onchange = () => { result = undefined; root.querySelector('[data-say]')!.textContent = ''; draw(); };
      draw();
    },
  },

  spel: {
    html: () => '<label class="field pc-range"><span>' + t('Driehoekjes in beeld') + ': <b data-n></b></span><input type="range" min="0" max="' + (TRIANGLE_STEPS.length - 1) + '" step="1" value="2" data-tri></label>' +
      '<div class="row sw-pick" role="group" aria-label="' + t('Wie tekent') + '"><button type="button" class="chip" data-who="processor" aria-pressed="true">' + icon('chip') + t('Processor') + '</button><button type="button" class="chip" data-who="videokaart" aria-pressed="false">' + icon('screen') + t('Videokaart') + '</button></div>' +
      '<div class="sw-game"><svg viewBox="0 0 160 100" data-mesh aria-hidden="true"></svg><div class="sw-budget"><span data-bar></span></div><small class="note">' + t('Een volle balk is 17 milliseconde: de grens voor 60 beeldjes per seconde.') + '</small></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-tri]')!;
      let who: Drawer = 'processor';
      const show = () => {
        const tri = TRIANGLE_STEPS[+input.value], f = fps(tri, who), ms = msPerFrame(tri, who), n = 2 + +input.value * 2;
        root.querySelector('[data-n]')!.textContent = count(tri);
        root.querySelectorAll<HTMLElement>('[data-who]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.who === who)));
        const cw = 140 / n, ch = 80 / n;
        let mesh = '';
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
          const x = 10 + c * cw, y = 10 + r * ch;
          mesh += '<path d="M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h' + cw.toFixed(1) + 'v' + ch.toFixed(1) + 'zM' + x.toFixed(1) + ' ' + y.toFixed(1) + 'v' + ch.toFixed(1) + 'h' + cw.toFixed(1) + 'z"/>';
        }
        root.querySelector('[data-mesh]')!.innerHTML = '<g class="' + (f >= TARGET_FPS ? 'ok' : 'bad') + '">' + mesh + '</g>';
        const bar = root.querySelector<HTMLElement>('[data-bar]')!;
        bar.style.width = Math.min(100, (ms / (1000 / TARGET_FPS)) * 100) + '%';
        bar.className = f >= TARGET_FPS ? 'ok' : 'bad';
        const good = gameGoal(tri, who);
        root.querySelector('[data-say]')!.innerHTML = t('Eén beeld kost ') + '<b>' + num(ms, 1) + t(' milliseconde') + '</b>: ' + '<b>' + f + t(' beeldjes per seconde') + '</b>. ' +
          (good ? t('Gelukt: vloeiend beeld met veel detail. Dit lukt alleen met de videokaart.') : f >= TARGET_FPS ? t('Vloeiend. Kun je meer driehoekjes tekenen?') : t('Minder dan 60 per seconde: het beeld hapert.'));
        if (good) done();
      };
      input.oninput = show;
      root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-who]'); if (b) { who = b.dataset.who as Drawer; show(); } };
      show();
    },
  },
};
