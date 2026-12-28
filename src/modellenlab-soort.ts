/** Het Modellenlab, werkbank Soorten herkennen: de vijf schermen. De rekenregels staan in modellenlab-soort-core.ts. */
import { codeSoort } from './modellenlab-code.ts';
import { controle, getal } from './modellenlab-basis.ts';
import {
  LAAG2, MAX_STIPPEN, MIN_SOORT, NEURONEN, SOORT_VOORBEELDEN, aantal, begin, bewaarNet, genoeg, goed, invoer, kans, sizes, leegSoort, netVan, samples, stap, toets, twijfelt, vanSoortVoorbeeld, verdeel,
  type Soort, type Stip,
} from './modellenlab-soort-core.ts';
import { copyNet, forward, lossOf, paramCount, type Net } from './ai-nn.ts';
import { deelScherm, MAX_UITLEG, OORDEEL_KORT, UITLEG_STAPPEN, balk, bouwRegel, chip, chips, esc, getalVeld, invulbaar, mooi, naamVeld, oordeelHtml, procent, vul, type Bank, type Fouten, type Werk } from './modellenlab-gemeen.ts';
import { metPunt, toonTrainen, type FoutPunt } from './modellenlab-train.ts';
import { telling, toonNet, type Verbinding } from './modellenlab-kap.ts';
import { lijnenUitleg, toonNetwerk, type NetBron } from './modellenlab-net.ts';
import { fmt } from './ai-motor.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';

/* ---------- Het vlak met stippen ---------- */
const VAK = { x: 34, y: 14, b: 196, h: 150 };
const PX = (p: Soort, x: number): number => VAK.x + ((x - p.assen[0].van) / (p.assen[0].tot - p.assen[0].van)) * VAK.b;
const PY = (p: Soort, y: number): number => VAK.y + VAK.h - ((y - p.assen[1].van) / (p.assen[1].tot - p.assen[1].van)) * VAK.h;
/** De eerste soort is een rondje, de tweede een ruit: zo hangt het verschil niet alleen aan de kleur. */
const vorm = (x: number, y: number, k: 0 | 1, extra = ''): string => (k ? '<path d="M' + x.toFixed(1) + ' ' + (y - 5.4).toFixed(1) + 'l5.4 5.4-5.4 5.4-5.4-5.4z" class="b' + extra + '"/>' : '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.3" class="a' + extra + '"/>');
export const legenda = (p: Soort): string => '<p class="ml-legenda">' + ([0, 1] as const).map((k) => '<span><svg viewBox="0 0 14 14" class="ml-vlak" aria-hidden="true">' + vorm(7, 7, k) + '</svg>' + esc(p.soorten[k]) + '</span>').join('') + '</p>';
export function vlak(p: Soort, stippen: readonly Stip[], net: Net | null, o: { fout?: boolean; hier?: [number, number] } = {}): string {
  let s = ''; const nx = 28, ny = 21, [a, b] = p.assen;
  if (net) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const k = kans(net, p, a.van + ((i + 0.5) / nx) * (a.tot - a.van), b.van + ((j + 0.5) / ny) * (b.tot - b.van));
    s += '<rect x="' + (VAK.x + (i / nx) * VAK.b).toFixed(1) + '" y="' + (VAK.y + VAK.h - ((j + 1) / ny) * VAK.h).toFixed(1) + '" width="7.2" height="7.3" class="' + (k >= 0.5 ? 'vb' : 'va') + '" opacity="' + (0.06 + Math.abs(k - 0.5) * 0.9).toFixed(2) + '"/>';
  }
  const as = (v: number, x: number, y: number, c: string): string => '<text x="' + x + '" y="' + y + '" class="lbl ' + c + '">' + fmt(v, 2) + '</text>';
  return '<svg class="ai-plot ml-plot ml-vlak" viewBox="0 0 240 186" role="img" aria-label="' + esc(vul(t('{n} stippen. Naar rechts: {x}. Omhoog: {y}.'), { n: stippen.length, x: a.naam, y: b.naam })) + '">' + s +
    '<path d="M' + VAK.x + ' ' + VAK.y + 'V' + (VAK.y + VAK.h) + 'H' + (VAK.x + VAK.b) + '" class="axis"/><text x="4" y="9" class="lbl begin">' + esc(b.naam) + '</text><text x="' + (VAK.x + VAK.b) + '" y="184" class="lbl eind">' + esc(a.naam) + '</text>' +
    as(a.van, VAK.x, 175, 'begin') + as(a.tot, VAK.x + VAK.b, 175, 'eind') + as(b.van, 31, VAK.y + VAK.h, 'eind') + as(b.tot, 31, VAK.y + 8, 'eind') +
    stippen.map((q) => vorm(PX(p, q[0]), PY(p, q[1]), q[2]) + (o.fout && net && (kans(net, p, q[0], q[1]) >= 0.5 ? 1 : 0) !== q[2] ? '<circle cx="' + PX(p, q[0]).toFixed(1) + '" cy="' + PY(p, q[1]).toFixed(1) + '" r="8.5" class="mis"/>' : '')).join('') +
    (o.hier ? '<path d="M' + (PX(p, o.hier[0]) - 9).toFixed(1) + ' ' + PY(p, o.hier[1]).toFixed(1) + 'h18m-9-9v18" class="hier"/>' : '') + '</svg>';
}
/** Welke plek op het vlak je aantikt, of null als het ernaast is. */
function plek(p: Soort, e: MouseEvent, svg: SVGElement): [number, number] | null {
  const r = svg.getBoundingClientRect(), x = (((e.clientX - r.left) / r.width) * 240 - VAK.x) / VAK.b, y = 1 - (((e.clientY - r.top) / r.height) * 186 - VAK.y) / VAK.h;
  if (x < -0.02 || x > 1.02 || y < -0.02 || y > 1.02) return null;
  return [x, y].map((v, i) => { const a = p.assen[i], breed = a.tot - a.van, c = breed >= 50 ? 0 : breed >= 5 ? 1 : 3; return Number((a.van + Math.max(0, Math.min(1, v)) * breed).toFixed(c)); }) as [number, number];
}

/* ---------- De vijf schermen ---------- */
const compleet = (p: Soort): boolean => p.soorten.every(Boolean) && p.assen.every((a) => a.naam) && p.assen.every((a) => a.tot > a.van);

function stapVraag({ p, vak, bewaar, kan }: Werk<Soort>): void {
  const as = (i: 0 | 1, hint: string): string => '<div class="ml-as">' + naamVeld('m' + i, (i ? t('Tweede meting') : t('Eerste meting')), p.assen[i].naam, hint) + getalVeld('data-van="' + i + '"', t('Van'), invulbaar(p.assen[i].van)) + getalVeld('data-tot="' + i + '"', t('Tot'), invulbaar(p.assen[i].tot)) + '</div>';
  vak.innerHTML = '<p class="lead">' + t('Je meet twee dingen aan elk voorbeeld. Het model leert daaruit welke soort het is.') + '</p><div class="ml-velden">' + naamVeld('titel', t('Naam van je model'), p.titel, t('Bijvoorbeeld: fruit sorteren')) +
    '<div class="ml-twee">' + naamVeld('s0', t('Eerste soort'), p.soorten[0], t('Bijvoorbeeld: appel')) + naamVeld('s1', t('Tweede soort'), p.soorten[1], t('Bijvoorbeeld: citroen')) + '</div>' + as(0, t('Bijvoorbeeld: lengte')) + as(1, t('Bijvoorbeeld: gewicht')) + '</div>';
  let fout = '';
  const kijk = () => { if (!fout) bewaar(); kan(fout || (compleet(p) ? '' : t('Geef eerst een naam aan beide soorten en beide metingen.'))); };
  vak.oninput = () => {
    const v = (s: string): string => vak.querySelector<HTMLInputElement>(s)!.value;
    const naam = (k: string): string => v('[data-naam="' + k + '"]').replace(/\s+/g, ' ').trim();
    p.titel = naam('titel'); p.soorten = [naam('s0'), naam('s1')]; fout = '';
    ([0, 1] as const).forEach((i) => {
      const van = getal(v('[data-van="' + i + '"]')), tot = getal(v('[data-tot="' + i + '"]')), a = p.assen[i];
      a.naam = naam('m' + i);
      if (!(tot > van)) { fout = t('Bij Van en Tot horen twee getallen, het kleinste eerst.'); return; }
      if (van === a.van && tot === a.tot) return;
      if (p.stippen.some((s) => s[i] < van || s[i] > tot)) { fout = t('Er liggen stippen buiten dit bereik. Maak het ruimer, of haal die stippen eerst weg.'); return; }
      a.van = van; a.tot = tot; delete p.m;
    });
    kijk();
  };
  kijk();
}

function stapGegevens({ p, vak, bewaar, kan }: Werk<Soort>): void {
  let soort: 0 | 1 = 0;
  vak.innerHTML = '<div data-delen></div><div class="stack" data-luik="0"><p class="lead">' + t('Tik in het vlak om een voorbeeld neer te zetten. Tik op een stip om hem weg te halen.') + '</p><div data-kies></div><div class="ml-tik" data-vlak></div><p data-tel role="status"></p>' +
    '<div class="row"><button type="button" class="btn" data-laatste>' + icon('undo') + t('Laatste weg') + '</button><button type="button" class="btn" data-alles>' + icon('trash') + t('Alles weg') + '</button></div></div>' +
    '<div class="stack" data-luik="1"><p class="lead">' + t('Weet je de getallen precies? Vul ze in en kies welke soort het is.') + '</p><div data-kies></div><form class="ml-rij" data-vorm>' + p.assen.map((a, i) => getalVeld('data-c="' + i + '"', esc(a.naam))).join('') + '<div class="row"><button type="submit" class="btn">' + icon('plus') + t('Zet erbij') + '</button></div></form><p role="status" data-say></p><div data-bordplek></div></div>';
  deelScherm(vak, vak.querySelector<HTMLElement>('[data-delen]')!, [t('Tikken'), t('Met getallen')]);
  const teken = () => {
    vak.querySelectorAll('[data-kies]').forEach((el, nr) => { el.innerHTML = chips('soort' + (nr || ''), t('Dit voorbeeld is een'), ([0, 1] as const).map((k) => chip('soort', k, k === soort, '<svg viewBox="0 0 14 14" class="ml-vlak" aria-hidden="true">' + vorm(7, 7, k) + '</svg>' + esc(p.soorten[k]))).join('')); });
    vak.querySelector('[data-vlak]')!.innerHTML = vlak(p, p.stippen, null);
    vak.querySelector('[data-tel]')!.innerHTML = ([0, 1] as const).map((k) => esc(p.soorten[k]) + ': <b>' + aantal(p.stippen, k) + '</b>').join(' · ');
    vak.querySelectorAll<HTMLButtonElement>('[data-laatste],[data-alles]').forEach((b) => { b.disabled = !p.stippen.length; });
    bewaar(); kan(genoeg(p) ? '' : vul(t('Zet van elke soort minstens {n} voorbeelden neer.'), { n: MIN_SOORT }));
  };
  const erbij = (x: number, y: number): void => { if (p.stippen.length >= MAX_STIPPEN) { kan(t('Het vlak is vol. Haal eerst een stip weg.')); return; } p.stippen.push([x, y, soort]); delete p.m; teken(); };
  vak.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button'), svg = (e.target as Element).closest<SVGElement>('[data-vlak] svg');
    if (b?.dataset.soort) { soort = +b.dataset.soort as 0 | 1; const hier = b.closest('[data-luik]')!; teken(); hier.querySelector<HTMLElement>('[data-soort="' + soort + '"]')!.focus(); }
    else if (b?.dataset.laatste !== undefined) { p.stippen.pop(); delete p.m; teken(); }
    else if (b?.dataset.alles !== undefined) { p.stippen = []; delete p.m; teken(); }
    else if (svg) {
      const q = plek(p, e, svg);
      if (!q) return;
      /* Raak je een stip die er al ligt, dan gaat die weg. */
      const raak = p.stippen.findIndex((s) => Math.hypot(PX(p, s[0]) - PX(p, q[0]), PY(p, s[1]) - PY(p, q[1])) < 6);
      if (raak >= 0) { p.stippen.splice(raak, 1); delete p.m; teken(); } else erbij(...q);
    }
  };
  vak.querySelector<HTMLFormElement>('[data-vorm]')!.onsubmit = (e) => {
    e.preventDefault();
    const velden = [...vak.querySelectorAll<HTMLInputElement>('[data-c]')], v = velden.map((x) => getal(x.value)), mis = v.findIndex((x, i) => !(x >= p.assen[i].van && x <= p.assen[i].tot)), say = vak.querySelector('[data-say]')!;
    if (mis >= 0) { say.textContent = vul(t('Vul bij {naam} een getal in van {van} tot {tot}.'), { naam: p.assen[mis].naam, van: fmt(p.assen[mis].van, 3), tot: fmt(p.assen[mis].tot, 3) }); velden[mis].focus(); return; }
    say.textContent = p.stippen.length < MAX_STIPPEN ? t('Het voorbeeld staat erbij.') : ''; erbij(v[0], v[1]); velden.forEach((x) => { x.value = ''; }); velden[0].focus();
  };
  teken();
}

/** Waar het netwerk in de tekening op rekent: de metingen van één stip. */
const bron = (p: Soort, net: () => Net, stip: () => Stip): NetBron => ({ net, invoer: () => invoer(p, stip()[0], stip()[1]), in: p.assen.map((a) => a.naam), uit: vul(t('Kans op {naam}'), { naam: p.soorten[1] }) });
const stipHtml = (p: Soort, s: Stip): string => vul(t('Er gaat één voorbeeld doorheen: {x}. Goed is {naam}.'), { x: p.assen.map((a, i) => esc(a.naam) + ': <b>' + fmt(s[i], 3) + '</b>').join(', '), naam: '<b>' + esc(p.soorten[s[2]]) + '</b>' });

function stapTrainen({ p, vak, bewaar, kan }: Werk<Soort>, drie = false): void {
  const d = verdeel(p), data = samples(p, d.oefen), [k0, k1] = p.soorten.map(esc);
  let net = netVan(p), n = p.m?.n ?? 0, nr = 0, lijn: FoutPunt[] = [];
  const punt = (): void => { lijn = metPunt(lijn, [n, lossOf(net, data)]); };
  /* Een bewaard netwerk begon met dezelfde toevalsgetallen: zijn weg is na te rekenen. Bij heel veel stappen duurt dat te lang. */
  if (n <= 3000) { const nu = net, tot = n; net = begin(p); for (n = 0; n < tot; n++) { if (n % 20 === 0) punt(); net = stap(net, data, p.maat); } net = nu; n = tot; }
  punt();
  const el = document.createElement('div');
  el.className = 'ml-netkijk';
  el.innerHTML = '<div class="stack">' + lijnenUitleg() + '<div data-netwerk></div></div><section class="card stack"><p data-stip></p><div data-som></div><div class="row"><button type="button" class="btn" data-ander>' + icon('redo') + t('Ander voorbeeld') + '</button></div></section>';
  const in_ = (s: string): HTMLElement => el.querySelector<HTMLElement>('[data-' + s + ']')!;
  let tekenNet: (() => void) | null = null;
  const netwerk = (): void => { if (tekenNet) tekenNet(); else tekenNet = toonNetwerk(in_('netwerk'), in_('som'), bron(p, () => net, () => d.oefen[nr]), drie); in_('stip').innerHTML = stipHtml(p, d.oefen[nr]); };
  const goedNu = (): number => goed(net, p, d.oefen);
  const opnieuw = (): void => { p.start = (p.start % 999) + 1; delete p.m; net = begin(p); n = 0; lijn = []; punt(); };
  const zet = (): void => { if (n) p.m = bewaarNet(net, n); else delete p.m; kan(n ? '' : t('Train eerst het model.')); };
  toonTrainen({
    vak, oefent: vul(t('Het netwerk oefent op {n} voorbeelden. De andere {k} blijven achter voor de toets.'), { n: d.oefen.length, k: d.toets.length }),
    veel: 500, veelNaam: t('500 stappen'), perBeeld: 8, n: () => n,
    stap: () => { net = stap(net, data, p.maat); n++; if (n % 5 === 0 || lijn.length < 40) punt(); return true; },
    moment: () => {
      const s = d.oefen[0], k = kans(net, p, s[0], s[1]);
      return { raadt: vul(t('Bij {x} zegt het netwerk: {p} kans op {naam}.'), { x: p.assen.map((a, i) => esc(a.naam.split(',')[0]) + ' = ' + fmt(s[i], 2)).join(', '), p: '<b>' + procent(k) + '</b>', naam: k1 }), klopt: vul(s[2] ? t('Goed is {naam}, dus 100% was het beste.') : t('Goed is {naam}, dus 0% was het beste.'), { naam: '<b>' + (s[2] ? k1 : k0) + '</b>' }), uit: procent(k), getallen: [...net.w.flat(2), ...net.b.flat()] };
    },
    uitNaam: vul(t('De kans op {naam}'), { naam: k1 }),
    stand: () => vul(t('Goed: {a} van de {n}.'), { a: '<b>' + goedNu() + '</b>', n: d.oefen.length }),
    advies: () => {
      const deel = goedNu() / d.oefen.length;
      return !n ? vul(t('Dit netwerk heeft {n} getallen (parameters). Ze beginnen als toeval, dus het gokt nog maar wat.'), { n: paramCount(net) })
        : deel === 1 ? vul(t('Alle oefenvoorbeelden goed. Wat het netwerk leerde, zit in deze {n} getallen.'), { n: paramCount(net) })
          : n < 1000 ? t('De gewichten schuiven nog. Laat het netwerk verder oefenen.')
            : deel > 0.9 ? t('Bijna alles goed. Wat overblijft, ligt misschien net aan de verkeerde kant.')
              : p.neuronen === 0 ? t('Zonder verborgen laag kan het netwerk alleen één rechte grens trekken. Is dat hier genoeg?')
                : t('Het netwerk komt niet verder. Kies meer neuronen of een andere stap, of begin opnieuw: dan start het met andere getallen.');
    },
    kan: { naam: t('Wat het nu denkt'), teken: (vlak_) => { vlak_.innerHTML = vlak(p, d.oefen, net) + legenda(p); } },
    net: { el, teken: netwerk, eerst: drie },
    lijn: () => (lijn[lijn.length - 1][0] === n ? lijn : metPunt(lijn, [n, lossOf(net, data)])), lijnNamen: [t('Oefenvoorbeelden')], lijnUitleg: t('Na elke stap telt het netwerk op hoe ver alle antwoorden ernaast zaten. Hoe lager de lijn, hoe beter. Soms gaat hij eerst een stuk vlak en dan ineens omlaag.'),
    bouw: () => bouwRegel(sizes({ neuronen: p.neuronen, laag2: p.laag2 }), location.hash.replace(/trainen.*$/, 'bouw')),
    instel: () => [vul(p.neuronen ? t('{n} neuronen, stap {m}') : t('geen neuronen, stap {m}'), { n: p.neuronen + (p.laag2 ? ' + ' + p.laag2 : ''), m: [t('Klein'), t('Middel'), t('Groot')][p.maat].toLowerCase() }),
      chips('neuronen', t('Neuronen in de verborgen laag'), NEURONEN.map((x, i) => chip('neuronen', i, x === p.neuronen, x ? String(x) : t('geen'))).join('')) +
      (p.neuronen ? chips('laag2', t('Neuronen in een tweede laag'), LAAG2.map((x, i) => chip('laag2', i, x === (p.laag2 ?? 0), x ? String(x) : t('geen'))).join('')) : '') +
      chips('maat', t('Grootte van de stap'), [t('Klein'), t('Middel'), t('Groot')].map((x, i) => chip('maat', i, i === p.maat, x)).join('')) + '<p class="note">' + t('Hoe ver de getallen per stap schuiven. Klein gaat langzaam, te groot schiet door.') + '</p>'],
    kies: (x) => {
      if (x.ander !== undefined) { nr = (nr + 1) % d.oefen.length; netwerk(); return null; }
      if (x.maat) p.maat = +x.maat; else if (x.neuronen) { p.neuronen = NEURONEN[+x.neuronen]; if (!p.neuronen) delete p.laag2; } else if (x.laag2) { p.laag2 = LAAG2[+x.laag2]; if (!p.laag2) delete p.laag2; } else return null;
      opnieuw();
      return x.maat ? '[data-maat="' + x.maat + '"]' : x.neuronen ? '[data-neuronen="' + x.neuronen + '"]' : '[data-laag2="' + x.laag2 + '"]';
    },
    opnieuw, bewaar: () => { zet(); bewaar(); },
  });
  zet(); bewaar();
}

function stapToetsen({ p, vak, kan }: Werk<Soort>): void {
  const u = toets(p), d = verdeel(p);
  const OORDEEL = {
    goed: t('Het netwerk herkent ook voorbeelden die het nooit zag. Het heeft echt iets geleerd.'),
    matig: t('Het netwerk heeft iets geleerd, maar vergist zich nog vaak. Kijk waar de fouten liggen: zijn daar genoeg voorbeelden?'),
    gok: t('Het netwerk is niet beter dan steeds dezelfde soort noemen. Train verder, geef het meer neuronen of kies andere metingen.'),
    onthouden: t('Bij het oefenen gaat bijna alles goed, bij de toets veel minder. Het netwerk leerde de oefenvoorbeelden uit het hoofd. Meer voorbeelden of minder neuronen kan helpen.'),
  };
  vak.innerHTML = '<div data-delen></div><div class="stack" data-luik="0"><p class="lead">' + vul(t('Deze {n} voorbeelden zag het netwerk nog nooit. Een rode ring is een fout.'), { n: d.toets.length }) + '</p>' + oordeelHtml(u.oordeel === 'goed', OORDEEL[u.oordeel]) +
    '<p class="ml-kop">' + t('Zoveel gaat er goed') + '</p><ul class="ml-balken">' + balk(t('Bij het oefenen'), u.oefen, procent(u.oefen), 'oefen') + balk(t('Bij de toets'), u.toets, procent(u.toets), 'toets') + balk(t('Steeds dezelfde soort noemen'), u.gok, procent(u.gok), 'gok') + '</ul></div><div class="stack" data-luik="1">' +
    legenda(p) + vlak(p, d.toets, netVan(p), { fout: true }) + '<p>' + u.per.map(([g, n], k) => esc(p.soorten[k]) + ': <b>' + g + '</b> ' + t('van') + ' ' + n + ' ' + t('goed')).join(' · ') + '</p></div>';
  deelScherm(vak, vak.querySelector<HTMLElement>('[data-delen]')!, [t('Uitslag'), t('In het vlak')]);
  kan('');
}

function stapGebruiken({ p, vak }: Werk<Soort>): void {
  const net = netVan(p), x = p.assen.map((a) => Number(((a.van + a.tot) / 2).toFixed(1))) as [number, number];
  vak.innerHTML = '<p class="lead">' + t('Tik in het vlak of vul twee getallen in. Het netwerk zegt welke soort het is.') + '</p><div class="ml-rij">' + p.assen.map((a, i) => getalVeld('data-x="' + i + '"', esc(a.naam), invulbaar(x[i]))).join('') + '</div>' +
    '<div class="ml-uit" role="status"><b data-uit></b><p data-let></p></div>' + legenda(p) + '<div class="ml-tik" data-vlak></div>';
  const reken = () => {
    const uit = vak.querySelector('[data-uit]')!, let_ = vak.querySelector('[data-let]')!, mis = x.findIndex((v) => Number.isNaN(v));
    vak.querySelector('[data-vlak]')!.innerHTML = vlak(p, [], net, mis < 0 && x.every((v, i) => v >= p.assen[i].van && v <= p.assen[i].tot) ? { hier: x } : {});
    if (mis >= 0) { uit.textContent = '…'; let_.textContent = vul(t('Vul bij {naam} een getal in.'), { naam: p.assen[mis].naam }); return; }
    const k = kans(net, p, x[0], x[1]), buiten = x.findIndex((v, i) => v < p.assen[i].van || v > p.assen[i].tot);
    uit.textContent = p.soorten[k >= 0.5 ? 1 : 0];
    let_.textContent = vul(t('Het netwerk geeft dit {n} procent kans.'), { n: Math.min(99, Math.round(Math.max(k, 1 - k) * 100)) }) + (buiten >= 0 ? ' ' + vul(t('Let op: bij {naam} ligt dit buiten alles waar het model op oefende. Vertrouw het antwoord niet zomaar.'), { naam: p.assen[buiten].naam }) : twijfelt(k) ? ' ' + t('Dat is bijna een gok.') : '');
  };
  vak.oninput = (e) => { const i = e.target as HTMLInputElement; if (i.dataset.x) { x[+i.dataset.x] = getal(i.value); reken(); } };
  vak.onclick = (e) => {
    const svg = (e.target as Element).closest<SVGElement>('[data-vlak] svg'), q = svg && plek(p, e, svg);
    if (!q) return;
    q.forEach((v, i) => { x[i] = v; vak.querySelector<HTMLInputElement>('[data-x="' + i + '"]')!.value = invulbaar(v); });
    reken();
  };
  reken();
}

function fouten(p: Soort): Fouten {
  const o = verdeel(p).oefen, data = samples(p, o); let net = netVan(p), n = 0;
  /* Om en om van elke soort, zodat beide in beeld komen. */
  const om = [0, 1].map((k) => o.filter((s) => s[2] === k)), keuze = om[0].flatMap((s, i) => (om[1][i] ? [s, om[1][i]] : [s])).slice(0, MAX_UITLEG);
  const rijen = keuze.map((s) => { const k = kans(net, p, s[0], s[1]), mis = s[2] ? 1 - k : k; return { in: p.assen.map((a, i) => a.naam + ': ' + fmt(s[i], 3)).join(' · '), goed: p.soorten[s[2]], zegt: vul(t('{n} kans op {naam}'), { n: procent(1 - mis), naam: p.soorten[s[2]] }), som: vul(t('{n} te weinig'), { n: procent(mis) }) + ', ' + fmt(mis, 2) + ' × ' + fmt(mis, 2) + ' = ' + fmt(mis * mis, 3), fout: mis * mis }; });
  const verloop: Fouten['verloop'] = [[0, lossOf(net, data)]];
  for (const tot of UITLEG_STAPPEN) { for (; n < tot; n++) net = stap(net, data, p.maat); verloop.push([tot, lossOf(net, data)]); }
  return {
    stappen: p.m?.n ?? 0, rijen, meer: o.length - rijen.length, verloop, toon: (v) => fmt(v, 3),
    antwoord: t('Bij elke stip koos jij de soort. Dat is het goede antwoord. Het netwerk krijgt alleen de twee metingen en moet de soort raden.'),
    maat: t('Het netwerk zegt niet ja of nee, maar geeft een kans. Bij het goede antwoord hoort 100%. Wat daaraan ontbreekt is de fout, maal zichzelf. Zo is er ook iets te leren als de soort al klopt, maar het netwerk nog twijfelt.'),
  };
}
const UITLEG = { vraag: t('Hier is het antwoord een van twee soorten.'), gegevens: t('Elke stip is één voorbeeld. De soort die jij koos is het goede antwoord.'), trainen: '', toetsen: t('De uitslag is hoeveel voorbeelden het netwerk bij de goede soort zet.'), gebruiken: t('Het netwerk rekent uit hoe groot de kans op elke soort is en noemt de grootste.') };
function kap({ p, vak }: { p: Soort; vak: HTMLElement }): void {
  const eerst = netVan(p), net = copyNet(eerst), d = verdeel(p), L = net.w.length; let nr = 0;
  const x = (): number[] => samples(p, [p.stippen[nr]])[0].x, som = (g: number, wat: number): string => fmt(wat, 2) + ' × ' + (g < 0 ? '−' : '') + mooi(Math.abs(g));
  const verbindingen: Verbinding[] = [];
  net.w.forEach((laag, l) => laag.forEach((rij, j) => {
    const zwaar = (v: number): number => Math.abs(v) / 8;
    rij.forEach((_, i) => verbindingen.push({ laag: l, van: i, naar: j, ruim: 10, zwaar: () => zwaar(net.w[l][j][i]), lees: () => net.w[l][j][i], zet: (v) => { net.w[l][j][i] = v; } }));
    verbindingen.push({ laag: l, van: rij.length, naar: j, ruim: 10, zwaar: () => zwaar(net.b[l][j]), lees: () => net.b[l][j], zet: (v) => { net.b[l][j] = v; } });
  }));
  const extra = net.b.reduce((s, b) => s + b.length, 0), kans2 = vul(t('Kans op {naam}'), { naam: p.soorten[1] });
  toonNet(vak, {
    netwerk: (el) => {
      el.innerHTML = '<p>' + telling(paramCount(net) - extra, extra) + ' ' + t('Elke lijn is er een. Tik op een neuron om zijn gewichten te zien.') + '</p>' + lijnenUitleg() + '<div data-netwerk></div><p data-stip></p><section class="card stack"><div data-som></div><div class="row"><button type="button" class="btn" data-volgend>' + icon('redo') + t('Ander voorbeeld') + '</button></div></section>';
      const q = (k: string): HTMLElement => el.querySelector<HTMLElement>('[data-' + k + ']')!, teken = toonNetwerk(q('netwerk'), q('som'), bron(p, () => net, () => p.stippen[nr])), zeg = (): void => { q('stip').innerHTML = stipHtml(p, p.stippen[nr]); };
      zeg(); q('volgend').onclick = () => { nr = (nr + 1) % p.stippen.length; teken(); zeg(); };
    },
    lagen: [[...p.assen.map((a) => a.naam), '1'], ...net.w.slice(0, -1).map((laag, l) => [...laag.map((_, j) => t('Neuron') + ' ' + (L > 2 ? l + 1 + '.' : '') + (j + 1)), '1']), [kans2]], verbindingen,
    waarden: () => { const a = forward(net, x()).a; return a.map((r, l) => (l < L ? [...r, 1] : r)); },
    uitleg: telling(paramCount(net) - extra, extra) + ' ' + t('Elke meting staat eerst op een schaal van −1 tot 1.'),
    betekenis: (v) => {
      const f = forward(net, x()), W = net.w[v.laag][v.naar], naar = v.laag === L - 1 ? kans2 : t('Neuron') + ' ' + (L > 2 ? v.laag + 1 + '.' : '') + (v.naar + 1);
      return vul(t('Zo rekent {naam}:'), { naam: '<b>' + esc(naar) + '</b>' }) + '<br><span class="ml-som">' + W.map((g, i) => som(g, f.a[v.laag][i])).join(' + ') + ' + ' + (net.b[v.laag][v.naar] < 0 ? '−' : '') + mooi(Math.abs(net.b[v.laag][v.naar])) + ' = <b>' + fmt(f.s[v.laag][v.naar], 2) + '</b></span> ' +
        vul(t('De bocht (sigmoïde) maakt daar een getal tussen 0 en 1 van: {n}.'), { n: fmt(f.a[v.laag + 1][v.naar], 2) });
    },
    effect: () => { const n = d.toets.length, a = goed(eerst, p, d.toets) / n, b = goed(net, p, d.toets) / n; return legenda(p) + vlak(p, d.toets, net, { fout: true, hier: [p.stippen[nr][0], p.stippen[nr][1]] }) + '<p class="ml-kop">' + t('Goed bij de toets') + '</p><ul class="ml-balken">' + balk(t('Zoals getraind'), a, procent(a), 'oefen') + balk(t('Met jouw gewichten'), b, procent(b), 'toets') + '</ul>'; },
    code: () => codeSoort(p, net),
    ander: () => { nr = (nr + 1) % p.stippen.length; },
  });
}

const w = lang === 'en' ? 1 : 0;
export const SOORT: Bank<Soort> = {
  titel: () => t('Soorten herkennen'), sub: () => t('Zoals een limoen of een citroen'), icoon: 'begrippen',
  eigen: () => t('Je zet zelf stippen neer van twee soorten'),
  leeg: leegSoort, voorbeelden: SOORT_VOORBEELDEN.map((v) => ({ sleutel: v.sleutel, titel: v.titel[w], vraag: v.vraag[w], maak: () => vanSoortVoorbeeld(v, w) })),
  stappen: { vraag: stapVraag, gegevens: stapGegevens, trainen: stapTrainen, toetsen: stapToetsen, gebruiken: stapGebruiken },
  ver: (p) => (!compleet(p) ? 0 : !genoeg(p) ? 1 : p.m ? 4 : 2),
  omvang: (p) => vul(t('{n} voorbeelden'), { n: p.stippen.length }),
  kaart: (p) => {
    const o = verdeel(p).oefen;
    return [[t('Herkent'), p.soorten.join(', ')], [t('Kijkt naar'), p.assen.map((a) => a.naam).join(', ')],
      [t('Leerde van'), ([0, 1] as const).map((k) => aantal(o, k) + ' × ' + p.soorten[k]).join(', ')], ...(p.m ? [[t('Goed bij de toets'), procent(toets(p).toets)], [t('Oordeel'), OORDEEL_KORT()[toets(p).oordeel]]] as [string, string][] : [])];
  },
  kap, fouten, bouw: (p) => sizes({ neuronen: p.neuronen, laag2: p.laag2 }), uitleg: (s) => UITLEG[s],
  run: (p) => { const u = toets(p); return { i: [p.neuronen, p.maat, p.laag2 ?? 0], d: p.stippen.length, k: controle(p.stippen), n: p.m!.n, o: u.oefen, t: u.toets }; },
  instelling: (_, [neuronen, maat, laag2]) => [t('Neuronen in de verborgen laag') + ': ' + (neuronen || t('geen')), t('Grootte van de stap') + ': ' + ([t('Klein'), t('Middel'), t('Groot')][maat] ?? ''), t('Neuronen in een tweede laag') + ': ' + (laag2 || t('geen'))],
  score: { naam: () => t('Zoveel gaat er goed'), toon: procent, meer: true },
};

/** Een netwerk om meteen in te kijken, zonder eerst zelf gegevens te verzamelen. bewaar maakt er een eigen model van. */
export function toonKijknet(view: HTMLElement, bewaar: (p: Soort) => void): void {
  const p: Soort = { ...vanSoortVoorbeeld(SOORT_VOORBEELDEN.find((v) => v.sleutel === 'plant')!, w), laag2: 4 };
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack ml-scherm ml-kijkpagina"><h1>' + t('Kijk in een neuraal netwerk') + '</h1><p>' + t('Dit netwerk leert of een plant goed groeit. Elke lijn is een gewicht: een getal dat het zelf leert.') + '</p><div class="ml-vak"><div class="stack" data-vak></div></div><div class="row"><button type="button" class="btn primary" data-houd>' + icon('save') + t('Bewaar dit model') + '</button></div><p role="status" data-vol></p></section>';
  stapTrainen({ p, vak: view.querySelector<HTMLElement>('[data-vak]')!, bewaar: () => undefined, kan: () => undefined }, true);
  view.querySelector<HTMLElement>('[data-houd]')!.onclick = () => bewaar(p);
}
