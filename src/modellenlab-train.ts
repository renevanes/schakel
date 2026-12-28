/**
 * Het Modellenlab, het scherm Trainen van alle werkbanken. Eén overzicht: links de knoppen, rechts wat er in een stap gebeurt (met een
 * eigen voorbeeld), wat het model nu kan en hoe de fout daalt. Op een breed scherm staat dat naast elkaar; op een smal scherm kies je er één.
 */
import { fmt } from './ai-motor.ts';
import { icon } from './icons.ts';
import { t } from './i18n.ts';
import { speelAf, tabs, vul } from './modellenlab-gemeen.ts';

/** De fout na een stap: bij het oefenen, en als de werkbank dat meet ook op voorbeelden die het model niet oefent. */
export type FoutPunt = [n: number, oefen: number, nieuw?: number];
/** Hoe het model er op één moment voor staat, bij steeds hetzelfde voorbeeld. De teksten zijn al veilig gemaakt. */
export interface Moment { raadt: string; klopt: string; /** De uitkomst waar het om gaat, om voor en na te vergelijken. */ uit: string; getallen: ArrayLike<number> }
export interface Trainer {
  vak: HTMLElement;
  /** Waarop het model oefent en wat apart blijft. */
  oefent: string;
  /** Zoveel stappen zet de tweede knop, met de tekst op die knop. */
  veel: number; veelNaam: string; perBeeld: number; max?: number;
  n: () => number;
  stap: () => boolean;
  moment: () => Moment; /** Hoe die uitkomst heet, zoals De kans op Citroen. */ uitNaam: string;
  /** Een zin met wat het model nu goed of fout doet, en wat je daarna het best kunt doen. */
  stand: () => string; advies: () => string;
  /** Wat het model nu kan: een tekening, namen of antwoorden. snel: er wordt nog getraind. */
  kan: { naam: string; teken: (el: HTMLElement, snel: boolean) => void };
  /** Een groot beeld van het netwerk, dat het overzicht vervangt. */
  net?: { teken: () => void; el: HTMLElement; eerst: boolean };
  lijn: () => FoutPunt[];
  lijnNamen: [oefen: string, nieuw?: string]; lijnUitleg: string;
  /** Na welke stap de fout op nieuwe voorbeelden het kleinst was, als dat voorbij is. */
  best?: () => number | null; bestUitleg?: () => string; naarBest?: (n: number) => void;
  /** Hoe het aantal parameters uit de gekozen lagen volgt; staat altijd in beeld bij de instellingen. */
  bouw?: () => string;
  /** De keuzes van nu in een paar woorden, en de knoppen om ze te veranderen. */
  instel: () => [nu: string, knoppen: string];
  /** Verwerkt een tik op een keuze. Geeft de knop die daarna de aandacht krijgt. */
  kies: (d: DOMStringMap) => string | null;
  opnieuw: () => void;
  bewaar: () => void;
}

/** Zet een punt bij de lijn. Bij heel veel stappen blijft telkens de helft van de oude punten staan. */
export function metPunt(lijn: FoutPunt[], p: FoutPunt): FoutPunt[] {
  const l = lijn.length && lijn[lijn.length - 1][0] === p[0] ? lijn.slice(0, -1) : lijn;
  return [...(l.length > 400 ? l.filter((_, i) => i % 2 === 0) : l), p];
}
/** Welk getal in het model het meest verschoof. −1 als er niets veranderde. */
export function meestVerschoven(a: ArrayLike<number>, b: ArrayLike<number>): number {
  let top = 0, wie = -1;
  for (let i = 0; i < a.length; i++) { const d = Math.abs(b[i] - a[i]); if (d > top) { top = d; wie = i; } }
  return wie;
}
/** Twee getallen met genoeg cijfers achter de komma om het verschil te zien. */
export function vanNaar(a: number, b: number): [string, string] {
  let c = 2; while (c < 6 && fmt(a, c) === fmt(b, c)) c++;
  return [fmt(a, c), fmt(b, c)];
}

/** De fout per stap. De stippellijn staat bij het beste moment; daarna wordt het vlak grijs. */
export function foutLijn(l: readonly FoutPunt[], namen: Trainer['lijnNamen'], best: number | null): string {
  const eind = Math.max(20, l.length ? l[l.length - 1][0] : 0), eerste = l.length ? Math.max(l[0][1], l[0][2] ?? 0) : 1, hoog = (Math.min(Math.max(...l.map((r) => Math.max(r[1], r[2] ?? 0)), 1e-9), eerste * 1.5) || 1) * 1.05;
  const X = (n: number): number => 34 + (n / eind) * 198, Y = (v: number): number => 108 - Math.min(1, v / hoog) * 90, f = (v: number): string => v.toFixed(1);
  const pad = (k: 1 | 2): string => l.map((r, i) => (i ? 'L' : 'M') + f(X(r[0])) + ' ' + f(Y(r[k] ?? 0))).join(''), nu = l[l.length - 1], soort = (k: 1 | 2): string => (k === 1 ? 'oefen' : 'toets');
  return '<svg class="ai-plot ml-plot ml-kromme" viewBox="0 0 240 134" role="img" aria-label="' + (namen[1] ? t('De fout per stap, bij het oefenen en op nieuwe voorbeelden.') : t('De fout per stap bij het oefenen.')) + '">' +
    (best === null ? '' : '<rect x="' + f(X(best)) + '" y="18" width="' + f(232 - X(best)) + '" height="90" class="voorbij"/>') +
    '<path d="M34 18V108H232" class="axis"/><text x="31" y="25" class="lbl eind">' + t('veel') + '</text><text x="31" y="106" class="lbl eind">' + t('geen') + '</text>' +
    [0, eind / 2, eind].map((n) => '<text x="' + f(X(n)) + '" y="119" class="lbl' + (n === eind ? ' eind' : '') + '">' + Math.round(n) + '</text>').join('') + '<text x="133" y="131" class="lbl">' + t('Aantal stappen') + '</text>' +
    ([1, 2] as const).filter((k) => namen[k - 1] && nu).map((k) => '<path d="' + pad(k) + '" class="' + soort(k) + '"/><circle cx="' + f(X(nu[0])) + '" cy="' + f(Y(nu[k] ?? 0)) + '" r="3.5" class="' + soort(k) + '"/>').join('') +
    (best === null ? '' : '<path d="M' + f(X(best)) + ' 18V108" class="best"/><text x="' + f(X(best)) + '" y="13" class="lbl ' + (X(best) < 80 ? 'begin' : X(best) > 180 ? 'eind' : '') + ' bestnaam">' + vul(t('Beste moment: stap {n}'), { n: best }) + '</text>') + '</svg>' +
    (namen[1] ? '<p class="ml-lijnnamen"><span class="oefen">' + namen[0] + '</span><span class="toets">' + namen[1] + '</span></p>' : '');
}

export function toonTrainen(b: Trainer): void {
  const { vak } = b;
  let blad = b.net?.eerst ? 3 : 0, stop = (): void => undefined, loopt = false, voor = b.moment(), van = b.n(), gezet = false;
  vak.innerHTML = '<div class="ml-train" data-train-bord><section class="card stack ml-stuur"><p class="ml-stap" role="status" data-fout></p><p data-say></p><div class="ml-knoppen"><button type="button" class="btn" data-train="1">' + icon('step') + t('Eén stap') + '</button><button type="button" class="btn primary" data-train="' + b.veel + '">' + icon('play') + b.veelNaam + '</button><button type="button" class="btn heel" data-best hidden>' + icon('back') + '<span></span></button><button type="button" class="btn heel" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button>' + (b.net ? '<button type="button" class="btn heel ml-wijd" data-toonnet></button>' : '') + '</div></section>' +
    '<div class="ml-rechts"><div class="ml-bladen" data-bladen></div><section class="card ml-instap" data-blad="2"><h2 data-stapkop></h2><p data-stapzin></p><ol class="ml-beats" data-beats></ol><p class="ml-daarna" data-daarna></p></section>' +
    '<section class="card" data-blad="0"><h2>' + b.kan.naam + '</h2><div class="stack" data-kan></div></section><section class="card" data-blad="1"><h2>' + t('Zo daalt de fout') + '</h2><div class="ml-naast"><div data-lijn></div><p class="note" data-lijnuitleg></p></div></section>' + (b.net ? '<section class="stack ml-netblad" data-blad="3"></section>' : '') + '</div><section class="card stack ml-onder" data-blad="4"><p class="note">' + b.oefent + '</p><div data-bouw></div><details class="fold ml-instel"><summary></summary><div class="stack" data-kies></div></details></section></div>';
  const q = <E extends HTMLElement>(s: string): E => vak.querySelector<E>('[data-' + s + ']')!, zet = (s: string, html: string): void => { const el = q(s); if (el.innerHTML !== html) el.innerHTML = html; };
  if (b.net) vak.querySelector('.ml-netblad')!.replaceChildren(b.net.el);

  const volgorde: [number, string][] = [...(b.net?.eerst ? [[3, t('Netwerk')], [5, t('Neuron')]] as [number, string][] : []), [0, t('Resultaat')], [1, t('De fout')], [2, t('Per stap')], ...(b.net && !b.net.eerst ? [[3, t('Netwerk')], [5, t('Neuron')]] as [number, string][] : []), [4, t('Instellen')]];
  const net = (): boolean => blad === 3 || blad === 5;
  const bladen = (): void => {
    q('train-bord').dataset.toont = String(blad);
    /* Op een smal scherm: één deel tegelijk. Het netwerk en het gekozen neuron staan samen in deel 3 en worden daar twee tabjes. */
    zet('bladen', tabs('toon', t('Bekijk'), volgorde.map(([, naam]) => naam), volgorde.findIndex(([nr]) => nr === blad)));
    if (b.net) zet('toonnet', net() ? icon('back') + t('Terug naar overzicht') : icon('eye') + t('Toon het netwerk'));
  };
  const instel = (): void => { const [nu, knoppen] = b.instel(); vak.querySelector('.ml-instel summary')!.innerHTML = t('Instellingen') + ': ' + nu; zet('kies', knoppen); if (b.bouw) zet('bouw', b.bouw()); };
  /** De vier dingen van een stap, met het voorbeeld van vóór de stap en het getal dat het meest verschoof. */
  const stap = (): void => {
    const na = b.moment(), n = b.n(), wie = gezet ? meestVerschoven(voor.getallen, na.getallen) : -1, [a, c] = wie < 0 ? ['', ''] : vanNaar(voor.getallen[wie], na.getallen[wie]), tal = fmt(na.getallen.length, 0);
    q('stapkop').textContent = !gezet ? t('Wat is een stap?') : n - van === 1 ? vul(t('Dit gebeurde er in stap {n}'), { n }) : vul(t('Dit gebeurde er in stap {a} tot en met {n}'), { a: van + 1, n });
    q('stapzin').textContent = gezet && n - van > 1 ? vul(t('{k} keer achter elkaar deze vier dingen. Hier zie je één voorbeeld, aan het begin en aan het eind.'), { k: n - van }) : t('In één stap loopt het model zijn oefenvoorbeelden langs en stelt het zich een klein beetje bij. Hier zie je één voorbeeld.');
    const beat = (kop: string, zin: string): string => '<li><b>' + kop + '</b> <span>' + zin + '</span></li>';
    zet('beats', beat(t('Raden'), voor.raadt) + beat(t('Nakijken'), voor.klopt) + beat(t('Terugrekenen'), vul(t('Moet elk van de {n} getallen in het model iets omhoog of iets omlaag?'), { n: tal })) +
      beat(t('Bijstellen'), wie < 0 ? t('Elk getal schuift een klein stukje de goede kant op.') : vul(t('Elk getal schuift een stukje. Dit schoof het meest: {a} → {b}.'), { a: '<b>' + a + '</b>', b: '<b>' + c + '</b>' })));
    zet('daarna', gezet ? '<b>' + t('Daarna') + ':</b> ' + (voor.uit === na.uit ? vul(t('{wat} bleef {b}.'), { wat: b.uitNaam, b: '<b>' + na.uit + '</b>' }) : vul(t('{wat} ging van {a} naar {b}.'), { wat: b.uitNaam, a: '<b>' + voor.uit + '</b>', b: '<b>' + na.uit + '</b>' })) : t('Zet één stap en kijk hier wat er verandert.'));
  };
  const teken = (): void => {
    const n = b.n(), vol = !!b.max && n >= b.max, best = b.best?.() ?? null;
    zet('fout', '<b>' + t('Stap ') + n + '</b> <span>' + b.stand() + '</span>');
    q('say').textContent = b.advies();
    vak.querySelectorAll<HTMLButtonElement>('[data-train]').forEach((x) => { x.disabled = vol; });
    const terug = q<HTMLButtonElement>('best'); terug.hidden = best === null || loopt; if (best !== null) terug.querySelector('span')!.textContent = vul(t('Terug naar stap {n}'), { n: best });
    stap(); b.kan.teken(q('kan'), loopt);
    zet('lijn', foutLijn(b.lijn(), b.lijnNamen, best)); q('lijnuitleg').textContent = !b.lijn().length ? t('De lijn begint zodra je verder traint.') : best === null ? b.lijnUitleg : b.bestUitleg!();
    if (net()) b.net?.teken();
  };
  const klaar = (): void => { loopt = false; teken(); b.bewaar(); };
  const train = (k: number): void => {
    stop(); voor = b.moment(); van = b.n(); gezet = true; loopt = true;
    /* Op een smal scherm staat de uitleg van een stap achter een knop: laat hem dan meteen zien. */
    if (k === 1 && !net()) blad = 2; else if (k > 1 && (blad === 2 || blad === 4)) blad = b.net?.eerst ? 3 : 0;
    bladen();
    const beats = q('beats'); beats.classList.remove('loopt'); void beats.offsetWidth; if (k === 1) beats.classList.add('loopt');
    stop = speelAf(vak, k, b.perBeeld, b.stap, teken, klaar);
  };
  const vers = (): void => { stop(); loopt = false; gezet = false; q('beats').classList.remove('loopt'); voor = b.moment(); van = b.n(); teken(); };
  vak.onclick = (e) => {
    const k = (e.target as HTMLElement).closest<HTMLElement>('button'); if (!k) return;
    const d = k.dataset;
    if (d.train) train(+d.train);
    else if (d.opnieuw !== undefined) { stop(); b.opnieuw(); vers(); b.bewaar(); }
    else if (d.best !== undefined) { const n = b.best?.(); if (n) { stop(); b.naarBest!(n); vers(); b.bewaar(); q('opnieuw').focus(); } }
    else if (d.toon) { blad = volgorde[+d.toon][0]; bladen(); teken(); vak.querySelector<HTMLElement>('[data-toon="' + d.toon + '"]')!.focus(); }
    else if (d.toonnet !== undefined) { blad = net() ? 0 : 3; bladen(); teken(); }
    else { stop(); const focus = b.kies(d); if (focus) { instel(); vers(); b.bewaar(); vak.querySelector<HTMLElement>(focus)?.focus(); } }
  };
  bladen(); instel(); teken();
}
