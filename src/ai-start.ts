/** Eerste AI-proefje: echt voorspellen met de dichtstbijzijnde tekening. Toetskaarten blijven apart. */
import { answerButton, icon } from './icons.ts';
import { t } from './i18n.ts';
import type { Widget } from './pc.ts';

type Digit = 0 | 1;
interface Drawing { digit: Digit; pixels: string }
const d = (digit: Digit, ...rows: string[]): Drawing => ({ digit, pixels: rows.join('') });
export const START_TRAIN = [
  d(0, '11100', '10100', '10100', '10100', '11100'),
  d(1, '00010', '00010', '00010', '00010', '00010'),
  d(0, '00111', '00101', '00101', '00101', '00111'),
  d(1, '00100', '00100', '00100', '00100', '00100'),
];
export const START_TEST = [
  d(1, '00100', '01100', '00100', '00100', '00100'),
  d(0, '00011', '00101', '00101', '00101', '00111'),
];

export const startDistance = (a: Drawing, b: Drawing): number => [...a.pixels].reduce((n, bit, i) => n + (bit === b.pixels[i] ? 0 : 1), 0);
export function startGuess(drawing: Drawing, examples: Drawing[]): Drawing | undefined {
  return examples.reduce<Drawing | undefined>((best, sample) => !best || startDistance(drawing, sample) < startDistance(drawing, best) ? sample : best, undefined);
}

const svg = ({ pixels }: Drawing, label: string) => '<svg class="ai-start-digit" viewBox="0 0 50 50" role="img" aria-label="' + label + '">' +
  [...pixels].map((bit, i) => '<rect x="' + ((i % 5) * 10 + 1) + '" y="' + (Math.floor(i / 5) * 10 + 1) + '" width="8" height="8" rx="1" class="' + (bit === '1' ? 'on' : 'off') + '"/>').join('') + '</svg>';
const button = (action: string, label: string, ico: string) => '<button type="button" class="btn primary" data-cijfer="' + action + '">' + icon(ico) + label + '</button>';

export const digitCard: Widget = {
  html: () => '<div class="ai-start stack" data-cijfer-card></div>',
  mount: (root, done) => {
    const card = root.querySelector<HTMLElement>('[data-cijfer-card]')!;
    let step = 0, prediction: Digit | undefined, trained: Drawing[] = [], scored = false, firstScore: number | undefined;
    const steps = [t('Voorspel'), t('Train'), t('Toets')];
    const patterns = [t('Een smalle staande streep met linksboven een kort uitsteeksel.'), t('Een smalle gesloten lus met een lichte strook in het midden.')];
    const results = () => START_TEST.map((sample) => startGuess(sample, trained)!);
    const score = () => results().filter((guess, i) => guess.digit === START_TEST[i].digit).length;

    const paper = () => '<details class="more"><summary>' + t('Doe hetzelfde op papier') + '</summary>' +
      '<p>' + t('Teken zes rasters van vijf bij vijf. Neem de vakjes hieronder over en knip de tekeningen als kaartjes uit.') + '</p>' +
      '<p>' + t('Voorspel het cijfer van de eerste toetskaart. Houd beide toetskaarten apart en schrijf de antwoorden achterop: eerste kaart 1, tweede kaart 0.') + '</p>' +
      '<p>' + t('Begin met de bovenste twee oefenkaarten. Tel voor elke toetskaart hoeveel vakjes anders zijn dan op elk oefenvoorbeeld. Kies het cijfer van het meest lijkende voorbeeld. Noteer je score. Pak ook de twee onderste oefenkaarten erbij en vergelijk opnieuw.') + '</p>' +
      '<p><b>' + t('Oefenkaarten') + '</b></p><ul class="ai-start-grids">' + START_TRAIN.map((sample) => '<li>' +
        svg(sample, t('Oefenkaart: ') + sample.digit) + '<strong>' + sample.digit + '</strong></li>').join('') + '</ul>' +
      '<p><b>' + t('Toetskaarten') + '</b></p><ul class="ai-start-grids">' + START_TEST.map((sample, i) => '<li>' +
        svg(sample, patterns[i]) + '</li>').join('') + '</ul></details>';

    const draw = (focus = false) => {
      const header = '<h3 tabindex="-1">' + (step + 1) + '/3 · ' + steps[step] + '</h3>';
      if (step === 0) {
        card.innerHTML = header + svg(START_TEST[0], patterns[0]) + '<p>' + t('Welk cijfer tekende ik hier?') + '</p><div class="opts">' +
          answerButton(0, '0', 'data-cijfer="0"', '', false) + answerButton(1, '1', 'data-cijfer="1"', '', false) + '</div>' + paper();
      } else if (step === 1) {
        const count = firstScore === undefined ? 2 : 4;
        card.innerHTML = header +
          (firstScore === undefined ? '<p>' + t('Jij koos: ') + prediction + '. ' + t('Deze twee tekeningen mét antwoord zijn om te oefenen. De twee toetskaarten blijven apart.') + '</p>' :
            '<p>' + t('Geef het model twee extra, anders getekende voorbeelden. De toetskaarten blijven ook nu buiten het trainen.') + '</p>') +
          '<ul class="ai-start-grids">' + START_TRAIN.slice(0, count).map((sample) => '<li>' + svg(sample, t('Oefenkaart: ') + sample.digit) + '<strong>' + sample.digit + '</strong></li>').join('') + '</ul>' +
          button('train', count === 2 ? t('Train met twee voorbeelden') : t('Train met vier voorbeelden'), 'play');
      } else {
        const shown = scored ? results() : [];
        card.innerHTML = header + '<p>' + (scored ? t('Het model kiest het oefenvoorbeeld met de minste andere vakjes.') : t('Deze twee tekeningen heeft het model niet gekregen bij het trainen. Hoeveel heeft het er goed?')) + '</p>' +
          '<ul class="ai-start-grids">' + START_TEST.map((sample, i) => '<li>' + svg(sample, patterns[i]) +
            (scored ? '<span>' + t('Voorspelling: ') + shown[i].digit + '<br>' + t('Antwoord: ') + sample.digit + '</span>' : '<strong>?</strong>') + '</li>').join('') + '</ul>' +
          (scored ? '<p class="say" role="status"><b>' + (trained.length === 4 ? t('Met twee voorbeelden: ') + firstScore + '/2. ' + t('Met vier voorbeelden: ') : t('Juiste antwoorden: ')) + score() + '/2.</b> ' +
            (trained.length === 4 ? t('Meer verschillende tekeningen hielpen hier. Probeer daarna weer andere toetskaarten: twee goede antwoorden zijn geen bewijs dat alle cijfers goed gaan.') : t('De twee oefenvoorbeelden waren niet gevarieerd genoeg. Probeer het met twee andere erbij.')) + '</p>' : '') +
          (!scored ? button('test', t('Toets de twee tekeningen'), 'check') : trained.length === 2 ? button('extra', t('Voeg twee oefenvoorbeelden toe'), 'plus') : '');
      }
      if (focus) card.querySelector('h3')?.focus({ preventScroll: true });
    };
    card.onclick = (event) => {
      const action = (event.target as Element).closest<HTMLButtonElement>('[data-cijfer]')?.dataset.cijfer;
      if (step === 0 && (action === '0' || action === '1')) { prediction = Number(action) as Digit; step = 1; }
      else if (step === 1 && action === 'train') { trained = START_TRAIN.slice(0, firstScore === undefined ? 2 : 4); step = 2; scored = false; }
      else if (step === 2 && action === 'test' && !scored) {
        scored = true;
        if (trained.length === 2) firstScore = score();
        else done();
      } else if (step === 2 && action === 'extra' && scored && trained.length === 2) { step = 1; }
      else return;
      draw(true);
    };
    draw();
  },
};
