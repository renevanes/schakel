/**
 * Het Modellenlab, bewegingen herkennen (#modellenlab/bewegen). Op een telefoon meet de bewegingssensor, na een tik en alleen zolang dit
 * scherm open is. Op elk ander toestel beweeg je met je muis of vinger in een vlak. Alles blijft op het toestel.
 */
import { lossOf, trainStep, type Net } from './ai-nn.ts';
import { fmt } from './ai-motor.ts';
import { icon } from './icons.ts';
import { t } from './i18n.ts';
import { MAX_NAAM, naam } from './modellenlab-basis.ts';
import { DUUR, MAAT, MAX_OPNAMES, MIN_OPNAMES, STAP_B, aantalVan, gelijk, goedB, invoerB, kenmerken, klaarOmTeLeren, nieuwNetB, samplesB, verdeelB, voorbeeldenB, zegtB, zuiverB, type Beweging, type Bron, type Punt } from './modellenlab-beweeg-core.ts';
import { balk, chip, chips, deelScherm, esc, procent, speelAf, vul } from './modellenlab-gemeen.ts';
import { lijnenUitleg, toonNetwerk } from './modellenlab-net.ts';
import { scoped } from './profiles.ts';

const OPSLAG = 'schakel.labbeweging', RONDES = 400;
const lees = (): Record<string, unknown> => { try { return JSON.parse(localStorage.getItem(scoped(OPSLAG)) || '{}') as Record<string, unknown>; } catch { return {}; } };
const begin = (): Beweging => ({ namen: [t('Stil'), t('Schudden'), t('Ronddraaien')], op: [] });
const NAAM = (bron: Bron): string[] => (bron === 'telefoon' ? [t('links-rechts'), t('omhoog-omlaag'), t('naar voren en achteren')] : [t('links-rechts'), t('omhoog-omlaag')]);
type Vraag = { requestPermission?: () => Promise<string> };
const sensorKan = (): boolean => typeof DeviceMotionEvent !== 'undefined';

export function renderBeweeg(view: HTMLElement): void {
  let bron: Bron = sensorKan() && matchMedia('(pointer: coarse)').matches ? 'telefoon' : 'vlak';
  let b = zuiverB(lees()[bron], bron) ?? begin(), net: Net = nieuwNetB(bron), n = 0, soort = 0, herken = false;
  let punten: Punt[] = [], sensor: 'uit' | 'vraagt' | 'aan' = 'uit', neemt = 0, laatst: number[] | null = null, vast = false, beeld = 0, stop = (): void => undefined, netTeken = (): void => undefined;
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack ml-scherm"><h1>' + t('Bewegingen herkennen') + '</h1><p class="lead">' + t('Doe drie bewegingen een paar keer voor. Het netwerk leert ze uit elkaar te houden.') + '</p><div data-delen></div><div class="stack" data-luik="0"><div data-bron></div><div data-kies></div><div class="ml-tekenlab ml-beweeg"><div class="stack" data-doe></div><div class="stack"><p role="status" data-say></p><div data-golf></div><div data-denkt></div></div></div></div>' +
    '<div class="stack" data-luik="1"><section class="card stack"><h2>' + t('Jouw opnames') + '</h2><div data-tel></div><div class="row" data-opknop></div></section>' +
    '<section class="card stack"><h2>' + t('Laat het netwerk leren') + '</h2><p data-stand role="status"></p><div class="row" data-leer></div></section></div><div class="stack" data-luik="2"><section class="stack" data-kijk hidden><h2>' + t('Zo kijkt het netwerk') + '</h2><p>' + t('Het netwerk krijgt niet de hele golf. Schakel maakt er per richting twee getallen van: hoeveel het beweegt en hoe vaak het omkeert. Zulke getallen heten kenmerken (features).') + '</p>' + lijnenUitleg() + '<div data-net></div><div class="stack" data-som></div></section><p class="note ml-nogniet">' + t('Laat het netwerk eerst leren. Dan zie je hier hoe het kijkt.') + '</p></div></section>';
  const q = <E extends HTMLElement>(s: string): E => view.querySelector<E>('[data-' + s + ']')!, say = (s: string): void => { if (q('say').textContent !== s) q('say').textContent = s; };
  const deel = deelScherm(view, q('delen'), [t('Voordoen'), t('Leren'), t('Netwerk')]);
  const hier = q('doe'), leeft = (): boolean => hier.isConnected;
  const bewaar = (): void => { try { localStorage.setItem(scoped(OPSLAG), JSON.stringify({ ...lees(), [bron]: b })); } catch { /* vol of privé: dan alleen nu */ } };
  const kenmerkNamen = (): string[] => NAAM(bron).flatMap((x) => [vul(t('hoeveel {r}'), { r: x }), vul(t('omkeren {r}'), { r: x })]);

  /* ---------- Meten ---------- */
  const punt = (v: number[]): void => { const nu = performance.now(); punten.push({ t: nu, v }); while (punten.length && punten[0].t < nu - DUUR - 500) punten.shift(); };
  const beweeg = (e: DeviceMotionEvent): void => {
    if (!leeft() || bron !== 'telefoon') { window.removeEventListener('devicemotion', beweeg); return; }
    const a = e.accelerationIncludingGravity;
    if (a && a.x !== null && a.y !== null && a.z !== null) { if (sensor !== 'aan') { sensor = 'aan'; say(''); tekenDoe(); } punt([a.x, a.y, a.z]); }
  };
  const zetAan = async (): Promise<void> => {
    sensor = 'vraagt';
    try {
      const vraag = (DeviceMotionEvent as unknown as Vraag).requestPermission;
      /* Alleen een echt nee telt. Bij elk ander antwoord blijkt zo vanzelf of er metingen komen. */
      if (vraag && (await vraag.call(DeviceMotionEvent)) === 'denied') { sensor = 'uit'; say(t('Zonder toestemming kan Schakel de beweging niet meten. Kies Vlak om het met je vinger te doen.')); return; }
    } catch { sensor = 'uit'; say(t('De bewegingssensor gaat niet aan. Kies Vlak om het met je vinger te doen.')); return; }
    if (!leeft()) return;
    window.addEventListener('devicemotion', beweeg);
    setTimeout(() => { if (leeft() && sensor === 'vraagt' && bron === 'telefoon') { sensor = 'uit'; window.removeEventListener('devicemotion', beweeg); say(t('Dit toestel geeft geen beweging door. Kies Vlak om het met je vinger of muis te doen.')); } }, 1500);
  };

  /* ---------- Opnemen: twee seconden, bij de telefoon na één seconde wachten ---------- */
  const vol = (): boolean => aantalVan(b, soort) >= MAX_OPNAMES;
  const klaarMetOpname = (): void => {
    const g = gelijk(punten, performance.now()); neemt = 0;
    if (!g) { say(t('Dat ging te snel. Probeer het nog eens, twee seconden lang.')); tekenDoe(); return; }
    laatst = kenmerken(g, bron); b.op.push({ s: soort, k: laatst }); bewaar();
    say(vul(t('Opgenomen: {naam}, opname {n}.'), { naam: b.namen[soort], n: aantalVan(b, soort) }));
    vergeet(); tekenDoe();
  };
  const start = (wacht: number): void => { if (vol()) { say(vul(t('Van {naam} heb je er genoeg. Kies een andere beweging.'), { naam: b.namen[soort] })); return; } neemt = performance.now() + wacht; say(wacht ? t('Maak je klaar…') : ''); };
  /** Elk beeld: de golf, de opname die loopt, en wat het netwerk er nu van vindt. */
  let vorig = 0;
  const loop = (): void => {
    if (!leeft()) { cancelAnimationFrame(beeld); return; }
    beeld = requestAnimationFrame(loop);
    const nu = performance.now();
    if (nu - vorig < 90) return;
    vorig = nu;
    if (bron === 'vlak' && vast && punten.length) punt(punten[punten.length - 1].v);
    if (neemt && nu >= neemt) { const deel = (nu - neemt) / DUUR; q('balk').style.width = Math.min(100, deel * 100) + '%'; if (deel < 1) say(vul(t('Doe nu: {naam}'), { naam: b.namen[soort] })); else klaarMetOpname(); }
    if (bron === 'telefoon' ? sensor === 'aan' : vast) { tekenGolf(); if (herken) { const g = gelijk(punten, nu); if (g) { laatst = kenmerken(g, bron); denkt(); netTeken(); } } }
  };
  const tekenGolf = (): void => {
    const nu = performance.now(), [laag, hoog] = bron === 'telefoon' ? [-20, 20] : [-1, 1];
    q('golf').innerHTML = '<svg class="ml-golf" viewBox="0 0 300 90" role="img" aria-label="' + t('De beweging van de laatste twee seconden') + '"><path d="M0 45H300" class="nul"/>' + Array.from({ length: MAAT[bron].golven }, (_, k) => '<path class="g' + k + '" d="' + punten.filter((p) => p.t > nu - DUUR).map((p, i) => (i ? 'L' : 'M') + (300 - ((nu - p.t) / DUUR) * 300).toFixed(1) + ' ' + (86 - (Math.max(0, Math.min(1, (p.v[k] - laag) / (hoog - laag)))) * 82).toFixed(1)).join('') + '"/>').join('') + '</svg><p class="ml-legenda">' + NAAM(bron).map((x, k) => '<span><i class="g' + k + '"></i>' + x + '</span>').join('') + '</p>';
  };

  /* ---------- Schermdelen ---------- */
  const denkt = (): void => {
    if (!herken || !laatst) { q('denkt').innerHTML = ''; return; }
    const z = zegtB(net, laatst);
    q('denkt').innerHTML = '<div class="ml-uit"><p>' + t('Het netwerk denkt') + '</p><b>' + (z.kans[z.s] < 0.5 ? t('Ik twijfel') : esc(b.namen[z.s])) + '</b></div><ul class="ml-balken">' + b.namen.map((x, i) => balk(esc(x), z.kans[i], procent(z.kans[i]), i === z.s ? '' : 'gok')).join('') + '</ul>';
  };
  const tekenDoe = (): void => {
    const strook = '<div class="ml-strook" aria-hidden="true"><i data-balk></i></div>';
    if (bron === 'vlak') { if (!q('doe').querySelector('.ml-veegvlak')) { hier.innerHTML = '<div class="ml-veegvlak" data-vlak tabindex="0" role="application" aria-label="' + t('Vlak om in te bewegen. Houd vast en beweeg twee seconden. Met het toetsenbord: de pijltjes.') + '"><span data-hint></span><i data-stip hidden></i></div>' + strook; bindVlak(); } q('hint').textContent = herken ? t('Houd vast en beweeg') : t('Houd hier vast en beweeg, twee seconden'); return; }
    hier.innerHTML = (sensor === 'aan' ? (herken ? '<p>' + t('Beweeg je telefoon. Het netwerk kijkt steeds naar de laatste twee seconden.') + '</p>' : '<p>' + t('Tik op Neem op, wacht één tel en doe dan twee seconden de beweging.') + '</p><button type="button" class="btn primary" data-neem>' + icon('target') + t('Neem op') + '</button>') + '<p class="note">' + t('Draait je scherm mee? Zet het automatisch draaien even uit. Houd je telefoon goed vast.') + '</p>'
      : '<p>' + t('Je telefoon voelt met een sensor hoe hij beweegt. Schakel gebruikt die alleen op dit scherm, en er gaat niets naar internet.') + '</p><button type="button" class="btn primary" data-aan>' + icon('power') + t('Zet de sensor aan') + '</button>') + strook;
  };
  const bindVlak = (): void => {
    const vlak = q('vlak'), stip = q('stip'); let x = 0, y = 0;
    const zet = (): void => { stip.hidden = false; stip.style.left = (x + 1) * 50 + '%'; stip.style.top = (1 - y) * 50 + '%'; punt([x, y]); };
    const plek = (e: PointerEvent): void => { const r = vlak.getBoundingClientRect(), k = (v: number): number => Math.max(-1, Math.min(1, v)); x = k(((e.clientX - r.left) / r.width) * 2 - 1); y = k(1 - ((e.clientY - r.top) / r.height) * 2); zet(); };
    const los = (): void => { if (!vast) return; vast = false; if (neemt) { neemt = 0; q('balk').style.width = '0'; say(t('Houd het twee seconden vol.')); } };
    vlak.onpointerdown = (e) => { vlak.setPointerCapture(e.pointerId); punten = []; vast = true; plek(e); if (!herken) start(0); };
    vlak.onpointermove = (e) => { if (vast) plek(e); };
    vlak.onpointerup = vlak.onpointercancel = los;
    /* Met het toetsenbord: het eerste pijltje begint een opname, elk volgend pijltje verzet de stip. */
    vlak.onkeydown = (e) => {
      const d = ({ ArrowLeft: [-0.3, 0], ArrowRight: [0.3, 0], ArrowUp: [0, 0.3], ArrowDown: [0, -0.3], ' ': [0, 0], Enter: [0, 0] } as Record<string, number[]>)[e.key];
      if (!d) return;
      e.preventDefault();
      if (!vast) { x = y = 0; punten = []; vast = true; if (!herken) start(0); }
      x = Math.max(-1, Math.min(1, x + d[0])); y = Math.max(-1, Math.min(1, y + d[1])); zet();
    };
    vlak.onblur = los;
  };
  const tekenKies = (): void => {
    q('bron').innerHTML = chips('bron', t('Waarmee beweeg je?'), chip('waarmee', 0, bron === 'telefoon', t('Telefoon')) + chip('waarmee', 1, bron === 'vlak', t('Vlak')));
    q('kies').innerHTML = (n ? chips('doel', t('Wat wil je doen?'), chip('doel', 0, !herken, t('Voordoen')) + chip('doel', 1, herken, t('Laten herkennen'))) : '') + (herken ? '' : chips('beweeg', t('Welke beweging doe je voor?'), b.namen.map((x, i) => chip('beweging', i, i === soort, esc(x || t('Beweging') + ' ' + (i + 1)) + ' · ' + aantalVan(b, i))).join('')));
  };
  const tekenTel = (): void => {
    tekenKies();
    q('tel').innerHTML = '<div class="ml-rij">' + b.namen.map((x, i) => '<label class="field"><span>' + vul(t('Beweging {n}: {k} opnames'), { n: i + 1, k: aantalVan(b, i) }) + '</span><input type="text" autocomplete="off" maxlength="' + MAX_NAAM + '" data-naam="' + i + '" value="' + esc(x) + '"></label>').join('') + '</div>';
    q('opknop').innerHTML = (b.op.length ? '<button type="button" class="btn" data-laatste>' + icon('undo') + t('Laatste weg') + '</button><button type="button" class="btn" data-alles>' + icon('trash') + t('Alles weg') + '</button>' : '<button type="button" class="btn" data-voorbeeld>' + icon('plus') + t('Gebruik voorbeelden') + '</button>');
  };
  const stand = (): void => {
    const klaar = klaarOmTeLeren(b), d = verdeelB(b);
    q('stand').innerHTML = !klaar ? vul(t('Neem van elke beweging minstens {n} keer op.'), { n: MIN_OPNAMES }) : !n ? vul(t('Klaar om te leren van {n} opnames. De andere {k} blijven achter voor de toets.'), { n: d.oefen.length, k: d.toets.length })
      : vul(t('Ronde {n}. Goed bij het oefenen: {a}. Goed bij de toets met opnames die het nooit zag: {b}. Gemiddelde fout: {f}.'), { n: '<b>' + n + '</b>', a: '<b>' + goedB(net, d.oefen) + '/' + d.oefen.length + '</b>', b: '<b>' + goedB(net, d.toets) + '/' + d.toets.length + '</b>', f: '<b>' + fmt(lossOf(net, samplesB(d.oefen)), 3) + '</b>' });
    const knop = q('leer').querySelector<HTMLButtonElement>('[data-train]');
    if (knop) knop.disabled = !klaar;
    q('kijk').hidden = !n;
  };
  const tekenNet = (): void => { netTeken = toonNetwerk(q('net'), q('som'), { net: () => net, invoer: () => invoerB(laatst ?? b.op[0]?.k ?? Array(MAAT[bron].golven * 2).fill(0)), in: kenmerkNamen(), uit: b.namen }); };
  /** Andere opnames: het netwerk moet opnieuw leren. */
  const vergeet = (): void => { stop(); if (n) { net = nieuwNetB(bron); n = 0; } herken = false; tekenKies(); tekenTel(); stand(); denkt(); };
  const wissel = (nieuw: Bron): void => {
    if (nieuw !== bron) { bron = nieuw; punten = []; neemt = 0; vast = false; sensor = 'uit'; laatst = null; b = zuiverB(lees()[bron], bron) ?? begin(); net = nieuwNetB(bron); n = 0; soort = 0; }
    hier.innerHTML = ''; q('golf').innerHTML = ''; say(''); vergeet(); tekenDoe();
  };
  const leer = (): void => {
    const d = samplesB(verdeelB(b).oefen); stop();
    stop = speelAf(hier, RONDES, 8, () => { net = trainStep(net, d, STAP_B); n++; return true; }, () => { if (q('kijk').hidden) { q('kijk').hidden = false; tekenNet(); } else netTeken(); stand(); }, () => { herken = true; say(t('Het netwerk is klaar. Beweeg maar, dan zegt het wat het denkt.')); tekenKies(); tekenDoe(); denkt(); deel(0); });
  };

  view.oninput = (e) => { const x = e.target as HTMLInputElement; if (x.dataset.naam) { b.namen[+x.dataset.naam] = naam(x.value) || t('Beweging') + ' ' + (+x.dataset.naam + 1); bewaar(); tekenKies(); denkt(); if (n) tekenNet(); } };
  view.onclick = (e) => {
    const k = (e.target as HTMLElement).closest<HTMLElement>('button'); if (!k) return;
    const x = k.dataset, focus = (s: string): void => view.querySelector<HTMLElement>(s)?.focus();
    if (x.waarmee) { wissel(+x.waarmee ? 'vlak' : 'telefoon'); focus('[data-waarmee="' + x.waarmee + '"]'); }
    else if (x.aan !== undefined) void zetAan();
    else if (x.neem !== undefined) { if (!neemt) start(1000); }
    else if (x.beweging) { soort = +x.beweging; tekenKies(); focus('[data-beweging="' + soort + '"]'); }
    else if (x.doel) { herken = x.doel === '1'; neemt = 0; say(''); tekenKies(); tekenDoe(); denkt(); focus('[data-doel="' + x.doel + '"]'); }
    else if (x.voorbeeld !== undefined) { b = { namen: begin().namen, op: voorbeeldenB(bron) }; bewaar(); vergeet(); say(t('Van elke beweging staan er acht nagebootste opnames klaar. Laat het netwerk leren, of doe er zelf een paar bij.')); }
    else if (x.laatste !== undefined) { b.op.pop(); bewaar(); vergeet(); tekenDoe(); say(t('Weggehaald.')); }
    else if (x.alles !== undefined) { b.op = []; laatst = null; bewaar(); vergeet(); tekenDoe(); say(t('Weggehaald.')); }
    else if (x.train !== undefined) leer();
  };
  q('leer').innerHTML = '<button type="button" class="btn primary" data-train>' + icon('step') + t('Laat het leren') + '</button>';
  wissel(bron); loop();
}
