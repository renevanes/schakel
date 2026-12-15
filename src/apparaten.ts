/**
 * Hoe apparaten werken: de proefjes op het scherm (#app-*). Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * Teksten en gegevens staan in content/apparaten-lessen.ts, de rekenregels in apparaten-core.ts.
 * Geluid maken gebeurt met de geluidskaart van de browser zelf (Web Audio): niets van buiten, werkt ook zonder internet.
 */
import { APP_CHAPTER, APP_LESSONS, KLANK_DOELEN, ONWEER_SECONDEN, OOR_GELUIDEN, TOON_DOELEN, VERSTERKER } from './content/apparaten-lessen';
import { afgeplat, besteVersterking, golfPad, heenEnWeer, isToon, klankPad, onweerKm, oorVeilig, schuifNaarHz, uitTop, versterkerPad, zelfdeKlank, zelfdeToon } from './apparaten-core';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { twoWayWidget } from './kijk-widgets';
import { icon } from './icons';
import { lang, t } from './i18n';
import './apparaten.css';

const num = (n: number, d = 0): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: d, minimumFractionDigits: d });

/** Speel een korte toon af. sterktes zijn de grondtoon en de boventonen; vorm 'square' geeft een blokgolf. */
let audio: AudioContext | undefined;
function speel(f: number, opts: { sterktes?: number[]; vorm?: OscillatorType; tijd?: number; volume?: number } = {}): void {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  audio ??= new Ctx();
  const ctx = audio, now = ctx.currentTime, tijd = opts.tijd ?? 0.8, gain = ctx.createGain();
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(opts.volume ?? 0.15, now + 0.02);
  gain.gain.setValueAtTime(opts.volume ?? 0.15, now + tijd - 0.05);
  gain.gain.linearRampToValueAtTime(0, now + tijd);
  gain.connect(ctx.destination);
  const osc = ctx.createOscillator();
  if (opts.sterktes) {
    const re = new Float32Array(opts.sterktes.length + 1), im = new Float32Array(opts.sterktes.length + 1);
    opts.sterktes.forEach((a, i) => { im[i + 1] = a; });
    osc.setPeriodicWave(ctx.createPeriodicWave(re, im));
  } else osc.type = opts.vorm ?? 'sine';
  osc.frequency.value = f;
  osc.connect(gain); osc.start(now); osc.stop(now + tijd + 0.02);
}
const speelKnop = (): string => '<button type="button" class="btn ghost" data-play>' + icon('play') + t('Speel') + '</button>';
const svg = (inner: string, h = 100): string => '<svg class="app-scope" viewBox="0 0 300 ' + h + '" aria-hidden="true"><path d="M0 ' + h / 2 + 'H300" class="as"/>' + inner + '</svg>';

/** Les Wat geluid is: tel de seconden tussen bliksem en donder en kies de afstand. */
const onweer: Widget = {
  html: () => '<div class="app-storm" aria-hidden="true"><svg viewBox="0 0 120 70"><path d="M20 30a14 14 0 0 1 26-8 12 12 0 0 1 22 6h2a10 10 0 0 1 0 20H24a10 10 0 0 1-4-18z" class="cloud"/><path d="M52 46l-8 14h8l-4 10 14-16h-8l6-8z" class="bolt"/></svg></div>' +
    '<p class="pc-big" data-q role="status"></p><div class="row" data-opts role="group" aria-label="' + t('Hoe ver?') + '"></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0, goed = 0;
    const draw = () => {
      const s = ONWEER_SECONDEN[ronde % ONWEER_SECONDEN.length];
      root.querySelector('[data-q]')!.innerHTML = t('Flits. Je telt ') + '<b>' + s + '</b>' + t(' seconden tot de donder.');
      root.querySelector('[data-opts]')!.innerHTML = [1, 2, 3, 4].map((km) => '<button type="button" class="chip" data-km="' + km + '">' + km + ' km</button>').join('');
    };
    root.querySelector<HTMLElement>('[data-opts]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-km]');
      if (!b) return;
      const s = ONWEER_SECONDEN[ronde % ONWEER_SECONDEN.length], ok = +b.dataset.km! === onweerKm(s);
      const say = root.querySelector('[data-say]')!;
      if (ok) {
        goed++; ronde++;
        say.textContent = goed >= ONWEER_SECONDEN.length ? t('Alle vier goed. Elke drie seconden is ongeveer een kilometer.') : t('Goed: ') + s + ' × 343 m ≈ ' + num((s * 343) / 1000, 1) + ' km. ' + t('Nog een bui.');
        if (goed >= ONWEER_SECONDEN.length) { done(); root.querySelector('[data-opts]')!.innerHTML = ''; root.querySelector('[data-q]')!.textContent = ''; } else draw();
      } else say.textContent = t('Nog niet. Geluid doet ongeveer drie seconden over een kilometer.');
    };
    draw();
  },
};

/** Les Hoog en laag: maak met twee schuiven de gestippelde golf na. */
const toon: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Toonhoogte') + ' <b data-fv></b> Hz</span><input type="range" min="100" max="800" step="10" value="300" data-f></label>' +
    '<label class="field pc-range"><span>' + t('Uitslag') + ' <b data-av></b></span><input type="range" min="1" max="5" step="1" value="3" data-a></label><div class="row">' + speelKnop() + '</div><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    let doel = 0;
    const f = root.querySelector<HTMLInputElement>('[data-f]')!, a = root.querySelector<HTMLInputElement>('[data-a]')!;
    const draw = () => {
      const [df, da] = TOON_DOELEN[Math.min(doel, TOON_DOELEN.length - 1)];
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="' + golfPad(df, da) + '" class="doel"/><path d="' + golfPad(+f.value, +a.value) + '" class="mijn"/>');
      root.querySelector('[data-fv]')!.textContent = f.value; root.querySelector('[data-av]')!.textContent = a.value;
      const say = root.querySelector('[data-say]')!;
      if (doel >= TOON_DOELEN.length) { say.textContent = t('Alle drie gelukt. Dichtere toppen is hoger, grotere toppen is harder.'); return; }
      if (zelfdeToon(+f.value, +a.value, TOON_DOELEN[doel])) {
        doel++;
        if (doel >= TOON_DOELEN.length) { done(); draw(); return; }
        say.textContent = t('Gelukt. Hier is de volgende golf.'); draw();
      } else say.textContent = t('Golf ') + (doel + 1) + t(' van ') + TOON_DOELEN.length + ': ' + (+f.value < df - 10 ? t('jouw toppen liggen te ver uit elkaar.') : +f.value > df + 10 ? t('jouw toppen liggen te dicht op elkaar.') : +a.value !== da ? t('de toonhoogte klopt, kijk nu naar de uitslag.') : '');
    };
    f.oninput = draw; a.oninput = draw;
    root.querySelector<HTMLElement>('[data-play]')!.onclick = () => speel(+f.value, { volume: 0.05 + 0.04 * +a.value });
    draw();
  },
};

/** Les Je oor: veilig of te hard. */
const oorVeiligW = twoWayWidget(OOR_GELUIDEN.map((g) => ({ what: [g.what[0] + ' (' + g.db + ' dB)', g.what[1] + ' (' + g.db + ' dB)'] as [string, string], yes: oorVeilig(g.db, g.uur) })), ['check', () => t('Veilig')], ['x', () => t('Te hard')], () => t('Alles goed. Hoe harder, hoe korter je het veilig hoort.'));

/** Les Luidspreker en microfoon: stuur stroom door het spoeltje en zie de trechter bewegen. */
const spreekspoel: Widget = {
  html: () => '<div data-spk></div><div class="row" role="group" aria-label="' + t('Stroom door het spoeltje') + '"><button type="button" class="btn" data-i="1">' + icon('plus') + t('Stroom vooruit') + '</button><button type="button" class="btn" data-i="-1">' + icon('minus') + t('Stroom achteruit') + '</button><button type="button" class="btn ghost" data-i="0">' + icon('stop') + t('Geen stroom') + '</button></div><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    const standen: number[] = [];
    let nu = 0, klaar = false;
    const draw = () => {
      const x = 150 + nu * 22;
      root.querySelector('[data-spk]')!.innerHTML = '<svg class="app-spk" viewBox="0 0 300 120" aria-hidden="true"><rect x="40" y="35" width="50" height="50" rx="4" class="mag"/><text x="65" y="65" class="lab">N</text>' +
        '<rect x="' + (x - 62) + '" y="45" width="26" height="30" rx="3" class="coil' + (nu ? ' on' : '') + '"/><path d="M' + (x - 36) + ' 60L' + x + ' 20V100Z" class="cone"/>' +
        [0, 1, 2].map((k) => '<path d="M' + (x + 20 + k * 26) + ' 30q' + (8 + nu * 6) + ' 30 0 60" class="air' + (nu > 0 ? ' push' : nu < 0 ? ' pull' : '') + '"/>').join('') + '</svg>';
      const n = heenEnWeer(standen);
      root.querySelector('[data-say]')!.textContent = (nu > 0 ? t('Het spoeltje wordt een magneet die van de vaste magneet af duwt: de trechter gaat naar voren en duwt de lucht samen.') : nu < 0 ? t('De stroom gaat andersom, dus noord en zuid draaien om: de trechter wordt teruggetrokken.') : t('Geen stroom: de trechter hangt in het midden.')) + (n ? ' ' + t('Heen en weer: ') + Math.min(n, 4) + t(' van 4.') : '');
      if (n >= 4 && !klaar) { klaar = true; done(); }
    };
    root.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-i]');
      if (!b) return;
      nu = +b.dataset.i!; standen.push(nu); draw();
    };
    draw();
  },
};

/** Les Een toon maken: van knipperen naar toon. */
const knipperToon: Widget = {
  html: () => '<div class="app-blink"><span class="app-led" data-led aria-hidden="true"></span><span data-hz class="pc-big"></span></div><label class="field pc-range"><span>' + t('Keer per seconde aan en uit') + '</span><input type="range" min="0" max="100" step="1" value="0" data-v></label><div class="row">' + speelKnop() + '</div><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    const v = root.querySelector<HTMLInputElement>('[data-v]')!, led = root.querySelector<HTMLElement>('[data-led]')!;
    let zagTik = false, hoordeToon = false;
    const draw = () => {
      const f = schuifNaarHz(+v.value);
      root.querySelector('[data-hz]')!.textContent = num(f) + ' ' + t('keer per seconde');
      led.style.animationDuration = f <= 30 ? 1 / f + 's' : '';
      led.classList.toggle('steady', f > 30);
      root.querySelector('[data-say]')!.textContent = isToon(f) ? t('Je ziet het lampje niet meer knipperen, en de luidspreker maakt een toon.') : t('Je ziet het lampje knipperen. De luidspreker maakt losse tikken.');
      if (!isToon(f)) zagTik = true; else hoordeToon = true;
      if (zagTik && hoordeToon && f >= 100) done();
    };
    v.oninput = draw;
    root.querySelector<HTMLElement>('[data-play]')!.onclick = () => speel(schuifNaarHz(+v.value), { vorm: 'square', tijd: 1.2, volume: 0.06 });
    draw();
  },
};

/** Les Klankkleur: bouw een klank uit grondtoon en boventonen. */
const klankkleur: Widget = {
  html: () => '<div data-scope></div>' + [t('Grondtoon'), t('Tweede'), t('Derde')].map((n, i) => '<label class="field pc-range"><span>' + n + ' <b data-kv="' + i + '"></b></span><input type="range" min="0" max="4" step="1" value="' + (i ? 0 : 2) + '" data-k="' + i + '"></label>').join('') +
    '<div class="row">' + speelKnop() + '</div><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    let doel = 0;
    const inputs = [...root.querySelectorAll<HTMLInputElement>('[data-k]')], waarden = () => inputs.map((x) => +x.value);
    const draw = () => {
      const d = KLANK_DOELEN[Math.min(doel, KLANK_DOELEN.length - 1)];
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="' + klankPad(d) + '" class="doel"/><path d="' + klankPad(waarden()) + '" class="mijn"/>');
      inputs.forEach((x, i) => { root.querySelector('[data-kv="' + i + '"]')!.textContent = x.value; });
      const say = root.querySelector('[data-say]')!;
      if (doel >= KLANK_DOELEN.length) { say.textContent = t('Beide klanken gelukt. Dezelfde grondtoon, maar elke mix van boventonen geeft een andere vorm en een andere klank.'); return; }
      if (zelfdeKlank(waarden(), KLANK_DOELEN[doel])) {
        doel++;
        if (doel >= KLANK_DOELEN.length) { done(); draw(); return; }
        say.textContent = t('Gelukt. Hier is de volgende klank.'); draw();
      } else say.textContent = t('Klank ') + (doel + 1) + t(' van ') + KLANK_DOELEN.length + t(': schuif tot de lijnen over elkaar vallen.');
    };
    inputs.forEach((x) => { x.oninput = draw; });
    root.querySelector<HTMLElement>('[data-play]')!.onclick = () => { const s = waarden(); if (s.some(Boolean)) speel(220, { sterktes: s.map((a) => a / 4), volume: 0.12 }); };
    draw();
  },
};

/** Les Zachtjes harder maken: zo veel versterking als de voeding toelaat. */
const versterker: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Versterking') + ' <b data-gv></b> ×</span><input type="range" min="1" max="25" step="1" value="4" data-g></label><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    const g = root.querySelector<HTMLInputElement>('[data-g]')!, { in: inV, voeding } = VERSTERKER, beste = besteVersterking(inV, voeding);
    const draw = () => {
      const k = +g.value, plat = afgeplat(inV, k, voeding), lijn = (v: number) => (60 - (v / (voeding * 1.2)) * 60).toFixed(1);
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="M0 ' + lijn(voeding) + 'H300M0 ' + lijn(-voeding) + 'H300" class="rail"/><path d="' + versterkerPad(inV, k, voeding) + '" class="mijn' + (plat ? ' plat' : '') + '"/>', 120);
      root.querySelector('[data-gv]')!.textContent = String(k);
      root.querySelector('[data-say]')!.textContent = plat ? t('Te ver: de golf wil ') + num(inV * k, 1) + t(' volt, maar de voeding geeft maar ') + voeding + t(' volt. De toppen worden afgeplat.') : t('Uitgang: toppen van ') + num(uitTop(inV, k, voeding), 1) + t(' volt.') + (k === beste ? ' ' + t('Zo groot mogelijk, en nog zuiver.') : '');
      if (k === beste) done();
    };
    g.oninput = draw; draw();
  },
};

const APP_SET: KijkSet = {
  lessons: APP_LESSONS, chapter: APP_CHAPTER, home: '#pad-apparaten', widgets: { onweer, toon, oorVeilig: oorVeiligW, spreekspoel, knipperToon, klankkleur, versterker },
  cover: () => '',
  end: t('Je weet nu hoe geluid ontstaat, hoe je oor het hoort en hoe een luidspreker, een toon en een versterker werken.'),
};
export const renderAppLesson = (slug: string): void => renderKijkLesson(APP_SET, slug);
