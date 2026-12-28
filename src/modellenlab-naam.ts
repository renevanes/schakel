/** Het Modellenlab, werkbank Namen verzinnen: de vijf schermen. De rekenregels staan in modellenlab-naam-core.ts. */
import { controle } from './modellenlab-basis.ts';
import { TEKENS, letterFout, letterGetallen, letterKansen, letterStap, verzinVijf, voorbeelden, type Lettermodel } from './ai-groei-core.ts';
import {
  MAX_LETTERS, MAX_STAPPEN, MAX_WOORDEN, MIN_WOORDEN, NAAM_VOORBEELDEN, STAP, WARMTE, beginLeren, besteStap, leegNaam, leerVerder, leesWoorden, lerenVan, letterKans, oefenWoorden, onthoud, toets, toetsWoorden, vanNaamVoorbeeld, type Naam,
} from './modellenlab-naam-core.ts';
import { toonTrainen, type FoutPunt } from './modellenlab-train.ts';
import { deelScherm, MAX_UITLEG, OORDEEL_KORT, UITLEG_STAPPEN, balk, chip, chips, esc, naamVeld, oordeelHtml, procent, vul, type Bank, type Fouten, type Werk } from './modellenlab-gemeen.ts';
import { fmt } from './ai-motor.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';

/** Vijf verzonnen namen. Een groene rand betekent: dit woord stond al in de lijst. */
const verzonnen = (p: Naam, m: Lettermodel, warmte = WARMTE[1], begin = ''): string => verzinVijf(m, Math.random, warmte, begin).map((x) => { const echt = p.woorden.includes(x.toLowerCase()); return '<span' + (echt ? ' class="echt"' : '') + '>' + x + (echt ? ' <small>' + t('staat in je lijst') + '</small>' : '') + '</span>'; }).join('');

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
  let l = lerenVan(p), hier = false, beeld = 0;
  const oefen = oefenWoorden(p), k = toetsWoorden(p).length;
  /* Het voorbeeld bij een stap: de letters die het vaakst na elkaar komen, want daar is het leren het best te zien. */
  const tel = new Map<string, number>(), sleutel = (r: number[]): string => r.join(), vol = (r: number[]): boolean => r.every((x) => x > 0);
  for (const w of oefen) for (const r of voorbeelden([w], p.terug)) if (vol(r)) tel.set(sleutel(r), (tel.get(sleutel(r)) ?? 0) + 1);
  const vaakst = [...tel].sort((a, c) => c[1] - a[1])[0]?.[0], plekIn = (w: string): number => voorbeelden([w], p.terug).findIndex((r) => sleutel(r) === vaakst), woord = oefen.find((w) => plekIn(w) >= 0) ?? oefen[0], plek = Math.max(0, plekIn(woord));
  const opnieuw = (): void => { delete p.m; l = beginLeren(p); onthoud(p, l); hier = false; beeld = 0; };
  const zet = (): void => { if (l.n) p.m = { n: l.n }; else delete p.m; kan(l.n ? '' : t('Train eerst het model.')); };
  toonTrainen({
    vak, oefent: vul(t('Het model oefent op {n} woorden. De andere {k} blijven achter voor de toets.'), { n: oefen.length, k }),
    veel: 50, veelNaam: t('50 stappen'), perBeeld: 1, max: MAX_STAPPEN, n: () => l.n,
    stap: () => { hier = false; return leerVerder(l); },
    moment: () => {
      const r = voorbeelden([woord], p.terug)[plek], kansen = letterKansen(l.model, r), goed = r[p.terug], top = kansen.indexOf(Math.max(...kansen)), letter = (i: number): string => (i ? '<b>' + String.fromCharCode(96 + i) + '</b>' : t('het einde')), vooraf = '<b>' + woord.slice(0, plek) + '</b>';
      return { raadt: l.n ? vul(t('Welke letter komt na {x}? Het model denkt: {y} ({p}).'), { x: vooraf, y: letter(top), p: procent(kansen[top]) }) : vul(t('Welke letter komt na {x}? Alle letters krijgen nog evenveel kans.'), { x: vooraf }),
        klopt: vul(t('In {w} is het {y}. Die kreeg {p} kans.'), { w: '<i>' + woord + '</i>', y: letter(goed), p: '<b>' + procent(kansen[goed]) + '</b>' }), uit: procent(kansen[goed]), getallen: l.model.w };
    },
    uitNaam: t('De kans op de goede letter'),
    stand: () => vul(t('De goede letter krijgt gemiddeld {p} kans.'), { p: '<b>' + procent(Math.exp(-letterFout(l.model, l.oefen))) + '</b>' }),
    advies: () => (!l.n ? t('Alle letters zijn nog even waarschijnlijk, dus er komt onzin uit.')
      : hier ? t('Dit is het beste moment. Ga verder naar de toets.')
        : best() !== null ? t('Het model oefende te lang en leert de lijst uit het hoofd. Ga terug naar het beste moment.')
          : l.n >= MAX_STAPPEN ? t('Verder trainen kan hier niet. Je model is klaar voor de toets.') : t('De fout op nieuwe woorden daalt nog. Laat het model verder oefenen.')),
    /* Nieuwe namen bij elk beeld is niet te lezen: tijdens het trainen wisselen ze een paar keer per seconde. */
    kan: { naam: t('Wat het nu verzint'), teken: (el, snel) => { if (!snel || beeld++ % 12 === 0) el.innerHTML = '<p class="groei-namen">' + verzonnen(p, l.model) + '</p><p class="note">' + t('Letter voor letter bedacht. Hoe beter het model raadt, hoe meer het op echte woorden lijkt.') + '</p>'; } },
    lijn: () => (l.lijn[l.lijn.length - 1][0] === l.n ? l.lijn : [...l.lijn, [l.n, letterFout(l.model, l.oefen), letterFout(l.model, l.toets)] as FoutPunt]),
    lijnNamen: [t('Oefenwoorden'), t('Nieuwe woorden')], lijnUitleg: vul(t('Hoe lager, hoe beter. De lijn Nieuwe woorden gaat over {k} woorden die het model nooit oefent. Dalen ze allebei, dan leert het model echt.'), { k }),
    best: () => best(), bestUitleg: () => t('Bij de stippellijn was de fout op nieuwe woorden het kleinst. Daarna leert het model de oefenwoorden uit het hoofd en wordt het slechter in nieuwe woorden.'),
    naarBest: (n) => { opnieuw(); while (l.n < n) leerVerder(l); hier = true; },
    instel: () => [vul(p.terug === 1 ? t('kijkt 1 letter terug') : t('kijkt {n} letters terug'), { n: p.terug }), chips('terug', t('Hoeveel letters het model terugkijkt'), [1, 2, 3].map((x) => chip('terug', x, x === p.terug, String(x))).join('')) + '<p class="note">' + t('Met meer letters terug raadt het beter, maar leert het de lijst ook sneller uit het hoofd.') + '</p>'],
    kies: (d) => { if (!d.terug) return null; p.terug = +d.terug; opnieuw(); return '[data-terug="' + p.terug + '"]'; },
    opnieuw, bewaar: () => { zet(); bewaar(); },
  });
  /** Het beste moment, als het model daar duidelijk voorbij is. */
  function best(): number | null { const b = besteStap(l), nu = l.lijn[l.lijn.length - 1], top = l.lijn.find((r) => r[0] === b)!; return b > 0 && l.n - b >= 20 && nu[2] > top[2] + 0.005 ? b : null; }
  zet();
}

function stapToetsen({ p, vak, kan }: Werk<Naam>): void {
  const u = toets(p), m = lerenVan(p).model, w = toetsWoorden(p).slice(0, 6);
  const OORDEEL = {
    goed: t('Het model kan ook nieuwe woorden aardig voorspellen. Het leerde hoe jouw woorden in elkaar zitten.'),
    gok: t('Bij nieuwe woorden gokt het model nog bijna. Train verder, of geef het meer woorden die op elkaar lijken.'),
    onthouden: t('De oefenwoorden kent het model goed, nieuwe woorden veel minder. Het leerde de lijst uit het hoofd. Meer woorden, minder stappen of minder letters terug kan helpen.'),
  };
  vak.innerHTML = '<div data-delen></div><div class="stack" data-luik="0"><p class="lead">' + vul(t('Deze {n} woorden zag het model nog nooit. Hoe goed raadt het elke volgende letter?'), { n: toetsWoorden(p).length }) + '</p>' + oordeelHtml(u.oordeel === 'goed', OORDEEL[u.oordeel]) +
    '<p class="ml-kop">' + t('Kans op de goede letter, gemiddeld') + '</p><ul class="ml-balken">' + ([[t('Oefenwoorden'), u.oefen, 'oefen'], [t('Nieuwe woorden'), u.toets, 'toets'], [t('Zomaar een letter'), u.gok, 'gok']] as const).map(([n, v, k]) => balk(n, v / Math.max(u.oefen, u.toets, u.gok), procent(v), k)).join('') + '</ul>' +
    '</div><div class="stack" data-luik="1"><p class="ml-kop">' + t('Hoe donkerder, hoe beter het model de letter zag aankomen') + '</p><div class="ml-letters">' + w.map((x) => { const k = letterKans(m, x); return '<p>' + [...x].map((c, i) => '<span style="--k:' + Math.round(Math.min(1, Math.sqrt(k[i])) * 75) + '%" title="' + procent(k[i]) + '">' + c + '</span>').join('') + '</p>'; }).join('') + '</div></div>';
  deelScherm(vak, vak.querySelector<HTMLElement>('[data-delen]')!, [t('Uitslag'), t('Letter voor letter')]);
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

function fouten(p: Naam): Fouten {
  const bron = lerenVan(p), d = bron.oefen, w = oefenWoorden(p); let m = bron.model, n = 0;
  const letter = (k: number): string => (k ? String.fromCharCode(96 + k) : t('einde'));
  /* De eerste woorden, letter voor letter. */
  const rijen = w.slice(0, 3).flatMap((woord) => voorbeelden([woord], p.terug).map((r, i) => ({ r, voor: woord.slice(0, i) }))).slice(0, MAX_UITLEG)
    .map(({ r, voor }) => { const k = letterKansen(m, r)[r[m.terug]], fout = -Math.log(Math.max(k, 1e-9)); return { in: voor || t('begin'), goed: letter(r[m.terug]), zegt: vul(t('{n} kans op {naam}'), { n: procent(k), naam: letter(r[m.terug]) }), som: fmt(fout, 2), fout }; });
  const verloop: Fouten['verloop'] = [[0, letterFout(m, d)]];
  for (const tot of UITLEG_STAPPEN) { for (; n < tot; n++) m = letterStap(m, d, STAP); verloop.push([tot, letterFout(m, d)]); }
  return {
    stappen: p.m?.n ?? 0, rijen, meer: d.length - rijen.length, verloop, toon: (v) => fmt(v, 2),
    antwoord: t('Het goede antwoord is de letter die in jouw woord echt volgt. Het model krijgt het begin van een woord en moet de volgende letter raden. Zo levert één woord een heel rijtje voorbeelden op.'),
    maat: t('Het model geeft elke letter een kans. De fout zegt hoe verrast het was door de echte letter. Bij 100% kans is de fout 0. Bij 50% is hij 0,7, bij 10% al 2,3. (De fout is de natuurlijke logaritme van de kans, met een min ervoor.)'),
  };
}
const UITLEG = { vraag: t('Hier voorspelt het model steeds de volgende letter. Uit al die letters samen komt een nieuwe naam.'), gegevens: t('Je woorden zijn de voorbeelden. Het goede antwoord hoef je niet apart te geven: het is steeds de letter die volgt.'), trainen: '', toetsen: t('De uitslag is hoeveel kans het model gemiddeld gaf aan de letter die echt volgde.'), gebruiken: t('Het model kiest een letter, kijkt wat er daarna kan komen en gaat zo door tot het einde.') };
function kap({ p, vak }: { p: Naam; vak: HTMLElement }): void {
  const bron = lerenVan(p).model, m: Lettermodel = { terug: bron.terug, w: Float64Array.from(bron.w) }, T = TEKENS, letter = (k: number): string => (k ? String.fromCharCode(96 + k) : '·');
  /* Begin bij de sterkste verbinding met de letter die er vlak voor staat. */
  let plek = m.terug - 1, top = plek * T * T; for (let i = top; i < m.w.length; i++) if (m.w[i] > m.w[top]) top = i;
  let na = Math.floor(top / T) % T, dan = top % T;
  const hier = (): number => (plek * T + na) * T + dan, keus = (key: string, label: string, v: number, eerste: string): string => '<label class="field"><span>' + label + '</span><select data-' + key + '>' + Array.from({ length: T }, (_, k) => '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + (k ? letter(k) : eerste) + '</option>').join('') + '</select></label>';
  const kaart = (): string => {
    let s = '', erg = 0.01; for (let i = 0; i < T * T; i++) erg = Math.max(erg, Math.abs(m.w[plek * T * T + i]));
    for (let a = 0; a < T; a++) { s += '<text x="6" y="' + (a * 8 + 20) + '">' + letter(a) + '</text><text x="' + (a * 8 + 16) + '" y="9">' + letter(a) + '</text>'; for (let b = 0; b < T; b++) { const v = m.w[(plek * T + a) * T + b]; if (Math.abs(v) > erg / 40) s += '<rect x="' + (b * 8 + 12) + '" y="' + (a * 8 + 13) + '" width="8" height="8" class="' + (v < 0 ? 'min' : 'plus') + '" opacity="' + Math.sqrt(Math.abs(v) / erg).toFixed(2) + '"/>'; } }
    return '<svg class="ml-net ml-raster" viewBox="0 0 232 232" role="img" aria-label="' + t('Alle gewichten in een raster: links de letter die er staat, boven de letter die volgt.') + '">' + s + '<rect x="' + (dan * 8 + 11) + '" y="' + (na * 8 + 12) + '" width="10" height="10" class="kies"/></svg>';
  };
  vak.innerHTML = '<p>' + vul(t('Dit model heeft {n} parameters. Voor elke letter die er staat en elke letter die kan volgen is er één gewicht: het aantal punten dat die volgende letter krijgt.'), { n: letterGetallen(m) }) + '</p><div data-plek></div>' +
    '<p class="ml-legenda ml-lijnen"><span><i class="plus"></i>' + t('punten erbij') + '</span><span><i class="min"></i>' + t('punten eraf') + '</span></p><div class="ml-tik" data-raster></div><div class="ml-twee ml-keus" data-keus></div><label class="field ml-schuif"><span>' + t('Gewicht') + ': <b data-gewicht></b></span><input type="range" min="-8" max="8" step="0.1" data-schuif></label>' +
    '<p data-zin></p><p class="ml-kop">' + t('Dit verzint het nu') + '</p><p class="groei-namen" data-namen role="status"></p><div class="row"><button type="button" class="btn" data-herstel>' + icon('undo') + t('Zet terug') + '</button><button type="button" class="btn" data-verzin>' + icon('redo') + t('Verzin vijf namen') + '</button></div>';
  const q = <E extends HTMLElement>(s: string): E => vak.querySelector<E>(s)!;
  const namen = () => { q('[data-namen]').innerHTML = verzonnen(p, m); };
  const verfris = () => {
    q('[data-raster]').innerHTML = kaart(); q('[data-gewicht]').textContent = fmt(m.w[hier()], 2);
    q('[data-zin]').innerHTML = vul(t('Staat er een {a}, dan krijgt de {b} {n} punten. De letter met de meeste punten krijgt de grootste kans.'), { a: '<b>' + letter(na) + '</b>', b: '<b>' + letter(dan) + '</b>', n: '<b>' + fmt(m.w[hier()], 2) + '</b>' }) + (na && dan ? '' : ' ' + t('Het teken · is het begin of het einde van het woord.'));
    q<HTMLButtonElement>('[data-herstel]').disabled = m.w.every((v, i) => v === bron.w[i]);
  };
  const kies = () => {
    q('[data-plek]').innerHTML = m.terug < 2 ? '' : chips('plek', t('Welke letter telt mee'), Array.from({ length: m.terug }, (_, i) => m.terug - 1 - i).map((i) => chip('plek', i, i === plek, i === m.terug - 1 ? t('De vorige') : vul(t('{n} terug'), { n: m.terug - i }))).join(''));
    q('[data-keus]').innerHTML = keus('na', t('Er staat'), na, t('begin')) + keus('dan', t('Dan volgt'), dan, t('einde'));
    q<HTMLInputElement>('[data-schuif]').value = String(m.w[hier()]); verfris();
  };
  vak.oninput = (e) => {
    const i = e.target as HTMLInputElement;
    if (i.dataset.schuif !== undefined) { m.w[hier()] = Number(i.value); verfris(); namen(); }
    else if (i.dataset.na !== undefined) { na = +i.value; kies(); q('[data-na]').focus(); } else if (i.dataset.dan !== undefined) { dan = +i.value; kies(); q('[data-dan]').focus(); }
  };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button'), svg = (e.target as Element).closest<SVGElement>('[data-raster] svg');
    if (svg) { const r = svg.getBoundingClientRect(), x = Math.floor((((e.clientX - r.left) / r.width) * 232 - 12) / 8), y = Math.floor((((e.clientY - r.top) / r.height) * 232 - 13) / 8); if (x >= 0 && x < T && y >= 0 && y < T) { na = y; dan = x; kies(); } }
    else if (b?.dataset.plek) { plek = +b.dataset.plek; kies(); q('[data-plek="' + plek + '"]').focus(); }
    else if (b?.dataset.herstel !== undefined) { m.w.set(bron.w); kies(); namen(); }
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
  kap, fouten, uitleg: (s) => UITLEG[s],
  run: (p) => { const u = toets(p); return { i: [p.terug], d: p.woorden.length, k: controle(p.woorden), n: p.m!.n, o: u.oefen, t: u.toets }; },
  instelling: (_, [terug]) => [t('Hoeveel letters het model terugkijkt') + ': ' + terug],
  score: { naam: () => t('Kans op de goede letter, gemiddeld'), toon: procent, meer: true },
};
