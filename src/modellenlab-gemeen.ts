/** Wat de schermen van alle werkbanken in het Modellenlab delen. */
import { perLaag, telParameters } from './ai-vorm-core';
import { icon } from './icons';
import { MAX_NAAM, type Run } from './modellenlab-basis';
import { fmt } from './ai-motor';
import { t } from './i18n';
import type { LabProject } from './modellenlab-pak';

export const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const vul = (s: string, x: Record<string, string | number>): string => Object.entries(x).reduce((a, [k, v]) => a.replace('{' + k + '}', () => String(v)), s);
export const mooi = (n: number): string => fmt(n, Math.abs(n) >= 100 ? 0 : Math.abs(n) >= 0.1 ? 2 : 4);
export const procent = (d: number): string => Math.round(d * 100) + '%';
export const STAPPEN = ['vraag', 'gegevens', 'trainen', 'toetsen', 'gebruiken'] as const;
export type Stap = (typeof STAPPEN)[number];
/** Een scherm tekent zichzelf in het vak. kan('') laat je verder; met een reden blijft Verder uit en staat de reden erbij. */
export interface Werk<P extends LabProject = LabProject> { p: P; vak: HTMLElement; bewaar: () => void; kan: (reden: string) => void }
/** Hoe het nakijken bij het oefenen gaat, met de eigen voorbeelden en het model zoals het nu is. */
export interface Fouten {
  stappen: number;
  /** Waar het goede antwoord vandaan komt, en hoe de fout van één voorbeeld wordt uitgerekend. */
  antwoord: string; maat: string;
  rijen: { in: string; goed: string; zegt: string; som: string; fout: number }[];
  /** Hoeveel oefenvoorbeelden er niet in rijen staan. */
  meer: number;
  /** De totale fout nu en na nog een paar stappen. */
  verloop: [n: number, fout: number][];
  toon: (v: number) => string;
}
/** Zoveel voorbeelden laat de uitleg zien, en na zoveel stappen kijkt hij opnieuw. */
export const MAX_UITLEG = 8, UITLEG_STAPPEN = [1, 10, 100];
export interface Bank<P extends LabProject = LabProject> {
  titel: () => string; sub: () => string; icoon: string;
  /** Wat je nodig hebt als je zonder voorbeeld begint. */
  eigen: () => string;
  leeg: () => P; voorbeelden: { sleutel: string; titel: string; vraag: string; maak: () => P }[];
  stappen: Record<Stap, (w: Werk<P>) => void>;
  /** Tot welke stap je kunt, geteld vanaf 0. */
  ver: (p: P) => number;
  omvang: (p: P) => string;
  /** De modelkaart: wat het model doet, waarvan het leerde en hoe goed het is. */
  kaart: (p: P) => [string, string][];
  /** Onder de motorkap van een getraind model: de getallen zelf. */
  kap: (w: { p: P; vak: HTMLElement }) => void;
  fouten: (p: P) => Fouten;
  /** De lagen van het netwerk, als je die bij deze werkbank zelf kiest. */
  bouw?: (p: P) => number[];
  /** Zet een getraind model klaar als dat tijd kost, en roept dan `dan` aan. In vak staat zolang hoe ver het is. */
  klaarzetten?: (p: P, vak: HTMLElement, dan: () => void) => void;
  /** Wat er bij deze werkbank bij een stap hoort; een extra zin boven de uitleg. */
  uitleg: (stap: Stap) => string;
  /** De getoetste training voor het logboek. */
  run: (p: P) => Run;
  /** De instellingen van een training in woorden, even veel als er in i staan. */
  instelling: (p: P, i: number[]) => string[];
  /** Hoe je de uitslag leest: wat er gemeten is, hoe je het opschrijft en of meer beter is. */
  score: { naam: (p: P) => string; toon: (v: number) => string; meer: boolean };
}
/** Een knop die aan of uit staat. tekst is al veilig gemaakt. */
export const chip = (key: string, i: number, aan: boolean, tekst: string): string => '<button type="button" class="chip" data-' + key + '="' + i + '" aria-pressed="' + aan + '">' + tekst + '</button>';
export const chips = (id: string, kop: string, inhoud: string): string => '<p class="ml-kop" id="ml-' + id + '">' + kop + '</p><div class="ai-words" role="group" aria-labelledby="ml-' + id + '">' + inhoud + '</div>';
/** Onder de knoppen: hoe het aantal parameters uit de gekozen neuronen volgt. */
export const bouwRegel = (lagen: readonly number[], href: string): string => '<p class="note ml-bouw">' + lagen.join(' → ') + ': ' + perLaag(lagen).map((l, i) => '(' + lagen[i] + ' × ' + lagen[i + 1] + ' + ' + l.drempels + ')').join(' + ') + ' = <b>' + vul(t('{n} parameters'), { n: telParameters(lagen) }) + '</b>. <a href="' + href + '">' + t('Hoe kies je dit?') + '</a></p>';
/** Een rij tabjes over de hele breedte. */
export const tabs = (key: string, kop: string, namen: readonly string[], aan: number): string => '<div class="ml-tabs" role="group" aria-label="' + kop + '" style="--t:' + namen.length + '">' + namen.map((x, i) => '<button type="button" data-' + key + '="' + i + '" aria-pressed="' + (i === aan) + '">' + x + '</button>').join('') + '</div>';
/** Laat van een scherm één deel tegelijk zien. De delen staan er al, met data-luik. Geeft de functie waarmee je een ander deel kiest. */
export function deelScherm(bak: HTMLElement, balk: HTMLElement, namen: readonly string[], nu = 0): (i: number) => void {
  const kies = (i: number): void => {
    balk.innerHTML = tabs('naardeel', t('Bekijk'), namen, i);
    bak.querySelectorAll<HTMLElement>('[data-luik]').forEach((x) => { x.hidden = Number(x.dataset.luik) !== i; });
  };
  balk.addEventListener('click', (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-naardeel]'); if (!b) return; e.stopPropagation(); const i = b.dataset.naardeel!; kies(Number(i)); balk.querySelector<HTMLElement>('[data-naardeel="' + i + '"]')!.focus(); });
  kies(nu);
  return kies;
}
/** Een lange lijst in stukken, met knoppen om te bladeren. Op dezelfde plek opnieuw vullen houdt de bladzijde vast. */
export function blader(el: HTMLElement, regels: readonly string[], per: number, om: (html: string) => string): void {
  const paginas = Math.max(1, Math.ceil(regels.length / per)), nr = Math.max(0, Math.min(paginas - 1, Number(el.dataset.blz ?? 0))), ga = (key: string, ico: string, naam: string, dicht: boolean): string => '<button type="button" class="btn icon-only" data-blader="' + key + '" aria-label="' + naam + '"' + (dicht ? ' disabled' : '') + '>' + icon(ico) + '</button>';
  el.dataset.blz = String(nr);
  el.innerHTML = om(regels.slice(nr * per, (nr + 1) * per).join('')) + (paginas < 2 ? '' : '<div class="ml-blader">' + ga('min', 'back', t('Vorige'), !nr) + '<span role="status">' + vul(t('{a} tot en met {b} van {n}'), { a: nr * per + 1, b: Math.min(regels.length, (nr + 1) * per), n: regels.length }) + '</span>' + ga('plus', 'next', t('Volgende'), nr === paginas - 1) + '</div>');
  el.querySelectorAll<HTMLElement>('.ml-blader button').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); const key = b.dataset.blader!; el.dataset.blz = String(nr + (key === 'plus' ? 1 : -1)); blader(el, regels, per, om); (el.querySelector<HTMLElement>('[data-blader="' + key + '"]:not(:disabled)') ?? el.querySelector<HTMLElement>('.ml-blader button:not(:disabled)'))?.focus(); }; });
}
export const naamVeld = (key: string, label: string, v: string, hint: string): string => '<label class="field"><span>' + label + '</span><input type="text" maxlength="' + MAX_NAAM + '" autocomplete="off" data-naam="' + key + '" value="' + esc(v) + '" placeholder="' + hint + '"></label>';
export const getalVeld = (attr: string, label: string, v = ''): string => '<label class="field"><span>' + label + '</span><input type="text" inputmode="decimal" autocomplete="off" maxlength="10" ' + attr + ' value="' + v + '"></label>';
/** Een getal zoals je het in een veld typt. */
export const invulbaar = (n: number): string => fmt(n, 3).replace('−', '-');
export const kaartHtml = (rijen: [string, string][]): string => '<dl class="ml-kaart">' + rijen.map(([a, b]) => '<dt>' + a + '</dt><dd>' + esc(b) + '</dd>').join('') + '</dl>';
export const balk = (naam: string, deel: number, waarde: string, soort: string): string => '<li class="' + soort + '"><span>' + naam + '</span><i style="width:' + Math.max(1, deel * 100).toFixed(1) + '%"></i><b>' + waarde + '</b></li>';
export const OORDEEL_KORT = (): Record<'goed' | 'matig' | 'gok' | 'onthouden', string> => ({ goed: t('Leerde echt iets'), matig: t('Vergist zich nog vaak'), gok: t('Nauwelijks beter dan gokken'), onthouden: t('Leerde deels uit het hoofd') });
export const oordeelHtml = (goed: boolean, tekst: string): string => '<p class="ml-oordeel ' + (goed ? 'ok' : 'warn') + '" role="status">' + tekst + '</p>';
/** Zet leerstappen, een paar per beeld, zodat je het model ziet leren. stap geeft false als doorgaan geen zin heeft. Geeft een functie om te stoppen. */
export function speelAf(vak: HTMLElement, n: number, perBeeld: number, stap: () => boolean, teken: () => void, klaar: () => void): () => void {
  let id = 0, door = true;
  const zet = (k: number) => { for (; k > 0 && n > 0 && door; k--, n--) door = stap(); };
  if (n === 1 || matchMedia('(prefers-reduced-motion: reduce)').matches) { zet(n); teken(); klaar(); return () => undefined; }
  const beeld = () => {
    if (!vak.isConnected) return;
    zet(perBeeld); teken();
    if (n > 0 && door) id = requestAnimationFrame(beeld); else klaar();
  };
  beeld();
  return () => cancelAnimationFrame(id);
}
export const doorgeschoten = (): string => t('Doorgeschoten: elke stap ging te ver, en de volgende nog verder. Begin opnieuw met een kleinere stap.');
