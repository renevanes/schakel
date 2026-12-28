/**
 * Het Modellenlab, onder de motorkap: de verbindingen van een model als tekening, met hun gewichten. Je kiest een verbinding,
 * verandert het gewicht en ziet meteen wat dat doet. Er wordt niets bewaard: het model zelf blijft zoals het getraind is.
 */
import type { Code } from './modellenlab-code.ts';
import { chip, chips, esc, mooi, tabs, vul } from './modellenlab-gemeen.ts';
import { icon } from './icons.ts';
import { t } from './i18n.ts';

/** Een verbinding van een bolletje naar een bolletje in de volgende laag. */
export interface Verbinding { laag: number; van: number; naar: number; /** Hoe ver je het gewicht kunt verschuiven, naar beide kanten. */ ruim: number; /** Hoe zwaar hij meetelt, van 0 tot 1. */ zwaar: () => number; lees: () => number; zet: (v: number) => void }
export interface NetKap {
  /** De namen per laag. Het bolletje '1' geeft altijd 1 door: daaraan hangt het extraatje (bias). */
  lagen: string[][]; verbindingen: Verbinding[];
  /** Wat elk bolletje nu doorgeeft. */
  waarden: () => number[][];
  uitleg: string;
  /** Het hele netwerk als tekening, als het model er een heeft. Dit komt dan als eerste in beeld. */
  netwerk?: (el: HTMLElement) => void;
  /** Wat de gekozen verbinding betekent, en hoe het bolletje waar hij aankomt rekent. */
  betekenis: (v: Verbinding) => string;
  /** Wat de verandering doet met het hele model. */
  effect: () => string;
  /** Het model als programma, met de gewichten zoals ze nu staan. */
  code: () => Code[];
  /** Neem een ander voorbeeld als invoer. */
  ander: () => void;
}
const naamVan = (k: NetKap, laag: number, i: number): string => (k.lagen[laag][i] === '1' ? t('Vast getal') : k.lagen[laag][i]);
const pijl = (k: NetKap, v: Verbinding): string => naamVan(k, v.laag, v.van) + ' → ' + naamVan(k, v.laag + 1, v.naar);
export const telling = (gewichten: number, extra: number): string => vul(t('Dit model heeft {n} parameters: {a} gewichten en {b} extraatjes (bias). Alles wat het leerde zit in die getallen.'), { n: gewichten + extra, a: gewichten, b: extra });

function tekening(k: NetKap, gekozen: number): string {
  const L = k.lagen.length, h = Math.max(...k.lagen.map((l) => l.length)) * 40 + 14, w = k.waarden();
  const X = (l: number): number => 34 + (l / (L - 1)) * 172, Y = (l: number, i: number): number => (h / k.lagen[l].length) * (i + 0.5) - 3;
  const lijn = (v: Verbinding): string => 'M' + X(v.laag) + ' ' + Y(v.laag, v.van).toFixed(1) + 'L' + X(v.laag + 1) + ' ' + Y(v.laag + 1, v.naar).toFixed(1);
  const teken = (v: Verbinding, i: number): string => '<path d="' + lijn(v) + '" class="' + (v.lees() < 0 ? 'min' : 'plus') + (i === gekozen ? ' nu' : '') + '" stroke-width="' + (0.6 + 6 * Math.min(1, v.zwaar())).toFixed(1) + '"/>';
  return '<svg class="ml-net" viewBox="0 0 240 ' + h + '" role="img" aria-label="' + t('De verbindingen van het model. Kies er een met de knoppen eronder.') + '">' +
    k.verbindingen.map(teken).join('') + '<path d="' + lijn(k.verbindingen[gekozen]) + '" class="ring"/>' + teken(k.verbindingen[gekozen], gekozen) +
    k.verbindingen.map((v, i) => '<path d="' + lijn(v) + '" class="raak" data-v="' + i + '"/>').join('') +
    k.lagen.map((laag, l) => laag.map((n, i) => '<circle cx="' + X(l) + '" cy="' + Y(l, i).toFixed(1) + '" r="13" class="' + (n === '1' ? 'vast' : 'bol') + '"/><text x="' + X(l) + '" y="' + (Y(l, i) + 3).toFixed(1) + '">' + mooi(w[l][i]).slice(0, 5) + '</text>' +
      (L > 2 && l === 1 ? '' : '<text x="' + (l === 0 ? 4 : 236) + '" y="' + (Y(l, i) + 24).toFixed(1) + '" class="' + (l === 0 ? 'links' : 'rechts') + '">' + esc(naamVan(k, l, i)) + '</text>')).join('')).join('') + '</svg>';
}

export function toonNet(vak: HTMLElement, k: NetKap): void {
  const begin = k.verbindingen.map((v) => v.lees()); let nu = 0, blad = k.netwerk ? 2 : 0, taal = 0;
  const bladen: [number, string][] = [...(k.netwerk ? [[2, t('Netwerk')]] as [number, string][] : []), [0, k.netwerk ? t('Zelf schuiven') : t('Tekening')], [1, t('Alle getallen')], [3, t('Als programma')]];
  vak.innerHTML = '<div data-kies></div><div class="ml-kapvak" data-deel></div>';
  const deel = vak.querySelector<HTMLElement>('[data-deel]')!;
  const verfris = () => {
    const v = k.verbindingen[nu], anders = k.verbindingen.some((x, i) => x.lees() !== begin[i]);
    deel.querySelector('[data-net]')!.innerHTML = tekening(k, nu);
    deel.querySelector('[data-naam]')!.textContent = pijl(k, v);
    deel.querySelector('[data-gewicht]')!.textContent = mooi(v.lees());
    deel.querySelector('[data-betekenis]')!.innerHTML = k.betekenis(v);
    deel.querySelector('[data-effect]')!.innerHTML = k.effect();
    deel.querySelector<HTMLButtonElement>('[data-herstel]')!.disabled = !anders;
  };
  const schuif = () => { const v = k.verbindingen[nu], r = deel.querySelector<HTMLInputElement>('[data-schuif]')!; r.min = String(begin[nu] - v.ruim); r.max = String(begin[nu] + v.ruim); r.step = String(v.ruim / 100); r.value = String(v.lees()); };
  const teken = () => {
    vak.querySelector('[data-kies]')!.innerHTML = tabs('kap', t('Bekijk'), bladen.map(([, naam]) => naam), bladen.findIndex(([nr]) => nr === blad));
    if (blad === 2) { k.netwerk!(deel); return; }
    if (blad === 3) {
      const c = k.code();
      deel.innerHTML = '<p>' + t('Dit is je hele model als programma. Na het trainen blijft er alleen rekenen met vaste getallen over. Het werkt ook zonder Schakel en zonder internet.') + '</p>' + chips('taal', t('Taal'), c.map((x, i) => chip('taal', i, i === taal, x.taal)).join('')) +
        '<pre class="ml-code" tabindex="0">' + esc(c[taal].tekst) + '</pre><div class="row"><button type="button" class="btn" data-kopie>' + icon('copy') + t('Kopieer de code') + '</button></div><p class="note" data-gekopieerd role="status"></p><p class="note">' + (taal ? t('Plak dit in het Arduino-programma op je computer. In de seriële monitor zie je het antwoord van het voorbeeld.') : t('Plak dit in Thonny of een ander Python-programma. Op een Pico of ESP32 met MicroPython werkt het ook.')) + '</p>';
      return;
    }
    if (blad) {
      deel.innerHTML = '<div class="ml-tabel"><table class="groei-tabel ml-log"><thead><tr><th>' + t('Verbinding') + '</th><th>' + t('Gewicht') + '</th></tr></thead><tbody>' + k.verbindingen.map((v) => '<tr><td>' + esc(pijl(k, v)) + '</td><td>' + mooi(v.lees()) + '</td></tr>').join('') + '</tbody></table></div><p class="note">' + t('Een verbinding vanaf Vast getal is een extraatje (bias): dat telt altijd mee, wat je ook invult.') + '</p>';
      return;
    }
    deel.innerHTML = '<p>' + k.uitleg + '</p><p class="ml-legenda ml-lijnen"><span><i class="plus"></i>' + t('telt erbij op') + '</span><span><i class="min"></i>' + t('trekt eraf') + '</span><span>' + t('dikker is belangrijker') + '</span></p><div class="ml-tik" data-net></div>' +
      '<div class="row"><button type="button" class="btn icon-only" data-schuifop="-1" aria-label="' + t('Vorige verbinding') + '">' + icon('back') + '</button><p class="ml-verb"><b data-naam></b></p><button type="button" class="btn icon-only" data-schuifop="1" aria-label="' + t('Volgende verbinding') + '">' + icon('next') + '</button></div>' +
      '<label class="field ml-schuif"><span>' + t('Gewicht') + ': <b data-gewicht></b></span><input type="range" data-schuif></label><p data-betekenis></p><div data-effect role="status"></div>' +
      '<div class="row"><button type="button" class="btn" data-herstel>' + icon('undo') + t('Zet terug') + '</button><button type="button" class="btn" data-ander>' + icon('redo') + t('Ander voorbeeld') + '</button></div>';
    schuif(); verfris();
  };
  vak.oninput = (e) => { const i = e.target as HTMLInputElement; if (i.dataset.schuif !== undefined) { k.verbindingen[nu].zet(Number(i.value)); verfris(); } };
  vak.onclick = (e) => {
    const lijn = (e.target as Element).closest<SVGElement>('[data-v]'), b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (lijn) { nu = Number(lijn.getAttribute('data-v')); schuif(); verfris(); }
    else if (b?.dataset.kap) { blad = bladen[+b.dataset.kap][0]; teken(); vak.querySelector<HTMLElement>('[data-kap="' + b.dataset.kap + '"]')!.focus(); }
    else if (b?.dataset.taal) { taal = Number(b.dataset.taal); teken(); vak.querySelector<HTMLElement>('[data-taal="' + taal + '"]')!.focus(); }
    else if (b?.dataset.kopie !== undefined) void navigator.clipboard?.writeText(k.code()[taal].tekst).then(() => { const el = deel.querySelector('[data-gekopieerd]'); if (el) el.textContent = t('Gekopieerd.'); });
    else if (b?.dataset.schuifop) { nu = (nu + Number(b.dataset.schuifop) + begin.length) % begin.length; schuif(); verfris(); }
    else if (b?.dataset.herstel !== undefined) { k.verbindingen.forEach((v, i) => v.zet(begin[i])); schuif(); verfris(); }
    else if (b?.dataset.ander !== undefined) { k.ander(); verfris(); }
  };
  teken();
}
