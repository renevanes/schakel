/**
 * Energie en elektriciteit: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De gegevens staan in content/energie-lessen.ts, de rekenregels in apparaten-core.ts.
 * De proefjes van Batterijen, Stroom in huis, Zon en wind, Magneten en motoren en Energie uitgerekend stonden eerst in apparaten.ts.
 */
import { ACCU_GEBRUIK, ACCU_KEUZES, ACCU_MAH, BATTERIJ_DOELEN, BEVEILIGINGEN, BEVEILIG_RONDES, CEL_VOLT, CLIP_DOELEN, DYNAMO_DOEL, KWH_APPARATEN, KWH_KEUZES, MOTOR_HALVE_SLAGEN, NET_RONDES, HERSTART_START, HERSTART_STAPPEN, NET_STAPPEN, OPLADEN_MAG, OPSLAG_DUUR, POWERBANKS, POWERBANK_KEUZES, POWERBANK_MAX, RIT_MOMENTEN, STAPPEN_RONDJE, STAP_HOEKEN, STAP_KEUZES, THUIS_ACCU, THUIS_DAGEN, THUIS_KEUZES, TRAFO, TRAFO_DOELEN, WIND, WISSEL_DOELEN, WISSEL_TOP, ZON_HOOGTES, ENERGIE_CHAPTER, ENERGIE_LESSONS, ENERGIE_KETEN, ENERGIE_KETEN_START, TIL_RONDES, TIL_KEUZES, JOULE_RONDES, JOULE_KEUZES, RENDEMENT_RONDES, RENDEMENT_KEUZES, WARMTE_GEWILD, WATER_KJ, WATER_RONDES, WATER_KEUZES, GELEIDERS, WARMTE_WEGEN, WARMTE_WEG_RIJEN, RAAM_M2, RAAM_VERSCHIL, RAAM_RONDES, RAAM_KEUZES, COP_RONDES, COP_KEUZES } from './content/energie-lessen';
import { motorRichting, paperclips, stappenVoor, accuUren, wattuur, vanHetNet, kwh, netFreq, netSpanning, serieVolt, trafoVolt, windDeel, zonDeel, accuVak, draadVerlies, motorStroom, paneelWatt, pwmVolt, stroomBij, bestePunt, schijnbaarVermogen } from './apparaten-core';
import { PANEEL_KEUZES, PANEEL_PUNTEN, SCHIJN_KEUZES, SCHIJN_RONDES, VAK_ACCU_KEUZES, VAK_ACCU_RONDES, VAK_MOTOR_KEUZES, VAK_MOTOR_OHM, VAK_MOTOR_RONDES, VAK_MOTOR_VOLT, VERLIES_KEUZES, VERLIES_OHM, VERLIES_RONDES, VERLIES_WATT } from './content/apparaten/vakroute-energie';
import { DOUCHE_KEUZES, DOUCHE_RONDES, DRUK_KEUZES, DRUK_RONDES, GAS_KEUZES, GAS_KWH, GAS_RONDES, JAAR_UUR, KOSTEN_KEUZES, KOSTEN_RONDES, KWH_PRIJS, RIOOL_MAG, SLUIP_KEUZES, SLUIP_RONDES, VERBRUIK_POSTEN, VERBRUIK_START, WARM_KEUZES, WARM_KWH_PER_LITER, WARM_RONDES, WATER_POSTEN, WATER_START, ZUIVER_STAPPEN, ZUIVER_START } from './content/energie-thuis';
import { METER_KEUZES } from './content/keten-lessen';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { proefSpellen } from './proef-spel';
import { KERNENERGIE_PROEVEN } from './content/kernenergie-proeven';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import { icon } from './icons';
import { lang, t } from './i18n';
import './apparaten.css';

const w = (x: readonly [string, string]): string => (lang === 'en' ? x[1] : x[0]);
const num = (n: number, d = 0): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: d, minimumFractionDigits: d });

/* ---------------------------------------------------------------- Wat energie is */

/** Les Vormen van energie: van zonlicht tot fietslamp in de goede volgorde. */
const energieKeten = orderWidget(ENERGIE_KETEN, ENERGIE_KETEN_START, () => t('Goed: steeds dezelfde energie, telkens in een andere vorm.'));
/** Les De joule: hoeveel joule kost het optillen? Massa maal 10 maal hoogte. */
const tillen = keuzeRondes(TIL_RONDES.length, (i) => w(TIL_RONDES[i].what) + '.', (i) => TIL_RONDES[i].kg * 10 * TIL_RONDES[i].m, TIL_KEUZES, (v) => num(v) + ' J', t('Reken kilo maal 10 maal meter.'), (i) => t('Goed: ') + num(TIL_RONDES[i].kg, 1) + ' × 10 × ' + TIL_RONDES[i].m + ' = ' + num(TIL_RONDES[i].kg * 10 * TIL_RONDES[i].m) + ' J.', t('Hoe zwaarder en hoe hoger, hoe meer joule.'));
/** Les Vermogen: watt maal seconden is joule. */
const jouleRekenen = keuzeRondes(JOULE_RONDES.length, (i) => w(JOULE_RONDES[i].what) + '.', (i) => JOULE_RONDES[i].w * JOULE_RONDES[i].s, JOULE_KEUZES, (v) => num(v) + ' J', t('Reken watt maal seconden. Een minuut is 60 seconden, een uur 3600.'), (i) => t('Goed: ') + num(JOULE_RONDES[i].w) + ' × ' + num(JOULE_RONDES[i].s) + ' = ' + num(JOULE_RONDES[i].w * JOULE_RONDES[i].s) + ' J.', t('De waterkoker gebruikt in drie minuten evenveel als de ledlamp in tien uur.'));
/** Les Energie raakt niet op: welk deel is nuttig? */
const rendementRekenen = keuzeRondes(RENDEMENT_RONDES.length, (i) => w(RENDEMENT_RONDES[i].what) + '.', (i) => Math.round((RENDEMENT_RONDES[i].nuttig / RENDEMENT_RONDES[i].erin) * 100), RENDEMENT_KEUZES, (v) => v + ' %', t('Deel wat nuttig is door wat erin ging, en maal 100.'), (i) => t('Goed: ') + num(RENDEMENT_RONDES[i].nuttig) + ' / ' + num(RENDEMENT_RONDES[i].erin) + ' = ' + Math.round((RENDEMENT_RONDES[i].nuttig / RENDEMENT_RONDES[i].erin) * 100) + t(' procent. De rest wordt warmte.'), t('Een elektromotor wint het ruim van een benzinemotor.'));
/** Les Waar het verlies heen gaat: is deze warmte het doel of verlies? */
const warmteGewild = twoWayWidget(WARMTE_GEWILD.map((x) => ({ what: x.what, yes: x.gewild })), ['target', () => t('Het doel')], ['x', () => t('Verlies')], () => t('Alles goed. Dezelfde warmte is bij het ene apparaat het doel en bij het andere verlies.'));

/* ---------------------------------------------------------------- Warmte */

/** Les Warmte en temperatuur: liter maal 4,2 maal graden is kilojoule. */
const waterKj = (i: number): number => Math.round(WATER_RONDES[i].liter * WATER_KJ * WATER_RONDES[i].graden);
const waterOpwarmen = keuzeRondes(WATER_RONDES.length, (i) => w(WATER_RONDES[i].what) + '.', waterKj, WATER_KEUZES, (v) => num(v) + ' kJ', t('Reken liter maal 4,2 maal het aantal graden.'), (i) => t('Goed: ') + num(WATER_RONDES[i].liter, 2) + ' × ' + num(WATER_KJ, 1) + ' × ' + WATER_RONDES[i].graden + ' = ' + num(waterKj(i)) + ' kJ.', t('Water opwarmen kost veel energie.'));
/** Les Warmte door aanraking: geleidt het goed of slecht? */
const geleiders = twoWayWidget(GELEIDERS.map((x) => ({ what: x.what, yes: x.goed })), ['bolt', () => t('Geleidt goed')], ['lock', () => t('Houdt tegen')], () => t('Alles goed. Metalen voeren warmte weg, stilstaande lucht houdt haar tegen.'));
/** Les Warmte die stroomt en straalt: geleiding, stroming of straling? */
const warmteWegen = matchWidget(WARMTE_WEG_RIJEN, () => WARMTE_WEGEN.map(w));
/** Les Warmte binnenhouden: U-waarde maal oppervlak maal verschil. */
const raamWatt = (i: number): number => Math.round(RAAM_RONDES[i].u * RAAM_M2 * RAAM_VERSCHIL);
const raamVerlies = keuzeRondes(RAAM_RONDES.length, (i) => w(RAAM_RONDES[i].what) + t(', U-waarde ') + num(RAAM_RONDES[i].u, 1) + '.', raamWatt, RAAM_KEUZES, (v) => num(v) + ' W', t('Reken U-waarde maal 2 maal 15.'), (i) => t('Goed: ') + num(RAAM_RONDES[i].u, 1) + ' × 2 × 15 = ' + num(raamWatt(i)) + ' W.', t('Driedubbel glas lekt tien keer minder dan enkel glas.'));
/** Les De warmtepomp: warmte = stroom maal prestatiefactor. */
const copAntwoord = (i: number): number => (COP_RONDES[i].vraag === 'warmte' ? COP_RONDES[i].kwh * COP_RONDES[i].cop : COP_RONDES[i].kwh / COP_RONDES[i].cop);
const warmtepompCop = keuzeRondes(COP_RONDES.length, (i) => (COP_RONDES[i].vraag === 'warmte'
  ? t('De warmtepomp gebruikt ') + num(COP_RONDES[i].kwh) + t(' kWh stroom bij een prestatiefactor van ') + COP_RONDES[i].cop + t('. Hoeveel warmte geeft hij?')
  : t('Je wilt ') + num(COP_RONDES[i].kwh) + t(' kWh warmte bij een prestatiefactor van ') + COP_RONDES[i].cop + t('. Hoeveel stroom kost dat?')), copAntwoord, COP_KEUZES, (v) => num(v) + ' kWh', t('Warmte is stroom maal de prestatiefactor. Zoek je de stroom, deel dan de warmte erdoor.'), (i) => t('Goed: ') + num(copAntwoord(i)) + ' kWh.', t('De rest van de warmte komt uit de buitenlucht.'));

/* ---------------------------------------------------------------- Deel 6: Energie */

/** Les Wat er in een batterij gebeurt: zet cellen achter elkaar tot de spanning klopt. */
const batterijSerie: Widget = {
  html: () => '<div data-scope></div><p class="pc-big" data-q role="status"></p><div class="row"><button type="button" class="btn ghost" data-min aria-label="' + t('Cel eraf') + '">' + icon('minus') + t('Eraf') + '</button><button type="button" class="btn ghost" data-plus aria-label="' + t('Cel erbij') + '">' + icon('plus') + t('Erbij') + '</button></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0, n = 1;
    const draw = () => {
      let cellen = '';
      for (let i = 0; i < n; i++) cellen += '<rect x="' + (14 + i * 46) + '" y="40" width="40" height="40" rx="5" class="cel"/><text x="' + (34 + i * 46) + '" y="64" class="lab" text-anchor="middle">1,5</text><rect x="' + (52 + i * 46) + '" y="54" width="4" height="12" class="pool"/>';
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true">' + cellen + '<text x="150" y="110" class="lab" text-anchor="middle">' + num(serieVolt(n, CEL_VOLT), 1) + ' V</text></svg>';
      const d = BATTERIJ_DOELEN[Math.min(ronde, BATTERIJ_DOELEN.length - 1)], say = root.querySelector('[data-say]')!;
      root.querySelector('[data-q]')!.textContent = ronde >= BATTERIJ_DOELEN.length ? '' : w(d.what) + t(' heeft ') + num(d.volt, 1) + t(' volt nodig.');
      root.querySelector<HTMLButtonElement>('[data-min]')!.disabled = n <= 1;
      root.querySelector<HTMLButtonElement>('[data-plus]')!.disabled = n >= 6;
      if (ronde >= BATTERIJ_DOELEN.length) return;
      if (serieVolt(n, CEL_VOLT) === d.volt) {
        ronde++;
        if (ronde >= BATTERIJ_DOELEN.length) { say.textContent = t('Alle drie werken. Achter elkaar tellen de spanningen op.'); done(); draw(); }
        else say.textContent = t('Het werkt. Hier is het volgende apparaat.');
      } else say.textContent = serieVolt(n, CEL_VOLT) < d.volt ? t('Te weinig spanning.') : t('Te veel spanning.');
    };
    root.querySelector<HTMLElement>('[data-min]')!.onclick = () => { n = Math.max(1, n - 1); draw(); };
    root.querySelector<HTMLElement>('[data-plus]')!.onclick = () => { n = Math.min(6, n + 1); draw(); };
    draw();
  },
};

/** Les De accu: hoe lang houdt de accu het vol? */
const accuDuur = keuzeRondes(ACCU_GEBRUIK.length, (i) => w(ACCU_GEBRUIK[i].what) + ': ' + ACCU_GEBRUIK[i].ma + ' mA', (i) => accuUren(ACCU_MAH, ACCU_GEBRUIK[i].ma), ACCU_KEUZES, (v) => v + t(' uur'), t('Deel de 4000 mAh door de stroom.'), (i) => t('Goed: ') + ACCU_MAH + ' / ' + ACCU_GEBRUIK[i].ma + ' = ' + accuUren(ACCU_MAH, ACCU_GEBRUIK[i].ma) + t(' uur.'), t('Hoe minder stroom, hoe langer hij het volhoudt.'));
/** Les Soorten batterijen: mag hij aan de lader of niet? */
const opladenMag = twoWayWidget(OPLADEN_MAG.map((x) => ({ what: x.what, yes: x.mag })), ['again', () => t('Mag aan de lader')], ['x', () => t('Niet opladen')], () => t('Alles goed. Alleen wat gemaakt is om terug te draaien, mag aan de lader.'));
/** Les Waarom een accu slijt: hoeveel wattuur zit er in de powerbank, en mag hij mee? */
const powerbank = keuzeRondes(POWERBANKS.length, (i) => num(POWERBANKS[i].mah) + t(' mAh bij ') + num(POWERBANKS[i].volt, 1) + ' V', (i) => wattuur(POWERBANKS[i].mah, POWERBANKS[i].volt), POWERBANK_KEUZES, (v) => v + ' Wh', t('Milliampère-uur maal volt, gedeeld door duizend.'), (i) => t('Goed: ') + wattuur(POWERBANKS[i].mah, POWERBANKS[i].volt) + ' Wh. ' + (wattuur(POWERBANKS[i].mah, POWERBANKS[i].volt) <= POWERBANK_MAX ? t('Hij mag mee in je handbagage.') : t('Hij mag niet mee in het vliegtuig.')), t('Tot 100 wattuur mag hij zonder vragen mee.'));

/** Les Watt en kilowattuur: reken het verbruik per dag uit. */
const kwhRekenen = keuzeRondes(KWH_APPARATEN.length, (i) => w(KWH_APPARATEN[i].what) + ', ' + num(KWH_APPARATEN[i].w) + ' W', (i) => kwh(KWH_APPARATEN[i].w, KWH_APPARATEN[i].uur), KWH_KEUZES, (v) => num(v, 2) + ' kWh', t('Watt maal uren, en dan gedeeld door duizend.'), (i) => t('Goed: ') + num(KWH_APPARATEN[i].w) + ' × ' + num(KWH_APPARATEN[i].uur, 1) + ' / 1000 = ' + num(kwh(KWH_APPARATEN[i].w, KWH_APPARATEN[i].uur), 2) + ' kWh.', t('Wat warmte maakt, telt het hardst.'));

/** Les Stroom uit het stopcontact: schuif door één golf en vind top, nulpunt en dal. */
const wisselspanning: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Tijd') + ' <b data-tv></b> ms</span><input type="range" min="0" max="20" step="1" value="2" data-ms></label><p class="pc-big" data-q role="status"></p><p data-say role="status"></p>',
  mount: (root, done) => {
    const tt = root.querySelector<HTMLInputElement>('[data-ms]')!, gevonden = new Set<number>();
    let golf = '';
    for (let i = 0; i <= 100; i++) golf += (i ? 'L' : 'M') + (10 + i * 2.8).toFixed(1) + ' ' + (60 - 46 * Math.sin((i / 100) * 2 * Math.PI)).toFixed(1);
    const draw = () => {
      const ms = +tt.value, v = netSpanning(ms, WISSEL_TOP), x = 10 + ms * 14, y = 60 - (46 * v) / WISSEL_TOP;
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><path d="M10 60H290" class="as"/><path d="' + golf + '" class="doel"/><path d="M' + x + ' 60V' + y.toFixed(1) + '" class="mijn"/><circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="6" class="punt"/><text x="14" y="12" class="lab">+325 V</text><text x="14" y="116" class="lab">−325 V</text></svg>';
      root.querySelector('[data-tv]')!.textContent = String(ms);
      const doel = WISSEL_DOELEN.find((d) => d.ms === ms);
      if (doel) gevonden.add(ms);
      const open = WISSEL_DOELEN.filter((d) => !gevonden.has(d.ms));
      root.querySelector('[data-q]')!.textContent = open.length ? t('Zoek ') + open.map((d) => w(d.what)).join(t(' en ')) + '.' : t('Alle drie gevonden.');
      root.querySelector('[data-say]')!.textContent = t('Spanning nu: ') + num(v) + ' V' + (v > 0 ? t(', de stroom gaat de ene kant op.') : v < 0 ? t(', de stroom gaat de andere kant op.') : t(', heel even geen duw.')) + (doel ? ' ' + t('Gevonden: ') + w(doel.what) + '.' : '');
      if (!open.length) done();
    };
    tt.oninput = draw; draw();
  },
};

/** Les Transformator en oplader: kies het aantal wikkelingen van de tweede spoel. */
const trafo: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Wikkelingen tweede spoel') + ' <b data-nv></b></span><input type="range" min="1" max="60" step="1" value="40" data-n></label><p class="pc-big" data-q role="status"></p><p data-say role="status"></p>',
  mount: (root, done) => {
    let doel = 0;
    const n = root.querySelector<HTMLInputElement>('[data-n]')!;
    const draw = () => {
      const k = +n.value, v = trafoVolt(k, TRAFO.wikkelingen, TRAFO.volt), lussen = (x: number, aantal: number) => Array.from({ length: aantal }, (_, i) => '<ellipse cx="' + x + '" cy="' + (24 + i * (72 / aantal)).toFixed(1) + '" rx="16" ry="' + Math.max(1.5, 30 / aantal).toFixed(1) + '" class="coil"/>').join('');
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><rect x="90" y="14" width="120" height="92" rx="6" class="ijzer"/><rect x="110" y="34" width="80" height="52" rx="4" class="gat"/>' + lussen(90, 12) + lussen(210, Math.max(1, Math.round(k / 4))) +
        '<text x="40" y="64" class="lab" text-anchor="middle">' + TRAFO.volt + ' V</text><text x="262" y="64" class="lab" text-anchor="middle">' + num(v, 1) + ' V</text></svg>';
      root.querySelector('[data-nv]')!.textContent = String(k);
      const say = root.querySelector('[data-say]')!;
      if (doel >= TRAFO_DOELEN.length) { root.querySelector('[data-q]')!.textContent = ''; return; }
      root.querySelector('[data-q]')!.textContent = t('Maak ') + TRAFO_DOELEN[doel] + t(' volt.');
      say.textContent = TRAFO.wikkelingen + t(' wikkelingen geven ') + TRAFO.volt + t(' volt, dus ') + k + t(' wikkelingen geven ') + num(v, 1) + t(' volt.');
      if (v === TRAFO_DOELEN[doel]) {
        doel++;
        if (doel >= TRAFO_DOELEN.length) { say.textContent = t('Beide gelukt. Minder wikkelingen, minder spanning.'); done(); draw(); }
        else say.textContent = t('Gelukt. ') + t('Maak ') + TRAFO_DOELEN[doel] + t(' volt.');
      }
    };
    n.oninput = draw; draw();
  },
};

/** Les Veilig met stroom thuis: welke bescherming grijpt in? */
const beveiliging = keuzeRondes(BEVEILIG_RONDES.length, (i) => w(BEVEILIG_RONDES[i].wat), (i) => BEVEILIG_RONDES[i].b, BEVEILIGINGEN.map((_, i) => i), (v) => w(BEVEILIGINGEN[v]), t('Te veel stroom, stroom die weglekt, of een metalen kast onder spanning?'), (i) => t('Goed: ') + w(BEVEILIGINGEN[BEVEILIG_RONDES[i].b]).toLowerCase() + '.', t('Samen houden ze 230 volt veilig.'));

/** Les Het stroomnet: zet de stappen op volgorde. */
const netKeten = orderWidget(NET_STAPPEN, [2, 5, 0, 4, 1, 3], () => t('Goed: omhoog voor de lange reis, en stap voor stap weer omlaag.'));

/** Les Het zonnepaneel: kantel het paneel recht naar de zon. */
const zonHoek: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Kanteling') + ' <b data-kv></b>°</span><input type="range" min="0" max="90" step="5" value="45" data-k></label><p class="pc-big" data-q role="status"></p><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0;
    const k = root.querySelector<HTMLInputElement>('[data-k]')!;
    const draw = () => {
      const kant = +k.value, h = ZON_HOOGTES[Math.min(ronde, ZON_HOOGTES.length - 1)], deel = zonDeel(kant, h), r = (x: number) => (x * Math.PI) / 180;
      const zx = 150 - 120 * Math.cos(r(h)), zy = 104 - 90 * Math.sin(r(h)), px = 150, py = 96, dx = 40 * Math.cos(r(kant)), dy = 40 * Math.sin(r(kant));
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><path d="M0 104H300" class="as"/><circle cx="' + zx.toFixed(1) + '" cy="' + zy.toFixed(1) + '" r="10" class="zon"/><path d="M' + zx.toFixed(1) + ' ' + zy.toFixed(1) + 'L' + px + ' ' + py + '" class="doel"/>' +
        '<path d="M' + (px - dx / 2).toFixed(1) + ' ' + (py + dy / 2).toFixed(1) + 'L' + (px + dx / 2).toFixed(1) + ' ' + (py - dy / 2).toFixed(1) + '" class="paneel"/><rect x="230" y="' + (100 - deel * 80).toFixed(1) + '" width="24" height="' + (deel * 80).toFixed(1) + '" class="sterkte"/><text x="242" y="116" class="lab" text-anchor="middle">' + Math.round(deel * 100) + '%</text></svg>';
      root.querySelector('[data-kv]')!.textContent = String(kant);
      const say = root.querySelector('[data-say]')!;
      if (ronde >= ZON_HOOGTES.length) { root.querySelector('[data-q]')!.textContent = ''; return; }
      root.querySelector('[data-q]')!.textContent = (ronde === 0 ? t('Zomer') : t('Winter')) + t(': de zon staat ') + h + t(' graden hoog.');
      say.textContent = t('Het paneel vangt ') + Math.round(deel * 100) + t('% van wat het recht op de zon zou vangen.');
      if (deel === 1) {
        ronde++;
        if (ronde >= ZON_HOOGTES.length) { say.textContent = t('Beide gevangen. Hoe lager de zon, hoe steiler het paneel moet staan.'); done(); draw(); }
        else say.textContent = t('Recht erop. Nu is het winter.');
      }
    };
    k.oninput = draw; draw();
  },
};

/** Les De windmolen: schuif de windsnelheid en zie het vermogen. */
const windkracht: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Wind') + ' <b data-vv></b> ' + t('meter per seconde') + '</span><input type="range" min="0" max="30" step="1" value="2" data-v></label><p class="pc-big" data-q role="status"></p><p data-say role="status"></p>',
  mount: (root, done) => {
    const v = root.querySelector<HTMLInputElement>('[data-v]')!, gezien = new Set<number>();
    let lijn = '';
    for (let i = 0; i <= 30; i++) lijn += (i ? 'L' : 'M') + (20 + i * 8.5).toFixed(1) + ' ' + (100 - windDeel(i, WIND) * 80).toFixed(1);
    const draw = () => {
      const s = +v.value, d = windDeel(s, WIND), x = 20 + s * 8.5;
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><path d="M20 100H280" class="as"/><path d="' + lijn + '" class="doel"/><path d="M' + x.toFixed(1) + ' 14V104" class="naald"/><circle cx="' + x.toFixed(1) + '" cy="' + (100 - d * 80).toFixed(1) + '" r="6" class="punt"/><text x="24" y="14" class="lab">' + t('vol vermogen') + '</text></svg>';
      root.querySelector('[data-vv]')!.textContent = String(s);
      if (s === WIND.vol || s === WIND.vol / 2) gezien.add(s);
      const say = root.querySelector('[data-say]')!;
      say.textContent = s < WIND.start ? t('Te weinig wind: de molen staat stil.') : s >= WIND.storm ? t('Storm: de molen zet zich stil.') : d === 1 ? (s === WIND.vol ? t('Vol vermogen. Harder waaien geeft niet meer: de wieken draaien uit de wind.') : t('Nog steeds vol vermogen.')) : t('De molen geeft ') + num(d * 100, d < 0.1 ? 1 : 0) + t('% van zijn volle vermogen.') + (s === WIND.vol / 2 ? ' ' + t('Half zo hard waaien geeft maar een achtste.') : '');
      root.querySelector('[data-q]')!.textContent = !gezien.has(WIND.vol) ? t('Zoek waar de molen zijn volle vermogen haalt.') : !gezien.has(WIND.vol / 2) ? t('Zet de wind nu op de helft daarvan.') : t('Twee keer zo hard waaien gaf acht keer zoveel.');
      if (gezien.size === 2) done();
    };
    v.oninput = draw; draw();
  },
};

/** Les Energie opslaan: uren of weken? */
/** Les Zonnestroom over de dag en het jaar: hoeveel haalt het huis 's avonds nog van het net? */
const thuisbatterij = keuzeRondes(THUIS_DAGEN.length, (i) => w(THUIS_DAGEN[i].what) + t(': overdag ') + THUIS_DAGEN[i].over + t(' kWh over, ’s avonds ') + THUIS_DAGEN[i].avond + t(' kWh nodig.'), (i) => vanHetNet(THUIS_DAGEN[i].over, THUIS_DAGEN[i].avond, THUIS_ACCU), THUIS_KEUZES, (v) => v + ' kWh', t('De batterij geeft wat hij overdag kreeg, maar nooit meer dan 5 kWh.'), (i) => t('Goed: ') + vanHetNet(THUIS_DAGEN[i].over, THUIS_DAGEN[i].avond, THUIS_ACCU) + t(' kWh van het net.'), t('Een thuisbatterij helpt vooral in de zomer, voor de avond.'));
const opslagDuur = twoWayWidget(OPSLAG_DUUR.map((x) => ({ what: x.what, yes: x.uren })), ['clock', () => t('Uren')], ['calendar', () => t('Weken')], () => t('Alles goed. Accu’s voor de avond, water en waterstof voor lange tijd.'));

/** Les Vraag en aanbod: zet de gascentrale zo dat het net op 50 hertz staat. */
const netBalans: Widget = {
  html: () => '<p class="pc-big" data-q role="status"></p><div data-scope></div><label class="field pc-range"><span>' + t('Gascentrale') + ' <b data-gv></b> GW</span><input type="range" min="0" max="12" step="1" value="0" data-g></label><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0, melding = '';
    const g = root.querySelector<HTMLInputElement>('[data-g]')!;
    const draw = () => {
      const r = NET_RONDES[Math.min(ronde, NET_RONDES.length - 1)], gas = +g.value, aanbod = r.zon + r.wind + gas, f = netFreq(aanbod, r.vraag), staaf = (x: number, y: number, hgt: number, cls: string) => '<rect x="' + x + '" y="' + (y - hgt * 5).toFixed(1) + '" width="40" height="' + (hgt * 5).toFixed(1) + '" class="' + cls + '"/>';
      const hoek = Math.max(-60, Math.min(60, (f - 50) * 300)), rr = (hoek * Math.PI) / 180;
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><path d="M10 104H170" class="as"/>' + staaf(20, 104, r.vraag, 'teveel') + staaf(80, 104, r.zon, 'zon') + staaf(80, 104 - r.zon * 5, r.wind, 'sterkte') + staaf(80, 104 - (r.zon + r.wind) * 5, gas, 'gas') +
        '<text x="40" y="116" class="lab" text-anchor="middle">' + t('vraag') + '</text><text x="100" y="116" class="lab" text-anchor="middle">' + t('aanbod') + '</text>' +
        '<path d="M190 90A50 50 0 0 1 290 90" class="as" fill="none"/><path d="M240 90L' + (240 + 44 * Math.sin(rr)).toFixed(1) + ' ' + (90 - 44 * Math.cos(rr)).toFixed(1) + '" class="naald"/><text x="240" y="110" class="lab" text-anchor="middle">' + num(f, 2) + ' Hz</text></svg>';
      root.querySelector('[data-gv]')!.textContent = String(gas);
      const say = root.querySelector('[data-say]')!;
      if (ronde >= NET_RONDES.length) { root.querySelector('[data-q]')!.textContent = t('Het net bleef de hele dag in balans.'); return; }
      root.querySelector('[data-q]')!.textContent = w(r.what) + t(': vraag ') + r.vraag + t(' GW, zon ') + r.zon + t(' GW, wind ') + r.wind + ' GW.';
      say.textContent = melding + (f < 50 ? t('Te weinig aanbod: de frequentie zakt.') : f > 50 ? t('Te veel aanbod: de frequentie stijgt.') : '');
      if (f === 50) {
        ronde++;
        if (ronde >= NET_RONDES.length) { say.textContent = t('Precies 50 hertz, vier keer. Zo houdt het net zich elke seconde in balans.'); done(); draw(); }
        else { melding = t('Precies 50 hertz. Nu verandert de vraag.') + ' '; draw(); }
      }
    };
    g.oninput = () => { melding = ''; draw(); }; draw();
  },
};

/* ---------------------------------------------------------------- Deel 7: Magneten en motoren */
/** Les Stroom maakt een magneet: wikkelingen en stroom bepalen hoeveel paperclips hij tilt. */
const elektromagneet: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Wikkelingen') + ' <b data-nv></b></span><input type="range" min="0" max="50" step="10" value="10" data-n></label><label class="field pc-range"><span>' + t('Stroom') + ' <b data-iv></b> A</span><input type="range" min="0" max="1" step="0.2" value="0.2" data-i></label><p class="pc-big" data-q role="status"></p><p data-say role="status"></p>',
  mount: (root, done) => {
    let doel = 0;
    const n = root.querySelector<HTMLInputElement>('[data-n]')!, i = root.querySelector<HTMLInputElement>('[data-i]')!;
    const draw = () => {
      const k = +n.value, a = Math.round(+i.value * 10) / 10, c = paperclips(k, a);
      let spoel = '';
      for (let j = 0; j < k / 5; j++) spoel += '<ellipse cx="' + (110 + j * 8) + '" cy="40" rx="3" ry="16" class="coil"/>';
      let clips = '';
      for (let j = 0; j < c; j++) clips += '<rect x="' + (130 + (j % 2) * 10) + '" y="' + (62 + j * 10) + '" width="22" height="8" rx="4" class="clip"/>';
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><rect x="100" y="34" width="90" height="12" rx="2" class="ijzer"/>' + spoel + clips + '<path d="M40 110H260" class="as"/></svg>';
      root.querySelector('[data-nv]')!.textContent = String(k);
      root.querySelector('[data-iv]')!.textContent = num(a, 1);
      const say = root.querySelector('[data-say]')!;
      if (doel >= CLIP_DOELEN.length) { root.querySelector('[data-q]')!.textContent = ''; return; }
      root.querySelector('[data-q]')!.textContent = t('Til precies ') + CLIP_DOELEN[doel] + ' ' + (CLIP_DOELEN[doel] === 1 ? t('paperclip') : t('paperclips')) + '.';
      say.textContent = t('De magneet tilt ') + c + ' ' + (c === 1 ? t('paperclip') : t('paperclips')) + '.';
      if (c === CLIP_DOELEN[doel]) {
        doel++;
        if (doel >= CLIP_DOELEN.length) { say.textContent = t('Alle drie gelukt. Wikkelingen maal stroom bepaalt hoe sterk de magneet is.'); done(); draw(); }
        else say.textContent = t('Gelukt. ') + t('Til precies ') + CLIP_DOELEN[doel] + ' ' + t('paperclips') + '.';
      }
    };
    n.oninput = draw; i.oninput = draw; draw();
  },
};

/** Les De elektromotor: kies na elke halve slag de richting van de stroom. */
const motor: Widget = {
  html: () => '<div data-scope></div><p class="pc-big" data-q role="status"></p><div class="row"><button type="button" class="btn ghost" data-r="+">' + icon('plus') + t('Stroom heen') + '</button><button type="button" class="btn ghost" data-r="-">' + icon('minus') + t('Stroom terug') + '</button></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let slagen = 0;
    const draw = (hoek: number) => {
      const r = (hoek * Math.PI) / 180, dx = 34 * Math.cos(r), dy = 34 * Math.sin(r);
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><rect x="40" y="30" width="40" height="60" rx="4" class="magn"/><rect x="220" y="30" width="40" height="60" rx="4" class="mags"/><text x="60" y="66" class="lab" text-anchor="middle">N</text><text x="240" y="66" class="lab" text-anchor="middle">Z</text>' +
        '<path d="M' + (150 - dx).toFixed(1) + ' ' + (60 - dy).toFixed(1) + 'L' + (150 + dx).toFixed(1) + ' ' + (60 + dy).toFixed(1) + '" class="rotor"/><circle cx="150" cy="60" r="5" class="punt"/></svg>';
      root.querySelector('[data-q]')!.textContent = slagen >= MOTOR_HALVE_SLAGEN ? t('Twee hele rondjes.') : t('Halve slag ') + (slagen + 1) + t(' van ') + MOTOR_HALVE_SLAGEN;
    };
    root.querySelectorAll<HTMLButtonElement>('[data-r]').forEach((b) => {
      b.onclick = () => {
        if (slagen >= MOTOR_HALVE_SLAGEN) return;
        const say = root.querySelector('[data-say]')!;
        if (b.dataset.r !== motorRichting(slagen)) { say.textContent = t('De magneten duwen de spoel terug: hij schommelt en stopt.'); draw(slagen * 180 + 20); setTimeout(() => draw(slagen * 180), 300); return; }
        slagen++;
        draw(slagen * 180);
        if (slagen >= MOTOR_HALVE_SLAGEN) { say.textContent = t('Twee rondjes. De commutator doet dit in een echte motor vanzelf, bij elke halve slag.'); done(); }
        else say.textContent = t('Goed: de spoel draait een halve slag verder. Nu staat hij andersom.');
      };
    });
    draw(0);
  },
};

/** Les De dynamo: hoe sneller de magneet draait, hoe hoger en vaker de golf. */
const dynamo: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Rondjes per seconde') + ' <b data-fv></b></span><input type="range" min="0" max="60" step="5" value="10" data-f></label><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    const f = root.querySelector<HTMLInputElement>('[data-f]')!;
    const draw = () => {
      const hz = +f.value, a = (hz / 60) * 40;
      let golf = '';
      for (let i = 0; i <= 200; i++) golf += (i ? 'L' : 'M') + (10 + i * 1.1).toFixed(1) + ' ' + (60 - a * Math.sin((i / 200) * 2 * Math.PI * (hz / 10))).toFixed(1);
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><path d="M10 60H230" class="as"/><path d="' + golf + '" class="mijn"/><circle cx="264" cy="60" r="20" class="lampje" style="opacity:' + (0.15 + (hz / 60) * 0.85).toFixed(2) + '"/><text x="120" y="114" class="lab" text-anchor="middle">' + t('een tiende seconde') + '</text></svg>';
      root.querySelector('[data-fv]')!.textContent = String(hz);
      root.querySelector('[data-say]')!.textContent = hz === 0 ? t('Stil: geen verandering, dus geen stroom.') : hz + t(' rondjes per seconde geven ') + hz + t(' hertz wisselstroom.') + (hz === DYNAMO_DOEL ? ' ' + t('Precies zoals het stopcontact.') : '');
      if (hz === DYNAMO_DOEL) done();
    };
    f.oninput = draw; draw();
  },
};

/** Les Stappenmotor en servo: hoeveel pulsjes voor een hoek? */
const stappen = keuzeRondes(STAP_HOEKEN.length, (i) => t('Draai ') + STAP_HOEKEN[i] + t(' graden.'), (i) => stappenVoor(STAP_HOEKEN[i], STAPPEN_RONDJE), STAP_KEUZES, (v) => v + t(' pulsjes'), t('Een heel rondje is 360 graden en 200 stappen.'), (i) => t('Goed: ') + stappenVoor(STAP_HOEKEN[i], STAPPEN_RONDJE) + t(' stappen van 1,8 graad is ') + STAP_HOEKEN[i] + t(' graden.'), t('Tel de pulsjes, en je weet precies waar hij staat.'));

/** Les De elektrische fiets en auto: kost het stroom of komt er stroom terug? */
const terugwinnen = twoWayWidget(RIT_MOMENTEN.map((x) => ({ what: x.what, yes: x.kost })), ['bolt', () => t('Kost stroom')], ['again', () => t('Laadt bij')], () => t('Alles goed. Wie remt of bergaf rolt, maakt van de motor een dynamo.'));
const slimmemeter = twoWayWidget(METER_KEUZES.map((x) => ({ what: x.what, yes: x.helpt })), ['check', () => t('Helpt het net')], ['x', () => t('Maakt piek')], () => t('Alles goed. Spreiden en slim sturen houden de kabel in de straat in balans.'));
/* Energie uitgerekend (Technisch) */
const accuRekenen = keuzeRondes(VAK_ACCU_RONDES.length, (i) => { const r = VAK_ACCU_RONDES[i];
  return r.soort === 'wh' ? t('Een accu van ') + num(r.a, 2) + t(' volt en ') + num(r.b) + t(' mAh. Hoeveel wattuur?')
    : r.soort === 'uur' ? t('Een accu van ') + num(r.a) + t(' wattuur, het apparaat gebruikt ') + num(r.b) + t(' watt. Hoeveel uur?')
      : t('Je laadt ') + num(r.a) + t(' mAh met ') + num(r.b) + t(' ampère, steeds even snel. Hoeveel uur?'); },
(i) => accuVak(VAK_ACCU_RONDES[i]), VAK_ACCU_KEUZES, (v) => num(v), t('Wattuur is volt maal ampère-uur; uren is wattuur gedeeld door watt.'), () => t('Goed.'), t('Klaar: met spanning en ampère-uur reken je elke accu door.'));
const draadVerliesW = keuzeRondes(VERLIES_RONDES.length, (i) => { const r = VERLIES_RONDES[i];
  return (r.vraag === 'stroom' ? t('23 000 watt bij ') + num(r.volt) + t(' volt. Hoeveel ampère?') : t('Hoeveel watt wordt warmte in de kabel bij ') + num(r.volt) + t(' volt?')); },
(i) => { const r = VERLIES_RONDES[i]; const a = stroomBij(VERLIES_WATT, r.volt); return r.vraag === 'stroom' ? a : draadVerlies(a, VERLIES_OHM); }, VERLIES_KEUZES, (v) => num(v), t('Stroom is watt gedeeld door volt. Verlies is stroom maal stroom maal 0,5.'), () => t('Goed.'), t('Klaar: tien keer de spanning geeft honderd keer minder verlies.'));
const motorRegelen = keuzeRondes(VAK_MOTOR_RONDES.length, (i) => { const r = VAK_MOTOR_RONDES[i];
  return 'pwm' in r ? t('De regelaar staat ') + r.pwm + t(' procent van de tijd aan. Hoeveel volt gemiddeld?') : r.tegen === 0 ? t('De motor staat stil en start. Hoeveel ampère?') : t('De motor draait en maakt ') + r.tegen + t(' volt tegenspanning. Hoeveel ampère?'); },
(i) => { const r = VAK_MOTOR_RONDES[i]; return 'pwm' in r ? pwmVolt(VAK_MOTOR_VOLT, r.pwm) : motorStroom(VAK_MOTOR_VOLT, r.tegen, VAK_MOTOR_OHM); }, VAK_MOTOR_KEUZES, (v) => num(v), t('Gemiddelde spanning is 12 maal het deel dat hij aan staat. Stroom is (12 min tegenspanning) gedeeld door 0,5.'), () => t('Goed.'), t('Klaar: bij het starten vraagt de motor zes keer zoveel stroom als tijdens het draaien.'));
const paneelPunt = keuzeRondes(PANEEL_PUNTEN.length, (i) => num(PANEEL_PUNTEN[i][0]) + t(' volt en ') + num(PANEEL_PUNTEN[i][1]) + t(' ampère. Hoeveel watt?'),
(i) => paneelWatt(PANEEL_PUNTEN[i]), PANEEL_KEUZES, (v) => num(v) + ' W', t('Vermogen is spanning maal stroom.'), () => t('Goed.'), t('Klaar: het beste punt is ') + bestePunt(PANEEL_PUNTEN)[0] + t(' volt, met ') + paneelWatt(bestePunt(PANEEL_PUNTEN)) + t(' watt.'));


/* ---------------------------------------------------------------- Energie thuis (42-8) en Water in huis (42-9) */

/** Waar de energie in huis blijft: van de meeste energie naar de minste. */
const verbruikVolgorde = orderWidget(VERBRUIK_POSTEN, VERBRUIK_START, () => t('Goed: het verwarmen is veruit de grootste post, de telefoon de kleinste.'));
/** Stroom die stiekem wegloopt: watt maal 8760 uur. */
const sluipKwh = (i: number): number => Math.round((SLUIP_RONDES[i].w * JAAR_UUR) / 1000);
const sluipJaar = keuzeRondes(SLUIP_RONDES.length, (i) => w(SLUIP_RONDES[i].what) + t(', dag en nacht.'), sluipKwh, SLUIP_KEUZES, (v) => num(v) + ' kWh', t('Reken watt maal 8,76.'), (i) => t('Goed: ') + num(sluipKwh(i)) + t(' kilowattuur per jaar.'), t('Klaar: elke watt die altijd doorloopt, is bijna 9 kilowattuur per jaar.'));
/** Wat een apparaat kost: kilowattuur maal 0,30 euro. */
const kostenEuro = (i: number): number => Math.round(KOSTEN_RONDES[i].kwh * KWH_PRIJS);
const kostenJaar = keuzeRondes(KOSTEN_RONDES.length, (i) => w(KOSTEN_RONDES[i].what) + '.', kostenEuro, KOSTEN_KEUZES, (v) => '€ ' + num(v), t('Reken kilowattuur maal 0,30.'), (i) => t('Goed: ') + num(KOSTEN_RONDES[i].kwh) + ' × 0,30 = € ' + num(kostenEuro(i)) + '.', t('Klaar: de oude vriezer kost acht keer zoveel als de wasmachine.'));
/** Verwarmen met gas: kuub maal 10. */
const gasKwh = keuzeRondes(GAS_RONDES.length, (i) => num(GAS_RONDES[i]) + t(' kuub gas. Hoeveel kilowattuur warmte?'), (i) => GAS_RONDES[i] * GAS_KWH, GAS_KEUZES, (v) => num(v) + ' kWh', t('Reken kuub maal 10.'), (i) => t('Goed: ') + num(GAS_RONDES[i] * GAS_KWH) + t(' kilowattuur.'), t('Klaar: een gewoon huis stookt zo’n 9000 kilowattuur aan gas per jaar.'));
/** Warm water en douchen: minuten maal liter per minuut. */
const douchLiters = keuzeRondes(DOUCHE_RONDES.length, (i) => w(DOUCHE_RONDES[i].what) + '.', (i) => DOUCHE_RONDES[i].min * DOUCHE_RONDES[i].lpm, DOUCHE_KEUZES, (v) => num(v) + ' l', t('Reken minuten maal liter per minuut.'), (i) => t('Goed: ') + num(DOUCHE_RONDES[i].min * DOUCHE_RONDES[i].lpm) + t(' liter.'), t('Klaar: elke liter douchewater opwarmen kost zo’n 0,035 kilowattuur.'));
/** Van regen tot kraanwater: de stappen in volgorde. */
const zuiverStappen = orderWidget(ZUIVER_STAPPEN, ZUIVER_START, () => t('Goed: zo wordt rivierwater stap voor stap drinkwater.'));
/** Waarom water uit de kraan spuit: elke 10 meter is 1 bar. */
const waterDruk = keuzeRondes(DRUK_RONDES.length, (i) => t('Het water staat ') + num(DRUK_RONDES[i]) + t(' meter boven de kraan.'), (i) => DRUK_RONDES[i] / 10, DRUK_KEUZES, (v) => num(v, v % 1 ? 1 : 0) + ' bar', t('Deel de meters door 10.'), (i) => t('Goed: ') + num(DRUK_RONDES[i] / 10, DRUK_RONDES[i] % 10 ? 1 : 0) + ' bar.', t('Klaar: hoe hoger het water staat, hoe harder het duwt.'));
/** Hoeveel water je gebruikt: van de meeste liter naar de minste. */
const waterVolgorde = orderWidget(WATER_POSTEN, WATER_START, () => t('Goed: douche en toilet samen zijn meer dan de helft, drinken en koken maar 3 liter.'));
/** Waar het water daarna heen gaat: mag het door de wc? */
const rioolMag = twoWayWidget(RIOOL_MAG.map((x) => ({ what: x.what, yes: x.mag })), ['check', () => t('Mag erin')], ['x', () => t('Niet erin')], () => t('Alles goed. Alleen plas, poep en wc-papier horen in de wc.'));
/** Water kost energie: liter maal 0,035. */
const warmKwh = (i: number): number => Math.round(WARM_RONDES[i] * WARM_KWH_PER_LITER * 10) / 10;
const waterWarm = keuzeRondes(WARM_RONDES.length, (i) => num(WARM_RONDES[i]) + t(' liter water 30 graden warmer maken.'), warmKwh, WARM_KEUZES, (v) => num(v, v % 1 ? 1 : 0) + ' kWh', t('Reken liter maal 0,035.'), (i) => t('Goed: ') + num(warmKwh(i), warmKwh(i) % 1 ? 1 : 0) + t(' kilowattuur.'), t('Klaar: een kuub warm water kost zeventig keer zoveel energie als het maken en pompen ervan.'));

/** Les Als het stroomnet uitvalt: het net weer opstarten, in de goede volgorde. */
const netHerstart = orderWidget(HERSTART_STAPPEN, HERSTART_START, () => t('Goed: klein beginnen, steeds in balans, en pas aan het eind alles aan elkaar.'));
/** Les Stroom en spanning uit de maat: hoeveel draagt de kabel? */
const schijn = (i: number): number => schijnbaarVermogen(SCHIJN_RONDES[i].p, SCHIJN_RONDES[i].q);
const schijnVermogen = keuzeRondes(SCHIJN_RONDES.length, (i) => num(SCHIJN_RONDES[i].p) + t(' watt wordt gebruikt en ') + num(SCHIJN_RONDES[i].q) + t(' var gaat heen en weer. Hoeveel draagt de kabel?'), schijn, SCHIJN_KEUZES, (v) => num(v) + ' VA', t('Niet gewoon optellen: neem de schuine zijde van de driehoek.'), (i) => t('Goed: ') + num(SCHIJN_RONDES[i].p) + '² + ' + num(SCHIJN_RONDES[i].q) + '² = ' + num(schijn(i)) + '².', t('Klaar: zonder blindvermogen draagt de kabel alleen wat echt gebruikt wordt.'));

const ENERGIE_SET: KijkSet = {
  lessons: ENERGIE_LESSONS, chapter: ENERGIE_CHAPTER, home: '#pad-energie', widgets: { ...proefSpellen(KERNENERGIE_PROEVEN), energieKeten, netHerstart, schijnVermogen, tillen, jouleRekenen, rendementRekenen, warmteGewild, waterOpwarmen, geleiders, warmteWegen, raamVerlies, warmtepompCop, batterijSerie, accuDuur, opladenMag, powerbank, kwhRekenen, wisselspanning, trafo, beveiliging, netKeten, zonHoek, thuisbatterij, windkracht, opslagDuur, netBalans, elektromagneet, motor, dynamo, stappen, terugwinnen, slimmemeter, accuRekenen, draadVerlies: draadVerliesW, motorRegelen, paneelPunt, verbruikVolgorde, sluipJaar, kostenJaar, gasKwh, douchLiters, zuiverStappen, waterDruk, waterVolgorde, rioolMag, waterWarm },
  cover: () => '',
  end: t('Je weet nu wat energie is, hoe warmte reist, hoe een batterij werkt, hoe stroom je huis in komt, hoe een motor draait, hoe je huis energie en water gebruikt en wat er in een kerncentrale gebeurt.'),
};
export const renderEnergieLesson = (slug: string): void => renderKijkLesson(ENERGIE_SET, slug);
