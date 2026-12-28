/** Het Modellenlab, werkbank Een getal voorspellen: de vijf schermen. De rekenregels staan in modellenlab-core.ts. */
import { codeGetal } from './modellenlab-code.ts';
import {
  MAX_KOLOMMEN, MAX_RIJEN, MIN_RIJEN, VOORBEELDEN, buiten, ernaast, gebrek, kwadraat, leeg, leegGetal, leer, leesLijst, oefenRijen, ontspoord,
  stapgroottes, toets, toetsRijen, uitgeleerd, uitkomst, vanVoorbeeld, vreemdeRij, zegt, type Getal, type Lijn,
} from './modellenlab-core.ts';
import { controle, getal, type Extra } from './modellenlab-basis.ts';
import { blader, deelScherm, MAX_UITLEG, OORDEEL_KORT, UITLEG_STAPPEN, balk, chip, chips, doorgeschoten, esc, getalVeld, invulbaar, mooi, naamVeld, oordeelHtml, vul, type Bank, type Fouten, type Werk } from './modellenlab-gemeen.ts';
import { metPunt, toonTrainen, type FoutPunt } from './modellenlab-train.ts';
import { telling, toonNet, type Verbinding } from './modellenlab-kap.ts';
import { fmt } from './ai-motor.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';

/* ---------- Tekeningen ---------- */
const rond = (n: number): number => { const p = 10 ** Math.floor(Math.log10(n)); return [1, 2, 5, 10].map((f) => f * p).find((x) => x >= n * 0.999)!; };
interface Punt { x: number; y: number }
/** Punten in een vlak met assen, en een rechte lijn erdoorheen. */
function grafiek(punten: Punt[], lijn: ((x: number) => number) | null, xNaam: string, yNaam: string, gelijk = false): string {
  const bereik = (v: number[]): [number, number] => { let lo = Math.min(...v), hi = Math.max(...v); if (lo > 0 && lo < hi * 0.5) lo = 0; const r = (hi - lo || Math.abs(hi) || 1) * 0.08; return [lo === 0 ? 0 : lo - r, hi + r]; };
  const xs = punten.map((p) => p.x), ys = punten.map((p) => p.y), [x0, x1] = bereik(gelijk ? [...xs, ...ys] : xs), [y0, y1] = gelijk ? [x0, x1] : bereik(ys);
  const X = (x: number): number => 36 + ((x - x0) / (x1 - x0)) * 196, Y = (y: number): number => 140 - ((y - y0) / (y1 - y0)) * 122;
  const maat = (lo: number, hi: number, n: number): number[] => { const s = rond((hi - lo) / n), uit: number[] = []; for (let v = Math.ceil(lo / s) * s; v <= hi; v += s) uit.push(Math.abs(v) < s / 1e6 ? 0 : v); return uit; };
  const f = (n: number): string => n.toFixed(1);
  return '<svg class="ai-plot ml-plot" viewBox="0 0 240 172" role="img" aria-label="' + esc(vul(t('{n} punten. Naar rechts: {x}. Omhoog: {y}.'), { n: punten.length, x: xNaam, y: yNaam })) + '"><path d="M36 140H234M36 140V14" class="axis"/>' +
    maat(y0, y1, 4).map((v) => '<path d="M33 ' + f(Y(v)) + 'h3" class="axis"/><text x="31" y="' + f(Y(v) + 3) + '" class="lbl eind">' + fmt(v, 2) + '</text>').join('') +
    maat(x0, x1, 5).map((v) => '<path d="M' + f(X(v)) + ' 140v3" class="axis"/><text x="' + f(X(v)) + '" y="152" class="lbl">' + fmt(v, 2) + '</text>').join('') +
    '<text x="4" y="9" class="lbl begin">' + esc(yNaam) + '</text><text x="234" y="167" class="lbl eind">' + esc(xNaam) + '</text>' +
    '<svg x="36" y="14" width="198" height="126" viewBox="36 14 198 126">' + (lijn ? (gelijk ? '' : punten.map((p) => '<path d="M' + f(X(p.x)) + ' ' + f(Y(p.y)) + 'V' + f(Math.max(-500, Math.min(900, Y(lijn(p.x))))) + '" class="diff"/>').join('')) + '<path d="M36 ' + f(Y(lijn(x0))) + 'L234 ' + f(Y(lijn(x0 + ((x1 - x0) * 198) / 196))) + '" class="fitline"/>' : '') + '</svg>' +
    punten.map((p) => '<circle cx="' + f(X(p.x)) + '" cy="' + f(Y(p.y)) + '" r="4.5" class="pt"/>').join('') + '</svg>';
}
/** Met één kolom zie je de lijn zelf. Met meer kolommen zet het plaatje wat het model zegt naast wat het echt was. */
export function plaatje(p: Getal, m: Lijn | null, rijen: number[][]): string {
  const y = p.invoer.length;
  if (p.aan.length === 1) return grafiek(rijen.map((r) => ({ x: r[p.aan[0]], y: r[y] })), m && ((x) => uitkomst(m, [x])), p.invoer[p.aan[0]], p.uit);
  const l = m ?? leeg(p.aan);
  return grafiek(rijen.map((r) => ({ x: r[y], y: zegt(l, r, p.aan) })), (x) => x, t('Echt'), t('Het model zegt'), true) +
    '<p class="note">' + t('Een punt op de schuine lijn is precies goed voorspeld.') + '</p>';
}
const formule = (p: Getal, m: Lijn): string => '<p class="fiets-model">' + esc(p.uit) + ' = ' + m.w.map((v, i) => (i ? (v < 0 ? ' − ' : ' + ') : v < 0 ? '−' : '') + '<b>' + mooi(Math.abs(v)) + '</b> × ' + esc(p.invoer[p.aan[i]])).join('') + (m.b < 0 ? ' − ' : ' + ') + '<b>' + mooi(Math.abs(m.b)) + '</b></p>';

/* ---------- De vijf schermen ---------- */
function stapVraag({ p, vak, bewaar, kan }: Werk<Getal>): void {
  const kijk = () => { bewaar(); kan(p.uit && p.invoer.every(Boolean) ? '' : t('Geef eerst een naam aan wat je voorspelt en aan wat je al weet.')); };
  const teken = () => {
    vak.innerHTML = '<p class="lead">' + t('Een model leert het verband tussen wat je al weet en wat je wilt weten.') + '</p><div class="ml-velden">' +
      naamVeld('titel', t('Naam van je model'), p.titel, t('Bijvoorbeeld: mijn fietstocht')) + naamVeld('uit', t('Dit getal wil je voorspellen'), p.uit, t('Bijvoorbeeld: minuten')) +
      p.invoer.map((n, i) => '<div class="ml-kolom">' + naamVeld(String(i), p.invoer.length > 1 ? t('Dit weet je al') + ' (' + (i + 1) + ')' : t('Dit weet je al'), n, t('Bijvoorbeeld: kilometers')) + (p.invoer.length > 1 ? '<button type="button" class="btn icon-only" data-min="' + i + '" aria-label="' + t('Haal weg') + ': ' + esc(n || String(i + 1)) + '">' + icon('trash') + '</button>' : '') + '</div>').join('') + '</div>' +
      (p.invoer.length < MAX_KOLOMMEN ? '<div class="row"><button type="button" class="btn" data-meer>' + icon('plus') + t('Nog iets erbij') + '</button></div>' : '') +
      '<p class="note">' + t('Alles moet een getal zijn. Een ja of nee kan ook: neem 1 voor ja en 0 voor nee.') + '</p>';
    kijk();
  };
  vak.oninput = (e) => {
    const i = e.target as HTMLInputElement, k = i.dataset.naam, v = i.value.replace(/\s+/g, ' ').trim();
    if (!k) return;
    if (k === 'titel') p.titel = v; else if (k === 'uit') p.uit = v; else p.invoer[+k] = v;
    kijk();
  };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.meer !== undefined) { p.rijen.forEach((r) => r.splice(p.invoer.length, 0, 0)); p.invoer.push(''); }
    else if (b.dataset.min) { const k = +b.dataset.min; p.invoer.splice(k, 1); p.rijen.forEach((r) => r.splice(k, 1)); } else return;
    p.aan = p.invoer.map((_, i) => i); delete p.m; delete (p as Extra).log;
    teken();
    const velden = vak.querySelectorAll<HTMLElement>('[data-naam]'); velden[velden.length - 1].focus();
  };
  teken();
}

function stapGegevens({ p, vak, bewaar, kan }: Werk<Getal>): void {
  const namen = (): string[] => [...p.invoer, p.uit];
  let bewerk = -1;
  vak.innerHTML = '<div data-delen></div><p role="status" data-say></p><div class="stack" data-luik="0"><p class="lead" data-lead></p><div class="ml-tabel" data-tabel></div></div><div class="stack" data-luik="1"><form class="ml-rij" data-vorm>' + namen().map((n, i) => getalVeld('data-c="' + i + '"', esc(n))).join('') + '<div class="row" data-knoppen></div></form>' +
    '<details class="card fold"><summary>' + t('Een lijst plakken') + '</summary><label class="field"><span>' + t('Kopieer de rijen uit een rekenblad, met de kolommen in dezelfde volgorde als hierboven.') + '</span><textarea rows="4" data-lijst></textarea></label><div class="row"><button type="button" class="btn" data-plak>' + icon('paste') + t('Zet erbij') + '</button></div></details><div data-bordplek></div></div>';
  const deel = deelScherm(vak, vak.querySelector<HTMLElement>('[data-delen]')!, [t('Alle rijen'), t('Rij erbij')], p.rijen.length ? 0 : 1);
  const invoer = [...vak.querySelectorAll<HTMLInputElement>('[data-c]')], say = (s: string): void => { vak.querySelector('[data-say]')!.textContent = s; };
  const teken = (melding = '') => {
    const gek = vreemdeRij(p), g = gebrek(p);
    vak.querySelector('[data-lead]')!.textContent = vul(t('Je hebt {n} rijen. Elke rij is één meting.'), { n: p.rijen.length });
    vak.querySelector('[data-knoppen]')!.innerHTML = '<button type="submit" class="btn">' + icon(bewerk < 0 ? 'plus' : 'check') + (bewerk < 0 ? t('Zet erbij') : t('Bewaar de rij')) + '</button>' + (bewerk < 0 ? '' : '<button type="button" class="btn" data-weg>' + icon('trash') + t('Haal rij weg') + '</button><button type="button" class="btn" data-niet>' + icon('x') + t('Laat zo') + '</button>');
    blader(vak.querySelector<HTMLElement>('[data-tabel]')!, p.rijen.map((r, i) => '<tr class="' + (i === gek ? 'gek' : '') + (i === bewerk ? ' nu' : '') + '">' + r.map((x) => '<td>' + fmt(x, 3) + '</td>').join('') + '<td><button type="button" class="btn icon-only" data-pas="' + i + '" aria-label="' + vul(t('Rij {n} aanpassen'), { n: i + 1 }) + '">' + icon('pencil') + '</button></td></tr>'), 7, (rij) => (rij ? '<table class="groei-tabel"><thead><tr>' + namen().map((n) => '<th>' + esc(n) + '</th>').join('') + '<th><span class="sr-only">' + t('Aanpassen') + '</span></th></tr></thead><tbody>' + rij + '</tbody></table>' : ''));
    say(melding || (gek >= 0 ? vul(t('Rij {n} past niet bij de rest. Is het een typefout, of was die meting echt anders?'), { n: gek + 1 }) : ''));
    bewaar();
    kan(g === 'weinig' ? vul(t('Zet er minstens {n} rijen in.'), { n: MIN_RIJEN }) : g === 'zelfde' ? t('Meet ook andere waarden: zet er minstens drie verschillende in.') : '');
  };
  const klaar = (melding = '') => { bewerk = -1; invoer.forEach((x) => { x.value = ''; }); delete p.m; teken(melding); };
  vak.querySelector<HTMLFormElement>('[data-vorm]')!.onsubmit = (e) => {
    e.preventDefault();
    const r = invoer.map((x) => getal(x.value)), mis = r.findIndex((x) => Number.isNaN(x));
    if (mis >= 0) { say(vul(t('Vul bij {naam} een getal in.'), { naam: namen()[mis] })); invoer[mis].focus(); return; }
    if (bewerk >= 0) { p.rijen[bewerk] = r; klaar(); deel(0); return; }
    if (p.rijen.length >= MAX_RIJEN) return say(t('De lijst is vol. Haal eerst een rij weg.')); else p.rijen.push(r);
    klaar(); invoer[0].focus();
  };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.pas) { bewerk = +b.dataset.pas; invoer.forEach((x, i) => { x.value = invulbaar(p.rijen[bewerk][i]); }); teken(vul(t('Je past rij {n} aan.'), { n: bewerk + 1 })); deel(1); invoer[0].focus({ preventScroll: true }); }
    else if (b.dataset.weg !== undefined) { p.rijen.splice(bewerk, 1); klaar(); deel(0); }
    else if (b.dataset.niet !== undefined) { bewerk = -1; invoer.forEach((x) => { x.value = ''; }); teken(); deel(0); }
    else if (b.dataset.plak !== undefined) {
      const area = vak.querySelector<HTMLTextAreaElement>('[data-lijst]')!, l = leesLijst(area.value, namen().length), erbij = l.rijen.slice(0, MAX_RIJEN - p.rijen.length), over = l.over + l.rijen.length - erbij.length;
      if (!erbij.length) return say(vul(t('Geen bruikbare rijen gevonden. Elke rij heeft {n} getallen nodig.'), { n: namen().length }));
      p.rijen.push(...erbij); area.value = '';
      klaar(vul(t('{n} rijen erbij gezet.'), { n: erbij.length }) + (over ? ' ' + vul(t('{n} regels overgeslagen.'), { n: over }) : ''));
    }
  };
  teken();
}

function stapTrainen({ p, vak, bewaar, kan }: Werk<Getal>): void {
  const rijen = oefenRijen(p), y = p.invoer.length, r = rijen[0], maat = (): number => stapgroottes(rijen, p.aan)[p.maat], weg = (): boolean => ontspoord(m, rijen, p.aan);
  let m: Lijn = p.m ?? leeg(p.aan), n = p.m?.n ?? 0, lijn: FoutPunt[] = [];
  const punt = (): void => { lijn = metPunt(lijn, [n, ernaast(m, rijen, p.aan)]); };
  /* Een bewaard model weet zijn weg niet meer. Die is na te rekenen, want het begint altijd bij nul. */
  const eerder = (): void => { const nu = m, tot = n, sprong = Math.max(1, Math.ceil(tot / 200)), stap = maat(); m = leeg(p.aan); n = 0; punt(); while (n + sprong < tot) { m = leer(m, rijen, p.aan, stap, sprong); n += sprong; punt(); } m = nu; n = tot; punt(); };
  const zegt_ = (): number => zegt(m, r, p.aan);
  eerder();
  toonTrainen({
    vak, oefent: vul(t('Het model oefent op {n} rijen. De andere {k} blijven achter voor de toets.'), { n: rijen.length, k: p.rijen.length - rijen.length }),
    veel: 100, veelNaam: t('100 stappen'), perBeeld: 2, n: () => n,
    stap: () => { m = leer(m, rijen, p.aan, maat()); n++; punt(); return !weg(); },
    moment: () => ({ raadt: vul(t('Bij {x} zegt het model: {y}.'), { x: p.aan.map((k) => esc(p.invoer[k]) + ' = ' + fmt(r[k], 2)).join(', '), y: '<b>' + (weg() ? t('iets heel geks') : mooi(zegt_())) + '</b>' }), klopt: vul(t('Goed is {y}. Het zit er {d} naast.'), { y: '<b>' + mooi(r[y]) + '</b>', d: '<b>' + (weg() ? t('enorm') : mooi(Math.abs(zegt_() - r[y]))) + '</b>' }), uit: weg() ? t('iets heel geks') : mooi(zegt_()), getallen: [...m.w, m.b] }),
    uitNaam: t('Het antwoord'),
    stand: () => (weg() ? t('De fout is enorm.') : vul(t('Het zit er gemiddeld {d} naast.'), { d: '<b>' + mooi(ernaast(m, rijen, p.aan)) + '</b>' })),
    advies: () => (weg() ? doorgeschoten() : !n ? t('Het model weet nog niets: al zijn getallen zijn 0.') : uitgeleerd(m, rijen, p.aan) ? t('Uitgeleerd: verder oefenen maakt de fout bijna niet kleiner.') : t('De fout kan nog kleiner. Laat het model verder oefenen.')),
    kan: { naam: t('Wat het nu voorspelt'), teken: (el) => { el.innerHTML = plaatje(p, weg() ? null : m, rijen) + (weg() ? '' : formule(p, m)); } },
    lijn: () => lijn, lijnNamen: [t('Oefenrijen')], lijnUitleg: t('Na elke stap kijkt het model hoe ver het er nog naast zit. Hoe lager de lijn, hoe beter. Wordt hij vlak, dan leert het model bijna niets meer.'),
    instel: () => [vul(t('stap {m}'), { m: [t('Klein'), t('Middel'), t('Groot')][p.maat].toLowerCase() }) + (y > 1 ? ', ' + vul(t('ziet {k} van {n}'), { k: p.aan.length, n: y }) : ''),
      (y > 1 ? chips('ziet', t('Dit mag het model zien'), p.invoer.map((x, i) => chip('kolom', i, p.aan.includes(i), esc(x))).join('')) : '') + chips('maat', t('Grootte van de stap'), [t('Klein'), t('Middel'), t('Groot')].map((x, i) => chip('maat', i, i === p.maat, x)).join('')) + '<p class="note">' + t('Hoe ver de getallen per stap schuiven. Klein gaat langzaam, te groot schiet door.') + '</p>'],
    kies: (d) => {
      if (d.maat) { p.maat = +d.maat; opnieuw(); return '[data-maat="' + p.maat + '"]'; }
      if (!d.kolom) return null;
      const k = +d.kolom, na = p.aan.includes(k) ? p.aan.filter((x) => x !== k) : [...p.aan, k].sort((a, c) => a - c);
      if (!na.length) { vak.querySelector('[data-say]')!.textContent = t('Het model moet minstens één ding zien.'); return null; }
      p.aan = na; opnieuw(); return '[data-kolom="' + k + '"]';
    },
    opnieuw: () => opnieuw(), bewaar: () => { zet(); bewaar(); },
  });
  function opnieuw(): void { m = leeg(p.aan); n = 0; lijn = []; punt(); }
  function zet(): void { if (weg() || !n) delete p.m; else p.m = { ...m, n }; kan(p.m ? '' : t('Train eerst het model.')); }
  zet(); bewaar();
}

function stapToetsen({ p, vak, kan }: Werk<Getal>): void {
  const u = toets(p), rijen = toetsRijen(p), y = p.invoer.length, top = Math.max(u.oefen, u.toets, u.gok) || 1;
  const OORDEEL = {
    goed: t('Het model doet het ook goed op rijen die het nooit zag. Het heeft echt iets geleerd.'),
    gok: t('Het model is hier nauwelijks beter dan steeds het gemiddelde noemen. Misschien hangt dit getal van iets anders af, of is het verband geen rechte lijn.'),
    onthouden: t('Bij het oefenen zit het model er weinig naast, bij de toets veel meer. Het leerde ook toeval uit de oefenrijen. Meer rijen of minder kolommen kan helpen.'),
  };
  vak.innerHTML = '<div data-delen></div><div class="stack" data-luik="0"><p class="lead">' + vul(t('Deze {n} rijen zag het model nog nooit. Hoe ver zit het ernaast?'), { n: rijen.length }) + '</p>' +
    oordeelHtml(u.oordeel === 'goed', OORDEEL[u.oordeel]) +
    '<p class="ml-kop">' + vul(t('Gemiddeld ernaast, in {uit}'), { uit: esc(p.uit) }) + '</p><ul class="ml-balken">' + balk(t('Bij het oefenen'), u.oefen / top, mooi(u.oefen), 'oefen') + balk(t('Bij de toets'), u.toets / top, mooi(u.toets), 'toets') + balk(t('Steeds het gemiddelde'), u.gok / top, mooi(u.gok), 'gok') + '</ul>' +
    '</div><div class="ml-tabel" data-luik="1" data-tabel></div>';
  blader(vak.querySelector<HTMLElement>('[data-tabel]')!, rijen.map((r) => { const z = zegt(p.m!, r, p.aan); return '<tr>' + p.aan.map((k) => '<td>' + fmt(r[k], 3) + '</td>').join('') + '<td>' + fmt(r[y], 3) + '</td><td>' + mooi(z) + '</td><td>' + mooi(Math.abs(z - r[y])) + '</td></tr>'; }), 7, (rij) => '<table class="groei-tabel"><thead><tr>' + [...p.aan.map((k) => esc(p.invoer[k])), t('Echt'), t('Model'), t('Ernaast')].map((x) => '<th>' + x + '</th>').join('') + '</tr></thead><tbody>' + rij + '</tbody></table>');
  deelScherm(vak, vak.querySelector<HTMLElement>('[data-delen]')!, [t('Uitslag'), t('Rij voor rij')]);
  kan('');
}

function stapGebruiken({ p, vak }: Werk<Getal>): void {
  const o = oefenRijen(p), midden = (k: number): number => [...o.map((r) => r[k])].sort((a, b) => a - b)[Math.floor(o.length / 2)];
  const x = p.invoer.map((_, k) => midden(k));
  vak.innerHTML = '<p class="lead">' + t('Vul iets nieuws in. Het model voorspelt de uitkomst.') + '</p><div class="ml-rij">' + p.aan.map((k) => getalVeld('data-x="' + k + '"', esc(p.invoer[k]), invulbaar(x[k]))).join('') + '</div>' +
    '<div class="ml-uit" role="status"><small>' + esc(p.uit) + '</small><b data-uit></b><p data-let></p></div>';
  const reken = () => {
    const mis = p.aan.find((k) => Number.isNaN(x[k])), uit = vak.querySelector('[data-uit]')!, let_ = vak.querySelector('[data-let]')!;
    if (mis !== undefined) { uit.textContent = '…'; let_.textContent = vul(t('Vul bij {naam} een getal in.'), { naam: p.invoer[mis] }); return; }
    const ver = buiten(p, x);
    uit.textContent = mooi(zegt(p.m!, x, p.aan));
    let_.textContent = ver.length ? vul(t('Let op: bij {naam} ligt dit buiten alles waar het model op oefende. Vertrouw het antwoord niet zomaar.'), { naam: p.invoer[ver[0]] }) : '';
  };
  vak.oninput = (e) => { const i = e.target as HTMLInputElement; if (i.dataset.x) { x[+i.dataset.x] = getal(i.value); reken(); } };
  reken();
}

function fouten(p: Getal): Fouten {
  const o = oefenRijen(p), y = p.invoer.length, maat = stapgroottes(o, p.aan)[p.maat]; let m: Lijn = p.m ?? leeg(p.aan), n = 0;
  const rijen = o.slice(0, MAX_UITLEG).map((r) => { const z = zegt(m, r, p.aan), mis = Math.abs(z - r[y]); return { in: p.aan.map((k) => p.invoer[k] + ': ' + fmt(r[k], 3)).join(' · '), goed: fmt(r[y], 3), zegt: mooi(z), som: mooi(mis) + ' ' + t('ernaast') + ', ' + mooi(mis) + ' × ' + mooi(mis) + ' = ' + mooi(mis * mis), fout: mis * mis }; });
  const verloop: Fouten['verloop'] = [[0, kwadraat(m, o, p.aan)]];
  for (const tot of UITLEG_STAPPEN) { m = leer(m, o, p.aan, maat, tot - n); n = tot; const v = kwadraat(m, o, p.aan); if (!(v < 1e9)) break; verloop.push([tot, v]); }
  return {
    stappen: p.m?.n ?? 0, rijen, meer: o.length - rijen.length, verloop, toon: mooi,
    antwoord: vul(t('In elke rij die je invulde staat ook {uit}. Dat is gemeten, dus dat is het goede antwoord. Het model krijgt de rest van de rij en moet dat getal raden.'), { uit: '<b>' + esc(p.uit) + '</b>' }),
    maat: t('De fout is het verschil tussen wat het model zegt en wat er in je rij staat, maal zichzelf. Zo telt te hoog net zo zwaar als te laag, en telt één grote misser zwaarder dan een paar kleine.'),
  };
}
const UITLEG = { vraag: t('Hier is het antwoord een getal, zoals minuten of graden.'), gegevens: t('Elke rij is één voorbeeld. Het laatste getal is het goede antwoord.'), trainen: '', toetsen: t('De uitslag is hoe ver het model er gemiddeld naast zit, in dezelfde eenheid als je metingen.'), gebruiken: t('Het model vult je getallen in zijn formule in en rekent de uitkomst uit.') };
function kap({ p, vak }: { p: Getal; vak: HTMLElement }): void {
  const m = { w: [...p.m!.w], b: p.m!.b }, t_ = toetsRijen(p), y = p.invoer.length, alle = p.rijen; let nr = 0;
  const breed = (k: number): number => { const v = alle.map((r) => r[k]); return Math.max(...v) - Math.min(...v) || 1; }, hoog = breed(y), eerst = ernaast(p.m!, t_, p.aan);
  const verbindingen: Verbinding[] = p.aan.map((k, i): Verbinding => ({ laag: 0, van: i, naar: 0, ruim: Math.max(Math.abs(m.w[i]), hoog / breed(k)), zwaar: () => (Math.abs(m.w[i]) * breed(k)) / hoog, lees: () => m.w[i], zet: (v) => { m.w[i] = v; } }));
  verbindingen.push({ laag: 0, van: p.aan.length, naar: 0, ruim: Math.max(Math.abs(m.b), hoog), zwaar: () => Math.abs(m.b) / hoog, lees: () => m.b, zet: (v) => { m.b = v; } });
  const min = (v: number): string => (v < 0 ? '−' : '') + mooi(Math.abs(v));
  toonNet(vak, {
    lagen: [[...p.aan.map((k) => p.invoer[k]), '1'], [p.uit]], verbindingen,
    waarden: () => [[...p.aan.map((k) => alle[nr][k]), 1], [zegt(m, alle[nr], p.aan)]],
    uitleg: telling(m.w.length, 1) + ' ' + t('Elk getal links gaat maal zijn gewicht, en rechts wordt alles opgeteld.'),
    betekenis: (v) => (v.van < p.aan.length ? vul(t('Komt er 1 bij {in}, dan verandert {uit} met {n}.'), { in: esc(p.invoer[p.aan[v.van]]), uit: esc(p.uit), n: min(v.lees()) }) : vul(t('Dit is {uit} als links alles 0 is.'), { uit: esc(p.uit) })) +
      '<br><span class="ml-som">' + p.aan.map((k, i) => fmt(alle[nr][k], 3) + ' × ' + min(m.w[i])).join(' + ') + ' + ' + min(m.b) + ' = <b>' + min(zegt(m, alle[nr], p.aan)) + '</b></span> ' + t('Echt was het') + ' ' + fmt(alle[nr][y], 3) + '.',
    effect: () => { const nu = ernaast(m, t_, p.aan), top = Math.max(nu, eerst) || 1; return '<p class="ml-kop">' + vul(t('Gemiddeld ernaast bij de toets, in {uit}'), { uit: esc(p.uit) }) + '</p><ul class="ml-balken">' + balk(t('Zoals getraind'), eerst / top, mooi(eerst), 'oefen') + balk(t('Met jouw gewichten'), nu / top, mooi(nu), 'toets') + '</ul>'; },
    code: () => codeGetal(p, m),
    ander: () => { nr = (nr + 1) % alle.length; },
  });
}

const w = lang === 'en' ? 1 : 0;
export const GETAL: Bank<Getal> = {
  titel: () => t('Een getal voorspellen'), sub: () => t('Zoals hoe lang een fietsrit duurt'), icoon: 'voortgang',
  eigen: () => vul(t('Je vult zelf minstens {n} metingen in'), { n: MIN_RIJEN }),
  leeg: leegGetal, voorbeelden: VOORBEELDEN.map((v) => ({ sleutel: v.sleutel, titel: v.titel[w], vraag: v.vraag[w], maak: () => vanVoorbeeld(v, w) })),
  stappen: { vraag: stapVraag, gegevens: stapGegevens, trainen: stapTrainen, toetsen: stapToetsen, gebruiken: stapGebruiken },
  ver: (p) => (!p.uit || !p.invoer.every(Boolean) ? 0 : gebrek(p) ? 1 : p.m ? 4 : 2),
  omvang: (p) => vul(t('{n} rijen'), { n: p.rijen.length }),
  kaart: (p) => {
    const o = oefenRijen(p), rand = (k: number): string => { const v = o.map((r) => r[k]); return fmt(Math.min(...v), 3) + ' ' + t('tot') + ' ' + fmt(Math.max(...v), 3); };
    return [[t('Voorspelt'), p.uit], [t('Kijkt naar'), p.aan.map((k) => p.invoer[k] + (o.length ? ' (' + rand(k) + ')' : '')).join(', ')], [t('Leerde van'), vul(t('{n} rijen'), { n: o.length })],
      ...(p.m ? [[t('Zit er vaak naast met'), mooi(toets(p).toets)], [t('Oordeel'), OORDEEL_KORT()[toets(p).oordeel]]] as [string, string][] : [])];
  },
  kap, fouten, uitleg: (s) => UITLEG[s],
  run: (p) => { const u = toets(p); return { i: [p.maat, p.aan.reduce((s, k) => s + 2 ** k, 0)], d: p.rijen.length, k: controle(p.rijen), n: p.m!.n, o: u.oefen, t: u.toets }; },
  instelling: (p, [maat, ziet]) => [t('Grootte van de stap') + ': ' + ([t('Klein'), t('Middel'), t('Groot')][maat] ?? ''), t('Het model ziet') + ': ' + p.invoer.filter((_, k) => (ziet >> k) & 1).join(', ')],
  score: { naam: (p) => vul(t('Gemiddeld ernaast, in {uit}'), { uit: p.uit }), toon: mooi, meer: false },
};
