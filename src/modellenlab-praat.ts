/** Het Modellenlab, werkbank Leren praten: de vijf schermen en de motorkap. Het model staat in modellenlab-praat-core.ts. */
import { controle } from './modellenlab-basis.ts';
import {
  EINDE, MATEN, MAX_BLOKKEN, MAX_LEREN, MAX_TEKENS, MAX_VRAGEN, MIN_BLOKKEN, PER_STAP, PRAAT_VOORBEELDEN, antwoordWoorden, beginPraat, eersteWoord, klopt, leegPraat, leesGesprek, maakBlok, praatFout, praatGebrek, praatGok, praatOordeel, praatSleutel, praatStap,
  praatToets, vanPraatVoorbeeld, verdeelPraat, vraagWoorden, zeg, type Praat, type PraatLeren, type Zin,
} from './modellenlab-praat-core.ts';
import { kansenNa, lees, plekken, type Deel, type PraatNet } from './praat-net.ts';
import { toonTrainen } from './modellenlab-train.ts';
import { blader, deelScherm, MAX_UITLEG, OORDEEL_KORT, balk, chip, chips, esc, naamVeld, oordeelHtml, procent, tabs, vul, type Bank, type Fouten, type Werk } from './modellenlab-gemeen.ts';
import { kijkvak } from './modellenlab-kijkvak.ts';
import { praatNetSvg } from './modellenlab-net.ts';
import { fmt } from './ai-motor.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';
import { scoped } from './profiles.ts';

/* ---------- De gewichten op dit toestel ---------- */
const OPSLAG = 'schakel.labnet';
interface Bewaard { s: number; n: number; w: string }
const lijstje = (): Bewaard[] => { try { const x = JSON.parse(localStorage.getItem(scoped(OPSLAG)) ?? '[]') as Bewaard[]; return Array.isArray(x) ? x : []; } catch { return []; } };
function bewaarNet(p: Praat, l: PraatLeren): void {
  let bin = ''; for (const b of new Uint8Array(l.net.w.buffer)) bin += String.fromCharCode(b);
  const s = praatSleutel(p);
  try { localStorage.setItem(scoped(OPSLAG), JSON.stringify([{ s, n: l.n, w: btoa(bin) }, ...lijstje().filter((x) => x.s !== s)].slice(0, 3))); } catch { /* dan traint het model de volgende keer opnieuw */ }
}
let laatst: { s: number; l: PraatLeren } | null = null;
/** Het getrainde model, uit het geheugen of van dit toestel. null: het moet eerst opnieuw trainen. */
function haalNet(p: Praat): PraatLeren | null {
  const s = praatSleutel(p), n = p.m?.n ?? 0;
  if (laatst?.s === s && laatst.l.n === n) return laatst.l;
  if (!n) { laatst = { s, l: beginPraat(p) }; return laatst.l; }
  const b = lijstje().find((x) => x.s === s && x.n === n);
  if (!b) return null;
  try { laatst = { s, l: beginPraat(p, new Float32Array(Uint8Array.from(atob(b.w), (c) => c.charCodeAt(0)).buffer), n) }; return laatst.l; } catch { return null; }
}
/** Het model van p; de werkbank zorgt vooraf dat het er is (klaarzetten). */
const net = (p: Praat): PraatLeren => haalNet(p) ?? beginPraat(p);
/** Traint een model opnieuw als de gewichten niet op dit toestel staan, een paar stappen per beeld. */
function klaarzetten(p: Praat, vak: HTMLElement, dan: () => void): void {
  if (haalNet(p)) { dan(); return; }
  const l = beginPraat(p), doel = p.m!.n;
  vak.innerHTML = '<p class="lead">' + t('Je toestel traint dit model opnieuw. Dat duurt even.') + '</p><progress class="ml-wacht" max="' + doel + '" value="0" aria-label="' + t('Trainen') + '"></progress>';
  const balkje = vak.querySelector('progress')!;
  const ronde = () => {
    if (!vak.isConnected) return;
    const tot = performance.now() + 40; while (l.n < doel && performance.now() < tot) praatStap(l);
    balkje.value = l.n;
    if (l.n < doel) setTimeout(ronde); else { laatst = { s: praatSleutel(p), l }; p.m = praatToets(p, l); bewaarNet(p, l); dan(); }
  };
  ronde();
}

/* ---------- De vijf schermen ---------- */
function stapVraag({ p, vak, bewaar, kan }: Werk<Praat>): void {
  vak.innerHTML = '<p class="lead">' + t('Je geeft het model vragen met een antwoord erbij. Het leert daaruit om zelf antwoorden te schrijven, woord voor woord.') + '</p><div class="ml-velden">' + naamVeld('titel', t('Naam van je model'), p.titel, t('Bijvoorbeeld: hulp voor mijn club')) + '</div>' +
    '<p>' + t('Het werkt met aandacht (attention), net als een grote chatbot: bij elk woord dat het schrijft kijkt het terug naar je vraag. Alleen is dit model heel klein en kent het alleen de woorden die jij het geeft.') + '</p>';
  vak.oninput = (e) => { p.titel = (e.target as HTMLInputElement).value.replace(/\s+/g, ' ').trim(); bewaar(); };
  kan('');
}

function stapGegevens({ p, vak, bewaar, kan }: Werk<Praat>): void {
  let bewerk = -1;
  vak.innerHTML = '<div data-delen></div><p role="status" data-say></p><div class="stack" data-luik="0"><p class="lead" data-lead></p><div data-lijst></div></div><div class="stack" data-luik="1"><form class="ml-velden" data-vorm><label class="field"><span>' + t('Vragen, elk op een eigen regel') + '</span><textarea rows="4" maxlength="' + MAX_TEKENS * MAX_VRAGEN + '" data-vragen></textarea></label><label class="field"><span>' + t('Antwoord') + '</span><input type="text" autocomplete="off" maxlength="' + MAX_TEKENS + '" data-antwoord></label><div class="row" data-knoppen></div></form>' +
    '<p class="note">' + t('Stel dezelfde vraag op drie of vier manieren. Dan leert het model waar het om gaat, en blijft er één manier over voor de toets.') + '</p></div><div class="stack" data-luik="2">' +
    '<label class="field"><span>' + t('Zet elke vraag op een regel en het antwoord eronder, met een streepje ervoor.') + '</span><textarea rows="5" data-plaktekst placeholder="' + t('Hoe laat begint de training?&#10;Wanneer is de training?&#10;- De training begint om zeven uur.') + '"></textarea></label><div class="row"><button type="button" class="btn" data-plak>' + icon('paste') + t('Zet erbij') + '</button><button type="button" class="btn" data-alles>' + icon('trash') + t('Alles weg') + '</button></div></div>';
  const deel = deelScherm(vak, vak.querySelector<HTMLElement>('[data-delen]')!, [t('Antwoorden'), t('Eentje erbij'), t('Veel tegelijk')], p.blokken.length ? 0 : 1);
  const vragen = vak.querySelector<HTMLTextAreaElement>('[data-vragen]')!, antwoord = vak.querySelector<HTMLInputElement>('[data-antwoord]')!, say = (s: string): void => { vak.querySelector('[data-say]')!.textContent = s; };
  const teken = () => {
    const g = praatGebrek(p);
    vak.querySelector('[data-lead]')!.textContent = vul(t('Je hebt {n} antwoorden met samen {k} vragen.'), { n: p.blokken.length, k: p.blokken.reduce((s, b) => s + b.v.length, 0) });
    vak.querySelector('[data-knoppen]')!.innerHTML = '<button type="submit" class="btn">' + icon(bewerk < 0 ? 'plus' : 'check') + (bewerk < 0 ? t('Zet erbij') : t('Bewaar')) + '</button>' + (bewerk < 0 ? '' : '<button type="button" class="btn" data-weg>' + icon('trash') + t('Haal weg') + '</button><button type="button" class="btn" data-niet>' + icon('x') + t('Laat zo') + '</button>');
    blader(vak.querySelector<HTMLElement>('[data-lijst]')!, p.blokken.map((b, i) => '<li' + (i === bewerk ? ' class="nu"' : '') + '><div><small>' + b.v.map(esc).join(' · ') + '</small><b>' + esc(b.a) + '</b></div><button type="button" class="btn icon-only" data-pas="' + i + '" aria-label="' + t('Aanpassen') + ': ' + esc(b.a) + '">' + icon('pencil') + '</button></li>'), 4, (rij) => '<ul class="ml-blokken">' + rij + '</ul>');
    bewaar();
    kan(g === 'weinig' ? vul(t('Zet er minstens {n} antwoorden in.'), { n: MIN_BLOKKEN }) : g === 'toets' ? t('Geef minstens twee antwoorden drie of meer vragen. Dan is er iets om op te toetsen.') : '');
  };
  const klaar = () => { bewerk = -1; vragen.value = ''; antwoord.value = ''; delete p.m; teken(); };
  vak.querySelector<HTMLFormElement>('[data-vorm]')!.onsubmit = (e) => {
    e.preventDefault();
    const b = maakBlok(vragen.value, antwoord.value);
    if (!b) return say(t('Vul minstens één vraag en een antwoord in.'));
    if (bewerk >= 0) { p.blokken[bewerk] = b; say(''); klaar(); deel(0); return; }
    if (p.blokken.length >= MAX_BLOKKEN) return say(t('De lijst is vol. Haal eerst iets weg.')); else p.blokken.unshift(b);
    say(''); klaar(); vragen.focus();
  };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.pas) { bewerk = +b.dataset.pas; vragen.value = p.blokken[bewerk].v.join('\n'); antwoord.value = p.blokken[bewerk].a; teken(); deel(1); vragen.focus({ preventScroll: true }); }
    else if (b.dataset.weg !== undefined) { p.blokken.splice(bewerk, 1); klaar(); deel(0); }
    else if (b.dataset.niet !== undefined) { bewerk = -1; vragen.value = ''; antwoord.value = ''; teken(); deel(0); }
    else if (b.dataset.alles !== undefined) { p.blokken = []; klaar(); }
    else if (b.dataset.plak !== undefined) {
      const area = vak.querySelector<HTMLTextAreaElement>('[data-plaktekst]')!, erbij = leesGesprek(area.value).slice(0, MAX_BLOKKEN - p.blokken.length);
      if (!erbij.length) return say(t('Geen antwoorden gevonden. Een antwoord begint met een streepje.'));
      p.blokken.push(...erbij); area.value = ''; klaar(); say(vul(t('{n} antwoorden erbij gezet.'), { n: erbij.length }));
    }
  };
  teken();
}
function stapTrainen({ p, vak, bewaar, kan }: Werk<Praat>): void {
  let l = net(p), beeld = 0;
  const d = verdeelPraat(p), eerste = d.oefen[Math.floor(d.oefen.length / 3)], proef = [eerste, d.toets[0]].map((x) => x.vraag), begin = antwoordWoorden(eerste.antwoord)[0];
  const opnieuw = (): void => { delete p.m; l = beginPraat(p); beeld = 0; }, fout_ = (): number => (l.lijn.length ? l.lijn[l.lijn.length - 1][1] : 0);
  const laatZien = (): void => kan(p.m ? '' : l.n ? t('Even wachten: het model oefent.') : t('Train eerst het model.'));
  toonTrainen({
    vak, oefent: vul(t('Het model oefent op {n} vragen. De andere {k} blijven achter voor de toets.'), { n: d.oefen.length, k: d.toets.length }) + ' ' + vul(t('Per stap kijkt het naar {n} willekeurige vragen.'), { n: PER_STAP }),
    veel: 100, veelNaam: t('100 stappen'), perBeeld: 2, max: MAX_LEREN, n: () => l.n,
    stap: () => { if (p.m) { delete p.m; laatZien(); } return praatStap(l); },
    moment: () => {
      const { kansen, goed } = eersteWoord(l, eerste.vraag, begin), top = kansen.indexOf(Math.max(...kansen));
      return { raadt: vul(t('Hoe begint het antwoord op “{v}”? Het model denkt: {w} ({p}).'), { v: esc(eerste.vraag), w: top > EINDE ? '<b>' + esc(l.lijst[top]) + '</b>' : t('nog niets'), p: procent(kansen[top]) }), klopt: vul(t('Goed is {w}. Dat kreeg {p} kans.'), { w: '<b>' + esc(begin) + '</b>', p: '<b>' + procent(kansen[goed]) + '</b>' }), uit: procent(kansen[goed]), getallen: l.net.w.slice() };
    },
    uitNaam: t('De kans op het goede woord'),
    stand: () => (l.lijn.length ? vul(t('De goede woorden krijgen gemiddeld {p} kans.'), { p: '<b>' + procent(Math.exp(-fout_())) + '</b>' }) : ''),
    advies: () => (!l.n ? t('Het model weet nog niets: het zet zomaar woorden achter elkaar.') : l.n >= MAX_LEREN ? t('Dit is het meeste aantal stappen. Verder oefenen helpt niet meer.') : l.n < 200 ? t('De zinnen krijgen vorm. Laat het model verder oefenen, tot ongeveer 300 stappen.') : t('Het model kent de meeste antwoorden. Kijk bij Toetsen of het ook nieuwe vragen begrijpt.')),
    /* Antwoorden schrijven kost rekentijd: tijdens het trainen niet bij elk beeld. */
    kan: { naam: t('Wat het nu antwoordt'), teken: (el, snel) => { if (!snel || beeld++ % 8 === 0) el.innerHTML = '<div class="ml-gesprek">' + proef.map((x) => '<p class="jij">' + esc(x) + '</p><p class="model">' + (esc(zeg(l, x).tekst) || '…') + '</p>').join('') + '</div>'; } },
    lijn: () => l.lijn, lijnNamen: [t('Oefenvragen')], lijnUitleg: t('Na elke stap: hoe ver het model ernaast zat bij de vragen van die stap. Hoe lager, hoe beter. De lijn hobbelt, want het zijn steeds andere vragen.'),
    instel: () => [vul(t('{n} getallen per woord'), { n: p.d }), chips('maat', t('Getallen per woord'), MATEN.map((x, i) => chip('maat', i, x === p.d, String(x))).join('')) + '<p class="note">' + t('Met meer getallen per woord kan het model meer onthouden, maar het trainen duurt langer.') + ' ' + vul(t('Nu heeft het {n} parameters. Dat aantal ligt vast; trainen verandert alleen de waarden.'), { n: '<b>' + l.net.w.length + '</b>' }) + '</p>'],
    kies: (x) => { if (!x.maat) return null; p.d = MATEN[+x.maat]; opnieuw(); return '[data-maat="' + x.maat + '"]'; },
    opnieuw, bewaar: () => { if (l.n) { p.m = praatToets(p, l); laatst = { s: praatSleutel(p), l }; bewaarNet(p, l); } bewaar(); laatZien(); },
  });
  laatZien();
}

function stapToetsen({ p, vak, kan }: Werk<Praat>): void {
  const l = net(p), d = verdeelPraat(p), m = p.m!, gok = praatGok(p);
  const OORDEEL = {
    goed: t('Het model begrijpt ook vragen die het nooit zag. Het let op de woorden waar het om gaat.'),
    matig: t('Een deel van de nieuwe vragen gaat goed. Bij de andere pakt het model het antwoord van een vraag die erop lijkt. Meer manieren om iets te vragen helpt, of meer getallen per woord.'),
    gok: t('Nieuwe vragen gaan bijna nooit goed. Train verder, of geef bij elk antwoord meer verschillende vragen.'),
  }, o = praatOordeel(p);
  vak.innerHTML = '<div data-delen></div><div class="stack" data-luik="0"><p class="lead">' + vul(t('Deze {n} vragen zag het model nog nooit. Geeft het toch het goede antwoord?'), { n: d.toets.length }) + '</p>' + oordeelHtml(o === 'goed', OORDEEL[o]) +
    '<p class="ml-kop">' + t('Precies het goede antwoord') + '</p><ul class="ml-balken">' + balk(t('Vragen van het oefenen'), m.o, procent(m.o), 'oefen') + balk(t('Nieuwe vragen'), m.t, procent(m.t), 'toets') + balk(t('Steeds hetzelfde antwoord'), gok, procent(gok), 'gok') + '</ul>' +
    '</div><div data-luik="1" data-vragenlijst></div>';
  blader(vak.querySelector<HTMLElement>('[data-vragenlijst]')!, d.toets.map((x) => { const ok = klopt(l, x); return '<li class="' + (ok ? 'ok' : 'mis') + '"><div><small>' + esc(x.vraag) + '</small><b>' + esc(zeg(l, x.vraag).tekst || '…') + '</b>' + (ok ? '' : '<small>' + t('Goed was:') + ' ' + esc(x.antwoord) + '</small>') + '</div>' + icon(ok ? 'check' : 'x') + '</li>'; }), 4, (rij) => '<ul class="ml-blokken">' + rij + '</ul>');
  deelScherm(vak, vak.querySelector<HTMLElement>('[data-delen]')!, [t('Uitslag'), t('Vraag voor vraag')]);
  kan('');
}

/** Wat het model zelf niet zegt: hoe onzeker het was, en welke woorden het niet kent. */
const kanttekening = (z: Zin): string => {
  const laag = Math.min(1, ...z.kansen), i = z.kansen.indexOf(laag);
  return (z.onbekend.length ? vul(t('Dit kent het model niet: {w}.'), { w: '<b>' + z.onbekend.map(esc).join(', ') + '</b>' }) + ' ' : '') + (i < 0 ? '' : laag > 0.8 ? vul(t('Het model was zeker: elk woord kreeg minstens {n} kans.'), { n: procent(laag) }) : vul(t('Het model twijfelde bij {w}: dat kreeg {n} kans.'), { w: '<b>' + esc(z.woorden[i]) + '</b>', n: procent(laag) }));
};
function stapGebruiken({ p, vak }: Werk<Praat>): void {
  const l = net(p), WARMTE = [0, 0.7, 1.4], d = verdeelPraat(p), idee = [d.toets[0], d.toets[Math.floor(d.toets.length / 2)], d.oefen[d.oefen.length >> 1]].map((x) => x.vraag); let warm = 0;
  vak.innerHTML = '<p class="lead">' + t('Praat met je model. Het antwoordt met de woorden die jij het leerde.') + '</p><div class="ml-gesprek" data-gesprek role="log" aria-live="polite"></div><form class="ml-zeg" data-vorm><label class="field"><span class="sr-only">' + t('Je vraag') + '</span><input type="text" autocomplete="off" maxlength="' + MAX_TEKENS + '" placeholder="' + t('Typ je vraag') + '" data-vraag></label><button type="submit" class="btn primary icon-only" aria-label="' + t('Stuur') + '">' + icon('send') + '</button></form>' +
    '<div class="ai-words" role="group" aria-label="' + t('Probeer') + '">' + [...new Set(idee)].map((q, i) => '<button type="button" class="chip" data-idee="' + i + '">' + esc(q) + '</button>').join('') + '</div><div data-kies></div><p class="note">' + t('Elke vraag staat op zichzelf: het model onthoudt niet wat je daarvoor zei.') + '</p>';
  const ideeen = [...new Set(idee)], gesprek = vak.querySelector<HTMLElement>('[data-gesprek]')!, veld = vak.querySelector<HTMLInputElement>('[data-vraag]')!;
  const kies = () => { vak.querySelector('[data-kies]')!.innerHTML = chips('warm', t('Hoe het model kiest'), [t('Voorzichtig'), t('Gewoon'), t('Wild')].map((x, i) => chip('warm', i, i === warm, x)).join('')); };
  const vraag = (q: string) => {
    if (!vraagWoorden(q).length) return;
    const z = zeg(l, q, WARMTE[warm]);
    gesprek.insertAdjacentHTML('beforeend', '<p class="jij">' + esc(q) + '</p><p class="model">' + (esc(z.tekst) || '…') + '<small>' + kanttekening(z) + '</small></p>');
    while (gesprek.children.length > 12) gesprek.firstElementChild!.remove();
    gesprek.scrollTop = gesprek.scrollHeight;
  };
  vak.querySelector<HTMLFormElement>('[data-vorm]')!.onsubmit = (e) => { e.preventDefault(); vraag(veld.value.trim()); veld.value = ''; };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (b?.dataset.idee) vraag(ideeen[+b.dataset.idee]);
    else if (b?.dataset.warm) { warm = +b.dataset.warm; kies(); vak.querySelector<HTMLElement>('[data-warm="' + warm + '"]')!.focus(); }
  };
  kies();
}

/* ---------- De uitleg over de fout ---------- */
function fouten(p: Praat): Fouten {
  const l = net(p), rijen: Fouten['rijen'] = [];
  for (const [i, { vraag }] of verdeelPraat(p).oefen.entries()) {
    const s = l.stukken[i], loop = lees(l.net, s.tekst.slice(0, -1), s.vanaf); let voor = '';
    for (let q = s.vanaf; q < s.tekst.length - 1 && rijen.length < MAX_UITLEG; q++) {
      const k = kansenNa(l.net, loop, q)[s.tekst[q + 1]], woord = s.tekst[q + 1] === 2 ? t('einde') : l.lijst[s.tekst[q + 1]], f = -Math.log(Math.max(k, 1e-9));
      rijen.push({ in: vraag + ' → ' + (voor ? voor + ' …' : '…'), goed: woord, zegt: vul(t('{n} kans op {naam}'), { n: procent(k), naam: woord }), som: fmt(f, 2), fout: f }); voor += (voor ? ' ' : '') + woord;
    }
    if (rijen.length >= MAX_UITLEG) break;
  }
  const { a, b, n } = l.geheugen, kopie: PraatLeren = { ...beginPraat(p, l.net.w, l.n), geheugen: { a: a.slice(), b: b.slice(), n } }, verloop: Fouten['verloop'] = [[0, praatFout(kopie)]], alle = l.stukken.reduce((s, x) => s + x.tekst.length - 1 - x.vanaf, 0);
  for (const tot of [1, 10, 40]) { while (kopie.n < l.n + tot && praatStap(kopie)); verloop.push([tot, praatFout(kopie)]); }
  return {
    stappen: p.m?.n ?? 0, rijen, meer: alle - rijen.length, verloop, toon: (v) => fmt(v, v < 0.1 ? 4 : 2),
    antwoord: t('Het goede antwoord is het woord dat in jouw antwoord echt volgt. Het model krijgt de vraag en de woorden tot dan toe, en moet het volgende woord raden. Zo levert één zin een heel rijtje voorbeelden op.'),
    maat: t('Het model geeft elk woord dat het kent een kans. De fout zegt hoe verrast het was door het echte woord. Bij 100% kans is de fout 0. Bij 50% is hij 0,7, bij 10% al 2,3. (De fout is de natuurlijke logaritme van de kans, met een min ervoor.)'),
  };
}
const UITLEG = { vraag: t('Hier voorspelt het model steeds het volgende woord. Al die woorden samen zijn het antwoord.'), gegevens: t('Een vraag met een antwoord is één voorbeeld. Geef je bij een antwoord meer vragen, dan leert het model welke woorden ertoe doen.'), trainen: '', toetsen: t('De uitslag is hoe vaak het antwoord woord voor woord goed is op een vraag die het model nooit zag.'), gebruiken: t('Het model schrijft één woord, leest alles opnieuw en schrijft dan het volgende, tot het zelf stopt. Het zoekt niets op: het antwoord komt uit de gewichten.') };

/* ---------- Onder de motorkap ---------- */
const DELEN = (): Record<Deel, [naam: string, uitleg: string]> => ({
  woord: [t('Woordgetallen (embedding)'), t('Elk woord dat het model kent is een rij getallen. Dezelfde getallen kiezen aan het eind het volgende woord.')],
  plaats: [t('Plaatsgetallen'), t('Een rij getallen per plek in de zin. Zo weet het model of een woord vooraan of achteraan staat.')],
  zoek: [t('Zoekgetallen (query)'), t('Maken van elk woord een zoekvraag: waar wil ik naar kijken?')],
  sleutel: [t('Sleutelgetallen (key)'), t('Maken van elk woord een kaartje: dit heb ik te bieden. Past het bij de zoekvraag, dan krijgt het aandacht.')],
  waarde: [t('Waardegetallen (value)'), t('Bepalen wat een woord doorgeeft als er naar gekeken wordt.')],
  neuronen: [t('Neuronen'), t('Een verborgen laag die alles combineert wat de aandacht ophaalde.')],
  drempel: [t('Extraatjes (bias)'), t('Eén vast getal per neuron, dat altijd meetelt.')],
  terug: [t('Uitgang van de neuronen'), t('Brengt wat de neuronen vonden terug naar de rij getallen van het woord.')],
});
function kap({ p, vak }: { p: Praat; vak: HTMLElement }): void {
  const l = net(p), heel = l.net.w, namen = DELEN(), delen = plekken(l.net), eerste = verdeelPraat(p).oefen; let blad = 0, vraag = eerste[eerste.length > 12 ? 8 : 0].vraag, nr = 1, neuron = -1, uit = new Set<Deel>(), open: Deel = 'woord', plek: [number, number] | null = null;
  const q = <E extends Element>(s: string): E => vak.querySelector<E>(s)!;
  const woordVan = (k: number): string => (k === 0 ? t('onbekend') : k === 1 ? t('begin') : k === 2 ? t('einde') : l.lijst[k]);
  let woord = l.nummer.get(vraagWoorden(vraag).slice(-1)[0]) ?? 3;
  /** Het model met de uitgezette delen op nul. */
  const nu = (): PraatLeren => { if (!uit.size) return l; const w = Float32Array.from(heel); for (const d of delen) if (uit.has(d.deel)) w.fill(0, d.van, d.van + d.rijen * d.kol); return { ...l, net: { ...l.net, w } as PraatNet }; };
  const vraagVeld = (): string => '<form class="ml-zeg" data-vorm><label class="field"><span>' + t('Je vraag') + '</span><input type="text" autocomplete="off" maxlength="' + MAX_TEKENS + '" value="' + esc(vraag) + '" data-vraag></label><button type="submit" class="btn icon-only" aria-label="' + t('Stuur') + '">' + icon('send') + '</button></form>';

  function aandacht(): void {
    const z = zeg(l, vraag), stappen = [...z.woorden, t('einde')]; nr = Math.min(nr, stappen.length - 1);
    const t_ = z.start + nr, code = z.code.slice(0, t_ + 1), loop = lees(l.net, code, z.start), rij = code.map((_, s) => loop.aandacht[t_ * loop.n + s]), k = [...kansenNa(l.net, loop, t_)].map((v, i) => [i, v]).sort((a, b) => b[1] - a[1]).slice(0, 5), vw = vraagWoorden(vraag);
    q('[data-blad]').innerHTML = '<p>' + t('Bij elk woord dat het model schrijft, verdeelt het 100% aandacht over de woorden die er al staan. Kies een woord van het antwoord en kijk waar het op lette.') + '</p>' + vraagVeld() +
      chips('stap', t('Woord van het antwoord'), stappen.map((x, i) => chip('stap', i, i === nr, esc(x))).join('')) +
      '<p class="ml-kop">' + vul(t('Hier keek het naar voor {w}'), { w: '<b>' + esc(stappen[nr]) + '</b>' }) + '</p><p class="ml-aandacht">' + code.map((c, s) => '<span style="--k:' + Math.round(rij[s] * 100) + '%">' + esc(s < z.start && c === 0 ? vw[s] : woordVan(c)) + '<small>' + procent(rij[s]) + '</small></span>').join('') + '</p>' +
      '<p class="ml-kop">' + t('Deze woorden kregen de meeste kans') + '</p><ul class="ml-balken">' + k.map(([i, v], j) => balk(esc(woordVan(i)), v, procent(v), j ? 'gok' : 'oefen')).join('') + '</ul>' + (z.onbekend.length ? '<p class="note">' + vul(t('Dit kent het model niet: {w}.'), { w: '<b>' + z.onbekend.map(esc).join(', ') + '</b>' }) + '</p>' : '');
  }
  /* Eén vak voor alle keren dat dit scherm opnieuw getekend wordt: zo blijft het beeld staan zoals je het gedraaid had. */
  let beeld: ReturnType<typeof praatNetSvg>;
  const kijk = kijkvak({ kies: (k) => { neuron = Number(k); teken(); }, plat: (el) => { el.innerHTML = beeld.svg; }, beeld: () => beeld.beeld });
  function netwerk(): void {
    const z = zeg(l, vraag), stappen = [...z.woorden, t('einde')], el = q<HTMLElement>('[data-blad]'); nr = Math.min(nr, stappen.length - 1);
    const code = z.code.slice(0, z.start + nr + 1), maak = (n: number) => praatNetSvg(l.net, code, z.start, z.start + nr, n, woordVan, (el.clientWidth || 340) < 560 ? 340 : 660), D = 2 * l.net.d;
    /* Begin bij het neuron dat het meest doorgeeft: daar valt iets te zien. */
    if (neuron < 0) neuron = Array.from({ length: D }, (_, j) => maak(j).uit).reduce((b, v, j, a) => (v > a[b] ? j : b), 0);
    const r = maak(neuron); beeld = r;
    el.innerHTML = '<p>' + vul(t('Na de aandacht gaat elk woord door dit netwerk. Tussen Erin, Neuronen en Eruit zitten {n} gewichten. Je ziet alleen de lijnen die nu het zwaarst tellen.'), { n: fmt(2 * D * l.net.d, 0) }) + '</p>' + vraagVeld() + chips('stap', t('Woord van het antwoord'), stappen.map((x, i) => chip('stap', i, i === nr, esc(x))).join('')) + '<div data-praatnet></div>' +
      '<section class="card stack"><div class="row"><button type="button" class="btn icon-only" data-neuronop="-1" aria-label="' + t('Vorig neuron') + '">' + icon('back') + '</button><p class="ml-verb"><b>' + t('Neuron') + ' ' + (neuron + 1) + '</b></p><button type="button" class="btn icon-only" data-neuronop="1" aria-label="' + t('Volgend neuron') + '">' + icon('next') + '</button></div><p role="status">' + vul(r.uit > 0 ? t('Alles bij elkaar komt er {s} binnen. Dat is boven nul, dus het neuron geeft {u} door.') : t('Alles bij elkaar komt er {s} binnen. Dat is onder nul, dus het neuron geeft nu niets door.'), { s: '<b>' + fmt(r.som, 2) + '</b>', u: '<b>' + fmt(r.uit, 2) + '</b>' }) + '</p>' +
      '<p class="ml-kop">' + t('Zijn vier zwaarste lijnen') + '</p><div class="ml-tabel"><table class="groei-tabel ml-log"><thead><tr><th>' + t('Van') + '</th><th>' + t('Gewicht') + '</th><th>' + t('Telt mee voor') + '</th></tr></thead><tbody>' + r.zwaar.map(([i, w, b]) => '<tr><td>' + t('Getal') + ' ' + (i + 1) + '</td><td>' + fmt(w, 2) + '</td><td>' + fmt(b, 2) + '</td></tr>').join('') + '</tbody></table></div></section>';
    q('[data-praatnet]').replaceWith(kijk.el); kijk.teken();
  }
  function woorden(): void {
    const { d } = l.net, r = (k: number): Float32Array => heel.subarray(k * d, (k + 1) * d), lengte = (x: Float32Array): number => Math.hypot(...x) || 1, a = r(woord), top = Math.max(...a.map(Math.abs));
    const buren = l.lijst.map((_, k) => k).filter((k) => k > 2 && k !== woord).map((k): [number, number] => [k, r(k).reduce((s, v, i) => s + v * a[i], 0) / lengte(r(k)) / lengte(a)]).sort((x, y) => y[1] - x[1]).slice(0, 5);
    q('[data-blad]').innerHTML = '<p>' + vul(t('Het model kent {n} woorden. Elk woord is een rij van {d} getallen. Bij het begin waren die toevallig; door het trainen kregen woorden die hetzelfde werk doen vaak getallen die op elkaar lijken.'), { n: l.lijst.length - 3, d }) + '</p><label class="field ml-keus"><span>' + t('Woord') + '</span><select data-woord>' + l.lijst.map((x, k) => [x, k] as const).slice(3).sort((x, y) => x[0].localeCompare(y[0])).map(([x, k]) => '<option value="' + k + '"' + (k === woord ? ' selected' : '') + '>' + esc(x) + '</option>').join('') + '</select></label>' +
      '<p class="ml-kop">' + vul(t('De getallen van {w}'), { w: '<b>' + esc(l.lijst[woord]) + '</b>' }) + '</p><p class="ml-getallen">' + [...a].map((v) => '<span class="' + (v < 0 ? 'min' : 'plus') + '" style="--k:' + Math.round((Math.abs(v) / top) * 60) + '%">' + fmt(v, 2) + '</span>').join('') + '</p>' +
      '<p class="ml-kop">' + t('Lijkt het meest op') + '</p><ul class="ml-balken">' + buren.map(([k, v]) => balk(esc(l.lijst[k]), Math.max(0, v), fmt(v, 2), 'toets')).join('') + '</ul><p class="note">' + t('1 is precies dezelfde richting, 0 is niets gemeen. Met zo weinig voorbeelden zit er ook toeval in.') + '</p>';
  }
  function onderdelen(): void {
    const z = zeg(nu(), vraag), d = delen.find((x) => x.deel === open)!, alle = delen.reduce((s, x) => s + x.rijen * x.kol, 0);
    const beeld = '<div class="stack"><p>' + namen[open][1] + '</p><canvas class="ml-canvas" width="' + d.kol + '" height="' + d.rijen + '" style="aspect-ratio:' + d.kol + '/' + Math.min(d.rijen, d.kol * 2) + '" role="img" aria-label="' + t('Alle gewichten van dit onderdeel, blauw is boven nul en rood eronder.') + '"></canvas><p class="note" data-cel role="status"></p></div>';
    q('[data-blad]').innerHTML = '<p>' + vul(t('Dit model heeft {n} parameters, verdeeld over acht onderdelen. Zet er een uit en kijk wat er van het antwoord overblijft.'), { n: fmt(alle, 0) }) + '</p>' + vraagVeld() + '<div class="ml-gesprek"><p class="model" role="status">' + (esc(z.tekst) || t('(niets)')) + '</p></div>' +
      '<ul class="ml-delen">' + delen.map((x) => '<li' + (x.deel === open ? ' class="nu"' : '') + '><button type="button" class="ml-deel" data-open="' + x.deel + '" aria-pressed="' + (x.deel === open) + '"><b>' + namen[x.deel][0] + '</b><small>' + x.rijen + ' × ' + x.kol + ' = ' + fmt(x.rijen * x.kol, 0) + '</small></button><button type="button" class="btn" data-uit="' + x.deel + '" aria-label="' + (uit.has(x.deel) ? t('Zet aan') : t('Zet uit')) + ': ' + namen[x.deel][0] + '">' + icon('power') + (uit.has(x.deel) ? t('Zet aan') : t('Zet uit')) + '</button>' + (x.deel === open ? beeld : '') + '</li>').join('') + '</ul>';
    const c = q<HTMLCanvasElement>('canvas'), g = c.getContext('2d')!, img = g.createImageData(d.kol, d.rijen), w = heel.subarray(d.van, d.van + d.rijen * d.kol); let top = 1e-6; for (const v of w) top = Math.max(top, Math.abs(v));
    w.forEach((v, i) => { const [r, gr, b] = v < 0 ? [217, 68, 58] : [47, 116, 196]; img.data.set([r, gr, b, uit.has(open) ? 0 : Math.round(255 * Math.sqrt(Math.abs(v) / top))], i * 4); }); g.putImageData(img, 0, 0);
    const cel = () => { q('[data-cel]').textContent = plek ? (open === 'woord' ? woordVan(plek[0]) : t('Rij') + ' ' + (plek[0] + 1)) + ', ' + t('getal') + ' ' + (plek[1] + 1) + ': ' + fmt(w[plek[0] * d.kol + plek[1]], 3) : t('Tik op een vakje om het getal te zien.'); };
    c.onclick = (e) => { const r = c.getBoundingClientRect(); plek = [Math.min(d.rijen - 1, Math.max(0, Math.floor(((e.clientY - r.top) / r.height) * d.rijen))), Math.min(d.kol - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * d.kol)))]; cel(); };
    cel();
  }
  const teken = (focus?: string) => {
    q('[data-kies]').innerHTML = tabs('kap', t('Bekijk'), [t('Aandacht'), t('Woorden'), t('Onderdelen'), t('Netwerk')], blad);
    [aandacht, woorden, onderdelen, netwerk][blad]();
    if (focus) vak.querySelector<HTMLElement>(focus)?.focus();
  };
  vak.innerHTML = '<div data-kies></div><div class="stack" data-blad></div>';
  vak.onsubmit = (e) => { e.preventDefault(); const v = q<HTMLInputElement>('[data-vraag]').value.trim(); if (vraagWoorden(v).length) { vraag = v; nr = 0; teken(); } };
  vak.onchange = (e) => { const s = e.target as HTMLSelectElement; if (s.dataset.woord !== undefined) { woord = +s.value; teken('[data-woord]'); } };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button'), raak = (e.target as Element).closest('[data-n]');
    if (raak) { neuron = Number(raak.getAttribute('data-n')); teken(); }
    if (!b) return;
    if (b.dataset.neuronop) { neuron = (neuron + Number(b.dataset.neuronop) + 2 * l.net.d) % (2 * l.net.d); teken('[data-neuronop="' + b.dataset.neuronop + '"]'); }
    else if (b.dataset.kap) { blad = +b.dataset.kap; teken('[data-kap="' + blad + '"]'); }
    else if (b.dataset.stap) { nr = +b.dataset.stap; teken('[data-stap="' + nr + '"]'); }
    else if (b.dataset.open) { open = b.dataset.open as Deel; plek = null; teken('[data-open="' + open + '"]'); }
    else if (b.dataset.uit) { const d = b.dataset.uit as Deel; uit = new Set(uit); if (!uit.delete(d)) uit.add(d); teken('[data-uit="' + d + '"]'); }
  };
  teken();
}

const w = lang === 'en' ? 1 : 0;
export const PRAAT: Bank<Praat> = {
  titel: () => t('Leren praten'), sub: () => t('Een klein tekstmodel met jouw vragen en antwoorden'), icoon: 'reacties',
  eigen: () => vul(t('Je geeft zelf minstens {n} antwoorden met hun vragen'), { n: MIN_BLOKKEN }),
  leeg: leegPraat, voorbeelden: PRAAT_VOORBEELDEN.map((v) => ({ sleutel: v.sleutel, titel: v.titel[w], vraag: v.vraag[w], maak: () => vanPraatVoorbeeld(v, w) })),
  stappen: { vraag: stapVraag, gegevens: stapGegevens, trainen: stapTrainen, toetsen: stapToetsen, gebruiken: stapGebruiken },
  ver: (p) => (praatGebrek(p) ? 1 : p.m ? 4 : 2),
  omvang: (p) => vul(t('{n} antwoorden'), { n: p.blokken.length }),
  kaart: (p) => [[t('Schrijft'), t('antwoorden, woord voor woord')], [t('Leerde van'), vul(t('{n} vragen met {k} antwoorden'), { n: verdeelPraat(p).oefen.length, k: p.blokken.length })],
    ...(p.m ? [[t('Goed bij de toets'), procent(p.m.t)], [t('Oordeel'), OORDEEL_KORT()[praatOordeel(p)]]] as [string, string][] : [])],
  kap, fouten, klaarzetten, uitleg: (s) => UITLEG[s],
  run: (p) => ({ i: [p.d], d: p.blokken.reduce((s, b) => s + b.v.length, 0), k: controle(p.blokken), n: p.m!.n, o: p.m!.o, t: p.m!.t }),
  instelling: (_, [d]) => [t('Getallen per woord') + ': ' + d],
  score: { naam: () => t('Precies het goede antwoord'), toon: procent, meer: true },
};
