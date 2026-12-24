/**
 * Wiskunde achter techniek: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De gegevens en rekenregels staan in content/wiskunde-lessen.ts.
 */
import {
  ACCU_LIJN, AFLEES_DOELEN, AS_MAX, AS_STAP, BITS_DOELEN, BITS_MAX, EENHEDEN_KEUZES, EENHEDEN_RONDES, EVENREDIG_RIJEN, GROEI_MAX_JAAR, HELLING_KWH, HELLING_RONDES,
  LOG_KEUZES, LOG_RONDES, METINGEN, METING_KEUZES, METING_RONDES, NOTATIE_KEUZES, NOTATIE_RONDES, OMGEKEERD_DOELEN, OMGEKEERD_MAX, OMGEKEERD_MIN, OMGEKEERD_STAP, OMGEKEERD_WATT,
  PIEK_DOELEN, PIEK_KW, PROCENT_KEUZES, PROCENT_RONDES, STAVEN, VERHOUDING_MAX, VERHOUDING_RONDES, VERHOUDING_STAP, VOORVOEGSELS, VOORVOEGSEL_RIJEN,
  WISKUNDE_CHAPTER, WISKUNDE_LESSONS, gewoneGroei, verdubbelGroei, zonKw,
} from './content/wiskunde-lessen';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { keuzeRondes, matchWidget, twoWayWidget } from './kijk-widgets';
import { KANS_PROEVEN } from './content/kans-proeven';
import { WIS_AI_PROEVEN } from './content/wis-ai-proeven';
import { HOEKEN_PROEVEN } from './content/hoeken-proeven';
import { proefSpellen } from './proef-spel';
import { lang, t } from './i18n';
import './apparaten.css';

const w = (x: readonly [string, string]): string => (lang === 'en' ? x[1] : x[0]);
const num = (n: number, d = 0): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: d });
const svg = (inner: string): string => '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true">' + inner + '</svg>';
const schuif = (label: string, data: string, min: number, max: number, step: number, value: number, eenheid = ''): string =>
  '<label class="field pc-range"><span>' + label + ' <b data-' + data + 'v></b>' + (eenheid ? ' ' + eenheid : '') + '</span><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + value + '" data-' + data + '></label>';
const PROEF = (schuiven: string): string => '<p class="pc-big" data-q role="status"></p><div data-scope></div>' + schuiven + '<p data-say role="status"></p>';
const lijn = (n: number, x: (i: number) => number, y: (i: number) => number): string => { let d = ''; for (let i = 0; i <= n; i++) d += (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(i).toFixed(1); return d; };

/* ---------------------------------------------------------------- Verhoudingen en procenten */

/** Les Verhouding en schaal: schuif de hoogte tot het scherm de goede verhouding heeft. */
const wisVerhouding: Widget = {
  html: () => PROEF(schuif(t('Hoogte'), 'h', 0, VERHOUDING_MAX, VERHOUDING_STAP, 400, t('pixels'))),
  mount: (root, done) => {
    const h = root.querySelector<HTMLInputElement>('[data-h]')!;
    let ronde = 0, laatste = '';
    const draw = () => {
      const say = root.querySelector('[data-say]')!;
      if (ronde >= VERHOUDING_RONDES.length) return;
      const r = VERHOUDING_RONDES[ronde], goal = (r.breed * r.v[1]) / r.v[0], hoog = +h.value;
      const s = Math.min(260 / r.breed, 100 / Math.max(hoog, goal, 1));
      root.querySelector('[data-scope]')!.innerHTML = svg('<rect x="20" y="' + (110 - goal * s).toFixed(1) + '" width="' + (r.breed * s).toFixed(1) + '" height="' + (goal * s).toFixed(1) + '" class="doel"/><rect x="20" y="' + (110 - hoog * s).toFixed(1) + '" width="' + (r.breed * s).toFixed(1) + '" height="' + (hoog * s).toFixed(1) + '" class="mijn"/>');
      root.querySelector('[data-hv]')!.textContent = num(hoog);
      root.querySelector('[data-q]')!.textContent = t('Een scherm is ') + num(r.breed) + t(' pixels breed en heeft de verhouding ') + r.v[0] + ':' + r.v[1] + t('. Hoe hoog is het?');
      say.textContent = laatste + (hoog ? t('Breedte gedeeld door hoogte: ') + num(r.breed / hoog, 2) + t(', en dat moet ') + num(r.v[0] / r.v[1], 2) + t(' zijn.') : '');
      if (hoog === goal) {
        laatste = t('Goed: ') + num(r.breed) + ' × ' + r.v[1] + ' ÷ ' + r.v[0] + ' = ' + num(goal) + t(' pixels.') + ' ';
        ronde++;
        if (ronde >= VERHOUDING_RONDES.length) { say.textContent = laatste + t('Bij dezelfde verhouding hoort altijd dezelfde vorm.'); done(); return; }
        draw();
      }
    };
    h.oninput = () => { laatste = ''; draw(); }; draw();
  },
};
/** Les Procenten en rendement. */
const wisProcent = keuzeRondes(PROCENT_RONDES.length, (i) => w(PROCENT_RONDES[i].what), (i) => PROCENT_RONDES[i].goed, PROCENT_KEUZES, (v) => num(v), t('Reken eerst uit hoeveel 1 procent is, en vermenigvuldig dan.'), (i) => t('Goed: ') + num(PROCENT_RONDES[i].goed) + ' ' + w(PROCENT_RONDES[i].eenheid) + '.', t('Procenten zijn delen van honderd: zo reken je accu’s, zonnepanelen en prijzen uit.'));
/** Les Twee keer zoveel: evenredig of niet? */
const wisEvenredig = twoWayWidget(EVENREDIG_RIJEN, ['check', () => t('Evenredig')], ['x', () => t('Niet evenredig')], () => t('Alles goed. Evenredig is het alleen als twee keer zoveel van het een ook precies twee keer zoveel van het ander geeft.'));
/** Les Omgekeerd evenredig: dezelfde lamp bij een andere spanning. */
const wisOmgekeerd: Widget = {
  html: () => PROEF(schuif(t('Spanning'), 'u', OMGEKEERD_MIN, OMGEKEERD_MAX, OMGEKEERD_STAP, 120, t('volt'))),
  mount: (root, done) => {
    const u = root.querySelector<HTMLInputElement>('[data-u]')!;
    const x = (v: number) => 20 + ((v - OMGEKEERD_MIN) / (OMGEKEERD_MAX - OMGEKEERD_MIN)) * 260, y = (a: number) => 104 - (a / 10) * 90;
    const kromme = lijn(78, (i) => x(OMGEKEERD_MIN + i * 3), (i) => y(OMGEKEERD_WATT / (OMGEKEERD_MIN + i * 3)));
    let ronde = 0;
    const draw = () => {
      const v = +u.value, a = OMGEKEERD_WATT / v;
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="M20 104H280M20 104V10" class="as"/><path d="' + kromme + '" class="doel"/><path d="M' + x(v).toFixed(1) + ' 10V104" class="naald"/><circle cx="' + x(v).toFixed(1) + '" cy="' + y(a).toFixed(1) + '" r="6" class="punt"/><text x="26" y="18" class="lab">' + t('ampère') + '</text><text x="278" y="98" class="lab" text-anchor="end">' + t('volt') + '</text>');
      root.querySelector('[data-uv]')!.textContent = String(v);
      const say = root.querySelector('[data-say]')!;
      say.textContent = num(v) + t(' volt maal ') + num(a, 2) + t(' ampère is ') + OMGEKEERD_WATT + t(' watt.');
      if (ronde < OMGEKEERD_DOELEN.length && Math.abs(a - OMGEKEERD_DOELEN[ronde]) < 1e-9) ronde++;
      root.querySelector('[data-q]')!.textContent = ronde < OMGEKEERD_DOELEN.length ? t('Zoek de spanning waarbij er ') + num(OMGEKEERD_DOELEN[ronde], 2) + t(' ampère door de lamp gaat.') : t('Twee keer de spanning geeft de helft van de stroom.');
      if (ronde >= OMGEKEERD_DOELEN.length) done();
    };
    u.oninput = draw; draw();
  },
};
/** Les Eenheden omrekenen. */
const wisEenheden = keuzeRondes(EENHEDEN_RONDES.length, (i) => w(EENHEDEN_RONDES[i].what), (i) => EENHEDEN_RONDES[i].goed, EENHEDEN_KEUZES, (v) => num(v, 1), t('Schrijf de eenheden erbij en kijk waarmee je moet vermenigvuldigen of delen.'), (i) => t('Goed: ') + num(EENHEDEN_RONDES[i].goed, 1) + ' ' + w(EENHEDEN_RONDES[i].eenheid) + '.', t('Met de eenheden erbij zie je meteen of een omrekening klopt.'));

/* ---------------------------------------------------------------- Machten en grote getallen */

/** Les Machten van 2: hoeveel bits zijn genoeg? */
const wisBits: Widget = {
  html: () => PROEF(schuif(t('Bits'), 'b', 1, BITS_MAX, 1, 2)),
  mount: (root, done) => {
    const b = root.querySelector<HTMLInputElement>('[data-b]')!;
    let ronde = 0;
    const draw = () => {
      const n = +b.value, kan = 2 ** n;
      let vak = '';
      for (let i = 0; i < BITS_MAX; i++) vak += '<rect x="' + (14 + (i % 16) * 17) + '" y="' + (30 + Math.floor(i / 16) * 30) + '" width="14" height="22" rx="3" class="' + (i < n ? 'sterkte' : 'as') + '"/>';
      root.querySelector('[data-scope]')!.innerHTML = svg(vak + '<text x="150" y="112" class="lab" text-anchor="middle">' + num(kan) + t(' mogelijkheden') + '</text>');
      root.querySelector('[data-bv]')!.textContent = String(n);
      if (ronde < BITS_DOELEN.length && n === BITS_DOELEN[ronde].bits) ronde++;
      const d = BITS_DOELEN[Math.min(ronde, BITS_DOELEN.length - 1)];
      root.querySelector('[data-q]')!.textContent = ronde < BITS_DOELEN.length ? t('Hoeveel bits heb je minstens nodig voor ') + w(d.what) + '?' : t('Elke bit erbij verdubbelt het aantal mogelijkheden.');
      root.querySelector('[data-say]')!.textContent = n + t(' bits geven ') + num(kan) + t(' mogelijkheden.');
      if (ronde >= BITS_DOELEN.length) done();
    };
    b.oninput = draw; draw();
  },
};
/** Les Machten van 10 en voorvoegsels. */
const wisVoorvoegsel = matchWidget(VOORVOEGSEL_RIJEN, () => VOORVOEGSELS.map(w));
/** Les Wetenschappelijke notatie: welke macht van 10? */
const macht = (v: number): string => '10<sup>' + (v < 0 ? '−' + -v : v) + '</sup>';
const wisNotatie = keuzeRondes(NOTATIE_RONDES.length, (i) => w(NOTATIE_RONDES[i].getal) + ' = ' + w(NOTATIE_RONDES[i].voor) + t(' × 10 tot de macht …'), (i) => NOTATIE_RONDES[i].macht, NOTATIE_KEUZES, macht, t('Tel hoeveel plaatsen de komma moet schuiven.'), (i) => t('Goed: ') + w(NOTATIE_RONDES[i].getal) + ' = ' + w(NOTATIE_RONDES[i].voor) + t(' × 10 tot de macht ') + (NOTATIE_RONDES[i].macht < 0 ? '−' + -NOTATIE_RONDES[i].macht : NOTATIE_RONDES[i].macht) + '.', t('Zo schrijf je heel grote en heel kleine getallen kort op.'));
/** Les Groeien met een vast getal: elk jaar iets erbij tegen elke twee jaar verdubbelen. */
const wisGroei: Widget = {
  html: () => PROEF(schuif(t('Jaar'), 'j', 0, GROEI_MAX_JAAR, 2, 4)),
  mount: (root, done) => {
    const j = root.querySelector<HTMLInputElement>('[data-j]')!, gezien = new Set<number>();
    const draw = () => {
      const jaar = +j.value, top = Math.max(gewoneGroei(jaar), verdubbelGroei(jaar)), stap = Math.max(jaar, 1) / 40;
      const x = (i: number) => 20 + (i / 40) * 260, y = (v: number) => 104 - (v / top) * 90;
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="M20 104H280M20 104V10" class="as"/><path d="' + lijn(40, x, (i) => y(gewoneGroei(i * stap))) + '" class="doel"/><path d="' + lijn(40, x, (i) => y(verdubbelGroei(i * stap))) + '" class="mijn"/><text x="26" y="18" class="lab">' + num(top) + '</text>');
      root.querySelector('[data-jv]')!.textContent = String(jaar);
      const g = gewoneGroei(jaar), v = verdubbelGroei(jaar);
      if (jaar === 10 || jaar === GROEI_MAX_JAAR) gezien.add(jaar);
      root.querySelector('[data-say]')!.textContent = t('Jaar ') + jaar + t(': elk jaar 2000 erbij geeft ') + num(g) + t(', verdubbelen geeft ') + num(v) + '.';
      root.querySelector('[data-q]')!.textContent = !gezien.has(10) ? t('Zoek het eerste jaar waarin verdubbelen de gewone groei inhaalt.') : !gezien.has(GROEI_MAX_JAAR) ? t('Schuif nu naar jaar 20.') : t('Na 20 jaar is verdubbelen 25 keer zo groot.');
      if (gezien.size === 2) done();
    };
    j.oninput = draw; draw();
  },
};
/** Les Logaritmen: hoe vaak? */
const wisLogaritme = keuzeRondes(LOG_RONDES.length, (i) => w(LOG_RONDES[i].what), (i) => LOG_RONDES[i].goed, LOG_KEUZES, (v) => num(v), t('Tel hoe vaak je moet vermenigvuldigen of halveren.'), (i) => t('Goed: ') + num(LOG_RONDES[i].goed) + '.', t('Een logaritme telt hoe vaak je vermenigvuldigt, en daarom groeit hij zo langzaam.'));

/* ---------------------------------------------------------------- Grafieken lezen */

/** Les Assen en eenheden: lees af wanneer de accu op een percentage staat. */
const wisAflezen: Widget = {
  html: () => PROEF(schuif(t('Uur'), 'u', 0, ACCU_LIJN.length - 1, 1, 1)),
  mount: (root, done) => {
    const u = root.querySelector<HTMLInputElement>('[data-u]')!;
    const x = (i: number) => 30 + i * 25, y = (p: number) => 104 - p * 0.9;
    const pad = lijn(ACCU_LIJN.length - 1, x, (i) => y(ACCU_LIJN[i]));
    let ronde = 0;
    const draw = () => {
      const uur = +u.value, p = ACCU_LIJN[uur];
      if (ronde < AFLEES_DOELEN.length && p === AFLEES_DOELEN[ronde]) ronde++;
      const doel = AFLEES_DOELEN[Math.min(ronde, AFLEES_DOELEN.length - 1)];
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="M30 104H280M30 104V10" class="as"/>' + (ronde < AFLEES_DOELEN.length ? '<path d="M30 ' + y(doel).toFixed(1) + 'H280" class="rail"/>' : '') + '<path d="' + pad + '" class="mijn"/><path d="M' + x(uur) + ' 10V104" class="naald"/><circle cx="' + x(uur) + '" cy="' + y(p).toFixed(1) + '" r="6" class="punt"/><text x="34" y="18" class="lab">%</text><text x="280" y="98" class="lab" text-anchor="end">' + t('uur') + '</text>');
      root.querySelector('[data-uv]')!.textContent = String(uur);
      root.querySelector('[data-say]')!.textContent = t('Na ') + uur + t(' uur staat de accu op ') + p + t(' procent.');
      root.querySelector('[data-q]')!.textContent = ronde < AFLEES_DOELEN.length ? t('Na hoeveel uur staat de accu op ') + doel + t(' procent?') : t('Goed afgelezen: eerst de as, dan de lijn.');
      if (ronde >= AFLEES_DOELEN.length) done();
    };
    u.oninput = draw; draw();
  },
};
/** Les De rechte lijn en de helling: maak de stippellijn na met het vaste bedrag en de prijs. */
const wisHelling: Widget = {
  html: () => PROEF(schuif(t('Vast bedrag'), 'b', 0, 20, 5, 20, t('euro')) + schuif(t('Prijs per kilowattuur'), 'p', 10, 50, 5, 10, t('cent'))),
  mount: (root, done) => {
    const b = root.querySelector<HTMLInputElement>('[data-b]')!, p = root.querySelector<HTMLInputElement>('[data-p]')!;
    const x = (k: number) => 30 + (k / HELLING_KWH) * 250, y = (e: number) => 104 - (e / 70) * 92;
    let ronde = 0;
    const draw = () => {
      const vast = +b.value, cent = +p.value;
      if (ronde < HELLING_RONDES.length && vast === HELLING_RONDES[ronde].vast && cent === HELLING_RONDES[ronde].cent) ronde++;
      const d = HELLING_RONDES[Math.min(ronde, HELLING_RONDES.length - 1)];
      const rechte = (v: number, c: number, cls: string) => '<path d="M' + x(0) + ' ' + y(v).toFixed(1) + 'L' + x(HELLING_KWH) + ' ' + y(v + (c / 100) * HELLING_KWH).toFixed(1) + '" class="' + cls + '"/>';
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="M30 104H280M30 104V8" class="as"/>' + (ronde < HELLING_RONDES.length ? rechte(d.vast, d.cent, 'doel') : '') + rechte(vast, cent, 'mijn') + '<text x="34" y="16" class="lab">' + t('euro') + '</text><text x="280" y="98" class="lab" text-anchor="end">' + t('kilowattuur') + '</text>');
      root.querySelector('[data-bv]')!.textContent = String(vast);
      root.querySelector('[data-pv]')!.textContent = String(cent);
      root.querySelector('[data-say]')!.textContent = t('Bij 100 kilowattuur betaal je ') + num(vast + cent) + t(' euro.');
      root.querySelector('[data-q]')!.textContent = ronde < HELLING_RONDES.length ? t('Maak de stippellijn na: het vaste bedrag is waar hij begint, de prijs is hoe steil hij loopt.') : t('Het begin schuift de lijn omhoog, de prijs maakt hem steiler.');
      if (ronde >= HELLING_RONDES.length) done();
    };
    b.oninput = draw; p.oninput = draw; draw();
  },
};
/** Les Kromme en piek: zonnestroom over de dag. */
const wisPiek: Widget = {
  html: () => PROEF(schuif(t('Uur'), 'u', 6, 20, 1, 8)),
  mount: (root, done) => {
    const u = root.querySelector<HTMLInputElement>('[data-u]')!;
    const x = (h: number) => 30 + ((h - 6) / 14) * 250, y = (kw: number) => 104 - (kw / PIEK_KW) * 88;
    const kromme = lijn(56, (i) => x(6 + i / 4), (i) => y(zonKw(6 + i / 4)));
    let ronde = 0;
    const draw = () => {
      const uur = +u.value, kw = zonKw(uur);
      if (ronde < PIEK_DOELEN.length && uur === PIEK_DOELEN[ronde].uur) ronde++;
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="M30 104H280M30 104V10" class="as"/><path d="' + kromme + '" class="mijn"/><path d="M' + x(uur).toFixed(1) + ' 10V104" class="naald"/><circle cx="' + x(uur).toFixed(1) + '" cy="' + y(kw).toFixed(1) + '" r="6" class="punt"/><text x="34" y="18" class="lab">' + t('kilowatt') + '</text><text x="280" y="98" class="lab" text-anchor="end">' + t('uur') + '</text>');
      root.querySelector('[data-uv]')!.textContent = String(uur);
      root.querySelector('[data-say]')!.textContent = t('Om ') + uur + t(' uur geven de panelen ') + num(kw, 1) + t(' kilowatt.');
      root.querySelector('[data-q]')!.textContent = ronde < PIEK_DOELEN.length ? t('Zoek ') + w(PIEK_DOELEN[ronde].what) + '.' : t('Een kromme heeft een piek, en aan weerskanten vaak dezelfde waarden.');
      if (ronde >= PIEK_DOELEN.length) done();
    };
    u.oninput = draw; draw();
  },
};
/** Les Gemiddelde en uitschieters. */
const wisGemiddelde = keuzeRondes(METING_RONDES.length, (i) => t('Metingen in milliseconden: ') + METINGEN.join(' · ') + '. ' + w(METING_RONDES[i].what), (i) => METING_RONDES[i].goed, METING_KEUZES, (v) => num(v), t('Tel alles op en deel door het aantal, of zet ze op volgorde en neem de middelste.'), (i) => t('Goed: ') + num(METING_RONDES[i].goed) + t(' milliseconden.'), t('Eén uitschieter trekt het gemiddelde ver omhoog; de mediaan blijft staan.'));
/** Les Grafieken die misleiden: laat de as ergens anders beginnen. */
const wisAs: Widget = {
  html: () => PROEF(schuif(t('De as begint bij'), 's', 0, AS_MAX, AS_STAP, 5)),
  mount: (root, done) => {
    const s = root.querySelector<HTMLInputElement>('[data-s]')!;
    let ronde = 0;
    const draw = () => {
      const begin = +s.value, ha = ((STAVEN.a - begin) / (STAVEN.b - begin)) * 88, ratio = (STAVEN.b - begin) / (STAVEN.a - begin);
      if (ronde === 0 && begin === AS_MAX) ronde = 1; else if (ronde === 1 && begin === 0) ronde = 2;
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="M40 104H260M40 104V10" class="as"/><rect x="80" y="' + (104 - ha).toFixed(1) + '" width="50" height="' + ha.toFixed(1) + '" class="sterkte"/><rect x="170" y="16" width="50" height="88" class="sterkte"/><text x="105" y="116" class="lab" text-anchor="middle">A = ' + STAVEN.a + '</text><text x="195" y="116" class="lab" text-anchor="middle">B = ' + STAVEN.b + '</text><text x="36" y="104" class="lab" text-anchor="end">' + num(begin, 1) + '</text>');
      root.querySelector('[data-sv]')!.textContent = num(begin, 1);
      root.querySelector('[data-say]')!.textContent = t('Staaf B lijkt ') + num(ratio, 1) + t(' keer zo hoog als A, maar is maar 10 procent meer.');
      root.querySelector('[data-q]')!.textContent = ronde === 0 ? t('Laat staaf B drie keer zo hoog lijken als staaf A.') : ronde === 1 ? t('Zet de as nu weer eerlijk op nul.') : t('Kijk bij elke grafiek eerst waar de as begint.');
      if (ronde === 2) done();
    };
    s.oninput = draw; draw();
  },
};

const WISKUNDE_SET: KijkSet = {
  lessons: WISKUNDE_LESSONS, chapter: WISKUNDE_CHAPTER, home: '#pad-wiskunde',
  widgets: { wisVerhouding, wisProcent, wisEvenredig, wisOmgekeerd, wisEenheden, wisBits, wisVoorvoegsel, wisNotatie, wisGroei, wisLogaritme, wisAflezen, wisHelling, wisPiek, wisGemiddelde, wisAs, ...proefSpellen(KANS_PROEVEN), ...proefSpellen(WIS_AI_PROEVEN), ...proefSpellen(HOEKEN_PROEVEN) },
  cover: () => '',
  end: t('Je weet nu hoe je met verhoudingen, procenten en machten rekent, hoe je een grafiek goed leest en wat een kans zegt.'),
};
export const renderWiskundeLesson = (slug: string): void => renderKijkLesson(WISKUNDE_SET, slug);
