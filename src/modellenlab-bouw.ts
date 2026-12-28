/** Het Modellenlab, hoe de lagen en parameters bepaald worden: vijf korte schermen met het eigen netwerk. */
import { perLaag, telParameters } from './ai-vorm-core.ts';
import { icon } from './icons.ts';
import { t } from './i18n.ts';
import { vul } from './modellenlab-gemeen.ts';
import { view } from './shared.ts';

/** Vijf schermen over de bouw. */
export function toonBouw(terug: string, naam: string, lagen: readonly number[]): void {
  const n = telParameters(lagen), midden = lagen.slice(1, -1); let blad = 0;
  const BLADEN: [string, () => string][] = [
    [t('Het begin en het eind liggen vast'), () => '<p>' + vul(t('Dit netwerk heeft {a} ingangen, want er gaan {a} getallen in. Aan het eind staan {b} uitgangen, voor wat het moet antwoorden.'), { a: '<b>' + lagen[0] + '</b>', b: '<b>' + lagen[lagen.length - 1] + '</b>' }) + '</p><p>' + t('Dat kies je niet los: het volgt uit de vraag die je stelt en de gegevens die je hebt.') + '</p>'],
    [t('De lagen ertussen kies jij'), () => '<p>' + (midden.length ? vul(t('Nu staat er dit tussen: {m}.'), { m: '<b>' + midden.map((x) => vul(t('{n} neuronen'), { n: x })).join(', ') + '</b>' }) : t('Nu staat er niets tussen. Het netwerk kan dan alleen één rechte grens trekken.')) + '</p><p>' + t('Er bestaat geen formule voor het goede aantal. Je kiest iets, traint het netwerk, kijkt naar de toets en past je keuze aan. Makers van grote modellen doen dat ook.') + '</p>'],
    [t('Het aantal parameters volgt daaruit'), () => '<p>' + t('Elke lijn is een gewicht en elk neuron heeft een drempel, het extraatje (bias). Per laag: ingangen keer neuronen, plus de neuronen.') + '</p><table class="groei-tabel"><thead><tr><th>' + t('Laag') + '</th><th>' + t('Gewichten') + '</th><th>' + t('Drempels') + '</th></tr></thead><tbody>' +
      perLaag(lagen).map((l, i) => '<tr><td>' + (i < midden.length ? i + 1 : t('uitgang')) + '</td><td>' + lagen[i] + ' × ' + lagen[i + 1] + ' = ' + l.gewichten + '</td><td>' + l.drempels + '</td></tr>').join('') + '</tbody></table><p><b>' + vul(t('Samen {n} parameters.'), { n }) + '</b></p>'],
    [t('Trainen zet er niets bij'), () => '<p>' + vul(t('Tijdens het trainen schuiven alle {n} getallen, maar het blijven er {n}. Er komt geen neuron en geen laag bij, hoe lang je ook doorgaat.'), { n }) + '</p><p>' + t('Ook met meer voorbeelden blijft het netwerk even groot. Er komt pas iets bij als jij bij Instellingen iets anders kiest. Dan begint het trainen opnieuw.') + '</p>'],
    [t('Wanneer kies je meer neuronen?'), () => '<ul class="ml-wanneer"><li>' + t('Gaat het bij het oefenen al slecht en zakt de fout niet meer? Neem meer neuronen of een laag erbij.') + '</li><li>' + t('Gaat het oefenen goed en de toets slecht? Geef meer voorbeelden, of neem juist minder neuronen.') + '</li><li>' + t('Doen twee netwerken het even goed? Neem dan de kleinste.') + '</li></ul><h2>' + t('Verder leren') + '</h2><p><a href="#ai-vorm-wie-kiest">' + t('De bouw van een netwerk') + '</a> · <a href="#ai-maat-tijdens-trainen">' + t('De juiste grootte vinden') + '</a></p>'],
  ];
  const teken = (focus = true): void => {
    const laatste = blad === BLADEN.length - 1;
    view.innerHTML = '<a class="back" href="' + terug + '">← ' + naam + '</a><section class="stack ml-scherm"><p class="ml-teller">' + t('Lagen en parameters') + ' · ' + (blad + 1) + ' ' + t('van') + ' ' + BLADEN.length + '</p><h1 tabindex="-1">' + BLADEN[blad][0] + '</h1><div class="ml-vak stack">' + BLADEN[blad][1]() + '</div><div class="row ml-nav">' +
      (blad ? '<button type="button" class="btn" data-blad="-1">' + icon('back') + t('Terug') + '</button>' : '<a class="btn" href="' + terug + '">' + icon('back') + t('Terug') + '</a>') +
      (laatste ? '<a class="btn primary" href="' + terug + '">' + icon('check') + t('Klaar') + '</a>' : '<button type="button" class="btn primary" data-blad="1">' + t('Verder') + icon('next') + '</button>') + '</div></section>';
    if (focus) { view.querySelector<HTMLElement>('h1')!.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  };
  view.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('button'); if (b?.dataset.blad) { blad += Number(b.dataset.blad); teken(); } };
  teken(false);
}
