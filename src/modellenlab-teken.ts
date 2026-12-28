/** Het Modellenlab, tekeningen herkennen: teken iets en zie in het netwerk wat elk neuron ermee doet. De voorbeelden staan in modellenlab-teken-core.ts. */
import { PROJ_NAMES, gridToPx, projReady, pxToGrid, type Project } from './ai-core.ts';
import { loadProject } from './ai-eind.ts';
import { forward, lossOf, paramCount, trainStep } from './ai-nn.ts';
import { fmt } from './ai-motor.ts';
import { balk, bouwRegel, chip, chips, esc, procent, speelAf, tabs, vul } from './modellenlab-gemeen.ts';
import { kijkvak } from './modellenlab-kijkvak.ts';
import { lijnenUitleg, netBeeld } from './modellenlab-net.ts';
import { LEERSTAP_T, NEURONEN_T, ZIJDE, kaart, nieuwNet, oefen, uitslag, voorbeelden } from './modellenlab-teken-core.ts';
import type { Beeld3 } from './net3d-core.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';

const raster = reeksVan(ZIJDE * ZIJDE);
function reeksVan(n: number): number[] { return Array.from({ length: n }, (_, i) => i); }
const plekXY = (i: number): [number, number] => [i % ZIJDE, Math.floor(i / ZIJDE)];
/** De gewichten van een neuron als vel van 5 bij 5: blauw telt erbij op, rood trekt eraf. Een stip is een puntje dat nu getekend is. */
const vel = (w: readonly number[], x: readonly number[], X = 0, Y = 0, c = 8): string => kaart(w).map((v, i) => { const [a, b] = plekXY(i); return '<rect x="' + (X + a * c) + '" y="' + (Y + b * c) + '" width="' + c + '" height="' + c + '" class="leeg"/><rect x="' + (X + a * c) + '" y="' + (Y + b * c) + '" width="' + c + '" height="' + c + '" class="' + (v < 0 ? 'min' : 'plus') + '" opacity="' + Math.abs(v).toFixed(2) + '"/>' + (x[i] ? '<circle cx="' + (X + (a + 0.5) * c) + '" cy="' + (Y + (b + 0.5) * c) + '" r="' + c * 0.22 + '" class="punt"/>' : ''); }).join('');
const velSvg = (w: readonly number[], x: readonly number[], naam: string): string => '<svg class="ml-vel" viewBox="0 0 40 40" role="img" aria-label="' + naam + '">' + vel(w, x) + '</svg>';

export function renderTeken(view: HTMLElement): void {
  const namen = PROJ_NAMES.map((x) => x[lang === 'en' ? 1 : 0]), eigen = loadProject(), magEigen = projReady(eigen);
  const sets: (() => Project)[] = [() => voorbeelden(namen, false), () => voorbeelden(namen, true), () => eigen];
  let set = 0, p = sets[0](), data = oefen(p), verborgen: number = NEURONEN_T[1], net = nieuwNet(verborgen), n = 0, kies: [number, number] = [1, 0], zaad = 7, stop = (): void => undefined;
  let grid = pxToGrid(p.ex[0].px);

  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack ml-scherm"><h1>' + t('Tekeningen herkennen') + '</h1><p>' + t('Teken een kruis, een rondje of een streep. Het netwerk kijkt naar 25 puntjes en zegt wat het denkt.') + '</p><div class="ml-tekenlab ml-tekenbord" data-bord><div data-tabs></div><div class="stack ml-tekenvel" data-vak="0"><div class="ai-pix ai-draw" data-vel role="group" aria-label="' + t('Tekenvel van 5 bij 5 puntjes') + '"></div><div class="row"><button type="button" class="btn" data-leeg>' + icon('undo') + t('Maak leeg') + '</button><button type="button" class="btn" data-ander>' + icon('redo') + t('Ander voorbeeld') + '</button></div><div class="stack" data-denkt></div></div><div class="stack" data-leren data-vak="1"></div><div class="stack" data-vak="2">' + lijnenUitleg() + '<div data-net></div></div><div class="stack" data-som data-vak="3"></div></div></section>';
  const q = (s: string): HTMLElement => view.querySelector<HTMLElement>('[data-' + s + ']')!;

  const plat = (el: HTMLElement): void => {
    const W = 340, V = net.sizes[1], H = Math.max(230, V * 34 + 30), a = forward(net, grid).a, c = 14, vy = (H - ZIJDE * c) / 2, hy = (j: number): number => 24 + ((H - 24) / V) * (j + 0.5), uy = (j: number): number => 24 + ((H - 24) / 3) * (j + 0.5), px = (i: number): [number, number] => { const [x, y] = plekXY(i); return [8 + (x + 0.5) * c, vy + (y + 0.5) * c]; };
    const lijn = (x1: number, y1: number, x2: number, y2: number, v: number, nu: boolean): string => '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '" class="' + (v < 0 ? 'min' : 'plus') + (nu ? ' nu' : '') + '" stroke-width="' + (0.4 + 4 * Math.min(1, Math.abs(v) / 6)).toFixed(1) + '"/>';
    const bol = (l: number, j: number, x: number, y: number): string => { const nu = kies[0] === l && kies[1] === j; return '<g class="neuron' + (nu ? ' nu' : '') + '" role="button" tabindex="0" data-neuron="' + l + ',' + j + '" aria-pressed="' + nu + '" aria-label="' + (l === 1 ? t('neuron') + ' ' + (j + 1) : esc(p.names[j])) + '"><circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="14" class="bol"/><circle cx="' + x + '" cy="' + y.toFixed(1) + '" r="14" class="aan" opacity="' + (a[l][j] * 0.6).toFixed(2) + '"/><text x="' + x + '" y="' + (y + 4).toFixed(1) + '">' + fmt(a[l][j], 2) + '</text></g>'; };
    el.innerHTML = '<svg class="ml-netwerk" viewBox="0 0 ' + W + ' ' + H + '" role="group" aria-label="' + t('Het netwerk. Kies een neuron om zijn gewichten te zien.') + '">' +
      net.w[0].map((g, j) => g.map((v, i) => { const [x, y] = px(i); return lijn(x, y, 176, hy(j), v, kies[0] === 1 && kies[1] === j); }).join('')).join('') + net.w[1].map((g, j) => g.map((v, i) => lijn(176, hy(i), 310, uy(j), v, kies[0] === 2 && kies[1] === j)).join('')).join('') +
      raster.map((i) => { const [x, y] = px(i); return '<rect x="' + (x - c / 2) + '" y="' + (y - c / 2) + '" width="' + c + '" height="' + c + '" class="' + (grid[i] ? 'aanpunt' : 'uitpunt') + '"/>'; }).join('') +
      '<text x="4" y="13" class="kop begin">' + t('Tekening') + '</text><text x="176" y="13" class="kop">' + t('Verborgen laag') + '</text><text x="336" y="13" class="kop eind">' + t('Uitvoer') + '</text>' + raster.slice(0, V).map((j) => bol(1, j, 176, hy(j))).join('') + p.names.map((s, j) => bol(2, j, 310, uy(j)) + '<text x="336" y="' + (uy(j) + 28).toFixed(1) + '" class="eind naam">' + esc(s) + '</text>').join('') + '</svg>';
  };
  const beeld = (): Beeld3 => {
    const b = netBeeld(net, grid, { in: raster.map(() => ''), uit: '' }, kies);
    b.lagen[0] = { ...b.lagen[0], kop: t('Tekening'), vlak: true, bollen: b.lagen[0].bollen.map((x) => (x.vast ? x : { aan: x.aan })) };
    b.lagen[2].bollen.forEach((x, i) => { x.naam = p.names[i]; });
    return { ...b, lijnen: b.lijnen.map((x) => ({ ...x, tekst: x.laag ? x.tekst : undefined, dik: Math.min(1, Math.abs(x.v) / 6) * (x.laag ? 1 : 0.6) })) };
  };
  const neem = (s: string): void => { kies = s.split(',').map(Number) as [number, number]; alles(); };
  const k = kijkvak({ drie: true, kies: neem, plat, beeld });

  const som = (): string => {
    const [l, j] = kies, f = forward(net, grid), s = f.s[l - 1][j], uit = f.a[l][j], eind = '<p>' + vul(t('Samen met het extraatje (bias) van {b} is dat {s}. De bocht (sigmoïde) maakt daar {n} van.'), { b: fmt(net.b[l - 1][j], 2), s: fmt(s, 2), n: '<b>' + fmt(uit, 2) + '</b>' }) + '</p>';
    if (l === 1) return '<h2>' + vul(t('Waar neuron {n} op let'), { n: j + 1 }) + '</h2><div class="ml-let">' + velSvg(net.w[0][j], grid, vul(t('De 25 gewichten van neuron {n} als vel'), { n: j + 1 })) + '<div><p>' + t('Blauw: een puntje hier telt erbij op. Rood: het trekt eraf. De stippen zijn jouw tekening.') + '</p><p>' + vul(t('Jouw puntjes tellen op tot {n}.'), { n: '<b>' + fmt(s - net.b[0][j], 2) + '</b>' }) + '</p></div></div>' + eind;
    return '<h2>' + vul(t('Waarom {p} kans op {naam}?'), { p: procent(uit), naam: esc(p.names[j]) }) + '</h2><p>' + t('Elk neuron stemt mee: wat het doorgeeft, keer het gewicht.') + '</p><ul class="ml-stemmen">' + net.w[1][j].map((w, i) => ({ w, i, d: w * f.a[1][i] })).sort((a, b) => Math.abs(b.d) - Math.abs(a.d)).map(({ w, i, d }) => '<li><button type="button" class="ml-stem" data-neuronop="1,' + i + '" aria-label="' + t('neuron') + ' ' + (i + 1) + '">' + velSvg(net.w[0][i], grid, '') + '</button><span>' + fmt(f.a[1][i], 2) + ' × ' + fmt(w, 2) + '</span><b class="' + (d < 0 ? 'min' : 'plus') + '">' + fmt(d, 2) + '</b></li>').join('') + '</ul>' + eind;
  };
  const denkt = (): string => {
    if (!grid.some(Boolean)) return '<p>' + t('Teken eerst iets.') + '</p>';
    const y = forward(net, grid).a[2], top = y.indexOf(Math.max(...y));
    return '<p role="status">' + (n ? vul(y[top] < 0.5 ? t('Het netwerk twijfelt. Het meest lijkt het op: {n}.') : t('Het netwerk denkt: {n}.'), { n: '<b>' + esc(p.names[top]) + '</b>' }) : t('Het netwerk is nog niet getraind. Dit zijn gokjes.')) + '</p><ul class="ml-balken">' + p.names.map((s, i) => balk(esc(s), y[i], procent(y[i]), i === top && n ? '' : 'gok')).join('') + '</ul>';
  };
  const leren = (): void => {
    q('leren').innerHTML = '<div class="row ml-rondes"><button type="button" class="btn" data-train="1">' + t('1 ronde') + '</button><button type="button" class="btn" data-train="10">' + t('10 rondes') + '</button><button type="button" class="btn primary" data-train="200">' + t('200 rondes') + '</button><button type="button" class="btn" data-opnieuw>' + icon('undo') + t('Begin opnieuw') + '</button></div><p data-stand></p>' +
      chips('set', t('Waarvan het leert'), chip('set', 0, set === 0, t('Vormen in het midden')) + chip('set', 1, set === 1, t('Vormen overal')) + (magEigen ? chip('set', 2, set === 2, t('Mijn tekeningen')) : '')) + chips('verborgen', t('Neuronen in de verborgen laag'), NEURONEN_T.map((v, i) => chip('verborgen', i, v === verborgen, String(v))).join('')) + bouwRegel(net.sizes, '#modellenlab/tekenen/bouw-' + verborgen) + '<div data-les></div>' + (magEigen ? '' : '<div class="row"><a class="btn" href="#ai-eindproject?stap=probeer">' + icon('pencil') + t('Eigen vormen tekenen') + '</a></div>');
  };
  const stand = (): void => {
    const u = uitslag(net, p), goed = u.toets[0] / u.toets[1];
    q('stand').innerHTML = vul(t('Ronde {n}. Goed bij het oefenen: {a}. Goed bij de toets met nieuwe tekeningen: {b}. Gemiddelde fout: {f}.'), { n: '<b>' + n + '</b>', a: '<b>' + u.oefenen.join('/') + '</b>', b: '<b>' + u.toets.join('/') + '</b>', f: '<b>' + fmt(lossOf(net, data), 3) + '</b>' }) + ' ' + vul(t('Het netwerk heeft {n} parameters.'), { n: paramCount(net) });
    q('les').innerHTML = n < 100 || set === 2 ? '' : set === 0 ? '<p class="ml-oordeel ' + (goed >= 0.8 ? 'ok' : 'warn') + '">' + (goed >= 0.8 ? t('Het herkent ook tekeningen die het nooit zag. Kies nu Vormen overal en train opnieuw. Lukt het dan nog?') : t('Bij nieuwe tekeningen vergist het zich nog vaak. Train verder of neem meer neuronen.')) + '</p>'
      : '<p class="ml-oordeel warn">' + (goed < 0.7 ? t('Het kent zijn oefenvoorbeelden, maar op een andere plek herkent het een vorm niet. Elk puntje heeft een eigen gewicht, dus wat het links leerde, weet het rechts niet. Echte beeldmodellen schuiven daarom met een klein filter over het plaatje.') : t('Het kent ook vormen op een andere plek. Teken er zelf een paar en kijk of dat zo blijft.')) + '</p>';
  };
  const tekenvel = (): void => { q('vel').innerHTML = grid.map((v, i) => '<button type="button" class="ai-dot' + (v ? ' on' : '') + '" data-px="' + i + '" aria-pressed="' + (v === 1) + '" aria-label="' + t('Puntje ') + (i + 1) + '"></button>').join(''); };
  const alles = (): void => { q('denkt').innerHTML = denkt(); k.teken(); q('som').innerHTML = som(); };
  const begin = (): void => { stop(); net = nieuwNet(verborgen, zaad); n = 0; if (kies[0] === 1 && kies[1] >= verborgen) kies = [1, 0]; leren(); stand(); alles(); };

  q('net').replaceChildren(k.el);
  /* Op een breed scherm staat het tekenvel altijd links; op een telefoon is het het eerste tabje. */
  const blad = (i: number): void => { q('bord').dataset.toont = String(i); q('tabs').innerHTML = tabs('naar', t('Bekijk'), [t('Tekenen'), t('Trainen'), t('Netwerk'), t('Neuron')], i); if (i === 2) k.teken(); };
  blad(matchMedia('(min-width: 900px)').matches ? 1 : 0);
  view.onclick = (e) => {
    const neuron = (e.target as Element).closest<SVGElement>('[data-neuron]'); if (neuron) { neem(neuron.getAttribute('data-neuron')!); return; }
    const b = (e.target as HTMLElement).closest<HTMLElement>('button'); if (!b) return;
    const x = b.dataset, focus = (s: string): void => view.querySelector<HTMLElement>(s)?.focus();
    if (x.px) { const i = +x.px; grid[i] = 1 - grid[i]; tekenvel(); alles(); focus('[data-px="' + i + '"]'); }
    else if (x.leeg !== undefined) { grid = raster.map(() => 0); tekenvel(); alles(); }
    else if (x.ander !== undefined) { const nu = gridToPx(grid), toets = p.ex.filter((v) => v.test && v.px !== nu); grid = pxToGrid(toets[Math.floor(Math.random() * toets.length)].px); tekenvel(); alles(); }
    else if (x.naar) { blad(+x.naar); focus('[data-naar="' + x.naar + '"]'); }
    else if (x.neuronop) neem(x.neuronop);
    else if (x.train) { stop(); stop = speelAf(q('leren'), +x.train, 3, () => { net = trainStep(net, data, LEERSTAP_T); n++; return true; }, () => { stand(); alles(); }, () => undefined); }
    else if (x.opnieuw !== undefined) { zaad++; begin(); focus('[data-opnieuw]'); }
    else if (x.set) { set = +x.set; p = sets[set](); data = oefen(p); grid = pxToGrid(p.ex[0].px); tekenvel(); begin(); focus('[data-set="' + set + '"]'); }
    else if (x.verborgen) { verborgen = NEURONEN_T[+x.verborgen]; begin(); focus('[data-verborgen="' + x.verborgen + '"]'); }
  };
  view.onkeydown = (e) => { const g = (e.target as Element).closest('[data-neuron]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); neem(g.getAttribute('data-neuron')!); view.querySelector<SVGElement>('[data-neuron="' + kies.join() + '"]')?.focus(); } };
  tekenvel(); begin();
}
