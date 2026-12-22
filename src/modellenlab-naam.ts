/** Het Modellenlab, werkbank Namen verzinnen: de vijf schermen. De rekenregels staan in modellenlab-naam-core.ts. */
import { controle } from './modellenlab-basis';
import { letterGetallen, verzinVijf, type Lettermodel } from './ai-groei-core';
import {
  MAX_LETTERS, MAX_STAPPEN, MAX_WOORDEN, MIN_WOORDEN, NAAM_VOORBEELDEN, WARMTE, beginLeren, besteStap, leegNaam, leerVerder, leesWoorden, lerenVan, letterKans, oefenWoorden, onthoud, toets, toetsWoorden, vanNaamVoorbeeld,
  type Leren, type Naam,
} from './modellenlab-naam-core';
import { OORDEEL_KORT, balk, chip, chips, esc, naamVeld, oordeelHtml, procent, speelAf, vul, type Bank, type Werk } from './modellenlab-gemeen';
import { icon } from './icons';
import { lang, t } from './i18n';

/** Vijf verzonnen namen. Een groene rand betekent: dit woord stond al in de lijst. */
const verzonnen = (p: Naam, m: Lettermodel, warmte = WARMTE[1], begin = ''): string => verzinVijf(m, Math.random, warmte, begin).map((x) => { const echt = p.woorden.includes(x.toLowerCase()); return '<span' + (echt ? ' class="echt"' : '') + '>' + x + (echt ? ' <small>' + t('staat in je lijst') + '</small>' : '') + '</span>'; }).join('');

/** De fout bij het oefenen en op nieuwe woorden, stap na stap. */
function kromme(l: Leren): string {
  const eind = Math.max(100, l.n), hoog = Math.max(3.4, ...l.lijn.map((r) => r[2])), X = (n: number): number => 34 + (n / eind) * 198, Y = (f: number): number => 112 - (f / hoog) * 98, f = (n: number): string => n.toFixed(1);
  const lijn = (k: 1 | 2): string => l.lijn.map((r, i) => (i ? 'L' : 'M') + f(X(r[0])) + ' ' + f(Y(r[k]))).join(''), b = besteStap(l), nu = l.lijn[l.lijn.length - 1];
  return '<svg class="ai-plot ml-plot ml-kromme" viewBox="0 0 240 140" role="img" aria-label="' + t('De fout per stap, bij het oefenen en op nieuwe woorden.') + '"><path d="M34 14V112H232" class="axis"/><text x="4" y="9" class="lbl begin">' + t('Fout') + '</text><text x="232" y="136" class="lbl eind">' + t('Stappen') + '</text>' +
    [0, eind / 2, eind].map((n) => '<text x="' + f(X(n)) + '" y="124" class="lbl">' + Math.round(n) + '</text>').join('') +
    (l.n - b >= 20 ? '<path d="M' + f(X(b)) + ' 14V112" class="best"/>' : '') + '<path d="' + lijn(1) + '" class="oefen"/><path d="' + lijn(2) + '" class="toets"/><circle cx="' + f(X(nu[0])) + '" cy="' + f(Y(nu[1])) + '" r="3.5" class="oefen"/><circle cx="' + f(X(nu[0])) + '" cy="' + f(Y(nu[2])) + '" r="3.5" class="toets"/></svg>' +
    '<p class="ml-legenda"><span class="oefen">' + t('Oefenwoorden') + '</span><span class="toets">' + t('Nieuwe woorden') + '</span></p>';
}

function stapVraag({ p, vak, bewaar, kan }: Werk<Naam>): void {
  vak.innerHTML = '<p class="lead">' + t('Je geeft het model een lijst met woorden. Het leert welke letter meestal op de vorige volgt en maakt daarmee nieuwe woorden.') + '</p><div class="ml-velden">' + naamVeld('titel', t('Naam van je model'), p.titel, t('Bijvoorbeeld: namen voor mijn spel')) + '</div>' +
    '<p class="note">' + t('Een grote chatbot voorspelt ook steeds het volgende stukje, maar dan met stukken van woorden en geleerd van heel veel meer tekst.') + '</p>';
  vak.oninput = (e) => { p.titel = (e.target as HTMLInputElement).value.replace(/\s+/g, ' ').trim(); bewaar(); };
  kan('');
}

function stapGegevens({ p, vak, bewaar, kan }: Werk<Naam>): void {
  vak.innerHTML = '<p class="lead">' + t('Typ of plak je woorden, met een komma of een nieuwe regel ertussen.') + '</p><label class="field ml-woorden"><span>' + t('Je woorden') + '</span><textarea rows="10" autocapitalize="off" autocomplete="off" spellcheck="false" data-woorden></textarea></label><p data-tel role="status"></p>' +
    '<div class="row"><button type="button" class="btn" data-alles>' + icon('trash') + t('Alles weg') + '</button></div><p class="note">' + vul(t('Het model leest alleen de letters a tot en met z. Hoofdletters en accenten vallen weg. Een woord heeft 2 tot {n} letters.'), { n: MAX_LETTERS }) + '</p>';
  const area = vak.querySelector<HTMLTextAreaElement>('[data-woorden]')!;
  area.value = p.woorden.join(', ');
  const kijk = () => {
    const l = leesWoorden(area.value);
    if (l.woorden.join() !== p.woorden.join()) { p.woorden = l.woorden; delete p.m; bewaar(); }
    vak.querySelector('[data-tel]')!.innerHTML = vul(t('{n} woorden'), { n: '<b>' + l.woorden.length + '</b>' }) + (l.over ? ' · ' + vul(t('{n} overgeslagen: dubbel, te kort, te lang of te veel'), { n: l.over }) : '');
    kan(l.woorden.length < MIN_WOORDEN ? vul(t('Zet er minstens {n} verschillende woorden in. Hoe meer, hoe beter; {m} is het meeste.'), { n: MIN_WOORDEN, m: MAX_WOORDEN }) : '');
  };
  vak.oninput = kijk;
  vak.onclick = (e) => { if ((e.target as HTMLElement).closest('[data-alles]')) { area.value = ''; kijk(); area.focus(); } };
  kijk();
}

function stapTrainen({ p, vak, bewaar, kan }: Werk<Naam>): void {
  let l = lerenVan(p), stop = (): void => undefined;
  vak.innerHTML = '<p class="lead">' + vul(t('Het model oefent op {n} woorden. De andere {k} blijven achter voor de toets.'), { n: oefenWoorden(p).length, k: toetsWoorden(p).length }) + '</p><div data-kies></div><p class="ml-kop">' + t('Dit verzint het nu') + '</p><p class="groei-namen" data-namen></p><div data-lijn></div><p class="pc-big" data-fout role="status"></p>' +
    '<div class="row"><button type="button" class="btn" data-train="5">' + icon('step') + t('Vijf stappen') + '</button><button type="button" class="btn" data-train="50">' + icon('play') + t('Vijftig stappen') + '</button><button type="button" class="btn" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-say></p>';
  const kies = (focus?: string) => {
    vak.querySelector('[data-kies]')!.innerHTML = chips('terug', t('Hoeveel letters het model terugkijkt'), [1, 2, 3].map((x) => chip('terug', x, x === p.terug, String(x))).join(''));
    if (focus) vak.querySelector<HTMLElement>(focus)?.focus();
  };
  const teken = () => {
    const b = besteStap(l), nu = l.lijn[l.lijn.length - 1], best = l.lijn.find((r) => r[0] === b)!, slechter = nu[2] > best[2] + 0.02;
    vak.querySelector('[data-namen]')!.innerHTML = verzonnen(p, l.model);
    vak.querySelector('[data-lijn]')!.innerHTML = kromme(l);
    vak.querySelector('[data-fout]')!.innerHTML = t('Stap ') + '<b>' + l.n + '</b> · <b>' + letterGetallen(l.model) + '</b> ' + t('getallen');
    vak.querySelector('[data-say]')!.textContent = !l.n ? t('Alle letters zijn nog even waarschijnlijk, dus er komt onzin uit.')
      : slechter ? vul(t('De fout op nieuwe woorden stijgt weer: het model leert de lijst uit het hoofd. Rond stap {n} was het op zijn best. Begin opnieuw en stop daar.'), { n: b })
        : l.n >= MAX_STAPPEN ? t('Verder trainen kan hier niet. Je model is klaar voor de toets.') : t('De fout op nieuwe woorden daalt nog. Laat het model verder oefenen.');
    vak.querySelectorAll<HTMLButtonElement>('[data-train]').forEach((x) => { x.disabled = l.n >= MAX_STAPPEN; });
    if (l.n) p.m = { n: l.n }; else delete p.m;
    kan(l.n ? '' : t('Train eerst het model.'));
  };
  const opnieuw = () => { stop(); delete p.m; l = beginLeren(p); onthoud(p, l); teken(); bewaar(); };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.train) { stop(); stop = speelAf(vak, +b.dataset.train, 5, () => leerVerder(l), teken, bewaar); }
    else if (b.dataset.opnieuw !== undefined) opnieuw();
    else if (b.dataset.terug) { p.terug = +b.dataset.terug; opnieuw(); kies('[data-terug="' + p.terug + '"]'); }
  };
  kies(); teken();
}

function stapToetsen({ p, vak, kan }: Werk<Naam>): void {
  const u = toets(p), m = lerenVan(p).model, w = toetsWoorden(p).slice(0, 6);
  const OORDEEL = {
    goed: t('Het model kan ook nieuwe woorden aardig voorspellen. Het leerde hoe jouw woorden in elkaar zitten.'),
    gok: t('Bij nieuwe woorden gokt het model nog bijna. Train verder, of geef het meer woorden die op elkaar lijken.'),
    onthouden: t('De oefenwoorden kent het model goed, nieuwe woorden veel minder. Het leerde de lijst uit het hoofd. Meer woorden, minder stappen of minder letters terug kan helpen.'),
  };
  vak.innerHTML = '<p class="lead">' + vul(t('Deze {n} woorden zag het model nog nooit. Hoe goed raadt het elke volgende letter?'), { n: toetsWoorden(p).length }) + '</p>' + oordeelHtml(u.oordeel === 'goed', OORDEEL[u.oordeel]) +
    '<p class="ml-kop">' + t('Kans op de goede letter, gemiddeld') + '</p><ul class="ml-balken">' + ([[t('Oefenwoorden'), u.oefen, 'oefen'], [t('Nieuwe woorden'), u.toets, 'toets'], [t('Zomaar een letter'), u.gok, 'gok']] as const).map(([n, v, k]) => balk(n, v / Math.max(u.oefen, u.toets, u.gok), procent(v), k)).join('') + '</ul>' +
    '<p class="ml-kop">' + t('Hoe donkerder, hoe beter het model de letter zag aankomen') + '</p><div class="ml-letters">' + w.map((x) => { const k = letterKans(m, x); return '<p>' + [...x].map((c, i) => '<span style="--k:' + Math.round(Math.min(1, Math.sqrt(k[i])) * 75) + '%" title="' + procent(k[i]) + '">' + c + '</span>').join('') + '</p>'; }).join('') + '</div>';
  kan('');
}

function stapGebruiken({ p, vak }: Werk<Naam>): void {
  const m = lerenVan(p).model; let warm = 1, begin = '';
  vak.innerHTML = '<p class="lead">' + t('Laat het model namen verzinnen. Met een begin dat jij kiest, of helemaal zelf.') + '</p><div data-kies></div><label class="field ml-begin"><span>' + t('Begin met deze letters') + '</span><input type="text" maxlength="5" autocapitalize="off" autocomplete="off" spellcheck="false" data-begin></label>' +
    '<div class="row"><button type="button" class="btn" data-verzin>' + icon('redo') + t('Verzin vijf namen') + '</button></div><p class="groei-namen" data-namen role="status"></p><p class="note" data-uitleg></p>';
  const UITLEG = [t('Voorzichtig: het model kiest bijna altijd de waarschijnlijkste letter. De namen lijken op elkaar.'), t('Gewoon: het model kiest meestal een waarschijnlijke letter, en soms een andere.'), t('Wild: ook onwaarschijnlijke letters krijgen een kans. Dat geeft verrassingen en onzin.')];
  const namen = () => { vak.querySelector('[data-namen]')!.innerHTML = verzonnen(p, m, WARMTE[warm], begin) || esc(t('Met dit begin lukt het niet. Probeer andere letters.')); };
  const kies = () => {
    vak.querySelector('[data-kies]')!.innerHTML = chips('warm', t('Hoe het model kiest'), [t('Voorzichtig'), t('Gewoon'), t('Wild')].map((x, i) => chip('warm', i, i === warm, x)).join(''));
    vak.querySelector('[data-uitleg]')!.textContent = UITLEG[warm];
  };
  vak.oninput = (e) => { const i = e.target as HTMLInputElement; begin = i.value.normalize('NFD').toLowerCase().replace(/[^a-z]/g, ''); namen(); };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (b?.dataset.warm) { warm = +b.dataset.warm; kies(); vak.querySelector<HTMLElement>('[data-warm="' + warm + '"]')!.focus(); namen(); }
    else if (b?.dataset.verzin !== undefined) namen();
  };
  kies(); namen();
}

const w = lang === 'en' ? 1 : 0;
export const NAAM: Bank<Naam> = {
  titel: () => t('Namen verzinnen'), sub: () => t('Een klein taalmodel met jouw woorden'), icoon: 'nieuw',
  eigen: () => vul(t('Je geeft zelf minstens {n} woorden'), { n: MIN_WOORDEN }),
  leeg: leegNaam, voorbeelden: NAAM_VOORBEELDEN.map((v) => ({ sleutel: v.sleutel, titel: v.titel[w], vraag: v.vraag[w], maak: () => vanNaamVoorbeeld(v, w) })),
  stappen: { vraag: stapVraag, gegevens: stapGegevens, trainen: stapTrainen, toetsen: stapToetsen, gebruiken: stapGebruiken },
  ver: (p) => (p.woorden.length < MIN_WOORDEN ? 1 : p.m ? 4 : 2),
  omvang: (p) => vul(t('{n} woorden'), { n: p.woorden.length }),
  kaart: (p) => [[t('Verzint'), t('nieuwe woorden, letter voor letter')], [t('Kijkt naar'), p.terug === 1 ? t('de vorige letter') : vul(t('de vorige {n} letters'), { n: p.terug })],
    [t('Leerde van'), vul(t('{n} woorden'), { n: oefenWoorden(p).length })], ...(p.m ? [[t('Goede letter bij de toets'), vul(t('{n} kans'), { n: procent(toets(p).toets) })], [t('Oordeel'), OORDEEL_KORT()[toets(p).oordeel]]] as [string, string][] : [])],
  run: (p) => { const u = toets(p); return { i: [p.terug], d: p.woorden.length, k: controle(p.woorden), n: p.m!.n, o: u.oefen, t: u.toets }; },
  instelling: (_, [terug]) => [t('Hoeveel letters het model terugkijkt') + ': ' + terug],
  score: { naam: () => t('Kans op de goede letter, gemiddeld'), toon: procent, meer: true },
};
