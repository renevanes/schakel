/** De vier proefjes van Modellen die meer kunnen (AI van binnen, deel 17-19). De rekenregels staan in ai-groei-core.ts. */
import {
  KANS_START, NAMEN_DOEL, NEURONEN, PLAATSEN, PLAATS_OEFEN, PLAATS_TOETS, PLANTEN, VRUCHTEN, WIND_OEFEN, WIND_TOETS,
  kansCitroen, kansFout, kansGoed, kansStap, letterFout, letterGetallen, letterNet, letterStap, plantGoed, plantKans, plantNet, plantStap, trainWind, twijfelt, verzinVijf, voorbeelden, windFout, type Invoer,
} from './ai-groei-core.ts';
import { paramCount } from './ai-nn.ts';
import { fmt, stepper } from './ai-motor.ts';
import { icon } from './icons.ts';
import { t } from './i18n.ts';
import type { Widget } from './pc.ts';

const rustig = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Zet n leerstappen, een paar per beeld, zodat je het model ziet leren. Geeft een functie om te stoppen. */
export function speelAf(root: HTMLElement, n: number, perBeeld: number, stap: () => void, draw: () => void): () => void {
  let id = 0;
  if (rustig()) { for (let i = 0; i < n; i++) stap(); draw(); return () => undefined; }
  const beeld = () => {
    if (!root.isConnected) return;
    for (let i = 0; i < perBeeld && n > 0; i++, n--) stap();
    draw();
    if (n > 0) id = requestAnimationFrame(beeld);
  };
  beeld();
  return () => cancelAnimationFrame(id);
}
export const kiezer = (label: string, key: string, opties: readonly string[], nu: number): string => '<div class="ai-words fiets-stap" role="group" aria-label="' + label + '">' + opties.map((o, i) => '<button type="button" class="chip" data-' + key + '="' + i + '" aria-pressed="' + (i === nu) + '">' + o + '</button>').join('') + '</div>';

/* Een vlak met de kans van het model als kleur: x van links naar rechts, y van onder naar boven, allebei van 0 tot 1. */
export const PX = (x: number): number => 30 + x * 200, PY = (y: number): number => 146 - y * 136;
export function vlak(kans: (x: number, y: number) => number, punten: string, xNaam: string, yNaam: string, wat: string): string {
  const nx = 25, ny = 17; let s = '';
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const p = kans((i + 0.5) / nx, (j + 0.5) / ny);
    s += '<rect x="' + PX(i / nx).toFixed(1) + '" y="' + PY((j + 1) / ny).toFixed(1) + '" width="8.2" height="8.2" class="' + (p >= 0.5 ? 'ja' : 'nee') + '" opacity="' + (0.08 + Math.abs(p - 0.5) * 1.1).toFixed(2) + '"/>';
  }
  return '<svg class="ai-plot groei-vlak" viewBox="0 0 240 172" role="img" aria-label="' + wat + '">' + s + '<path d="M30 146H232M30 146V8" class="axis"/>' + punten +
    '<text x="130" y="162" class="lbl">' + xNaam + '</text><text x="18" y="78" class="lbl" transform="rotate(-90 18 78)">' + yNaam + '</text></svg>';
}
const LANG = [0.85, 1.5] as const;
const vx = (lang: number): number => (lang - LANG[0]) / (LANG[1] - LANG[0]);

export const GROEI_WIDGETS: Record<string, Widget> = {
  groeiwind: {
    html: () => '<div data-kies></div><div class="row"><button type="button" class="btn primary" data-train>' + icon('play') + t('Train het model') + '</button></div><div data-model role="status"></div><div data-tabel></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const NAAM: Record<Invoer, string> = { wind: t('Wind'), jas: t('Rode jas') }, aan = new Set<Invoer>(), gedaan = new Map<string, [number, number]>();
      const keuze = (): Invoer[] => (['wind', 'jas'] as const).filter((k) => aan.has(k));
      const naam = (sleutel: string): string => [t('Afstand'), ...sleutel.split('+').filter(Boolean).map((k) => NAAM[k as Invoer])].join(' + ');
      const kies = (focus?: string) => {
        root.querySelector('[data-kies]')!.innerHTML = '<p class="ai-words" role="group" aria-label="' + t('Wat het model van een rit ziet') + '"><button type="button" class="chip" aria-pressed="true" disabled>' + t('Afstand') + '</button>' + (['wind', 'jas'] as const).map((k) => '<button type="button" class="chip" data-in="' + k + '" aria-pressed="' + aan.has(k) + '">' + NAAM[k] + '</button>').join('') + '</p>';
        if (focus) root.querySelector<HTMLElement>('[data-in="' + focus + '"]')?.focus();
      };
      const tabel = () => {
        const best = Math.min(...[...gedaan.values()].map((x) => x[1]));
        root.querySelector('[data-tabel]')!.innerHTML = gedaan.size ? '<table class="groei-tabel"><thead><tr><th>' + t('Invoer') + '</th><th>' + t('Fout oefenen') + '</th><th>' + t('Fout toets') + '</th></tr></thead><tbody>' + [...gedaan].map(([k, [o, p]]) => '<tr' + (p === best && gedaan.size > 1 ? ' class="best"' : '') + '><td>' + naam(k) + '</td><td>' + fmt(o) + '</td><td>' + fmt(p) + '</td></tr>').join('') + '</tbody></table>' : '';
        const beide = gedaan.has('wind') && gedaan.has('wind+jas');
        root.querySelector('[data-say]')!.textContent = beide ? t('Met de jas erbij is de fout bij het oefenen kleiner, maar op de toets groter. De jas zegt niets over je snelheid; het model leerde toeval.') : gedaan.size ? t('Probeer ook andere invoer en vergelijk de fout op de toets.') : t('Kies wat het model mag zien en train het. Het oefent op acht ritten en krijgt er vier als toets.');
        if (beide) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        const k = b.dataset.in as Invoer | undefined;
        if (k) { if (!aan.delete(k)) aan.add(k); kies(k); return; }
        if (b.dataset.train === undefined) return;
        const in_ = keuze(), m = trainWind(in_);
        gedaan.set(in_.join('+'), [windFout(m, WIND_OEFEN, in_), windFout(m, WIND_TOETS, in_)]);
        const namen = [t('km'), ...in_.map((x) => (x === 'wind' ? t('km tegenwind') : t('rode jas')))];
        root.querySelector('[data-model]')!.innerHTML = '<p class="fiets-model">' + t('minuten') + ' = ' + m.w.map((v, i) => '<b>' + fmt(v) + '</b> × ' + namen[i]).join(' + ') + ' + <b>' + fmt(m.b) + '</b></p>';
        tabel();
      };
      kies(); tabel();
    },
  },
  groeikans: {
    html: () => '<div class="row"><button type="button" class="btn primary" data-train="1">' + icon('step') + t('Eén stap') + '</button><button type="button" class="btn primary" data-train="100">' + icon('play') + t('Honderd stappen') + '</button><button type="button" class="btn" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button></div><p class="pc-big" data-fout role="status"></p><div data-plot></div>' +
      '<h3>' + t('Leg er een nieuwe vrucht bij') + '</h3><div class="ai-knobs" data-knobs></div><p class="pc-big" data-kans role="status"></p><p data-say></p>',
    mount: (root, done) => {
      let m = KANS_START, n = 0, stop = (): void => undefined;
      const v = { lang: 1.4, geel: 9 };
      const punt = (lang: number, geel: number, citroen: boolean, extra = ''): string => { const x = PX(vx(lang)).toFixed(1), y = PY(geel / 11).toFixed(1); return citroen ? '<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="4.5" class="citroen' + extra + '"/>' : '<circle cx="' + x + '" cy="' + y + '" r="5" class="appel' + extra + '"/>'; };
      const draw = (focus?: string) => {
        const p = kansCitroen(m, v.lang, v.geel), x = PX(vx(v.lang)).toFixed(1), y = PY(v.geel / 11).toFixed(1);
        root.querySelector('[data-plot]')!.innerHTML = vlak((a, b) => kansCitroen(m, LANG[0] + a * (LANG[1] - LANG[0]), b * 11), VRUCHTEN.map((f) => punt(f.lang, f.geel, f.citroen === 1)).join('') + '<path d="M' + x + ' ' + y + 'm-9 0h18m-9 -9v18" class="nieuw"/>', t('langwerpig'), t('geel'), t('Rondjes zijn appels, ovalen zijn citroenen en het kruis is jouw vrucht. De kleur is de kans die het model geeft.'));
        root.querySelector('[data-fout]')!.innerHTML = t('Stap ') + '<b>' + n + '</b> · ' + t('fout: ') + '<b>' + fmt(kansFout(m)) + '</b> · ' + t('goed: ') + '<b>' + (n ? kansGoed(m) : 0) + '/' + VRUCHTEN.length + '</b>';
        root.querySelector('[data-knobs]')!.innerHTML = '<label><span>' + t('Lengte gedeeld door breedte') + '</span>' + stepper('lang', fmt(v.lang), t('Lengte gedeeld door breedte')) + '</label><label><span>' + t('Hoe geel, van 0 tot 10') + '</span>' + stepper('geel', String(v.geel), t('Hoe geel, van 0 tot 10')) + '</label>';
        root.querySelector('[data-kans]')!.innerHTML = t('Citroen: ') + '<b>' + fmt(p * 100, 0) + '%</b> · ' + t('appel: ') + '<b>' + fmt(100 - Math.round(p * 100), 0) + '%</b>';
        const klaar = n >= 100 && twijfelt(p);
        root.querySelector('[data-say]')!.textContent = !n ? t('Zonder training zegt het model altijd half om half. Laat het eerst oefenen.') : n < 100 ? t('Laat het model nog meer oefenen, minstens honderd stappen.') : klaar ? t('Gevonden: bij deze vrucht weet het model het niet. Hij ligt op de grens tussen de twee soorten.') : t('Het model is vrij zeker. Schuif de vrucht naar de grens tussen de kleuren.');
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
        if (klaar) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.train) { stop(); const k = Math.min(+b.dataset.train, 1000 - n); if (k > 0) stop = speelAf(root, k, 2, () => { m = kansStap(m); n++; }, draw); }
        else if (b.dataset.opnieuw !== undefined) { stop(); m = KANS_START; n = 0; draw(); }
        else {
          const k = b.dataset.up ?? b.dataset.dn, d = b.dataset.up ? 1 : -1;
          if (k === 'lang') v.lang = Math.round(Math.max(0.9, Math.min(1.45, v.lang + d * 0.05)) * 100) / 100; else if (k === 'geel') v.geel = Math.max(0, Math.min(10, v.geel + d)); else return;
          draw((d > 0 ? 'up' : 'dn') + '="' + k + '"');
        }
      };
      draw();
    },
  },
  groeibocht: {
    html: () => '<p>' + t('Neuronen in de verborgen laag') + '</p><div data-kies></div><div data-plot></div><p class="pc-big" data-goed role="status"></p><div class="row"><button type="button" class="btn primary" data-train>' + icon('play') + t('Train het netwerk') + '</button><button type="button" class="btn" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let h = 0, net = plantNet(NEURONEN[h]), n = 0, stop = (): void => undefined;
      const punten = PLANTEN.map((p) => '<circle cx="' + PX(p.water / 10).toFixed(1) + '" cy="' + PY(p.licht / 10).toFixed(1) + '" r="3.6" class="' + (p.goed ? 'groeit' : 'kwijnt') + '"/>').join('');
      const draw = () => {
        const goed = plantGoed(net), klaar = n > 0 && goed >= 57;
        root.querySelector('[data-kies]')!.innerHTML = kiezer(t('Neuronen in de verborgen laag'), 'h', NEURONEN.map(String), h);
        root.querySelector('[data-plot]')!.innerHTML = vlak((x, y) => (n ? plantKans(net, x * 10, y * 10) : 0.5), punten, t('water'), t('licht'), t('Volle punten zijn planten die goed groeien, open punten kwijnen. De kleur is wat het netwerk denkt.'));
        root.querySelector('[data-goed]')!.innerHTML = t('Stap ') + '<b>' + n + '</b> · ' + t('goed: ') + '<b>' + (n ? goed : 0) + '/' + PLANTEN.length + '</b> · <b>' + paramCount(net) + '</b> ' + t('getallen');
        root.querySelector('[data-say]')!.textContent = klaar ? t('Gelukt: de grens loopt rond om de planten die goed groeien.') : n < 500 ? t('Elke punt is een plant. Vol betekent: groeit goed. Train en kijk welke vorm de grens krijgt.')
          : NEURONEN[h] === 1 ? t('Eén neuron trekt één rechte grens. Langer trainen helpt niet; geef het netwerk meer neuronen.') : NEURONEN[h] === 2 ? t('Twee grenzen maken een strook. Dat is beter, maar nog open aan de uiteinden.') : t('De grens sluit zich bijna. Train nog een keer.');
        if (klaar) done();
      };
      const opnieuw = () => { stop(); net = plantNet(NEURONEN[h]); n = 0; draw(); };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.h) { h = +b.dataset.h; opnieuw(); root.querySelector<HTMLElement>('[data-h="' + h + '"]')?.focus(); }
        else if (b.dataset.train !== undefined) { stop(); stop = speelAf(root, 500, 12, () => { net = plantStap(net); n++; }, draw); }
        else if (b.dataset.opnieuw !== undefined) opnieuw();
      };
      draw();
    },
  },
  groeinamen: {
    html: () => '<p>' + t('Hoeveel letters het model terugkijkt') + '</p><div data-kies></div><p class="pc-big" data-fout role="status"></p><p class="groei-namen" data-namen role="status"></p><div class="row"><button type="button" class="btn primary" data-train>' + icon('play') + t('Train vijftig stappen') + '</button><button type="button" class="btn" data-verzin>' + icon('redo') + t('Verzin vijf namen') + '</button><button type="button" class="btn" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let terug = 1, m = letterNet(1), n = 0, laagst = Infinity, stop = (): void => undefined, oefen = voorbeelden(PLAATS_OEFEN, 1), toets = voorbeelden(PLAATS_TOETS, 1);
      const namen = () => {
        root.querySelector('[data-namen]')!.innerHTML = verzinVijf(m, Math.random).map((x) => { const echt = PLAATSEN.includes(x.toLowerCase()); return '<span' + (echt ? ' class="echt"' : '') + '>' + x + (echt ? ' <small>' + t('bestaat echt') + '</small>' : '') + '</span>'; }).join('');
      };
      const draw = () => {
        const o = letterFout(m, oefen), p = letterFout(m, toets);
        laagst = Math.min(laagst, p);
        const klaar = p < NAMEN_DOEL;
        root.querySelector('[data-kies]')!.innerHTML = kiezer(t('Hoeveel letters het model terugkijkt'), 'terug', ['1', '2', '3'], terug - 1);
        root.querySelector('[data-fout]')!.innerHTML = t('Stap ') + '<b>' + n + '</b> · ' + t('fout oefennamen: ') + '<b>' + fmt(o) + '</b> · ' + t('fout nieuwe namen: ') + '<b>' + fmt(p) + '</b> · <b>' + letterGetallen(m) + '</b> ' + t('getallen');
        root.querySelector('[data-say]')!.textContent = !n ? t('Alle letters zijn nog even waarschijnlijk, dus er komt onzin uit.') : p > laagst + 0.01 ? t('De fout op nieuwe namen stijgt weer: het model leert de lijst uit het hoofd. Hier had je moeten stoppen.')
          : klaar ? t('Gelukt: dit begint op plaatsnamen te lijken. De meeste bestaan niet.') : terug === 1 && n >= 150 ? t('Met één letter terug wordt het niet veel beter. Laat het model verder terugkijken.') : t('De namen beginnen ergens op te lijken. Train verder.');
        if (klaar) done();
      };
      const opnieuw = () => { stop(); m = letterNet(terug); oefen = voorbeelden(PLAATS_OEFEN, terug); toets = voorbeelden(PLAATS_TOETS, terug); n = 0; laagst = Infinity; draw(); namen(); };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.terug) { terug = +b.dataset.terug + 1; opnieuw(); root.querySelector<HTMLElement>('[data-terug="' + (terug - 1) + '"]')?.focus(); }
        else if (b.dataset.train !== undefined) { stop(); stop = speelAf(root, 50, 5, () => { m = letterStap(m, oefen, 10); n++; }, () => { draw(); namen(); }); }
        else if (b.dataset.verzin !== undefined) namen();
        else if (b.dataset.opnieuw !== undefined) opnieuw();
      };
      opnieuw();
    },
  },
};
