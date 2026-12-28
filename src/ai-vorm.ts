/** De proefjes van De bouw van een netwerk (17-20) en De juiste grootte vinden (17-21). De rekenregels staan in ai-vorm-core.ts. */
import { PX, PY, kiezer, speelAf, vlak } from './ai-groei.ts';
import { PLANTEN, plantKans } from './ai-groei-core.ts';
import { fmt, stepper } from './ai-motor.ts';
import { paramCount, predict, type Net, type Sample } from './ai-nn.ts';
import {
  BORD_OEFEN, BORD_STAPPEN, BORD_TOETS, KRING_AANTAL, KRING_MATEN, KRING_STAPPEN, KRING_TOETS, VORMEN,
  bordNet, bordStap, deelGoed, gewichten, kring, kringNet, kringStap, neuronErbij, perLaag, plantGoed, plantNet, plantStap, snoei, snoeiMasker, snoeiStap, taalmodelGetallen, tekstBij, telParameters, type Masker,
} from './ai-vorm-core.ts';
import { AI_MAAT_PROEVEN } from './content/ai-maat-proeven.ts';
import { AI_VORM_PROEVEN } from './content/ai-vorm-proeven.ts';
import { lang, t } from './i18n.ts';
import { icon } from './icons.ts';
import type { Widget } from './pc.ts';
import { proefSpellen } from './proef-spel.ts';

/** Een tekening van een netwerk: elke laag een kolom. De lijn van neuron i in laag l naar neuron j ernaast wordt dikker met zijn gewicht; null laat hem weg. */
function netTekening(lagen: readonly number[], wat: string, lijn: (l: number, j: number, i: number) => number | null = () => 1): string {
  const h = Math.min(150, Math.max(...lagen) * 26 + 6);
  const x = (k: number): number => 24 + (k * 192) / (lagen.length - 1), y = (k: number, i: number): number => h / 2 + (i - (lagen[k] - 1) / 2) * Math.min(26, 136 / lagen[k]);
  let s = '';
  for (let l = 1; l < lagen.length; l++) for (let j = 0; j < lagen[l]; j++) for (let i = 0; i < lagen[l - 1]; i++) {
    const w = lijn(l - 1, j, i);
    if (w !== null) s += '<path d="M' + x(l - 1).toFixed(1) + ' ' + y(l - 1, i).toFixed(1) + 'L' + x(l).toFixed(1) + ' ' + y(l, j).toFixed(1) + '" class="' + (w < 0 ? 'min' : 'plus') + '" stroke-width="' + Math.min(4, 0.6 + Math.abs(w) * 0.4).toFixed(2) + '"/>';
  }
  lagen.forEach((n, k) => { for (let i = 0; i < n; i++) s += '<circle cx="' + x(k).toFixed(1) + '" cy="' + y(k, i).toFixed(1) + '" r="' + (n > 8 ? 4.5 : 7) + '" class="' + (k === 0 ? 'in' : k === lagen.length - 1 ? 'uit' : 'mid') + '"/>'; });
  return '<svg class="ai-plot vorm-net" viewBox="0 0 240 ' + h + '" role="img" aria-label="' + wat + '">' + s + '</svg>';
}
const knop = (root: HTMLElement, f: (b: HTMLElement) => void): void => { root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('button'); if (b) f(b); }; };
const pct = (v: number): string => String(Math.round(v * 100));
const planten = (): string => PLANTEN.map((p) => '<circle cx="' + PX(p.water / 10).toFixed(1) + '" cy="' + PY(p.licht / 10).toFixed(1) + '" r="3.6" class="' + (p.goed ? 'groeit' : 'kwijnt') + '"/>').join('');
const plantVlak = (net: Net): string => vlak((x, y) => plantKans(net, x * 10, y * 10), planten(), t('water'), t('licht'), t('Volle punten zijn planten die goed groeien, open punten kwijnen. De kleur is wat het netwerk denkt.'));
const punten = (d: readonly Sample[]): string => d.map((s) => '<circle cx="' + PX((s.x[0] + 1) / 2).toFixed(1) + '" cy="' + PY((s.x[1] + 1) / 2).toFixed(1) + '" r="2.8" class="' + (s.t[0] ? 'groeit' : 'kwijnt') + '"/>').join('');
const puntVlak = (net: Net | null, d: readonly Sample[]): string => vlak((x, y) => (net ? predict(net, [x * 2 - 1, y * 2 - 1])[0] : 0.5), punten(d), '', '', t('Volle punten horen bij ja, open punten bij nee. De kleur is wat het netwerk denkt.'));
const uitslagen = (kop: string, rijen: readonly (readonly [string, number, number])[]): string => (rijen.length ? '<table class="groei-tabel"><thead><tr><th>' + kop + '</th><th>' + t('Oefenen') + '</th><th>' + t('Toets') + '</th></tr></thead><tbody>' + rijen.map(([a, o, p]) => '<tr><td>' + a + '</td><td>' + pct(o) + '%</td><td>' + pct(p) + '%</td></tr>').join('') + '</tbody></table>' : '');
/** Een groot aantal in woorden: 1,2 biljoen, 174,6 miljard of 85 miljoen. */
const groot = (n: number): string => (n >= 1e12 ? fmt(n / 1e12, n >= 1e13 ? 0 : 1) + ' ' + t('biljoen') : n >= 1e9 ? fmt(n / 1e9, n >= 1e11 ? 0 : 1) + ' ' + t('miljard') : fmt(n / 1e6, 0) + ' ' + t('miljoen'));

export const VORM_WIDGETS: Record<string, Widget> = {
  ...proefSpellen(AI_VORM_PROEVEN),
  ...proefSpellen(AI_MAAT_PROEVEN),
  vormstekkers: {
    html: () => '<p class="eyebrow" data-nr></p><p data-vraag></p><p>' + t('Ingangen') + '</p><div data-kin></div><p>' + t('Uitgangen') + '</p><div data-kuit></div><p data-say role="status"></p><div class="row"><button type="button" class="btn primary" data-volgende hidden>' + icon('step') + t('Volgende vraag') + '</button></div>',
    mount: (root, done) => {
      const V = [
        { q: t('Je meet water en licht. Hoe groot is de kans dat de plant goed groeit?'), in: [1, 2, 60], uit: [1, 2, 3], goed: [2, 1], uitleg: t('Twee metingen, en één kans als antwoord.') },
        { q: t('Een tekening van 5 bij 5 puntjes, zwart of wit. Is het een kruis, een rondje of een vierkant?'), in: [5, 10, 25], uit: [1, 3, 25], goed: [25, 3], uitleg: t('5 × 5 = 25 puntjes, en een uitgang voor elk van de drie vormen.') },
        { q: t('Een piepklein kleurenplaatje van 4 bij 4 puntjes. Is het dag of nacht?'), in: [16, 48, 3], uit: [1, 4, 48], goed: [48, 1], uitleg: t('16 puntjes keer 3 kleuren is 48. Eén uitgang is genoeg: de kans op dag.') },
        { q: t('Je weet de dag van de week en hoe warm het is. Hoeveel mensen komen er zwemmen?'), in: [2, 7, 8], uit: [1, 7, 8], goed: [8, 1], uitleg: t('Zeven ingangen voor de dag en één voor de warmte. Het antwoord is één getal.') },
      ];
      let k = 0, a = -1, b = -1;
      const draw = () => {
        const v = V[k], af = a >= 0 && b >= 0, ok = af && v.in[a] === v.goed[0] && v.uit[b] === v.goed[1];
        root.querySelector('[data-nr]')!.textContent = (k + 1) + ' / ' + V.length;
        root.querySelector('[data-vraag]')!.textContent = v.q;
        root.querySelector('[data-kin]')!.innerHTML = kiezer(t('Ingangen'), 'in', v.in.map(String), a);
        root.querySelector('[data-kuit]')!.innerHTML = kiezer(t('Uitgangen'), 'uit', v.uit.map(String), b);
        root.querySelector('[data-say]')!.textContent = !af ? t('Tel wat je weet en wat je wilt weten.') : ok ? t('Klopt.') + ' ' + v.uitleg : v.in[a] !== v.goed[0] ? t('De ingangen kloppen nog niet. Tel alle getallen die je over één voorbeeld hebt.') : t('De uitgangen kloppen nog niet. Hoeveel getallen heb je als antwoord nodig?');
        root.querySelector<HTMLElement>('[data-volgende]')!.hidden = !ok || k === V.length - 1;
        if (ok && k === V.length - 1) done();
      };
      knop(root, (x) => {
        if (x.dataset.in) { a = +x.dataset.in; draw(); root.querySelector<HTMLElement>('[data-in="' + a + '"]')?.focus(); }
        else if (x.dataset.uit) { b = +x.dataset.uit; draw(); root.querySelector<HTMLElement>('[data-uit="' + b + '"]')?.focus(); }
        else if (x.dataset.volgende !== undefined) { k++; a = b = -1; draw(); root.querySelector<HTMLElement>('[data-in="0"]')?.focus(); }
      });
      draw();
    },
  },
  vormtellen: {
    html: () => '<div class="ai-knobs" data-knobs></div><p class="pc-big" data-totaal role="status"></p><p data-say></p><div data-plot></div><div data-som></div>',
    mount: (root, done) => {
      const IN = 4, UIT = 3; let lagen = [2];
      const draw = (focus?: string) => {
        const alle = [IN, ...lagen, UIT], n = telParameters(alle), goed = n >= 95 && n <= 105;
        root.querySelector('[data-knobs]')!.innerHTML = '<label><span>' + t('Verborgen lagen') + '</span>' + stepper('aantal', String(lagen.length), t('Verborgen lagen')) + '</label>' + lagen.map((h, i) => '<label><span>' + t('Neuronen in laag ') + (i + 1) + '</span>' + stepper('l' + i, String(h), t('Neuronen in laag ') + (i + 1)) + '</label>').join('');
        root.querySelector('[data-plot]')!.innerHTML = netTekening(alle, t('Het netwerk dat je bouwt') + ': ' + alle.join('-'));
        root.querySelector('[data-som]')!.innerHTML = '<table class="groei-tabel"><thead><tr><th>' + t('Laag') + '</th><th>' + t('Gewichten') + '</th><th>' + t('Drempels') + '</th></tr></thead><tbody>' + perLaag(alle).map((l, i) => '<tr><td>' + (i < lagen.length ? i + 1 : t('uitgang')) + '</td><td>' + alle[i] + ' × ' + alle[i + 1] + ' = ' + l.gewichten + '</td><td>' + l.drempels + '</td></tr>').join('') + '</tbody></table>';
        root.querySelector('[data-totaal]')!.innerHTML = '<b>' + n + '</b> ' + t('parameters');
        root.querySelector('[data-say]')!.textContent = goed ? t('Gelukt. Probeer nu eens hetzelfde aantal met een laag meer of minder.') : n < 95 ? t('Nog te weinig. Zet er neuronen of een laag bij.') : t('Te veel. Haal er een paar neuronen af.');
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
        if (goed) done();
      };
      knop(root, (b) => {
        const k = b.dataset.up ?? b.dataset.dn, d = b.dataset.up ? 1 : -1;
        if (!k) return;
        if (k === 'aantal') lagen = d > 0 ? (lagen.length < 3 ? [...lagen, 2] : lagen) : lagen.length > 1 ? lagen.slice(0, -1) : lagen;
        else { const i = +k.slice(1); lagen[i] = Math.max(1, Math.min(12, lagen[i] + d)); }
        draw((d > 0 ? 'up' : 'dn') + '="' + k + '"');
      });
      draw();
    },
  },
  vormbord: {
    html: () => '<p>' + t('Neuronen per verborgen laag') + '</p><div data-kies></div><p class="pc-big" data-stand role="status"></p><p data-say role="status"></p><div data-plot></div><div class="row vorm-knoppen"><button type="button" class="btn primary" data-train>' + icon('play') + t('Train het netwerk') + '</button></div><div data-tabel></div>',
    mount: (root, done) => {
      const naam = (v: readonly number[]): string => v.join(' + '), klaar = new Map<number, readonly [string, number, number]>();
      let k = 0, net: Net | null = null, n = 0, stop = (): void => undefined;
      const draw = () => {
        if (net && n >= BORD_STAPPEN) klaar.set(k, [naam(VORMEN[k]) + ' (' + paramCount(net) + ')', deelGoed(net, BORD_OEFEN), deelGoed(net, BORD_TOETS)]);
        root.querySelector('[data-kies]')!.innerHTML = kiezer(t('Neuronen per verborgen laag'), 'vorm', VORMEN.map(naam), k);
        root.querySelector('[data-stand]')!.innerHTML = '<b>' + telParameters([2, ...VORMEN[k], 1]) + '</b> ' + t('parameters') + ' · ' + t('Stap ') + '<b>' + n + '</b>';
        root.querySelector('[data-plot]')!.innerHTML = puntVlak(net, BORD_OEFEN);
        root.querySelector('[data-tabel]')!.innerHTML = uitslagen(t('Lagen (parameters)'), [...klaar].sort((a, b) => a[0] - b[0]).map((x) => x[1]));
        const alle = klaar.size === VORMEN.length;
        root.querySelector('[data-say]')!.textContent = alle ? t('Met ongeveer evenveel parameters doen twee lagen het hier beter dan één brede. Een derde laag voegt weinig toe.') : klaar.size ? t('Kies nu een andere bouw en train die ook.') : t('De velden wisselen van kleur. Kan dit netwerk dat leren?');
        if (alle) done();
      };
      knop(root, (b) => {
        if (b.dataset.vorm) { stop(); k = +b.dataset.vorm; net = null; n = 0; draw(); root.querySelector<HTMLElement>('[data-vorm="' + k + '"]')?.focus(); }
        else if (b.dataset.train !== undefined) { stop(); net = bordNet(VORMEN[k]); n = 0; stop = speelAf(root, BORD_STAPPEN, 40, () => { net = bordStap(net!); n++; }, draw); }
      });
      draw();
    },
  },
  vormgroot: {
    html: () => '<p>' + t('Aantal blokken') + '</p><div data-klagen></div><p>' + t('Breedte: getallen per woord') + '</p><div data-kbreed></div><p class="pc-big" data-totaal role="status"></p><div data-som></div><p data-say></p>',
    mount: (root, done) => {
      const L = [12, 24, 48, 96], D = [768, 1600, 6144, 12288]; let l = 0, d = 0, vol = false;
      const draw = () => {
        const g = taalmodelGetallen(L[l], D[d]); if (L[l] === 96 && D[d] === 12288) vol = true;
        const half = vol && L[l] === 96 && D[d] === 6144;
        root.querySelector('[data-klagen]')!.innerHTML = kiezer(t('Aantal blokken'), 'lagen', L.map(String), l);
        root.querySelector('[data-kbreed]')!.innerHTML = kiezer(t('Breedte: getallen per woord'), 'breed', D.map((x) => x.toLocaleString(lang === 'en' ? 'en' : 'nl-NL')), d);
        root.querySelector('[data-totaal]')!.innerHTML = '<b>' + groot(g.samen) + '</b> ' + t('parameters');
        root.querySelector('[data-som]')!.innerHTML = '<table class="groei-tabel"><tbody><tr><td>' + t('In de blokken') + '</td><td>' + groot(g.lagen) + '</td></tr><tr><td>' + t('In de woordenlijst') + '</td><td>' + groot(g.woorden) + '</td></tr><tr><td>' + t('Geheugen, 2 bytes per getal') + '</td><td>' + fmt((g.samen * 2) / 1e9, g.samen > 5e9 ? 0 : 1) + ' GB</td></tr></tbody></table>';
        root.querySelector('[data-say]')!.textContent = half ? t('Half zo breed, en nog maar een kwart over. Zo hard telt de breedte.') : L[l] === 96 && D[d] === 12288 ? t('Dit is de bouw van GPT-3. Maak nu de breedte half zo groot.') : t('Zoek de bouw die op ongeveer 175 miljard uitkomt.');
        if (half) done();
      };
      knop(root, (b) => {
        const k = b.dataset.lagen ? 'lagen' : b.dataset.breed ? 'breed' : ''; if (!k) return;
        if (k === 'lagen') l = +b.dataset.lagen!; else d = +b.dataset.breed!;
        draw(); root.querySelector<HTMLElement>('[data-' + k + '="' + (k === 'lagen' ? l : d) + '"]')?.focus();
      });
      draw();
    },
  },
  maatdertien: {
    html: () => '<p class="pc-big" data-stand role="status"></p><p data-say role="status"></p><div data-plot></div><div class="vorm-getallen" data-getallen></div><div class="row vorm-knoppen"><button type="button" class="btn primary" data-train="100">' + icon('step') + t('Honderd stappen') + '</button><button type="button" class="btn primary" data-train="1000">' + icon('play') + t('Duizend stappen') + '</button><button type="button" class="btn" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button></div>',
    mount: (root, done) => {
      const start = plantNet(3), plat = (m: Net): number[] => [...m.w.flat(2), ...m.b.flat()], van = plat(start), MAX = 3000;
      let net = start, n = 0, stop = (): void => undefined;
      const draw = () => {
        const nu = plat(net), anders = nu.filter((v, i) => v !== van[i]).length;
        root.querySelector('[data-stand]')!.innerHTML = t('Stap ') + '<b>' + n + '</b> · ' + t('parameters: ') + '<b>' + nu.length + '</b> · ' + t('veranderd: ') + '<b>' + anders + '</b>';
        root.querySelector('[data-plot]')!.innerHTML = netTekening([2, 3, 1], t('Het netwerk: een dikke lijn is een zwaar gewicht.'), (l, j, i) => net.w[l][j][i]);
        root.querySelector('[data-getallen]')!.innerHTML = nu.map((v, i) => '<span><small>' + (i < 9 ? t('gewicht ') + (i + 1) : t('drempel ') + (i - 8)) + '</small><b>' + fmt(v) + '</b></span>').join('');
        root.querySelector('[data-say]')!.textContent = !n ? t('De gewichten zijn toeval, de drempels staan op nul. Train en kijk wat er verandert.') : n < 1000 ? t('Alle getallen schuiven. Tel ze eens: het blijven er dertien.') : t('Elk getal is anders, maar het zijn er nog steeds dertien. Trainen zet er niets bij.');
        if (n >= 1000) done();
      };
      knop(root, (b) => {
        if (b.dataset.train) { stop(); const k = Math.min(+b.dataset.train, MAX - n); if (k > 0) stop = speelAf(root, k, k > 100 ? 15 : 3, () => { net = plantStap(net); n++; }, draw); }
        else if (b.dataset.opnieuw !== undefined) { stop(); net = start; n = 0; draw(); }
      });
      draw();
    },
  },
  maatkring: {
    html: () => '<p>' + t('Neuronen in de verborgen laag') + '</p><div data-kh></div><p>' + t('Oefenpunten') + '</p><div data-kn></div><p data-say role="status"></p><div data-plot></div><div class="row vorm-knoppen"><button type="button" class="btn primary" data-train>' + icon('play') + t('Train het netwerk') + '</button></div><div data-tabel></div>',
    mount: (root, done) => {
      const data = KRING_AANTAL.map((n) => kring(7, n, 0.12)), klaar = new Map<string, readonly [string, number, number]>();
      let h = 0, a = 0, net: Net | null = null, n = 0, klein = false, hoofd = false, stop = (): void => undefined;
      const draw = () => {
        let zeg = t('Volle punten horen bij ja. Bij een paar staat het verkeerde antwoord.');
        if (net && n >= KRING_STAPPEN) {
          const o = deelGoed(net, data[a]), p = deelGoed(net, KRING_TOETS);
          klaar.set(h + '/' + a, [KRING_MATEN[h] + ' / ' + KRING_AANTAL[a], o, p]);
          const mis = o < 0.85 && KRING_MATEN[h] < 3, boek = o - p > 0.12 && o > 0.95;
          klein ||= mis; hoofd ||= boek;
          zeg = mis ? t('Te klein: ook bij het oefenen gaat er veel mis.') : boek ? t('Uit het hoofd geleerd: bij het oefenen bijna alles goed, op de toets veel minder.') : t('Dit gaat goed: het oefenen en de toets liggen dicht bij elkaar.');
          if (klein && hoofd) zeg += ' ' + t('Je hebt ze allebei gevonden.');
        }
        root.querySelector('[data-kh]')!.innerHTML = kiezer(t('Neuronen in de verborgen laag'), 'h', KRING_MATEN.map(String), h);
        root.querySelector('[data-kn]')!.innerHTML = kiezer(t('Oefenpunten'), 'n', KRING_AANTAL.map(String), a);
        root.querySelector('[data-plot]')!.innerHTML = puntVlak(net, data[a]);
        root.querySelector('[data-tabel]')!.innerHTML = uitslagen(t('Neuronen / punten'), [...klaar.values()]);
        root.querySelector('[data-say]')!.textContent = zeg;
        if (klein && hoofd) done();
      };
      knop(root, (b) => {
        const k = b.dataset.h ? 'h' : b.dataset.n ? 'n' : '';
        if (k) { stop(); if (k === 'h') h = +b.dataset.h!; else a = +b.dataset.n!; net = null; n = 0; draw(); root.querySelector<HTMLElement>('[data-' + k + '="' + (k === 'h' ? h : a) + '"]')?.focus(); }
        else if (b.dataset.train !== undefined) { stop(); net = kringNet(KRING_MATEN[h]); n = 0; stop = speelAf(root, KRING_STAPPEN, 25, () => { net = kringStap(net!, data[a]); n++; }, draw); }
      });
      draw();
    },
  },
  maatgroeien: {
    html: () => '<p class="pc-big" data-stand role="status"></p><p data-say role="status"></p><div data-plot></div><div class="row vorm-knoppen"><button type="button" class="btn primary" data-train>' + icon('play') + t('Duizend stappen') + '</button><button type="button" class="btn primary" data-erbij>' + icon('plus') + t('Neuron erbij') + '</button><button type="button" class="btn" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button></div>',
    mount: (root, done) => {
      let net = plantNet(1), sinds = 0, stop = (): void => undefined;
      const draw = () => {
        const g = plantGoed(net), h = net.sizes[1], alles = g === PLANTEN.length;
        root.querySelector('[data-stand]')!.innerHTML = t('Neuronen: ') + '<b>' + h + '</b> · ' + t('parameters: ') + '<b>' + paramCount(net) + '</b> · ' + t('goed: ') + '<b>' + g + '/' + PLANTEN.length + '</b>';
        root.querySelector('[data-plot]')!.innerHTML = plantVlak(net);
        root.querySelector<HTMLButtonElement>('[data-erbij]')!.disabled = h >= 4;
        root.querySelector('[data-say]')!.textContent = alles ? (h === 3 ? t('Alle zestig goed met drie neuronen. Een vierde heeft niets meer te doen.') : t('Alle zestig goed.')) : !sinds ? (h === 1 ? t('Eén neuron, nog niet getraind. Train het eerst.') : t('Er is een neuron bij, maar het aantal goed is precies gelijk. Zijn gewicht naar de uitgang staat op nul. Train nu verder.')) : t('Verder trainen helpt nu weinig. Dit is het moment voor een neuron erbij.');
        if (alles) done();
      };
      knop(root, (b) => {
        if (b.dataset.train !== undefined) { stop(); stop = speelAf(root, 1000, 20, () => { net = plantStap(net); sinds++; }, draw); }
        else if (b.dataset.erbij !== undefined && net.sizes[1] < 4) { stop(); net = neuronErbij(net); sinds = 0; draw(); }
        else if (b.dataset.opnieuw !== undefined) { stop(); net = plantNet(1); sinds = 0; draw(); }
      });
      draw();
    },
  },
  maatsnoeien: {
    html: () => '<p>' + t('Hoeveel gewichten je weghaalt') + '</p><div data-kies></div><p class="pc-big" data-stand role="status"></p><p data-say role="status"></p><div data-plot></div><div class="row vorm-knoppen"><button type="button" class="btn primary" data-train>' + icon('play') + t('Train verder') + '</button></div>',
    mount: (root, done) => {
      const WEG = [0, 0.25, 0.5, 0.75];
      let basis = plantNet(6); for (let i = 0; i < 2000; i++) basis = plantStap(basis);
      let k = 0, m: Masker = snoeiMasker(basis, 0), net = basis, verder = false, stop = (): void => undefined;
      const draw = () => {
        const g = plantGoed(net), over = m.flat(2).filter(Boolean).length, klaar = verder && WEG[k] === 0.5 && g === PLANTEN.length;
        root.querySelector('[data-kies]')!.innerHTML = kiezer(t('Hoeveel gewichten je weghaalt'), 'weg', [t('niets'), t('een kwart'), t('de helft'), t('driekwart')], k);
        root.querySelector('[data-stand]')!.innerHTML = t('Gewichten over: ') + '<b>' + over + '/' + gewichten(basis) + '</b> · ' + t('goed: ') + '<b>' + g + '/' + PLANTEN.length + '</b>';
        root.querySelector('[data-plot]')!.innerHTML = netTekening(net.sizes, t('Het netwerk: weggehaalde gewichten hebben geen lijn.'), (l, j, i) => (m[l][j][i] ? net.w[l][j][i] : null));
        root.querySelector('[data-say]')!.textContent = klaar ? t('Gelukt: met de helft van de gewichten weer alle planten goed.') : !k ? t('Dit netwerk is getraind en heeft alles goed. Een dikke lijn is een zwaar gewicht.') : !verder ? t('Zo doet het netwerk het meteen na het knippen. Train nu verder met wat over is.') : g < 57 ? t('Dit komt niet meer goed: er zijn te weinig gewichten over.') : t('Dit kan dus weg. Zou er nog meer weg kunnen?');
        if (klaar) done();
      };
      knop(root, (b) => {
        if (b.dataset.weg) { stop(); k = +b.dataset.weg; m = snoeiMasker(basis, WEG[k]); net = snoei(basis, m); verder = false; draw(); root.querySelector<HTMLElement>('[data-weg="' + k + '"]')?.focus(); }
        else if (b.dataset.train !== undefined && k) { stop(); verder = true; stop = speelAf(root, 1000, 20, () => { net = snoeiStap(net, m); }, draw); }
      });
      draw();
    },
  },
  maatbudget: {
    html: () => '<p>' + t('Parameters, in miljarden') + '</p><div data-kies></div><p class="pc-big" data-stand role="status"></p><div data-balk></div><p data-say></p>',
    mount: (root, done) => {
      const N = [1, 3, 10, 30, 100]; let k = 4;
      const draw = () => {
        const gew = N[k] * 1e9, tekst = tekstBij(gew), per = tekst / gew, goed = per > 15 && per < 25;
        root.querySelector('[data-kies]')!.innerHTML = kiezer(t('Parameters, in miljarden'), 'maat', N.map(String), k);
        root.querySelector('[data-stand]')!.innerHTML = '<b>' + fmt(per, per < 10 ? 1 : 0) + '</b> ' + t('woordstukjes per parameter');
        root.querySelector('[data-balk]')!.innerHTML = '<table class="groei-tabel"><tbody><tr><td>' + t('Het model') + '</td><td>' + groot(gew) + ' ' + t('parameters') + '</td></tr><tr><td>' + t('De tekst die het kan lezen') + '</td><td>' + groot(tekst) + ' ' + t('woordstukjes') + '</td></tr></tbody></table>';
        root.querySelector('[data-say]')!.textContent = goed ? t('Raak: ongeveer twintig woordstukjes per parameter. Model en tekst zijn in balans.') : per < 15 ? t('Te groot voor dit budget: het model leest te weinig om al die getallen goed te zetten.') : t('Dit model leest heel veel, maar het is te klein om alles eruit te halen. Wordt het veel gebruikt, dan kan dit toch een goede keuze zijn.');
        if (goed) done();
      };
      knop(root, (b) => { if (b.dataset.maat) { k = +b.dataset.maat; draw(); root.querySelector<HTMLElement>('[data-maat="' + k + '"]')?.focus(); } });
      draw();
    },
  },
};
