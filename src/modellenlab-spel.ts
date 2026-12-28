/** Het Modellenlab, leren door te spelen: bouw een veld, laat de robot leren en kijk wat hij onthoudt. De rekenregels staan in modellenlab-spel-core.ts. */
import { rng } from './ai-nn.ts';
import { fmt } from './ai-motor.ts';
import {
  BREED, GROOT, HOOG, KLEIN, KUIL, LATER, LEEG, MODDER, MUUR, NIEUWSGIERIG, PUNTEN, VAKKEN, VELDEN, bereikbaar, beste, doel, einde, leegKennis, leerstap, leg, loop, naar, vanVeld, zetStart, zuiverVeld,
  type Ronde, type Veld,
} from './modellenlab-spel-core.ts';
import { gem } from './modellenlab-basis.ts';
import { chip, chips, speelAf, tabs, vul } from './modellenlab-gemeen.ts';
import { reducedMotion } from './display-settings.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';
import { scoped } from './profiles.ts';

const OPSLAG = 'schakel.labveld', C = 20;
const X = (s: number): number => (s % BREED) * C, Y = (s: number): number => Math.floor(s / BREED) * C;
const RICHTING = (): string[] => [t('een vak omhoog'), t('een vak naar rechts'), t('een vak omlaag'), t('een vak naar links')];
const SOORT = (): string[] => [t('Leeg'), t('Muur'), t('Kuil'), t('Modder'), t('Kleine schat'), t('Grote schat')];
const met = (n: number): string => (n > 0 ? '+' : '') + fmt(n, 1);
const PIJL = ['M0 -4.5L3.4 1H-3.4z', 'M4.5 0L-1 3.4V-3.4z', 'M0 4.5L-3.4 -1H3.4z', 'M-4.5 0L1 -3.4V3.4z'];

/** Wat er op een vak ligt, getekend rond het midden van het vak. */
const TEGEL: Record<number, string> = {
  [MUUR]: '<path d="M-10-10h20v20h-20z" class="muur"/><path d="M-10-3.3h20M-10 3.3h20M-2-10v6.7M5-3.3v6.6M-4 3.3v6.7" class="voeg"/>',
  [KUIL]: '<ellipse rx="8" ry="6.6" class="kuil"/><ellipse cy="1.4" rx="5.6" ry="4.2" class="diep"/>',
  [MODDER]: '<path d="M-8 1c-1-5 4-7 7-5 4-3 9 0 8 4 2 4-3 7-7 5-4 2-8 0-8-4z" class="modder"/><circle cx="-2" cy="1" r="1.3" class="bel"/><circle cx="3" cy="-1" r="1" class="bel"/>',
  [KLEIN]: '<circle r="5" class="munt"/><path d="M0-2.4v4.8M-1.6-1.2h3.2M-1.6 1.2h3.2" class="glans"/>',
  [GROOT]: '<path d="M-7-1a7 5 0 0 1 14 0v7h-14z" class="kist"/><path d="M-7-1h14" class="band"/><path d="M-1.8-2.4h3.6v4h-3.6z" class="munt"/>',
};
const ROBOT = '<g class="bot"><path d="M-5-3.5h10a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-10a1.5 1.5 0 0 1-1.5-1.5v-7a1.5 1.5 0 0 1 1.5-1.5z"/><path d="M0-3.5v-3" class="draad"/><circle cy="-7" r="1.3" class="lamp"/><circle cx="-2.4" cy=".6" r="1.4" class="oog"/><circle cx="2.4" cy=".6" r="1.4" class="oog"/></g>';

const lees = (): Veld | null => { try { return zuiverVeld(JSON.parse(localStorage.getItem(scoped(OPSLAG)) ?? 'null')); } catch { return null; } };

export function renderSpel(view: HTMLElement): void {
  const r = rng(Date.now() % 1e9);
  let veld = lees() ?? vanVeld(1), k = leegKennis(), blad = 0, penseel = MUUR, vakNu = veld.start, stop = (): void => undefined, bezig = false;
  /** De ronde die de robot nu laat zien, en bij welke stap hij is. */
  let ronde: Ronde = { pad: [veld.start], punten: 0, raak: false }, stap = 0, klok = 0;
  const bewaar = (): void => { try { localStorage.setItem(scoped(OPSLAG), JSON.stringify(veld)); } catch { /* dan staat er de volgende keer een voorbeeld */ } };
  const kant = (): number => VELDEN.findIndex((_, i) => { const v = vanVeld(i); return v.start === veld.start && v.v.join() === veld.v.join(); });

  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack ml-scherm"><h1>' + t('Leren door te spelen') + '</h1><p>' + t('Niemand vertelt de robot de weg. Hij probeert iets, krijgt punten en onthoudt wat werkte.') + '</p><div data-kies></div><div class="ml-spel"><div class="ml-veld" data-veld></div><div class="stack" data-naast></div></div></section>';
  const q = <E extends Element = HTMLElement>(s: string): E => view.querySelector<E>(s)!;

  const veldHtml = (): string => {
    let s = '';
    for (let i = 0; i < VAKKEN; i++) {
      const v = veld.v[i], b = beste(k.q, i), kent = v === LEEG || v === MODDER, a = [0, 1, 2, 3].find((n) => k.q[i * 4 + n] === b)!;
      s += '<g transform="translate(' + (X(i) + 10) + ' ' + (Y(i) + 10) + ')"><rect x="-10" y="-10" width="20" height="20" class="vloer"/>' + (kent && Math.abs(b) > 0.05 ? '<rect x="-10" y="-10" width="20" height="20" class="' + (b > 0 ? 'goed' : 'slecht') + '" opacity="' + (0.12 + Math.min(1, Math.abs(b) / 10) * 0.6).toFixed(2) + '"/>' : '') +
        (TEGEL[v] ?? '') + (i === veld.start ? '<circle r="8.4" class="start"/>' : '') +
        (kent && b > 0.05 ? (blad === 2 ? '<text y="3" class="getal">' + fmt(b, 1) + '</text>' : '<path d="' + PIJL[a] + '" class="pijl"/>') : '') + '</g>';
    }
    const vak = (i: number): string => '<button type="button" data-vak="' + i + '" aria-label="' + vul(t('Rij {r}, vak {k}'), { r: Math.floor(i / BREED) + 1, k: (i % BREED) + 1 }) + ': ' + (i === veld.start ? t('Startplek') : SOORT()[veld.v[i]]) + '"' + (blad === 2 ? ' aria-pressed="' + (i === vakNu) + '"' : '') + '></button>';
    return '<svg viewBox="0 0 ' + BREED * C + ' ' + HOOG * C + '" class="' + (veld.glad ? 'glad' : '') + '" role="img" aria-label="' + t('Het veld van bovenaf. Een pijl is de stap die de robot het best vindt; groener is meer punten verwacht.') + '">' + s + '<path class="spoor" d=""/>' + (blad === 1 || blad === 2 ? '' : '<g data-bot>' + ROBOT + '</g>') + '</svg>' +
      (blad === 1 || blad === 2 ? '<div class="ml-vakken">' + Array.from({ length: VAKKEN }, (_, i) => vak(i)).join('') + '</div>' : '');
  };
  const zetBot = (): void => {
    const bot = view.querySelector<SVGGElement>('[data-bot]');
    if (!bot) return;
    const s = ronde.pad[stap]; bot.style.transform = 'translate(' + (X(s) + 10) + 'px,' + (Y(s) + 10) + 'px)';
    q('.spoor').setAttribute('d', 'M' + ronde.pad.slice(0, stap + 1).map((p) => X(p) + 10 + ' ' + (Y(p) + 10)).join('L'));
  };
  const zegRonde = (): void => {
    const el = view.querySelector('[data-ronde]'); if (!el) return;
    el.textContent = ronde.raak ? vul(t('Zo loopt hij nu: in {n} stappen naar een schat, samen {p} punten.'), { n: ronde.pad.length - 1, p: met(ronde.punten) }) : einde(veld.v[ronde.pad[ronde.pad.length - 1]]) ? t('Zo loopt hij nu: hij valt in een kuil.') : t('Zo loopt hij nu: hij dwaalt rond en vindt geen schat.');
  };
  const nieuweRonde = (x?: Ronde): void => { ronde = x ?? loop(veld, k, r, false); stap = reducedMotion() ? ronde.pad.length - 1 : 0; zetBot(); zegRonde(); };
  /** De robot loopt steeds opnieuw zoals hij het nu het best vindt. Een dwaaltocht breekt hij na een tijdje af. */
  const tik = (): void => {
    if (!view.querySelector('.ml-veld')) return;
    let wacht = 260;
    if (!bezig && (blad === 0 || blad === 3) && !reducedMotion()) {
      if (stap < Math.min(ronde.pad.length - 1, ronde.raak ? 99 : 30)) { stap++; zetBot(); if (stap === ronde.pad.length - 1) wacht = 1100; } else nieuweRonde();
    }
    klok = window.setTimeout(tik, wacht);
  };

  const grafiek = (): string => {
    const n = k.punten.length; if (n < 2) return '';
    const m = Math.min(50, n), y = (v: number): number => 6 + (1 - (Math.max(-12, Math.min(10, v)) + 12) / 22) * 58;
    const p = Array.from({ length: m }, (_, i) => gem(k.punten.slice(Math.floor((i / m) * n), Math.floor(((i + 1) / m) * n))));
    return '<p class="ml-kop">' + t('Punten per ronde') + '</p><svg class="ai-plot ml-plot ml-kromme" viewBox="0 0 240 84" role="img" aria-label="' + vul(t('De punten per ronde, van ronde 1 tot {n}. De laatste rondes gaven gemiddeld {p} punten.'), { n, p: fmt(p[m - 1], 1) }) + '"><path d="M24 ' + y(0) + 'H236" class="best"/>' +
      [10, 0, -10].map((v) => '<text x="20" y="' + (y(v) + 3) + '" class="lbl eind">' + fmt(v, 0) + '</text>').join('') + '<path class="oefen" d="M' + p.map((v, i) => (26 + (i / (m - 1)) * 208).toFixed(1) + ' ' + y(v).toFixed(1)).join('L') + '"/><text x="26" y="80" class="lbl begin">1</text><text x="236" y="80" class="lbl eind">' + n + '</text></svg>';
  };
  const stand = (): string => {
    const n = k.punten.length, l = k.raak.slice(-20);
    return n ? vul(t('Ronde {n}. Van de laatste {m} rondes eindigden er {g} bij een schat.'), { n, m: l.length, g: l.filter(Boolean).length }) : t('Hij heeft nog niets geleerd. Laat hem rondes lopen.');
  };
  const naast = (): void => {
    const el = q('[data-naast]'), i = kant();
    if (blad === 0) el.innerHTML = '<div class="row ml-rondes"><button type="button" class="btn" data-leer="1">' + t('1 ronde') + '</button><button type="button" class="btn" data-leer="25">' + t('25 rondes') + '</button><button type="button" class="btn primary" data-leer="500">' + t('500 rondes') + '</button><button type="button" class="btn" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button></div><p role="status"><b data-stand>' + stand() + '</b></p><p data-ronde></p><div data-grafiek>' + grafiek() + '</div>' + (i >= 0 ? '<p class="ml-oordeel warn"><b>' + t('Probeer eens') + ':</b> ' + VELDEN[i].probeer[lang === 'en' ? 1 : 0] + '</p>' : '');
    else if (blad === 3) el.innerHTML = chips('gok', t('Nieuwsgierig: hoe vaak hij zomaar iets probeert'), NIEUWSGIERIG.map((g, j) => chip('gok', j, veld.gok === g, [t('Nooit'), t('Soms'), t('Geregeld'), t('Vaak')][j] + ' · ' + g + '%')).join('')) +
      chips('vloer', t('Vloer'), chip('vloer', 0, !veld.glad, t('Droog')) + chip('vloer', 1, veld.glad, t('Glad'))) + (veld.glad ? '<p class="note">' + t('Bij een op de vijf stappen glijdt hij opzij.') + '</p>' : '');
    else if (blad === 1) el.innerHTML = '<p>' + t('Kies wat je neerlegt en tik daarna op het veld.') + '</p>' + chips('leg', t('Neerleggen'), SOORT().map((s, j) => chip('leg', j, penseel === j, s + (PUNTEN[j] ? ' ' + met(PUNTEN[j]) : ''))).join('') + chip('leg', 6, penseel === 6, t('Startplek'))) +
      chips('kant', t('Of begin met een veld'), VELDEN.map((v, j) => chip('kant', j, i === j, v.titel[lang === 'en' ? 1 : 0])).join('')) + (bereikbaar(veld) ? '' : '<p class="ml-oordeel warn" role="status">' + t('Hij kan nu bij geen enkele schat komen. Maak een weg vrij of leg een schat neer.') + '</p>');
    else weet(el);
    if (blad === 0) zegRonde();
  };
  const weet = (el: HTMLElement): void => {
    const s = vakNu, v = veld.v[s], w = [0, 1, 2, 3].map((a) => k.q[s * 4 + a]), top = beste(k.q, s), a = w.indexOf(top), n = naar(veld.v, s, a), later = einde(veld.v[n]) ? 0 : beste(k.q, n), d = doel(veld, k.q, n), nieuw = top + leerstap(veld) * (d - top);
    const kop = '<p>' + vul(t('Per vak onthoudt hij vier getallen: hoeveel punten hij verwacht bij elke stap. Samen {n} parameters. Tik op een vak.'), { n: VAKKEN * 4 }) + '</p>';
    if (v !== LEEG && v !== MODDER) { el.innerHTML = kop + '<p>' + (v === MUUR ? t('Op een muur komt hij nooit, dus hier valt niets te leren.') : t('Hier stopt de ronde, dus hier kiest hij geen stap meer.')) + '</p>'; return; }
    el.innerHTML = kop + '<ul class="ml-balken">' + RICHTING().map((x, j) => '<li class="' + (w[j] < 0 ? 'min' : '') + (j === a && top ? ' nu' : '') + '"><span>' + x + '</span><i style="width:' + Math.max(1, Math.abs(w[j]) * 10).toFixed(1) + '%"></i><b>' + fmt(w[j], 2) + '</b></li>').join('') + '</ul>' +
      (top || w.some(Boolean) ? '<h2>' + t('Wanneer is het fout?') + '</h2><p>' + vul(t('Stel, hij gaat hier {r}. Dan vergelijkt hij wat hij verwachtte met wat het echt wordt:'), { r: RICHTING()[a] }) + '</p><dl class="ml-kaart">' + ([
        [t('Verwacht'), fmt(top, 2)], [t('Punten nu'), fmt(PUNTEN[veld.v[n]], 0)], [t('Nog te halen'), einde(veld.v[n]) ? t('niets, de ronde stopt') : fmt(LATER, 1) + ' × ' + fmt(later, 2) + ' = ' + fmt(LATER * later, 2)], [t('Wordt echt'), fmt(d, 2)], [t('Fout'), fmt(d - top, 2)], [t('Nieuw getal'), fmt(nieuw, 2)],
      ] as [string, string][]).map(([x, y]) => '<dt>' + x + '</dt><dd>' + y + '</dd>').join('') + '</dl><p class="note">' + (veld.glad ? t('Het getal schuift een tiende van de fout op. Een beloning een stap verder telt voor 90% mee, daarom kiest hij liever een korte weg.') : t('Het getal schuift de helft van de fout op. Een beloning een stap verder telt voor 90% mee, daarom kiest hij liever een korte weg.')) + '</p>'
        : '<p>' + t('Alles staat nog op 0: hier leerde hij nog niets.') + '</p>') + '<div class="row"><a class="btn" href="#ai-vak-waarde-van-een-plek">' + icon('book') + t('Lees de les') + '</a></div>';
  };
  const teken = (): void => {
    q('[data-kies]').innerHTML = tabs('blad', t('Bekijk'), [t('Leren'), t('Veld bouwen'), t('Wat hij weet'), t('Instellen')], blad);
    q('[data-veld]').innerHTML = veldHtml(); naast(); zetBot();
  };
  const leer = (n: number): void => {
    stop(); bezig = true; let laatste: Ronde | undefined;
    stop = speelAf(q('[data-veld]'), n, n > 100 ? 5 : 1, () => { laatste = loop(veld, k, r, true); return true; }, () => {
      q('[data-veld]').innerHTML = veldHtml(); if (laatste) { ronde = laatste; stap = laatste.pad.length - 1; zetBot(); }
      const s = view.querySelector('[data-stand]'); if (s) s.textContent = stand(); const g = view.querySelector('[data-grafiek]'); if (g) g.innerHTML = grafiek();
    }, () => { bezig = false; nieuweRonde(n === 1 ? laatste : undefined); });
  };
  const opnieuw = (): void => { stop(); bezig = false; k = leegKennis(); nieuweRonde(); };

  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button'); if (!b) return;
    const x = b.dataset, focus = (s: string): void => { teken(); view.querySelector<HTMLElement>(s)?.focus(); };
    if (x.blad) { stop(); bezig = false; blad = +x.blad; if (blad === 2) vakNu = veld.start; nieuweRonde(); focus('[data-blad="' + blad + '"]'); }
    else if (x.leer) leer(+x.leer);
    else if (x.opnieuw !== undefined) { opnieuw(); focus('[data-opnieuw]'); }
    else if (x.gok) { veld.gok = NIEUWSGIERIG[+x.gok]; bewaar(); naast(); view.querySelector<HTMLElement>('[data-gok="' + x.gok + '"]')?.focus(); }
    else if (x.vloer) { veld.glad = x.vloer === '1'; bewaar(); focus('[data-vloer="' + x.vloer + '"]'); }
    else if (x.leg) { penseel = +x.leg; focus('[data-leg="' + x.leg + '"]'); }
    else if (x.kant) { veld = vanVeld(+x.kant); bewaar(); opnieuw(); focus('[data-kant="' + x.kant + '"]'); }
    else if (x.vak) {
      const s = +x.vak;
      if (blad === 2) vakNu = s; else { if (penseel === 6) zetStart(veld, s); else leg(veld, s, veld.v[s] === penseel ? LEEG : penseel); bewaar(); opnieuw(); }
      focus('[data-vak="' + s + '"]');
    }
  };
  teken(); nieuweRonde(); window.clearTimeout(klok); klok = window.setTimeout(tik, 600);
}
