/** Het Modellenlab: de lijst met proeven en de twee schermen van een proef, eerst voorspellen en dan kijken. De proeven zelf staan in modellenlab-proeven.ts. */
import { balk, esc, oordeelHtml } from './modellenlab-gemeen.ts';
import type { LabProject } from './modellenlab-pak.ts';
import { PROEVEN } from './modellenlab-proeven.ts';
import { answerButton, icon } from './icons.ts';
import { t } from './i18n.ts';
import { uiIcon, view } from './shared.ts';

export function renderProeven(): void {
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack"><h1>' + t('Acht korte proeven') + '</h1><p class="lead">' + t('Voorspel eerst wat er gebeurt. Daarna rekent je toestel het echt uit.') + '</p><ul class="tiles">' +
    PROEVEN.map((p) => '<li><a href="#modellenlab/proef/' + p.sleutel + '">' + uiIcon(p.icoon) + '<span><b>' + p.titel + '</b><small>' + p.vraag + '</small></span></a></li>').join('') + '</ul></section>';
}
/** open zet het model in het lab en geeft een reden terug als dat niet lukt. */
export function renderProef(sleutel: string, open: (p: LabProject) => string): void {
  const p = PROEVEN.find((x) => x.sleutel === sleutel);
  if (!p) { location.replace('#modellenlab/proeven'); return; }
  let keus = -1, uitslag = false;
  const nav = (links: string, rechts: string): string => '<div class="row ml-nav">' + links + rechts + '</div>', kop = '<a class="back" href="#modellenlab/proeven">' + t('← Acht korte proeven') + '</a><section class="stack ml-scherm"><h1 tabindex="-1">' + p.titel + '</h1><div class="ml-vak stack">';
  const teken = () => {
    if (!uitslag) {
      view.innerHTML = kop + '<p class="lead">' + p.situatie + '</p><p class="q">' + p.vraag + '</p><div class="opts">' + p.keuzes.map((k, i) => answerButton(i, k, 'data-k="' + i + '" aria-pressed="' + (i === keus) + '"', '', false)).join('') + '</div><p class="note">' + t('Gokken mag. Je krijgt er geen punten voor.') + '</p></div>' +
        nav('<a class="btn" href="#modellenlab/proeven">' + icon('back') + t('Terug') + '</a>', '<button type="button" class="btn primary" data-doe' + (keus < 0 ? ' disabled' : '') + '>' + t('Laat zien') + icon('next') + '</button>') + '</section>';
      return;
    }
    const r = p.doe();
    view.innerHTML = kop + oordeelHtml(keus === p.antwoord, (keus === p.antwoord ? t('Dat klopt.') : t('Het gaat anders.')) + ' ' + t('Jij dacht:') + ' ' + p.keuzes[keus] + '.') + '<p class="ml-kop">' + esc(r.maat) + '</p><div class="ml-kanten">' +
      r.kanten.map((k) => '<section class="card stack"><h2>' + esc(k.kop) + '</h2>' + (k.beeld ?? '') + (k.balken.length ? '<ul class="ml-balken">' + k.balken.map((b) => balk(esc(b.naam), b.deel, b.toon, b.soort)).join('') + '</ul>' : '') + '</section>').join('') + '</div><p>' + p.uitleg + '</p>' +
      '<section class="card stack"><h2>' + t('Zelf verder') + '</h2><p>' + p.daar + '</p><div class="row"><button type="button" class="btn" data-open>' + icon('wrench') + t('Open in het lab') + '</button></div><p role="status" data-say></p></section></div>' +
      nav('<button type="button" class="btn" data-weer>' + icon('back') + t('Terug') + '</button>', '<a class="btn primary" href="#modellenlab/proeven">' + icon('check') + t('Klaar') + '</a>') + '</section>';
  };
  const naarBoven = () => { teken(); view.querySelector<HTMLElement>('h1')!.focus({ preventScroll: true }); window.scrollTo(0, 0); };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.k) { keus = +b.dataset.k; teken(); view.querySelector<HTMLElement>('[data-k="' + keus + '"]')!.focus(); }
    else if (b.dataset.doe !== undefined) { uitslag = true; naarBoven(); }
    else if (b.dataset.weer !== undefined) { uitslag = false; naarBoven(); }
    else if (b.dataset.open !== undefined) view.querySelector('[data-say]')!.textContent = open(p.maak());
  };
  teken();
}
