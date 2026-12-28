import { VOEDING_PROEVEN, uitkomstVoeding, type ProefNaam } from './content/voeding-lessen.ts';
import type { Words } from './content/pc-lessen.ts';
import { lang } from './i18n.ts';
import type { Widget } from './pc.ts';

const w = (words: Words): string => words[lang === 'en' ? 1 : 0];
export const VOEDING_WIDGETS: Record<string, Widget> = Object.fromEntries(
  Object.entries(VOEDING_PROEVEN).map(([key, proef]): [string, Widget] => [key, {
    html: () => '<div class="row" role="group" aria-label="' + w(proef.title) + '">' +
      proef.standen.map((stand, i) => '<button type="button" class="btn ghost" data-noicon aria-pressed="false" data-stand="' + i + '">' + w(stand.label) + '</button>').join('') +
      '</div><div data-chart aria-hidden="true"></div><p data-result role="status"></p>',
    mount: (root, done) => {
      const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-stand]'));
      const chart = root.querySelector('[data-chart]')!;
      const result = root.querySelector('[data-result]')!;
      let complete = false;
      buttons.forEach((button, i) => {
        button.onclick = () => {
          const { power, gelukt, result: uitkomst } = uitkomstVoeding(key as ProefNaam, proef.standen[i].value);
          buttons.forEach((b, ix) => b.setAttribute('aria-pressed', String(ix === i)));
          // Vier tijdvakken bij PWM, verder een meter voor het budget/de resterende spanning.
          const inner = key === 'ledPuls'
            ? Array.from({length: 4}, (_, k) => '<rect x="' + (11 + k * 72) + '" y="13" width="62" height="22" rx="4" class="' + (k * 25 < power ? 'mijn' : 'doel') + '"/>').join('')
            : '<rect x="11" y="13" width="278" height="22" rx="4" class="doel"/><rect x="11" y="13" width="' + (278 * power / 100) + '" height="22" rx="4" class="mijn"/>';
          chart.innerHTML = '<svg class="app-scope energie-meter" viewBox="0 0 300 48">' + inner + '</svg>';
          result.textContent = w(uitkomst);
          if (gelukt && !complete) { complete = true; done(); }
        };
      });
    },
  }]),
);
