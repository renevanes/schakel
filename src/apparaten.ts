/**
 * Hoe apparaten werken: de proefjes op het scherm (#app-*). Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * Teksten staan per deel in content/apparaten/, de gegevens in content/apparaten-lessen.ts, de rekenregels in apparaten-core.ts.
 */
import { proefSpellen } from './proef-spel.ts';
import { VLIEGEN_PROEVEN } from './content/vliegen-proeven.ts';
import { TREIN_PROEVEN } from './content/trein-proeven.ts';
import { KRACHT_PROEVEN } from './content/kracht-proeven.ts';
import { LICHT_PROEVEN } from './content/licht-proeven.ts';
import { FABRIEK_PROEVEN } from './content/fabriek-proeven.ts';
import { PRINTEN_PROEVEN } from './content/printen-proeven.ts';
import { BETAAL_STAPPEN, BAND_KEUZES, BAND_RONDES, BLOK_KEUZES, BLOK_RONDES, DB_KEUZES, DB_RONDES, DCT_KEUZES, DCT_RONDES, RC_KEUZES, RC_RONDES, SHANNON_KEUZES, SHANNON_RONDES, ECHO_KEUZES, ECHO_RONDES, FOTO_STAPPEN, GPS_KEUZES, GPS_RONDES, SENSOREN, SENSOR_RONDES, TELEFOON_DELEN, TELEFOON_RONDES, IR_KNOPPEN, IR_RONDES, KOEL_STAPPEN, MAGNETRON_KEUZES, MAGNETRON_RONDES, PANNEN, WAS_OVERGANGEN, WAS_STANDEN, AANRAAK_DOELEN, KABEL_BEELDEN, KABEL_FPS, KABEL_GBIT, LCD_DOELEN, LIJN_BEELD, OLED_LCD, SIGNAAL_RONDES, TV_STAPPEN, CAMERA_STAPPEN, RGB_DOELEN, SCHERP_KEUZES, SCHERP_SCHERM, STAAF_KEGEL, VIDEO_PAREN, AFSTEM_SPOEL, AFSTEM_ZENDERS, AMFM_RONDES, ANTENNE_GOLVEN, ANTENNE_KEUZES, HOOG_LAAG, KLIF_KM, LUCHT_GOLVEN, ONTVANGER_BLOKKEN, APP_CHAPTER, APP_LESSONS, BITS_GRENS, DAC_RIJ, KLANK_DOELEN, MEET_KEUZES, MEET_TONEN, MP3_DELEN, ONWEER_SECONDEN, OOR_GELUIDEN, STREAM_AANVOER, TOON_DOELEN, VERSTERKER } from './content/apparaten-lessen.ts';
import { bandbreedte, blokSterkte, dbErbij, kantelHz, shannonMax, echoAfstand, gpsKm, bitsNaarPauzes, magnetronSec, pauzesNaarBits, kabelBeste, kabelGbit, lcdDoor, signaalNiveaus, beeldje, oogPuntje, scherpKeuze, verschil, zelfdeKleur, DAC_WAARDEN, afstemFreq, antenneLengte, digitaalKwaliteit, fmKwaliteit, gevonden, modulatiePad, ontvangst, afgeplat, afronden, besteVersterking, dacGetal, dacVolt, golfPad, grootsteFout, haperingen, heenEnWeer, isToon, klankPad, kleinsteBits, kleinsteVoorraad, laagsteMeetsnelheid, onweerKm, oorVeilig, schuifNaarHz, stapjesPad, uitTop, vangtToon, versterkerPad, zelfdeKlank, zelfdeToon } from './apparaten-core.ts';
import { VIDEO_KETEN_STAPPEN, VIDEO_KETEN_START } from './content/keten-lessen.ts';
import { renderKijkLesson, type KijkSet, type Widget } from './pc.ts';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets.ts';
import { AUTO_SENSOREN, AUTO_SENSOR_RIJEN, BOTSING, BOTSING_START, REMWEG_KEUZES, REMWEG_RONDES, VIERTAKT, VIERTAKT_START, VOORRANG, VOORRANG_START } from './content/apparaten/de-auto-van-binnen.ts';
import { icon } from './icons.ts';
import { geluidskaart, speel } from './geluid.ts';
import { lang, t, w } from './i18n.ts';
import { LICHAAM_ECHO_KEUZES, LICHAAM_ECHO_RONDES, GEHOOR_RIJEN, HART_KEUZES, HART_RONDES, MRI_START, MRI_STAPPEN, RONTGEN_RIJEN, echoDiepteMm, slagenPerMinuut } from './content/apparaten/kijken-in-je-lichaam.ts';
import './apparaten.css';

const num = (n: number, d = 0): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: d, minimumFractionDigits: d });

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

/** Speel een toon van f hertz, afgerond op een aantal bits per meting, zodat je het gesis hoort. */
function speelBits(f: number, bits: number): void {
  const ctx = geluidskaart();
  if (!ctx) return;
  const n = Math.round(ctx.sampleRate * 0.9), buf = ctx.createBuffer(1, n, ctx.sampleRate), data = buf.getChannelData(0);
  for (let i = 0; i < n; i++) { const fade = Math.min(1, i / 800, (n - i) / 800); data[i] = 0.15 * fade * afronden(Math.sin((2 * Math.PI * f * i) / ctx.sampleRate), bits); }
  const src = ctx.createBufferSource();
  src.buffer = buf; src.connect(ctx.destination); src.start();
}

/** Les Meten op vaste tijden: kies de laagste meetsnelheid die de toon nog vangt. */
const meetsnelheid: Widget = {
  html: () => '<div data-scope></div><p class="pc-big" data-q role="status"></p><div class="row" data-opts role="group" aria-label="' + t('Meetsnelheid') + '"></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0, keuze = 0;
    const toon = () => MEET_TONEN[Math.min(ronde, MEET_TONEN.length - 1)];
    const teken = () => {
      // De tekening laat 2 milliseconden zien: de echte toon en de stippen waar je meet.
      const f = toon(), ms = 0.002, pad = (fn: (x: number) => number) => Array.from({ length: 301 }, (_, i) => (i ? 'L' : 'M') + i + ' ' + (50 - 40 * fn((i / 300) * ms)).toFixed(1)).join('');
      let stip = '';
      if (keuze) {
        const n = Math.floor(keuze * ms), pts: [number, number][] = [];
        for (let k = 0; k <= n; k++) { const tt = k / keuze; pts.push([(tt / ms) * 300, 50 - 40 * Math.sin(2 * Math.PI * f * tt)]); }
        stip = '<path d="' + pts.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join('') + '" class="mijn"/>' + pts.map(([x, y]) => '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4" class="punt"/>').join('');
      }
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="' + pad((x) => Math.sin(2 * Math.PI * f * x)) + '" class="doel"/>' + stip);
    };
    const draw = () => {
      root.querySelector('[data-q]')!.innerHTML = ronde >= MEET_TONEN.length ? '' : t('Toon ') + (ronde + 1) + t(' van ') + MEET_TONEN.length + ': <b>' + num(toon()) + ' Hz</b>';
      root.querySelector('[data-opts]')!.innerHTML = ronde >= MEET_TONEN.length ? '' : MEET_KEUZES.map((m) => '<button type="button" class="chip" data-m="' + m + '" aria-pressed="' + (m === keuze) + '">' + num(m) + t(' per seconde') + '</button>').join('');
      teken();
    };
    root.querySelector<HTMLElement>('[data-opts]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-m]');
      if (!b) return;
      keuze = +b.dataset.m!;
      const f = toon(), say = root.querySelector('[data-say]')!;
      if (!vangtToon(keuze, f)) say.textContent = t('Te weinig: je meet minder dan twee keer per trilling. De stippen maken een andere, lagere golf.');
      else if (keuze !== laagsteMeetsnelheid(f, MEET_KEUZES)) say.textContent = t('Dat vangt de toon, maar het kan met minder metingen.');
      else {
        ronde++; keuze = 0;
        if (ronde >= MEET_TONEN.length) { say.textContent = t('Alle vier gevangen. Meet altijd meer dan twee keer zo vaak als de hoogste toon.'); done(); }
        else say.textContent = t('Precies goed: meer dan twee keer per trilling. Hier is de volgende toon.');
      }
      draw();
      root.querySelector<HTMLElement>('[data-m="' + b.dataset.m + '"]')?.focus();
    };
    draw();
  },
};

/** Les Hoeveel bits per meting: zoek het kleinste aantal bits met een kleine fout. */
const bitsPerMeting: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Bits per meting') + ' <b data-bv></b> (<span data-sv></span> ' + t('stapjes') + ')</span><input type="range" min="1" max="8" step="1" value="2" data-b></label><div class="row">' + speelKnop() + '</div><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    const b = root.querySelector<HTMLInputElement>('[data-b]')!, doel = kleinsteBits(BITS_GRENS);
    const draw = () => {
      const bits = +b.value, fout = grootsteFout(bits);
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="' + golfPad(220, 4) + '" class="doel"/><path d="' + stapjesPad(bits) + '" class="mijn"/>');
      root.querySelector('[data-bv]')!.textContent = String(bits); root.querySelector('[data-sv]')!.textContent = num(2 ** bits);
      root.querySelector('[data-say]')!.textContent = t('Grootste fout: ') + num(fout * 100, 1) + t(' procent van de uitslag.') + ' ' + (fout >= BITS_GRENS ? t('Nog te grof: dat hoor je als gesis.') : bits === doel ? t('Kleiner dan 5 procent, met zo weinig mogelijk bits.') : t('Klein genoeg, maar het kan met minder bits.'));
      if (bits === doel) done();
    };
    b.oninput = draw;
    root.querySelector<HTMLElement>('[data-play]')!.onclick = () => speelBits(220, +b.value);
    draw();
  },
};

/** Les Getallen terug naar geluid: zet de schakelaars voor elk getal en bouw zo het trapje. */
const dacTrap: Widget = {
  html: () => '<div data-scope></div><p class="pc-big" data-q role="status"></p><div class="row" data-sw role="group" aria-label="' + t('Schakelaars') + '"></div><p data-say role="status"></p>',
  mount: (root, done) => {
    const aan = [false, false, false, false];
    let stap = 0;
    const draw = () => {
      const w = 300 / DAC_RIJ.length, y = (g: number) => (110 - (g / 15) * 100).toFixed(1);
      const trap = DAC_RIJ.slice(0, stap).map((g, i) => '<rect x="' + (i * w + 2).toFixed(1) + '" y="' + y(g) + '" width="' + (w - 4).toFixed(1) + '" height="' + (110 - +y(g)).toFixed(1) + '" class="trede"/>').join('');
      const nu = stap < DAC_RIJ.length ? '<rect x="' + (stap * w + 2).toFixed(1) + '" y="' + y(dacGetal(aan)) + '" width="' + (w - 4).toFixed(1) + '" height="' + (110 - +y(dacGetal(aan))).toFixed(1) + '" class="trede nu"/><path d="M' + (stap * w).toFixed(1) + ' ' + y(DAC_RIJ[stap]) + 'h' + w.toFixed(1) + '" class="doel"/>' : '';
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true">' + trap + nu + '</svg>';
      root.querySelector('[data-q]')!.innerHTML = stap < DAC_RIJ.length ? t('Stapje ') + (stap + 1) + t(' van ') + DAC_RIJ.length + t(': maak het getal ') + '<b>' + DAC_RIJ[stap] + '</b>' : '';
      root.querySelector('[data-sw]')!.innerHTML = stap < DAC_RIJ.length ? DAC_WAARDEN.map((v, i) => '<button type="button" class="chip app-sw" data-i="' + i + '" aria-pressed="' + aan[i] + '"><span class="app-knop" aria-hidden="true"></span>' + v + '</button>').join('') : '';
    };
    root.querySelector<HTMLElement>('[data-sw]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-i]');
      if (!b || stap >= DAC_RIJ.length) return;
      const i = +b.dataset.i!;
      aan[i] = !aan[i];
      const g = dacGetal(aan), say = root.querySelector('[data-say]')!;
      if (g === DAC_RIJ[stap]) {
        stap++; aan.fill(false);
        say.textContent = stap >= DAC_RIJ.length ? t('Klaar: vijf stapjes, en samen lijken ze op een golf. Een filter strijkt de hoekjes glad.') : t('Goed: ') + g + t(' wordt ') + num(dacVolt(g), 2) + t(' volt. Volgend stapje.');
        if (stap >= DAC_RIJ.length) done();
      } else say.textContent = t('Nu: ') + g + ' = ' + num(dacVolt(g), 2) + t(' volt.');
      draw();
      root.querySelector<HTMLElement>('[data-i="' + i + '"]')?.focus();
    };
    draw();
  },
};

/** Les Weglaten wat je niet hoort: wat kan een MP3 weglaten? */
const mp3 = twoWayWidget(MP3_DELEN.map((d) => ({ what: d.what, yes: d.weg })), ['x', () => t('Kan weg')], ['check', () => t('Bewaren')], () => t('Alles goed. Wat je niet hoort of wat verborgen is, hoeft niet in het bestand.'));

/** Les Muziek streamen: kies de kleinste voorraad waarmee de muziek nooit stilvalt. */
const buffer: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Voorraad vooruit') + ' <b data-vv></b> ' + t('seconden') + '</span><input type="range" min="0" max="8" step="1" value="0" data-v></label><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    const v = root.querySelector<HTMLInputElement>('[data-v]')!, beste = kleinsteVoorraad(STREAM_AANVOER);
    const draw = () => {
      const start = +v.value, w = 300 / STREAM_AANVOER.length;
      let voorraad = start;
      const kolom = STREAM_AANVOER.map((a, i) => {
        voorraad += a;
        const speelt = voorraad >= 1;
        if (speelt) voorraad -= 1;
        const x = i * w;
        return '<rect x="' + (x + 2).toFixed(1) + '" y="' + (40 - a * 14) + '" width="' + (w - 4).toFixed(1) + '" height="' + a * 14 + '" class="trede"/>' +
          '<rect x="' + (x + 2).toFixed(1) + '" y="' + (112 - Math.min(voorraad, 8) * 6).toFixed(1) + '" width="' + (w - 4).toFixed(1) + '" height="' + (Math.min(voorraad, 8) * 6).toFixed(1) + '" class="voorraad"/>' +
          '<circle cx="' + (x + w / 2).toFixed(1) + '" cy="56" r="5" class="' + (speelt ? 'speelt' : 'stil') + '"/>';
      }).join('');
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><path d="M0 40H300M0 112H300" class="as"/>' + kolom + '<text x="4" y="12" class="lab">' + t('binnen') + '</text><text x="4" y="78" class="lab">' + t('voorraad') + '</text></svg>';
      root.querySelector('[data-vv]')!.textContent = String(start);
      const stil = haperingen(STREAM_AANVOER, start), say = root.querySelector('[data-say]')!;
      say.textContent = (stil ? t('De muziek valt ') + stil + t(' keer stil.') : t('De muziek speelt door.')) + ' ' + t('Je wacht bij het begin ') + num(start / 2, 1) + t(' seconden.') + (start === beste ? ' ' + t('Zo kort mogelijk wachten, en toch geen stilte.') : !stil ? ' ' + t('Het kan met minder voorraad.') : '');
      if (start === beste) done();
    };
    v.oninput = draw; draw();
  },
};

/** Lengte in meter als leesbare tekst. */
const lengte = (m: number): string => m >= 1000 ? num(m / 1000) + ' km' : m >= 1 ? num(m, 1) + ' m' : num(m * 100, 1) + ' cm';
/** Frequentie in hertz als leesbare tekst. */
const hz = (f: number): string => f >= 1e9 ? num(f / 1e9, 1) + ' GHz' : f >= 1e6 ? num(f / 1e6) + ' MHz' : f >= 1e3 ? num(f / 1e3) + ' kHz' : num(f) + ' Hz';

/** Les Golven zonder lucht: welke golven hebben lucht nodig? */
const luchtNodig = twoWayWidget(LUCHT_GOLVEN.map((g) => ({ what: g.what, yes: g.lucht })), ['speak', () => t('Lucht nodig')], ['x', () => t('Geen lucht')], () => t('Alles goed. Geluid duwt lucht; radio, licht en wifi duwen zichzelf vooruit.'));

/** Les Zender en draaggolf: kies de antenne van een halve golf. */
const antenne: Widget = {
  html: () => '<p class="pc-big" data-q role="status"></p><div class="row" data-opts role="group" aria-label="' + t('Lengte van de antenne') + '"></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0;
    const draw = () => {
      const f = ANTENNE_GOLVEN[ronde];
      root.querySelector('[data-q]')!.innerHTML = ronde >= ANTENNE_GOLVEN.length ? '' : t('Golf ') + (ronde + 1) + t(' van ') + ANTENNE_GOLVEN.length + ': <b>' + hz(f) + '</b>' + t(', golflengte ') + lengte(2 * antenneLengte(f));
      root.querySelector('[data-opts]')!.innerHTML = ronde >= ANTENNE_GOLVEN.length ? '' : ANTENNE_KEUZES.map((m) => '<button type="button" class="chip" data-m="' + m + '">' + lengte(m) + '</button>').join('');
    };
    root.querySelector<HTMLElement>('[data-opts]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-m]');
      if (!b) return;
      const f = ANTENNE_GOLVEN[ronde], goed = Math.abs(+b.dataset.m! - antenneLengte(f)) < 1e-6, say = root.querySelector('[data-say]')!;
      if (!goed) { say.textContent = t('Niet de helft van de golflengte. Deel de golflengte door twee.'); return; }
      ronde++;
      if (ronde >= ANTENNE_GOLVEN.length) { say.textContent = t('Alle vier goed. Een toon van 1000 hertz zou een antenne van 150 kilometer vragen; een draaggolf maakt hem kort.'); done(); }
      else say.textContent = f < 1e5 ? t('Klopt: 150 kilometer. Zo’n antenne kan niemand bouwen.') : t('Klopt: een halve golf.');
      draw();
    };
    draw();
  },
};

/** Les AM en FM: herken de soort aan de vorm van de golf. */
const amFm: Widget = {
  html: () => '<div data-scope></div><p class="pc-big" data-q role="status"></p><div class="row" role="group" aria-label="' + t('AM of FM') + '"><button type="button" class="btn" data-k="AM">' + t('AM: grootte') + '</button><button type="button" class="btn" data-k="FM">' + t('FM: tempo') + '</button></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0;
    const draw = () => {
      const soort = AMFM_RONDES[Math.min(ronde, AMFM_RONDES.length - 1)];
      root.querySelector('[data-scope]')!.innerHTML = svg('<path d="' + modulatiePad(soort, 300, 100, 22 + ronde * 3, 1 + (ronde % 2)) + '" class="mijn"/>');
      root.querySelector('[data-q]')!.textContent = ronde >= AMFM_RONDES.length ? '' : t('Golf ') + (ronde + 1) + t(' van ') + AMFM_RONDES.length;
    };
    root.querySelectorAll<HTMLElement>('[data-k]').forEach((b) => { b.onclick = () => {
      if (ronde >= AMFM_RONDES.length) return;
      const say = root.querySelector('[data-say]')!;
      if (b.dataset.k !== AMFM_RONDES[ronde]) { say.textContent = AMFM_RONDES[ronde] === 'AM' ? t('Kijk naar de toppen: liggen ze steeds even ver uit elkaar? Dan verandert alleen de grootte.') : t('Kijk naar de toppen: zijn ze steeds even groot? Dan verandert alleen het tempo.'); return; }
      ronde++;
      if (ronde >= AMFM_RONDES.length) { say.textContent = t('Alle vier goed. AM volgt het geluid met de grootte, FM met het tempo.'); done(); }
      else say.textContent = t('Goed. Volgende golf.');
      draw();
    }; });
    draw();
  },
};

/** Les Afstemmen: draai aan de condensator en zoek de zenders. */
const afstemmen: Widget = {
  html: () => '<div class="app-band" data-band></div><label class="field pc-range"><span>' + t('Condensator') + ' <b data-cv></b> pF · <b data-fv></b> MHz</span><input type="range" min="20" max="34" step="0.05" value="30" data-c></label><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    const c = root.querySelector<HTMLInputElement>('[data-c]')!, gevondenZenders = new Set<number>();
    const draw = () => {
      const f = afstemFreq(AFSTEM_SPOEL, +c.value), sterk = Math.max(...AFSTEM_ZENDERS.map((z) => ontvangst(f, z)));
      AFSTEM_ZENDERS.forEach((z, i) => { if (gevonden(f, z)) gevondenZenders.add(i); });
      const x = (v: number) => (((v - 87.5) / 20.5) * 280 + 10).toFixed(1);
      root.querySelector('[data-band]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 70" aria-hidden="true"><path d="M10 50H290" class="as"/>' +
        AFSTEM_ZENDERS.map((z, i) => '<path d="M' + x(z) + ' 50V30" class="' + (gevondenZenders.has(i) ? 'mijn' : 'doel') + '"/>').join('') +
        '<path d="M' + x(Math.min(108, Math.max(87.5, f))) + ' 12V58" class="naald"/><text x="10" y="66" class="lab">87,5</text><text x="290" y="66" class="lab" text-anchor="end">108</text>' +
        '<rect x="10" y="4" width="' + (sterk * 120).toFixed(1) + '" height="6" rx="3" class="sterkte"/></svg>';
      root.querySelector('[data-cv]')!.textContent = num(+c.value, 2); root.querySelector('[data-fv]')!.textContent = num(f, 1);
      const say = root.querySelector('[data-say]')!;
      say.textContent = gevondenZenders.size >= AFSTEM_ZENDERS.length ? t('Alle drie gevonden. Een grotere condensator geeft een lagere zender.') :
        (AFSTEM_ZENDERS.some((z) => gevonden(f, z)) ? t('Zender gevonden! ') : sterk > 0.2 ? t('Je hoort iets, draai nog een klein beetje. ') : t('Geruis. ')) + gevondenZenders.size + t(' van ') + AFSTEM_ZENDERS.length + t(' gevonden.');
      if (gevondenZenders.size >= AFSTEM_ZENDERS.length) done();
    };
    c.oninput = draw; draw();
  },
};

/** Les De ontvanger: zet de blokken in de goede volgorde. */
const ontvangerKeten = orderWidget(ONTVANGER_BLOKKEN, [3, 0, 5, 1, 4, 2], () => t('Goed: zo loopt een radiogolf door elke ontvanger, van antenne tot luidspreker.'));

/** Les Digitale radio: rijd weg van de zender en vergelijk FM met digitaal. */
const klif: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Afstand tot de zender') + ' <b data-kv></b> km</span><input type="range" min="0" max="60" step="1" value="10" data-k></label><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    const k = root.querySelector<HTMLInputElement>('[data-k]')!;
    const draw = () => {
      const km = +k.value, fm = fmKwaliteit(km), dig = digitaalKwaliteit(km, KLIF_KM), x = (v: number) => (10 + (v / 60) * 280).toFixed(1);
      let fmLijn = '', digLijn = '';
      for (let v = 0; v <= 60; v++) { fmLijn += (v ? 'L' : 'M') + x(v) + ' ' + (100 - fmKwaliteit(v) * 70).toFixed(1); digLijn += (v ? 'L' : 'M') + x(v) + ' ' + (100 - digitaalKwaliteit(v, KLIF_KM) * 70).toFixed(1); }
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><path d="M10 100H290" class="as"/><path d="' + fmLijn + '" class="doel"/><path d="' + digLijn + '" class="mijn"/>' +
        '<path d="M' + x(km) + ' 20V108" class="naald"/><text x="14" y="14" class="lab">' + t('helder') + '</text><text x="120" y="26" class="lab">' + t('digitaal') + '</text><text x="200" y="80" class="lab">FM</text><text x="14" y="114" class="lab">' + t('weg') + '</text></svg>';
      root.querySelector('[data-kv]')!.textContent = String(km);
      root.querySelector('[data-say]')!.textContent = t('FM: ') + (fm > 0.7 ? t('helder') : fm > 0.3 ? t('met geruis') : fm > 0 ? t('bijna alleen geruis') : t('weg')) + '. ' + t('Digitaal: ') + (dig ? t('helder') : t('weg')) + '.' + (km === KLIF_KM ? ' ' + t('Hier valt de digitale radio in één keer weg: de klif.') : '');
      if (km === KLIF_KM) done();
    };
    k.oninput = draw; draw();
  },
};

/** Les Wifi, bluetooth en 5G: hoog of laag? */
const hoogLaag = twoWayWidget(HOOG_LAAG.map((x) => ({ what: x.what, yes: x.hoog })), ['up', () => t('Hoog')], ['down', () => t('Laag')], () => t('Alles goed. Laag gaat ver en door muren, hoog draagt veel bits dichtbij.'));

/** Les Hoe je oog ziet: staafjes of kegeltjes? */
const staafKegel = twoWayWidget(STAAF_KEGEL.map((x) => ({ what: x.what, yes: x.staaf })), ['moon', () => t('Staafjes')], ['eye', () => t('Kegeltjes')], () => t('Alles goed. Staafjes voor donker en de ooghoek, kegeltjes voor kleur en scherpe details.'));

/** Les Pixels en scherpte: kies het kleinste aantal pixels dat scherp genoeg is. */
const scherpGenoeg: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Pixels in de breedte') + ' <b data-nv></b></span><input type="range" min="0" max="' + (SCHERP_KEUZES.length - 1) + '" step="1" value="0" data-n></label><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    const n = root.querySelector<HTMLInputElement>('[data-n]')!, { breedte, afstand } = SCHERP_SCHERM, beste = scherpKeuze(breedte, afstand, SCHERP_KEUZES), oog = oogPuntje(afstand);
    const draw = () => {
      const px = SCHERP_KEUZES[+n.value], maat = breedte / px, cel = Math.max(2, 120 * (90 / px) / 4);
      // Een cirkel, getekend met vakjes zo groot als de pixels ten opzichte van wat je oog nog ziet.
      let vakjes = '';
      for (let y = 0; y < 120; y += cel) for (let x = 0; x < 300; x += cel) { const cx = x + cel / 2 - 150, cy = y + cel / 2 - 60; if (cx * cx + cy * cy < 55 * 55) vakjes += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (cel + 0.3).toFixed(1) + '" height="' + (cel + 0.3).toFixed(1) + '" class="pix"/>'; }
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true">' + vakjes + '</svg>';
      root.querySelector('[data-nv]')!.textContent = num(px);
      const say = root.querySelector('[data-say]')!;
      say.textContent = t('Eén pixel is ') + num(maat, 2) + t(' mm; je oog ziet op 30 cm puntjes van ') + num(oog, 2) + t(' mm los.') + ' ' + (maat > oog ? t('Je ziet de puntjes nog.') : px === beste ? t('Scherp genoeg, met zo weinig mogelijk pixels.') : t('Scherp, maar het kan met minder.'));
      if (px === beste) done();
    };
    n.oninput = draw; draw();
  },
};

/** Les Kleur uit rood, groen en blauw: meng de gevraagde kleur. */
const rgbMengen: Widget = {
  html: () => '<div class="app-swatch" aria-hidden="true"><span data-doel></span><span data-mijn></span></div><p class="pc-big" data-q role="status"></p>' + [t('Rood'), t('Groen'), t('Blauw')].map((n, i) => '<label class="field pc-range"><span>' + n + ' <b data-kv="' + i + '"></b></span><input type="range" min="0" max="255" step="51" value="0" data-k="' + i + '"></label>').join('') + '<p data-say role="status"></p>',
  mount: (root, done) => {
    let doel = 0;
    const inputs = [...root.querySelectorAll<HTMLInputElement>('[data-k]')], waarden = () => inputs.map((x) => +x.value);
    const draw = () => {
      const d = RGB_DOELEN[Math.min(doel, RGB_DOELEN.length - 1)], m = waarden();
      root.querySelector<HTMLElement>('[data-doel]')!.style.background = 'rgb(' + d.rgb.join(',') + ')';
      root.querySelector<HTMLElement>('[data-mijn]')!.style.background = 'rgb(' + m.join(',') + ')';
      inputs.forEach((x, i) => { root.querySelector('[data-kv="' + i + '"]')!.textContent = x.value; });
      root.querySelector('[data-q]')!.textContent = doel >= RGB_DOELEN.length ? '' : t('Kleur ') + (doel + 1) + t(' van ') + RGB_DOELEN.length + ': ' + w(d.naam);
      const say = root.querySelector('[data-say]')!;
      if (doel >= RGB_DOELEN.length) { say.textContent = t('Alle drie gemengd. Drie lampjes, drie getallen, elke kleur.'); return; }
      if (zelfdeKleur(m, d.rgb)) {
        doel++;
        if (doel >= RGB_DOELEN.length) { done(); draw(); return; }
        say.textContent = t('Precies. Hier is de volgende kleur.'); draw();
      } else say.textContent = t('Links de gevraagde kleur, rechts jouw mengsel.');
    };
    inputs.forEach((x) => { x.oninput = draw; });
    draw();
  },
};

/** Les Beweging uit beeldjes: een stuiterende bal met een instelbaar aantal beeldjes per seconde. */
const beeldjes: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Beeldjes per seconde') + ' <b data-fv></b></span><input type="range" min="2" max="60" step="1" value="4" data-f></label><p class="pc-big" data-say role="status"></p>',
  mount: (root, done) => {
    const f = root.querySelector<HTMLInputElement>('[data-f]')!, scope = root.querySelector('[data-scope]')!;
    scope.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><path d="M0 110H300" class="as"/><circle r="10" cx="20" cy="100" class="bal" data-bal/></svg>';
    const bal = scope.querySelector('[data-bal]')!, start = performance.now();
    let traag = false, vlot = false, timer = 0;
    const zet = () => {
      if (!root.isConnected) { clearInterval(timer); return; }
      const tt = ((performance.now() - start) / 1000) % 2, x = 20 + tt * 130, y = 100 - 80 * Math.abs(Math.sin(tt * Math.PI * 1.5));
      bal.setAttribute('cx', x.toFixed(1)); bal.setAttribute('cy', y.toFixed(1));
    };
    const draw = () => {
      const fps = +f.value;
      clearInterval(timer); timer = window.setInterval(zet, 1000 / fps); zet();
      root.querySelector('[data-fv]')!.textContent = String(fps);
      if (fps < 10) traag = true;
      if (fps >= 24) vlot = true;
      root.querySelector('[data-say]')!.textContent = fps < 10 ? t('Je ziet losse plaatjes: de bal springt.') : fps < 24 ? t('Beweging, maar schokkerig.') : t('Vloeiend: je hersenen vullen de beweging in.');
      if (traag && vlot) done();
    };
    f.oninput = draw; draw();
  },
};

/** Les Een camera van binnen: zet de stappen op volgorde. */
const cameraKeten = orderWidget(CAMERA_STAPPEN, [2, 4, 0, 5, 1, 3], () => t('Goed: van licht via lading en getallen tot een foto.'));

/** Les Beeld kleiner maken: tel de vakjes die veranderen. */
const videoVerschil: Widget = {
  html: () => '<div data-scope></div><p class="pc-big" data-q role="status"></p><div class="row" data-opts role="group" aria-label="' + t('Aantal veranderde vakjes') + '"></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0;
    const raster = (cellen: string[], x0: number) => cellen.map((c, i) => '<rect x="' + (x0 + (i % 8) * 14) + '" y="' + (4 + Math.floor(i / 8) * 14) + '" width="13" height="13" class="v-' + c + '"/>').join('');
    const draw = () => {
      const p = VIDEO_PAREN[Math.min(ronde, VIDEO_PAREN.length - 1)];
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true">' + raster(beeldje(p.a), 14) + '<path d="M134 60H164M157 53L165 60L157 67" class="pijl"/>' + raster(beeldje(p.b), 174) + '</svg>';
      root.querySelector('[data-q]')!.textContent = ronde >= VIDEO_PAREN.length ? '' : t('Paar ') + (ronde + 1) + t(' van ') + VIDEO_PAREN.length;
      root.querySelector('[data-opts]')!.innerHTML = ronde >= VIDEO_PAREN.length ? '' : [0, 4, 8, 64].map((n) => '<button type="button" class="chip" data-n="' + n + '">' + n + '</button>').join('');
    };
    root.querySelector<HTMLElement>('[data-opts]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-n]');
      if (!b) return;
      const p = VIDEO_PAREN[ronde], goed = verschil(beeldje(p.a), beeldje(p.b)), say = root.querySelector('[data-say]')!;
      if (+b.dataset.n! !== goed) { say.textContent = t('Tel nog eens: een vakje telt als het in het tweede beeldje anders is dan in het eerste.'); return; }
      ronde++;
      if (ronde >= VIDEO_PAREN.length) { say.textContent = t('Alle vier goed. Hoe minder er verandert, hoe minder de video hoeft te sturen.'); done(); }
      else say.textContent = goed === 0 ? t('Goed: niets veranderd, dus niets te sturen.') : t('Goed: alleen die vakjes gaan opnieuw.');
      draw();
    };
    draw();
  },
};

/* ---------------------------------------------------------------- Deel 5: Televisie en schermen */
/** Les Lijn voor lijn: jij bent het straaltje en tekent het beeld rij voor rij. */
const lijnVoorLijn: Widget = {
  html: () => '<div class="app-tv"><figure><svg class="app-mini" viewBox="0 0 60 60" aria-hidden="true">' + LIJN_BEELD.map((r, y) => [...r].map((c, x) => '<rect x="' + x * 10 + '" y="' + y * 10 + '" width="9.4" height="9.4" class="' + (c === '1' ? 'aan' : 'uit') + '"/>').join('')).join('') + '</svg><figcaption>' + t('Wat de camera ziet') + '</figcaption></figure><div class="app-raster" data-r role="group" aria-label="' + t('Het scherm') + '"></div></div><p class="pc-big" data-q role="status"></p><div class="row"><button type="button" class="btn primary" data-teken>' + icon('pencil') + t('Teken de lijn') + '</button></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let lijn = 0;
    const aan = LIJN_BEELD.map(() => [false, false, false, false, false, false]), r = root.querySelector<HTMLElement>('[data-r]')!;
    const draw = () => {
      r.innerHTML = LIJN_BEELD.map((rij, y) => [...rij].map((c, x) => {
        const klaar = y < lijn, nu = y === lijn;
        return '<button type="button" class="app-pt' + (klaar && c === '1' ? ' licht' : '') + (nu ? ' nu' : '') + '" data-x="' + x + '" data-y="' + y + '"' + (nu ? ' aria-pressed="' + aan[y][x] + '"' : ' disabled') + ' aria-label="' + t('Lijn ') + (y + 1) + t(', puntje ') + (x + 1) + '"></button>';
      }).join('')).join('');
      root.querySelector('[data-q]')!.textContent = lijn >= LIJN_BEELD.length ? t('Het beeld staat er.') : t('Lijn ') + (lijn + 1) + t(' van ') + LIJN_BEELD.length;
      root.querySelector<HTMLButtonElement>('[data-teken]')!.disabled = lijn >= LIJN_BEELD.length;
    };
    r.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-x]');
      if (!b || b.disabled) return;
      const x = +b.dataset.x!, y = +b.dataset.y!;
      aan[y][x] = !aan[y][x]; b.setAttribute('aria-pressed', String(aan[y][x]));
    };
    root.querySelector<HTMLElement>('[data-teken]')!.onclick = () => {
      const say = root.querySelector('[data-say]')!, doel = LIJN_BEELD[lijn];
      if (aan[lijn].some((v, x) => v !== (doel[x] === '1'))) { say.textContent = t('Vergelijk met de camera: welke puntjes zijn op deze lijn licht?'); return; }
      lijn++;
      if (lijn >= LIJN_BEELD.length) { say.textContent = t('Klaar. Een echte tv doet dit met 625 lijnen, 25 keer per seconde.'); done(); }
      else say.textContent = t('Goed. Het straaltje springt terug naar links, een lijn lager.');
      draw();
    };
    draw();
  },
};

const GRIJS = ['#1b2430', '#7d8a99', '#f4f7fb'];
const lijnStrook = (lijn: string): string => '<svg class="app-strook" viewBox="0 0 80 12" aria-hidden="true">' + [...lijn].map((c, i) => '<rect x="' + i * 10 + '" y="0" width="10" height="12" fill="' + GRIJS[+c] + '"/>').join('') + '</svg>';

/** Les Het beeldsignaal: kies de lijn die bij het signaal hoort. */
const beeldsignaal: Widget = {
  html: () => '<div data-scope></div><p class="pc-big" data-q role="status"></p><div class="app-keuzes" data-opts role="group" aria-label="' + t('Lijnen') + '"></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0;
    const draw = () => {
      const k = SIGNAAL_RONDES[Math.min(ronde, SIGNAAL_RONDES.length - 1)], n = signaalNiveaus(k.lijnen[k.goed]);
      const y = (v: number) => 100 - v * 26, stap = 280 / n.length;
      let d = '';
      n.forEach((v, i) => { d += (i ? 'L' : 'M') + (10 + i * stap).toFixed(1) + ' ' + y(v) + 'L' + (10 + (i + 1) * stap).toFixed(1) + ' ' + y(v); });
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true"><path d="M10 ' + y(1) + 'H290" class="as"/><path d="' + d + '" class="mijn"/><text x="12" y="116" class="lab">' + t('tik') + '</text><text x="244" y="' + (y(1) - 4) + '" class="lab">' + t('zwart') + '</text><text x="244" y="' + (y(3) - 4) + '" class="lab">' + t('wit') + '</text></svg>';
      root.querySelector('[data-q]')!.textContent = ronde >= SIGNAAL_RONDES.length ? '' : t('Signaal ') + (ronde + 1) + t(' van ') + SIGNAAL_RONDES.length;
      root.querySelector('[data-opts]')!.innerHTML = ronde >= SIGNAAL_RONDES.length ? '' : k.lijnen.map((l, i) => '<button type="button" class="chip" data-i="' + i + '" aria-label="' + t('Lijn ') + String.fromCharCode(65 + i) + '"><b>' + String.fromCharCode(65 + i) + '</b>' + lijnStrook(l) + '</button>').join('');
    };
    root.querySelector<HTMLElement>('[data-opts]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-i]');
      if (!b) return;
      const say = root.querySelector('[data-say]')!;
      if (+b.dataset.i! !== SIGNAAL_RONDES[ronde].goed) { say.textContent = t('Kijk na de tik van links naar rechts: hoog is licht, laag is donker.'); return; }
      ronde++;
      if (ronde >= SIGNAAL_RONDES.length) { say.textContent = t('Alle drie goed. Zo leest een tv het beeld uit één draad.'); done(); }
      else say.textContent = t('Goed. Hier is het volgende signaal.');
      draw();
    };
    draw();
  },
};

/** Les Het LCD-scherm: draai het licht tussen twee dwarse filters. */
const lcdLaag: Widget = {
  html: () => '<div data-scope></div><label class="field pc-range"><span>' + t('Draai van de kristallen') + ' <b data-hv></b>°</span><input type="range" min="0" max="90" step="5" value="30" data-h></label><p class="pc-big" data-q role="status"></p><p data-say role="status"></p>',
  mount: (root, done) => {
    let doel = 0;
    const h = root.querySelector<HTMLInputElement>('[data-h]')!, naam = (v: number) => (v === 1 ? t('licht') : v === 0 ? t('donker') : t('half licht'));
    const draw = () => {
      const hoek = +h.value, door = lcdDoor(hoek), r = (hoek * Math.PI) / 180;
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 120" aria-hidden="true">' +
        '<rect x="14" y="30" width="40" height="60" rx="4" class="lamp"/><text x="34" y="106" class="lab" text-anchor="middle">' + t('lamp') + '</text>' +
        '<rect x="74" y="24" width="10" height="72" class="filter"/><path d="M79 34V86" class="spijl"/>' +
        '<path d="M150 60L' + (150 + 26 * Math.sin(r)).toFixed(1) + ' ' + (60 - 26 * Math.cos(r)).toFixed(1) + '" class="mijn"/><circle cx="150" cy="60" r="30" class="as" fill="none"/><text x="150" y="106" class="lab" text-anchor="middle">' + t('kristallen') + '</text>' +
        '<rect x="206" y="24" width="10" height="72" class="filter"/><path d="M190 60H232" class="spijl"/>' +
        '<rect x="244" y="36" width="44" height="48" rx="4" class="pixel" style="opacity:' + (0.08 + door * 0.92).toFixed(2) + '"/><text x="266" y="106" class="lab" text-anchor="middle">' + t('pixel') + '</text></svg>';
      root.querySelector('[data-hv]')!.textContent = String(hoek);
      const say = root.querySelector('[data-say]')!;
      if (doel >= LCD_DOELEN.length) { say.textContent = t('Alle drie gelukt. Een halve draai laat de helft door: zo maakt een LCD grijs.'); return; }
      root.querySelector('[data-q]')!.textContent = t('Maak het pixel ') + naam(LCD_DOELEN[doel]) + '.';
      say.textContent = t('Er komt ') + Math.round(door * 100) + t('% van het licht door.');
      if (door === LCD_DOELEN[doel]) {
        doel++;
        if (doel >= LCD_DOELEN.length) { root.querySelector('[data-q]')!.textContent = ''; done(); draw(); }
        else say.textContent = t('Gelukt. ') + t('Maak het pixel ') + naam(LCD_DOELEN[doel]) + '.';
      }
    };
    h.oninput = draw; draw();
  },
};

/** Les OLED en ledschermen: OLED of LCD? */
const oledLcd = twoWayWidget(OLED_LCD.map((x) => ({ what: x.what, yes: x.oled })), ['bulb', () => t('OLED')], ['screen', () => t('LCD')], () => t('Alles goed. OLED maakt zelf licht per pixel, LCD laat het licht van een lamp door.'));

/** Les Beeld over een draad: kies resolutie en beelden per seconde, en kijk of het door de kabel past. */
const kabel: Widget = {
  html: () => '<p class="pc-big">' + t('Resolutie') + '</p><div class="row" data-res role="group" aria-label="' + t('Resolutie') + '">' + KABEL_BEELDEN.map((r, i) => '<button type="button" class="chip" data-i="' + i + '">' + r.naam + '</button>').join('') + '</div><p class="pc-big">' + t('Beelden per seconde') + '</p><div class="row" data-fps role="group" aria-label="' + t('Beelden per seconde') + '">' + KABEL_FPS.map((f, i) => '<button type="button" class="chip" data-i="' + i + '">' + f + '</button>').join('') + '</div><div data-scope></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let res = 0, fps = 0;
    const beste = kabelBeste(KABEL_BEELDEN, KABEL_FPS, KABEL_GBIT), max = 30;
    const draw = () => {
      root.querySelectorAll<HTMLElement>('[data-res] [data-i]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i! === res)));
      root.querySelectorAll<HTMLElement>('[data-fps] [data-i]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i! === fps)));
      const r = KABEL_BEELDEN[res], g = kabelGbit(r.b, r.h, KABEL_FPS[fps]), past = g <= KABEL_GBIT, x = (v: number) => (10 + (Math.min(v, max) / max) * 280).toFixed(1);
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 60" aria-hidden="true"><rect x="10" y="20" width="280" height="20" rx="4" class="as" fill="none"/><rect x="10" y="20" width="' + (+x(g) - 10).toFixed(1) + '" height="20" rx="4" class="' + (past ? 'sterkte' : 'teveel') + '"/><path d="M' + x(KABEL_GBIT) + ' 12V48" class="naald"/><text x="' + (+x(KABEL_GBIT) - 4) + '" y="10" class="lab" text-anchor="end">' + t('kabel') + ' ' + KABEL_GBIT + ' Gbit/s</text></svg>';
      const say = root.querySelector('[data-say]')!;
      say.textContent = r.naam + ', ' + KABEL_FPS[fps] + t(' beelden per seconde: ') + num(g, 1) + t(' gigabit per seconde. ') + (!past ? t('Dat past niet door de kabel.') : res === beste[0] && fps === beste[1] ? t('Het mooiste beeld dat nog past.') : t('Dat past. Kan het nog mooier?'));
      if (res === beste[0] && fps === beste[1]) done();
    };
    root.querySelector<HTMLElement>('[data-res]')!.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-i]'); if (b) { res = +b.dataset.i!; draw(); } };
    root.querySelector<HTMLElement>('[data-fps]')!.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-i]'); if (b) { fps = +b.dataset.i!; draw(); } };
    draw();
  },
};

/** Les Van uitzending tot stream: zet de stappen op volgorde. */
const tvKeten = orderWidget(TV_STAPPEN, [3, 0, 5, 2, 4, 1], () => t('Goed: zo gaat een programma van de camera naar je scherm.'));

/** Les Het aanraakscherm: raak het gevraagde kruispunt; de balkjes tonen welke rij en kolom lading verliezen. */
const aanraak: Widget = {
  html: () => '<div class="app-touch" data-r role="group" aria-label="' + t('Het aanraakscherm') + '"></div><p class="pc-big" data-q role="status"></p><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0, raak: [number, number] | null = null;
    const r = root.querySelector<HTMLElement>('[data-r]')!, n = 6;
    const draw = () => {
      let html = '<span></span>';
      for (let x = 0; x < n; x++) html += '<span class="app-lading' + (raak && raak[1] === x ? ' laag' : '') + '" aria-hidden="true"><i></i></span>';
      for (let y = 0; y < n; y++) {
        html += '<span class="app-lading rij' + (raak && raak[0] === y ? ' laag' : '') + '" aria-hidden="true"><i></i></span>';
        for (let x = 0; x < n; x++) html += '<button type="button" class="app-pt' + (raak && raak[0] === y && raak[1] === x ? ' licht' : '') + '" data-x="' + x + '" data-y="' + y + '" aria-label="' + t('Rij ') + (y + 1) + t(', kolom ') + (x + 1) + '"></button>';
      }
      r.innerHTML = html;
      const d = AANRAAK_DOELEN[ronde];
      root.querySelector('[data-q]')!.textContent = ronde >= AANRAAK_DOELEN.length ? t('Alle drie geraakt.') : t('Raak rij ') + (d[0] + 1) + t(', kolom ') + (d[1] + 1) + '.';
    };
    r.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-x]');
      if (!b || ronde >= AANRAAK_DOELEN.length) return;
      raak = [+b.dataset.y!, +b.dataset.x!];
      const d = AANRAAK_DOELEN[ronde], say = root.querySelector('[data-say]')!;
      if (raak[0] === d[0] && raak[1] === d[1]) {
        ronde++;
        if (ronde >= AANRAAK_DOELEN.length) { say.textContent = t('Goed. Het scherm vindt je vinger op het kruispunt van de rij en de kolom die lading verliezen.'); done(); }
        else say.textContent = t('Goed: rij en kolom verliezen lading, en waar ze kruisen zit je vinger.');
      } else say.textContent = t('Het scherm meet rij ') + (raak[0] + 1) + t(' en kolom ') + (raak[1] + 1) + t('. Dat is een ander kruispunt.');
      draw();
    };
    draw();
  },
};

/* Deel Apparaten in huis */
/** Les De magnetron: hoeveel seconden om een glas water heet te maken. */
const magnetronTijd = keuzeRondes(MAGNETRON_RONDES.length, (i) => MAGNETRON_RONDES[i].ml + t(' ml water op ') + MAGNETRON_RONDES[i].watt + t(' watt: hoe lang?'), (i) => magnetronSec(MAGNETRON_RONDES[i].ml, MAGNETRON_RONDES[i].watt), MAGNETRON_KEUZES, (v) => v + t(' seconden'), t('Twee keer zoveel water kost twee keer zo lang, een kwart van het vermogen vier keer zo lang.'), (i) => t('Goed: ') + magnetronSec(MAGNETRON_RONDES[i].ml, MAGNETRON_RONDES[i].watt) + t(' seconden.'), t('Energie gedeeld door vermogen is de tijd.'));

/** Les Inductiekoken: welke pan wordt warm? */
const panTest = twoWayWidget(PANNEN, ['check', () => t('Wordt warm')], ['x', () => t('Blijft koud')], () => t('Alles goed. Waar een magneet aan plakt, zit ijzer, en dat wordt warm.'));

/** Les Koelkast en warmtepomp: het rondje van het koudemiddel. */
const koelRondje = orderWidget(KOEL_STAPPEN, [2, 4, 0, 5, 1, 3], () => t('Goed: zo pompt een koelkast warmte van binnen naar buiten, steeds opnieuw.'));

/** Les De wasmachine: bij welke gebeurtenis gaat hij naar welke stand? */
const wasStanden = keuzeRondes(WAS_OVERGANGEN.length, (i) => t('Stand: ') + w(WAS_STANDEN[WAS_OVERGANGEN[i].van]) + '. ' + w(WAS_OVERGANGEN[i].bij) + '.', (i) => WAS_OVERGANGEN[i].naar, WAS_STANDEN.map((_, i) => i), (v) => w(WAS_STANDEN[v]), t('Kijk wat de machine in deze stand doet, en wat er daarna moet gebeuren.'), (i) => t('Goed: nu ') + w(WAS_STANDEN[WAS_OVERGANGEN[i].naar]).toLowerCase() + '.', t('Het hele programma is rond.'));

/** Les De afstandsbediening: lees de pauzes tussen de flitsjes als bits. */
const irCode: Widget = {
  html: () => '<div data-scope></div><p class="pc-big" data-bits role="status"></p><div class="row" data-opts role="group" aria-label="' + t('Knoppen') + '">' + IR_KNOPPEN.map((k, i) => '<button type="button" class="chip" data-v="' + i + '">' + w(k.naam) + '</button>').join('') + '</div><p data-say role="status"></p>',
  mount: (root, done) => {
    let ronde = 0;
    const draw = () => {
      const code = IR_KNOPPEN[IR_RONDES[Math.min(ronde, IR_RONDES.length - 1)]].code, pauzes = bitsNaarPauzes(code);
      let x = 14, svg = '';
      for (const p of [0, ...pauzes]) {
        x += p / 30;
        svg += '<rect x="' + x.toFixed(1) + '" y="14" width="9" height="30" rx="2" class="flits"/>';
        x += 9;
      }
      root.querySelector('[data-scope]')!.innerHTML = '<svg class="app-scope" viewBox="0 0 300 60" aria-hidden="true"><path d="M8 44H292" class="as"/>' + svg + '</svg>';
      root.querySelector('[data-bits]')!.textContent = ronde >= IR_RONDES.length ? '' : t('Pauzes: ') + pauzes.map((p) => (p > 1000 ? t('lang') : t('kort'))).join(', ');
    };
    root.querySelector<HTMLElement>('[data-opts]')!.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-v]');
      if (!b || ronde >= IR_RONDES.length) return;
      const say = root.querySelector('[data-say]')!, goed = IR_RONDES[ronde], bits = pauzesNaarBits(bitsNaarPauzes(IR_KNOPPEN[goed].code));
      if (+b.dataset.v! !== goed) { say.textContent = t('Lees de pauzes als 0 en 1, en zoek de knop met die code.'); return; }
      say.textContent = t('Goed: ') + bits + t(' is ') + w(IR_KNOPPEN[goed].naam) + '.';
      ronde++;
      if (ronde >= IR_RONDES.length) { say.textContent += ' ' + t('De tv leest dezelfde pauzes, en weet zo wat je wilt.'); done(); }
      else draw();
    };
    draw();
  },
};

/* Delen Waar ben je? en Je telefoon van binnen */
/** Les Hoe GPS weet waar je bent: reistijd maal de snelheid van licht. */
/** Kijken in je lichaam (29-15). */
const rontgenSchaduw = twoWayWidget(RONTGEN_RIJEN, ['check', () => t('Houdt tegen')], ['x', () => t('Laat door')], () => t('Alles goed. Wat straling tegenhoudt, blijft wit op de foto.'));
const echoDiepte = keuzeRondes(LICHAAM_ECHO_RONDES.length, (i) => t('De echo komt na ') + LICHAAM_ECHO_RONDES[i] + t(' microseconden terug. Hoe diep ligt de grens?'), (i) => echoDiepteMm(LICHAAM_ECHO_RONDES[i]), LICHAAM_ECHO_KEUZES, (v) => v + ' mm', t('Reken de tijd maal 1,54 millimeter, en deel door twee voor heen en terug.'), (i) => t('Goed: ') + echoDiepteMm(LICHAAM_ECHO_RONDES[i]) + t(' millimeter.'), t('Zo bouwt de echo lijn voor lijn een beeld op.'));
const mriStappen = orderWidget(MRI_STAPPEN, MRI_START, () => t('Goed: magneet, puls, signaal terug en dan rekent de computer het beeld uit.'));
const hartslagTellen = keuzeRondes(HART_RONDES.length, (i) => t('Tussen twee pieken zit ') + num(HART_RONDES[i], 1) + t(' seconde. Hoeveel slagen per minuut?'), (i) => slagenPerMinuut(HART_RONDES[i]), HART_KEUZES, (v) => String(v), t('Deel 60 door de seconden tussen twee pieken.'), (i) => t('Goed: ') + slagenPerMinuut(HART_RONDES[i]) + t(' slagen per minuut.'), t('Hoe korter de tijd tussen de pieken, hoe sneller je hart.'));
const gehoorHulp = twoWayWidget(GEHOOR_RIJEN, ['check', () => t('Doet het')], ['x', () => t('Doet het niet')], () => t('Alles goed. Een gehoorapparaat versterkt slim wat je mist, maar maakt het oor niet beter.'));
const gpsAfstand = keuzeRondes(GPS_RONDES.length, (i) => t('Het signaal was ') + num(GPS_RONDES[i], 3) + t(' seconde onderweg. Hoe ver?'), (i) => gpsKm(GPS_RONDES[i]), GPS_KEUZES, (v) => num(v) + ' km', t('Reken de tijd maal 300 000 kilometer per seconde.'), (i) => t('Goed: ') + num(gpsKm(GPS_RONDES[i])) + ' km.', t('Een duizendste seconde is al 300 kilometer: daarom moet de klok zo precies zijn.'));

/** Les Echo: sonar en radar. Snelheid maal tijd, gedeeld door twee. */
const echoAfstandW = keuzeRondes(ECHO_RONDES.length, (i) => w(ECHO_RONDES[i].wat), (i) => echoAfstand(ECHO_RONDES[i].v, ECHO_RONDES[i].t), ECHO_KEUZES, (v) => num(v, v < 10 ? 1 : 0) + ' m', t('Snelheid maal tijd, en vergeet niet te delen door twee.'), (i) => t('Goed: ') + num(echoAfstand(ECHO_RONDES[i].v, ECHO_RONDES[i].t), i === 0 ? 1 : 0) + t(' meter.'), t('Het is steeds dezelfde som, alleen met een andere snelheid.'));

/** Les Kompas en bewegingsmeter: welke meter merkt het? */
const welkeSensor = keuzeRondes(SENSOR_RONDES.length, (i) => w(SENSOR_RONDES[i].wat), (i) => SENSOR_RONDES[i].s, SENSOREN.map((_, i) => i), (v) => w(SENSOREN[v]), t('Denk aan wat elke meter voelt: magneetveld, duwen en zwaartekracht, of draaien.'), (i) => t('Goed: ') + w(SENSOREN[SENSOR_RONDES[i].s]).toLowerCase() + '.', t('Samen weten ze hoe je telefoon staat.'));

/** Les Alles in je zak: welk onderdeel doet dit? */
const telefoonDelen = keuzeRondes(TELEFOON_RONDES.length, (i) => w(TELEFOON_RONDES[i].wat), (i) => TELEFOON_RONDES[i].d, TELEFOON_DELEN.map((_, i) => i), (v) => w(TELEFOON_DELEN[v]), t('Welk onderdeel voelt, hoort, bewaart, rekent of beweegt hier?'), (i) => t('Goed: ') + w(TELEFOON_DELEN[TELEFOON_RONDES[i].d]).toLowerCase() + '.', t('Allemaal op één kleine printplaat.'));


/** Les Van foto tot galerij: de stappen in volgorde. */
const fotoKeten = orderWidget(FOTO_STAPPEN, [3, 0, 5, 2, 4, 1], () => t('Goed: zo komt licht als foto in je galerij, en een kopie in de cloud.'));

/** Les Betalen met pas en telefoon: de stappen in volgorde. */
const betaalKeten = orderWidget(BETAAL_STAPPEN, [2, 5, 0, 4, 1, 3], () => t('Goed: in een halve seconde van pas tot piep, met elke keer een nieuwe code.'));

/* Vakroute: signalen uitgerekend */
const decibelRekenen = keuzeRondes(DB_RONDES.length, (i) => t('Het vermogen wordt ') + DB_RONDES[i] + t(' keer zo groot.'), (i) => dbErbij(DB_RONDES[i]), DB_KEUZES, (v) => v + ' dB', t('Tien keer is 10 decibel, twee keer is 3.'), (i) => t('Goed: ') + dbErbij(DB_RONDES[i]) + t(' decibel erbij.'), t('Vermenigvuldigen wordt optellen.'));
const blokTonen = keuzeRondes(BLOK_RONDES.length, (i) => t('Boventoon nummer ') + BLOK_RONDES[i] + '.', (i) => blokSterkte(BLOK_RONDES[i]), BLOK_KEUZES, (v) => num(v, v ? 2 : 0), t('Oneven: 1 gedeeld door het nummer. Even: die zit er niet in.'), (i) => t('Goed: ') + num(blokSterkte(BLOK_RONDES[i]), blokSterkte(BLOK_RONDES[i]) ? 2 : 0) + '.', t('Grondtoon plus oneven boventonen geeft een blokgolf.'));
const kantelRekenen = keuzeRondes(RC_RONDES.length, (i) => num(RC_RONDES[i].r) + t(' ohm en ') + num(RC_RONDES[i].c * 1e6, RC_RONDES[i].c * 1e6 < 1 ? 1 : 0) + t(' microfarad.'), (i) => kantelHz(RC_RONDES[i].r, RC_RONDES[i].c), RC_KEUZES, (v) => num(v) + ' Hz', t('Reken R maal C uit, maal 2π, en deel 1 daardoor.'), (i) => t('Goed: ') + num(kantelHz(RC_RONDES[i].r, RC_RONDES[i].c)) + t(' trillingen per seconde.'), t('Groter emmertje of stroomrem, lagere kantelfrequentie.'));
const bandbreedteW = keuzeRondes(BAND_RONDES.length, (i) => (BAND_RONDES[i].zwaai ? t('FM met een zwaai van ') + BAND_RONDES[i].zwaai + t(' en tonen tot ') : t('AM met tonen tot ')) + num(BAND_RONDES[i].toon, BAND_RONDES[i].toon % 1 ? 1 : 0) + t(' duizend.'), (i) => bandbreedte(BAND_RONDES[i].zwaai, BAND_RONDES[i].toon), BAND_KEUZES, (v) => num(v) + t(' duizend'), t('Tel zwaai en hoogste toon op, en neem dat twee keer.'), (i) => t('Goed: ') + num(bandbreedte(BAND_RONDES[i].zwaai, BAND_RONDES[i].toon)) + t(' duizend breed.'), t('FM kost meer ruimte, en koopt daarmee bescherming tegen ruis.'));
const shannonRekenen = keuzeRondes(SHANNON_RONDES.length, (i) => (SHANNON_RONDES[i] === 1 ? t('Het signaal is even sterk als de ruis.') : t('Het signaal is ') + SHANNON_RONDES[i] + t(' keer zo sterk als de ruis.')), (i) => shannonMax(1, SHANNON_RONDES[i]), SHANNON_KEUZES, (v) => v + t(' miljoen'), t('Tel 1 op bij de verhouding, en zoek hoe vaak je 2 moet vermenigvuldigen om daar te komen.'), (i) => t('Goed: ') + shannonMax(1, SHANNON_RONDES[i]) + t(' miljoen bits per seconde.'), t('Vier keer zoveel signaal geeft ongeveer één bit per meting erbij.'));
const blokjesKleiner = keuzeRondes(DCT_RONDES.length, (i) => t('Er blijven ') + DCT_RONDES[i] + t(' getallen over.'), (i) => 64 / DCT_RONDES[i], DCT_KEUZES, (v) => v + t(' keer'), t('Deel de 64 door wat er overblijft.'), (i) => t('Goed: ') + 64 / DCT_RONDES[i] + t(' keer kleiner.'), t('Hoe minder getallen overblijven, hoe kleiner de foto, en hoe meer je ziet dat hij kleiner is.'));
const videoketen = orderWidget(VIDEO_KETEN_STAPPEN, VIDEO_KETEN_START, () => t('Goed: beeld en geluid gaan ingepakt, versleuteld en razendsnel naar de andere kant.'));

/** De auto van binnen (29-16). */
const autoViertakt = orderWidget(VIERTAKT, VIERTAKT_START, () => t('Goed: aanzuigen, samenpersen, ontbranden, uitblazen, en dan begint het weer.'));
const autoRemweg = keuzeRondes(REMWEG_RONDES.length, (i) => t('Je remt hard op een droge weg vanaf ') + REMWEG_RONDES[i].kmu + t(' kilometer per uur. Hoe lang is de remweg?'), (i) => REMWEG_RONDES[i].m, REMWEG_KEUZES, (v) => v + ' m',
  t('Vanaf 50 is het 12 meter. Reken uit hoeveel keer zo snel, en neem dat getal keer zichzelf.'), (i) => t('Goed: ') + REMWEG_RONDES[i].m + t(' meter.'), t('Klaar: twee keer zo snel is vier keer zo ver.'));
const autoBotsing = orderWidget(BOTSING, BOTSING_START, () => t('Goed: alles tot de airbag vol is, gebeurt in drie honderdste seconde.'));
const autoSensoren = matchWidget(AUTO_SENSOR_RIJEN, () => AUTO_SENSOREN.map(w));
const autoVoorrang = orderWidget(VOORRANG, VOORRANG_START, () => t('Goed: het laagste nummer wint, dus de airbags en de remmen gaan altijd voor.'));

const APP_SET: KijkSet = {
  lessons: APP_LESSONS, chapter: APP_CHAPTER, home: '#pad-apparaten', widgets: { ...proefSpellen(VLIEGEN_PROEVEN), ...proefSpellen(TREIN_PROEVEN), ...proefSpellen(KRACHT_PROEVEN), ...proefSpellen(LICHT_PROEVEN), ...proefSpellen(FABRIEK_PROEVEN), ...proefSpellen(PRINTEN_PROEVEN), autoViertakt, autoRemweg, autoBotsing, autoSensoren, autoVoorrang, rontgenSchaduw, echoDiepte, mriStappen, hartslagTellen, gehoorHulp, onweer, toon, oorVeilig: oorVeiligW, spreekspoel, knipperToon, klankkleur, versterker, meetsnelheid, bitsPerMeting, dacTrap, mp3, buffer, luchtNodig, antenne, amFm, afstemmen, ontvangerKeten, klif, hoogLaag, staafKegel, scherpGenoeg, rgbMengen, beeldjes, cameraKeten, videoVerschil, lijnVoorLijn, beeldsignaal, lcdLaag, oledLcd, kabel, tvKeten, aanraak, magnetronTijd, panTest, koelRondje, wasStanden, irCode, gpsAfstand, echoAfstand: echoAfstandW, welkeSensor, telefoonDelen, fotoKeten, decibelRekenen, blokTonen, kantelRekenen, bandbreedte: bandbreedteW, shannonRekenen, blokjesKleiner, betaalKeten, videoketen },
  cover: () => '',
  end: t('Je weet nu hoe geluid en beeld getallen worden, hoe een scherm ze laat zien, hoe apparaten in huis werken, wat er in je telefoon zit, hoe een auto van binnen werkt, waarom een vliegtuig vliegt, hoe een trein veilig rijdt en hoe een printer laagjes maakt.'),
};
export const renderAppLesson = (slug: string): void => renderKijkLesson(APP_SET, slug);
