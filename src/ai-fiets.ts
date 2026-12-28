/** De vier proefjes van Maak zelf een model: ritten meten, twee getallen raden, trainen en toetsen. De rekenregels staan in ai-fiets-core.ts. */
import {
  KNOP_STAP, MAX_RITTEN, MIN_RITTEN, PER_KM, RITTEN, RITTEN_START, TOETS, VAST, besteModel, doorgeschoten, ernaast, foutVan, geleerd, goedGeraden, leerstap,
  ritGoed, rittenKlaar, rittenTekst, rittenUit, stapgroottes, toetsKlopt, voorspel, vreemd, type Fietsmodel, type Rit,
} from './ai-fiets-core.ts';
import { fmt, stepper } from './ai-motor.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';
import type { Widget } from './pc.ts';
import { save, store } from './shared.ts';

const eigen = (): Rit[] | null => rittenUit(store.aiRitten);
/** De ritten waarmee het model oefent: die van de lezer, of anders het voorbeeld. */
const ritten = (): Rit[] => eigen() ?? RITTEN;
const kmMin = ([km, min]: Rit): string => '<b>' + fmt(km, 1) + '</b> km · <b>' + fmt(min, 1) + '</b> min';
const rond = (n: number): number => { const p = 10 ** Math.floor(Math.log10(n)); return [1, 2, 5, 10].map((f) => f * p).find((x) => x >= n)!; };

/** De ritten als punten, met het model als lijn en stippellijnen voor wat het mis zit. */
function plaatje(d: readonly Rit[], m?: Fietsmodel): string {
  const maxX = Math.max(...d.map((r) => r[0]), 1) * 1.12, maxY = Math.max(...d.map((r) => r[1]), 5) * 1.15;
  const X = (x: number): number => 30 + (x / maxX) * 200, Y = (y: number): number => 146 - (y / maxY) * 134;
  const maat = (max: number, n: number): number[] => { const s = rond(max / n), out: number[] = []; for (let v = s; v <= max; v += s) out.push(v); return out; };
  const yStreep = maat(maxY, 4).map((v) => '<path d="M27 ' + Y(v).toFixed(1) + 'h3" class="axis"/><text x="16" y="' + (Y(v) + 3).toFixed(1) + '" class="lbl">' + fmt(v, 1) + '</text>').join('');
  const xStreep = maat(maxX, 6).map((v) => '<path d="M' + X(v).toFixed(1) + ' 146v3" class="axis"/><text x="' + X(v).toFixed(1) + '" y="159" class="lbl">' + fmt(v, 1) + '</text>').join('');
  let lijn = '';
  if (m) {
    lijn = d.map(([km, min]) => '<path d="M' + X(km).toFixed(1) + ' ' + Y(min).toFixed(1) + 'V' + Y(Math.max(0, Math.min(maxY, voorspel(m, km)))).toFixed(1) + '" class="diff"/>').join('') +
      '<path d="M' + X(0) + ' ' + Y(m.vast).toFixed(1) + 'L' + X(maxX) + ' ' + Y(voorspel(m, maxX)).toFixed(1) + '" class="fitline"/>';
  }
  const wat = d.length + ' ' + t('ritten als punten: kilometers naar rechts, minuten omhoog.');
  return '<svg class="ai-plot fiets-plot" viewBox="0 0 240 172" role="img" aria-label="' + wat + '"><path d="M30 146H234M30 146V8" class="axis"/>' + yStreep + xStreep +
    '<text x="222" y="171" class="lbl">km</text><text x="42" y="11" class="lbl">min</text><svg x="30" y="8" width="204" height="138" viewBox="30 8 204 138">' + lijn + '</svg>' +
    d.map((r) => '<circle cx="' + X(r[0]).toFixed(1) + '" cy="' + Y(r[1]).toFixed(1) + '" r="5" class="pt' + (vreemd(r, d) ? ' gek' : '') + '"/>').join('') + '</svg>';
}
const getallen = (m: Fietsmodel): string => '<p class="fiets-model">' + t('minuten') + ' = <b>' + fmt(m.perKm) + '</b> × km + <b>' + fmt(m.vast) + '</b></p>';
const veld = (naam: string, label: string): string => '<label class="field"><span>' + label + '</span><input type="text" inputmode="decimal" autocomplete="off" maxlength="6" data-veld="' + naam + '"></label>';
const lees = (root: HTMLElement, naam: string): number => { const v = root.querySelector<HTMLInputElement>('[data-veld="' + naam + '"]')!.value.trim().replace(',', '.'); return v ? Math.round(Number(v) * 10) / 10 : NaN; };

export const FIETS_WIDGETS: Record<string, Widget> = {
  fietsmeten: {
    html: () => '<div data-plot></div><ul class="fiets-ritten" data-ritten></ul>' +
      '<form class="fiets-nieuw" data-nieuw>' + veld('km', t('Kilometers')) + veld('min', t('Minuten')) + '<button type="submit" class="btn primary">' + icon('plus') + t('Zet erbij') + '</button></form>' +
      '<p data-say role="status"></p><div class="row"><button type="button" class="btn" data-eigen>' + icon('pencil') + t('Mijn eigen ritten') + '</button><button type="button" class="btn" data-begin>' + icon('undo') + t('Begin opnieuw') + '</button></div>',
    mount: (root, done) => {
      let d: Rit[] = [...(eigen() ?? RITTEN_START)];
      const zeg = (s: string): void => { root.querySelector('[data-say]')!.textContent = s; };
      const draw = (melding = '') => {
        root.querySelector('[data-plot]')!.innerHTML = d.length ? plaatje(d) : '';
        root.querySelector('[data-ritten]')!.innerHTML = d.map((r, i) => '<li' + (vreemd(r, d) ? ' class="gek"' : '') + '><span>' + kmMin(r) + '</span><button type="button" class="btn icon-only" data-weg="' + i + '" aria-label="' + t('Haal deze rit weg') + '">' + icon('trash') + '</button></li>').join('');
        const klaar = rittenKlaar(d);
        if (klaar) { store.aiRitten = rittenTekst(d) === rittenTekst(RITTEN) ? undefined : rittenTekst(d); save(); }
        zeg(melding || (klaar ? t('Genoeg goede ritten. Hiermee gaat je model oefenen.')
          : d.some((r) => vreemd(r, d)) ? t('Eén rit past niet bij de rest. Kijk hoeveel minuten hij per kilometer duurde.')
            : d.length < MIN_RITTEN ? t('Nog te weinig ritten. Nodig: ') + MIN_RITTEN + '.' : t('Meet ook andere afstanden: minstens drie verschillende.')));
        if (klaar) done();
      };
      root.onsubmit = (e) => {
        e.preventDefault();
        const km = lees(root, 'km'), min = lees(root, 'min');
        if (!ritGoed(km, min)) return zeg(t('Vul twee getallen in: de kilometers en de minuten van één rit.'));
        if (d.length >= MAX_RITTEN) return zeg(t('De lijst is vol. Haal eerst een rit weg.'));
        d = [...d, [km, min] as Rit].sort((a, b) => a[0] - b[0]);
        root.querySelectorAll<HTMLInputElement>('[data-veld]').forEach((x) => { x.value = ''; });
        draw();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.weg !== undefined) { d = d.filter((_, i) => i !== +b.dataset.weg!); draw(); }
        else if (b.dataset.eigen !== undefined) { d = []; draw(t('De lijst is leeg. Zet je eigen ritten erin, minstens vijf. Ze blijven op dit apparaat of in je account.')); }
        else if (b.dataset.begin !== undefined) { d = [...RITTEN_START]; store.aiRitten = undefined; save(); draw(); }
      };
      draw();
    },
  },
  fietsraden: {
    html: () => '<div class="ai-knobs" data-knobs></div><div data-plot></div><div data-model></div><p class="pc-big" data-fout role="status"></p><p data-say></p>',
    mount: (root, done) => {
      const d = ritten();
      const m: Fietsmodel = { perKm: 2, vast: 0 };
      const draw = (focus?: string) => {
        root.querySelector('[data-knobs]')!.innerHTML = '<label><span>' + t('Minuten per kilometer') + '</span>' + stepper('perKm', fmt(m.perKm, 1), t('Minuten per kilometer')) + '</label><label><span>' + t('Vaste minuten') + '</span>' + stepper('vast', fmt(m.vast, 1), t('Vaste minuten')) + '</label>';
        root.querySelector('[data-plot]')!.innerHTML = plaatje(d, m);
        root.querySelector('[data-model]')!.innerHTML = getallen(m);
        const goed = goedGeraden(m, d);
        root.querySelector('[data-fout]')!.innerHTML = t('Fout: ') + '<b>' + fmt(foutVan(m, d)) + '</b> · ' + t('gemiddeld ') + '<b>' + fmt(ernaast(m, d), 1) + '</b> ' + t('minuten ernaast');
        root.querySelector('[data-say]')!.textContent = goed ? t('Goed geraden: de lijn loopt vlak langs alle ritten. Kan de fout nog kleiner?') : t('Elke stippellijn is een rit waar het model ernaast zit. Maak ze zo kort als het kan.');
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
        if (goed) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button'), k = (b?.dataset.up ?? b?.dataset.dn) as keyof Fietsmodel | undefined;
        if (!b || !k) return;
        const [lo, hi] = k === 'perKm' ? PER_KM : VAST;
        m[k] = Math.max(lo, Math.min(hi, m[k] + (b.dataset.up ? KNOP_STAP : -KNOP_STAP)));
        draw((b.dataset.up ? 'up' : 'dn') + '="' + k + '"');
      };
      draw();
    },
  },
  fietstrainen: {
    html: () => '<div class="ai-words fiets-stap" role="group" aria-label="' + t('Grootte van de stap') + '" data-stap></div><div data-plot></div><div data-model></div><p class="pc-big" data-fout role="status"></p>' +
      '<div class="row"><button type="button" class="btn primary" data-train="1">' + icon('step') + t('Eén stap') + '</button><button type="button" class="btn primary" data-train="100">' + icon('play') + t('Honderd stappen') + '</button><button type="button" class="btn" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-say></p>',
    mount: (root, done) => {
      const d = ritten(), maten = stapgroottes(d), namen = [t('Klein'), t('Middel'), t('Groot')];
      let m: Fietsmodel = { perKm: 0, vast: 0 }, n = 0, maat = 0, loopt = 0;
      const draw = () => {
        root.querySelector('[data-stap]')!.innerHTML = maten.map((s, i) => '<button type="button" class="chip" data-maat="' + i + '" aria-pressed="' + (i === maat) + '">' + namen[i] + ': ' + fmt(s, 6) + '</button>').join('');
        const weg = doorgeschoten(m, d), klaar = geleerd(m, d);
        root.querySelector('[data-plot]')!.innerHTML = plaatje(d, weg ? undefined : m);
        root.querySelector('[data-model]')!.innerHTML = weg ? '' : getallen(m);
        root.querySelector('[data-fout]')!.innerHTML = t('Stap ') + '<b>' + n + '</b> · ' + t('fout: ') + '<b>' + (weg ? t('enorm') : fmt(foutVan(m, d))) + '</b>';
        root.querySelector('[data-say]')!.textContent = weg ? t('Doorgeschoten: elke stap ging te ver, en de volgende nog verder. Begin opnieuw met een kleinere stap.')
          : klaar ? t('Klaar met leren: de fout zakt bijna niet meer. Deze twee getallen zijn je model.')
            : n ? t('De fout is nog te groot. Laat het model verder oefenen.') : t('Het model weet nog niets: allebei de getallen zijn 0.');
        if (klaar) done();
      };
      const train = (stappen: number) => {
        cancelAnimationFrame(loopt);
        const zet = () => { if (doorgeschoten(m, d)) return false; m = leerstap(m, d, maten[maat]); n++; return true; };
        if (stappen === 1 || matchMedia('(prefers-reduced-motion: reduce)').matches) { for (let i = 0; i < stappen && zet(); i++); draw(); return; }
        const beeld = () => {
          if (!root.isConnected) return;
          let door = true;
          for (let i = 0; i < 4 && door; i++) { door = zet(); stappen--; }
          draw();
          if (door && stappen > 0) loopt = requestAnimationFrame(beeld);
        };
        beeld();
      };
      const opnieuw = () => { cancelAnimationFrame(loopt); m = { perKm: 0, vast: 0 }; n = 0; draw(); };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.maat !== undefined) { maat = +b.dataset.maat; opnieuw(); root.querySelector<HTMLElement>('[data-maat="' + maat + '"]')?.focus(); }
        else if (b.dataset.train) train(+b.dataset.train);
        else if (b.dataset.opnieuw !== undefined) opnieuw();
      };
      draw();
    },
  },
  fietstoetsen: {
    html: () => '<div data-model></div><div class="fiets-toets" data-toets></div><p class="pc-big" data-score role="status"></p><h3>' + t('Voorspel zelf een rit') + '</h3><div class="ai-knobs" data-zelf></div><p data-uit role="status"></p>',
    mount: (root, done) => {
      const m = besteModel(RITTEN), gok: (boolean | undefined)[] = TOETS.map(() => undefined), van = eigen(), zelf = van ? besteModel(van) : m, ver = Math.max(...(van ?? RITTEN).map((r) => r[0]));
      let km = 4;
      const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
      /* De vraag staat steeds bovenaan, zodat de knoppen op hun plek blijven; de uitslagen komen eronder, de nieuwste eerst. */
      const toets = () => {
        const i = gok.findIndex((g) => g === undefined);
        root.querySelector('[data-toets]')!.innerHTML = (i < 0 ? [] : [i]).concat(TOETS.map((_, k) => k).filter((k) => gok[k] !== undefined).reverse()).map((k) => {
          const r = TOETS[k];
          if (gok[k] === undefined) return '<div class="fiets-rit"><p><b>' + w(r.wat) + '</b><br>' + t('Het model zegt: ') + fmt(voorspel(m, r.km), 1) + ' ' + t('minuten') + '. ' + t('Klopt dat ongeveer?') + '</p><div class="row"><button type="button" class="btn" data-gok="1">' + icon('check') + t('Klopt ongeveer') + '</button><button type="button" class="btn" data-gok="0">' + icon('x') + t('Zit ver ernaast') + '</button></div></div>';
          const ok = toetsKlopt(k);
          return '<div class="fiets-rit ' + (ok ? 'ok' : 'mis') + '"><p><b>' + w(r.wat) + '</b><br>' + t('Model: ') + fmt(voorspel(m, r.km), 1) + ' · ' + t('echt: ') + r.min + ' ' + t('minuten') + '. ' + (gok[k] === ok ? t('Goed gezien.') : t('Dat pakt anders uit.')) + ' ' + w(r.waarom) + '</p></div>';
        }).join('');
        const klaar = i < 0;
        root.querySelector('[data-score]')!.textContent = klaar ? t('Het model klopt bij gewone ritten, en zit ver ernaast bij alles wat het nooit zag.') : '';
        if (klaar) done();
      };
      const voorspelZelf = (focus?: string) => {
        root.querySelector('[data-zelf]')!.innerHTML = '<label><span>' + t('Kilometers') + '</span>' + stepper('km', String(km), t('Kilometers')) + '</label>';
        root.querySelector('[data-uit]')!.innerHTML = (van ? t('Met jouw eigen ritten: ') : t('Het model zegt: ')) + '<b>' + fmt(voorspel(zelf, km), 0) + ' ' + t('minuten') + '</b>. ' + (km > ver * 1.5 ? t('Zo ver reed je nooit bij het oefenen, dus vertrouw dit niet zomaar.') : '');
        if (focus) root.querySelector<HTMLElement>('[data-' + focus + ']')?.focus();
      };
      root.querySelector('[data-model]')!.innerHTML = getallen(m);
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.gok) { gok[gok.findIndex((g) => g === undefined)] = b.dataset.gok === '1'; toets(); root.querySelector<HTMLElement>('[data-gok]')?.focus({ preventScroll: true }); }
        else if (b.dataset.up || b.dataset.dn) { km = Math.max(1, Math.min(50, km + (b.dataset.up ? 1 : -1))); voorspelZelf((b.dataset.up ? 'up' : 'dn') + '="km"'); }
      };
      toets(); voorspelZelf();
    },
  },
};
