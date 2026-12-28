/**
 * Het Modellenlab (plan 22 dec 2026): maak, train en toets een model met je eigen gegevens. Hier staan het overzicht,
 * de balk met stappen, bewaren en delen. Elke werkbank heeft een eigen bestand met zijn schermen (modellenlab-getal.ts, modellenlab-soort.ts, modellenlab-naam.ts).
 * Elke stap is één scherm met een eigen adres: #modellenlab/<nummer>/<stap>.
 */
import { MAX_NIET, MAX_PROJECTEN, noteer, type Run } from './modellenlab-basis.ts';
import { STAPPEN, esc, kaartHtml, vul, type Bank, type Stap, deelScherm } from './modellenlab-gemeen.ts';
import { renderBeweeg } from './modellenlab-beweeg.ts';
import { GETAL } from './modellenlab-getal.ts';
import { NAAM } from './modellenlab-naam.ts';
import { PRAAT } from './modellenlab-praat.ts';
import { SOORT, toonKijknet } from './modellenlab-soort.ts';
import { inpakken, uitpakken, type LabProject } from './modellenlab-pak.ts';
import { galleryOffer, loadGallery, wireGalleryOffer } from './galerij.ts';
import { GALERIJ_MODELLEN } from './modellenlab-galerij-core.ts';
import { renderProef, renderProeven } from './modellenlab-proef.ts';
import { renderMeten, zetBronnen } from './modellenlab-meet.ts';
import { IDEEEN } from './modellenlab-meet-core.ts';
import { renderSpel } from './modellenlab-spel.ts';
import { renderTeken } from './modellenlab-teken.ts';
import { NEURONEN_T } from './modellenlab-teken-core.ts';
import { toonBouw } from './modellenlab-bouw.ts';
import { toonFouten, toonUitleg } from './modellenlab-uitleg.ts';
import { icon } from './icons.ts';
import { lang, t } from './i18n.ts';
import { linkTo, sharePanel, wireShare } from './share.ts';
import { save, store, uiIcon, view } from './shared.ts';
import './ai.css';
import './modellenlab.css';

const $ = <E extends HTMLElement>(s: string): E => view.querySelector<E>(s)!;
const BANKEN = { getal: GETAL, soort: SOORT, naam: NAAM, praat: PRAAT };
/* Elke werkbank krijgt alleen modellen van zijn eigen soort: p.bank kiest hem. */
const bankVan = (p: LabProject): Bank => BANKEN[p.bank] as unknown as Bank;
const STAPNAAM = (): Record<Stap, string> => ({ vraag: t('Vraag'), gegevens: t('Gegevens'), trainen: t('Trainen'), toetsen: t('Toetsen'), gebruiken: t('Gebruiken') });

/* ---------- Bewaren ---------- */
const alle = (): [string, LabProject][] => Object.entries(store.lab ?? {}).map(([id, c]) => [id, uitpakken(c)] as const).filter((x): x is [string, LabProject] => !!x[1]).sort((a, b) => +b[0] - +a[0]);
const haal = (id: string): LabProject | null => { const c = store.lab?.[id]; return c ? uitpakken(c) : null; };
const bewaar = (id: string, p: LabProject): void => { store.lab = { ...store.lab, [id]: inpakken(p) }; save(); };
/** Zet een nieuw model in de opslag en geeft zijn nummer, of null als er geen plek meer is. */
function nieuw(p: LabProject): string | null {
  const ids = Object.keys(store.lab ?? {}).map(Number);
  if (ids.length >= MAX_PROJECTEN) return null;
  const id = String(Math.max(0, ...ids) + 1);
  bewaar(id, p);
  return id;
}
const titelVan = (p: LabProject): string => p.titel || t('Model zonder naam');
const VOL = (): string => vul(t('Je hebt al {n} modellen. Haal er eerst een weg.'), { n: MAX_PROJECTEN });

/* ---------- Het overzicht ---------- */
function overzicht(): void {
  const tegel = (href: string, ico: string, naam: string, sub: string): string => '<li><a href="' + href + '">' + uiIcon(ico) + '<span><b>' + naam + '</b><small>' + sub + '</small></span></a></li>';
  let weg: [string, string] | null = null;
  const teken = () => {
    const mijn = alle();
    view.innerHTML = '<a class="back" href="#pad-ai">' + t('← Hoe AI werkt') + '</a><section class="stack ml-begin-lab"><h1>' + t('Modellenlab') + '</h1><p class="lead">' + t('Maak een model met je eigen gegevens. Je traint het, toetst het en gebruikt het daarna zelf.') + '</p>' +
      '<h2>' + t('Kijk eerst rond') + '</h2><ul class="tiles">' + tegel('#modellenlab/netwerk', 'netwerk', t('Kijk in een neuraal netwerk'), t('Zie de neuronen, gewichten en parameters terwijl het leert')) + tegel('#modellenlab/proeven', 'test', t('Acht korte proeven'), t('Voorspel eerst zelf wat er gebeurt')) + tegel('#modellenlab/galerij', 'galerij', t('Galerij met modellen'), t('Probeer wat anderen trainden en stuur je eigen model in')) + '</ul><h2>' + t('Wat wil je maken?') + '</h2><ul class="tiles">' +
      Object.entries(BANKEN).map(([k, b]) => tegel('#modellenlab/nieuw/' + k, b.icoon, b.titel(), b.sub())).join('') +
      tegel('#modellenlab/bewegen', 'bewegen', t('Bewegingen herkennen'), t('Schud of draai je telefoon, of beweeg je muis')) +
      tegel('#modellenlab/bordje', 'versie', t('Meten met je bordje'), t('Een model dat leert van sensoren, echt of nagebootst')) +
      tegel('#modellenlab/spelen', 'spelen', t('Leren door te spelen'), t('Een robot die zelf de weg vindt, met beloning en straf')) +
      tegel('#modellenlab/tekenen', 'bouwen', t('Tekeningen herkennen'), t('Teken iets en zie waar het netwerk op let')) + '</ul></section>' +
      '<section class="stack"' + (mijn.length || weg ? '' : ' hidden') + '><h2>' + t('Jouw modellen') + '</h2><ul class="ml-mijn">' +
      mijn.map(([id, p]) => '<li><a href="#modellenlab/' + id + '/' + (p.m ? 'gebruiken' : 'vraag') + '"><b>' + esc(titelVan(p)) + '</b><small>' + (p.m ? t('Getraind') : t('Nog niet getraind')) + ' · ' + bankVan(p).omvang(p) + '</small></a><button type="button" class="btn icon-only" data-weg="' + id + '" aria-label="' + t('Haal weg') + ': ' + esc(titelVan(p)) + '">' + icon('trash') + '</button></li>').join('') + '</ul>' +
      (weg ? '<p role="status">' + t('Weggehaald.') + ' <button type="button" class="btn" data-terug>' + icon('undo') + t('Zet terug') + '</button></p>' : '') + '</section>' +
      '<p class="note">' + t('Je gegevens blijven op dit toestel, of in je account als je bent ingelogd. Trainen werkt ook zonder internet.') + '</p>';
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (b?.dataset.weg) { const { [b.dataset.weg]: oud, ...rest } = store.lab ?? {}; weg = [b.dataset.weg, oud]; store.lab = rest; save(); teken(); $('[data-terug]').focus(); }
    else if (b?.dataset.terug !== undefined && weg) { store.lab = { ...store.lab, [weg[0]]: weg[1] }; weg = null; save(); teken(); }
  };
  teken();
}

/** Kies een voorbeeld of begin leeg. */
function kiesBegin(b: Bank): void {
  const tegel = (key: string, ico: string, naam: string, sub: string): string => '<li><button type="button" class="help-tile" data-begin="' + key + '">' + uiIcon(ico) + '<span><b>' + naam + '</b><small>' + sub + '</small></span></button></li>';
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack"><h1>' + b.titel() + '</h1><p class="lead">' + t('Begin met een voorbeeld en pas het aan, of begin met je eigen vraag.') + '</p><ul class="tiles">' +
    tegel('', 'bouwen', t('Je eigen vraag'), b.eigen()) + b.voorbeelden.map((v) => tegel(v.sleutel, b.icoon, v.titel, v.vraag)).join('') +
    '</ul><p class="note">' + t('De getallen in de voorbeelden zijn verzonnen.') + '</p><p role="status" data-say></p></section>';
  view.onclick = (e) => {
    const k = (e.target as HTMLElement).closest<HTMLElement>('[data-begin]')?.dataset.begin;
    if (k === undefined) return;
    const id = nieuw(b.voorbeelden.find((v) => v.sleutel === k)?.maak() ?? b.leeg());
    if (id) location.hash = 'modellenlab/' + id + '/vraag'; else $('[data-say]').textContent = VOL();
  };
}

/* ---------- Een model, stap voor stap ---------- */
/** Bij een model dat eerst nog moet rekenen, gaat het scherm pas daarna open. */
const klaar = (b: Bank, p: LabProject, vak: HTMLElement, dan: () => void): void => { if (p.m && b.klaarzetten) b.klaarzetten(p, vak, dan); else dan(); };
function project(id: string, stap: Stap): void {
  const p = haal(id);
  if (!p) { location.replace('#modellenlab'); return; }
  const b = bankVan(p), nr = STAPPEN.indexOf(stap), basis = '#modellenlab/' + id + '/';
  if (nr > b.ver(p)) { location.replace(basis + STAPPEN[b.ver(p)]); return; }
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack ml-scherm"><nav aria-label="' + t('Stappen') + '"><ol class="ml-stappen"></ol></nav><div class="ml-titel"><h1>' + STAPNAAM()[stap] + '</h1><a class="btn" href="' + basis + 'uitleg-' + stap + '">' + icon('info') + (stap === 'trainen' ? t('Wanneer is het fout?') : t('Meer uitleg')) + '</a></div><div class="ml-vak">' + (stap === 'gebruiken' ? '<div data-delen></div>' : '') + '<div data-luik="0"><div class="stack" data-vak></div><div data-extra></div></div>' +
    (stap === 'gebruiken' ? '<div data-luik="1"><section class="card stack ml-over"><h2>' + t('Over dit model') + '</h2>' + kaartHtml(b.kaart(p)) + '<label class="field ml-niet"><span>' + t('Gebruik het niet voor') + '</span><input type="text" autocomplete="off" maxlength="' + MAX_NIET + '" data-niet value="' + esc(p.niet ?? '') + '" placeholder="' + t('Bijvoorbeeld: ritten in de sneeuw') + '"></label></section><div class="row"><button type="button" class="btn" data-deel>' + icon('share') + t('Deel je model') + '</button><a class="btn" href="' + basis + 'motorkap">' + icon('chip') + t('Onder de motorkap') + '</a>' + (p.bank === 'getal' || p.bank === 'soort' ? '<a class="btn" href="' + basis + 'programma">' + icon('screen') + t('Als programma') + '</a>' : '') + '</div><div data-paneel></div></div>' : stap === 'toetsen' ? '<div class="row"><a class="btn" href="' + basis + 'logboek">' + icon('list') + t('Logboek') + '</a><a class="btn" href="' + basis + 'motorkap">' + icon('chip') + t('Onder de motorkap') + '</a></div>' : '') +
    '</div><p class="note ml-reden" data-reden aria-live="polite"></p>' +
    '<div class="row ml-nav"><a class="btn" href="' + (nr ? basis + STAPPEN[nr - 1] : '#modellenlab') + '">' + icon('back') + t('Terug') + '</a><button type="button" class="btn primary" data-nav>' + (nr < 4 ? t('Verder') + icon('next') : icon('check') + t('Klaar')) + '</button></div></section>';
  const balk = () => { const ver = b.ver(p); $('.ml-stappen').innerHTML = STAPPEN.map((s, i) => '<li>' + (i <= ver ? '<a href="' + basis + s + '"' + (i === nr ? ' aria-current="step"' : '') + '>' : '<span>') + '<b>' + (i + 1) + '</b>' + STAPNAAM()[s] + (i <= ver ? '</a>' : '</span>') + '</li>').join(''); };
  const knop = $<HTMLButtonElement>('[data-nav]');
  balk();
  if ((p.bank === 'getal' || p.bank === 'soort') && (stap === 'gegevens' || stap === 'gebruiken')) $('[data-extra]').innerHTML = '<div class="row"><a class="btn" href="' + basis + 'meten">' + icon('chip') + t('Meet met je bordje') + '</a></div>';
  const doe = () => b.stappen[stap]({ p, vak: $('[data-vak]'), bewaar: () => bewaar(id, p), kan: (r) => { const el = $('[data-reden]'); if (el.textContent !== r) el.textContent = r; knop.disabled = !!r; balk(); } });
  if (nr > 1) klaar(b, p, $('[data-vak]'), doe); else doe();
  if (stap === 'gebruiken') deelScherm($('.ml-vak'), $('[data-delen]'), [t('Probeer'), t('Over dit model')]);
  /* Een stap die zelf tabjes heeft, geeft de knop voor het bordje een plek. */
  const plek = view.querySelector('[data-bordplek]'); if (plek) plek.append($('[data-extra]'));
  if (stap === 'toetsen' && noteer(p, b.run(p))) bewaar(id, p);
  const niet = view.querySelector<HTMLInputElement>('[data-niet]');
  if (niet) niet.oninput = () => { p.niet = niet.value; bewaar(id, p); };
  knop.onclick = () => { location.hash = nr < 4 ? basis.slice(1) + STAPPEN[nr + 1] : 'modellenlab'; };
  const deel = view.querySelector<HTMLElement>('[data-deel]');
  if (deel) deel.onclick = () => {
    const paneel = $('[data-paneel]');
    const code = inpakken({ ...p, log: undefined });
    paneel.innerHTML = '<p class="note">' + t('Wie de link opent, krijgt je model met alle gegevens erbij. Er gaat niets naar een server: alles zit in de link.') + '</p>' + sharePanel(linkTo('modellenlab-deel-' + code), titelVan(p)) + galleryOffer('model', code);
    wireShare(paneel); wireGalleryOffer(paneel);
  };
}

/** Wat er anders was dan bij de vorige training. */
function verschil(b: Bank, p: LabProject, nu: Run, vorige?: Run): string {
  const w = b.instelling(p, nu.i), oud = vorige && b.instelling(p, vorige.i);
  if (!vorige || !oud) return t('Eerste training') + '. ' + w.join('. ') + '. ' + t('Stappen') + ': ' + nu.n;
  const uit = w.filter((x, i) => x !== oud[i]);
  if (nu.d !== vorige.d) uit.push(t('Aantal gegevens') + ': ' + vorige.d + ' → ' + nu.d);
  else if (nu.k !== vorige.k) uit.push(t('Gegevens aangepast'));
  if (nu.n !== vorige.n) uit.push(t('Stappen') + ': ' + vorige.n + ' → ' + nu.n);
  return uit.join('. ') || t('Opnieuw getraind met andere begingetallen');
}
/** Alle getoetste trainingen van een model onder elkaar: wat veranderde je, en wat deed dat? */
function logboek(id: string): void {
  const p = haal(id);
  if (!p) { location.replace('#modellenlab'); return; }
  const b = bankVan(p), log = p.log ?? [], top = log.length ? (b.score.meer ? Math.max : Math.min)(...log.map((r) => r.t)) : 0;
  view.innerHTML = '<a class="back" href="#modellenlab/' + id + '/toetsen">' + t('← Toetsen') + '</a><section class="stack"><h1>' + t('Logboek') + '</h1><p class="lead">' + t('Elke keer dat je een nieuwe training toetst, komt er een regel bij. Zo zie je wat een verandering doet.') + '</p>' +
    (log.length ? '<p class="ml-kop">' + esc(b.score.naam(p)) + '</p><div class="ml-tabel"><table class="groei-tabel ml-log"><thead><tr><th>' + t('Wat je veranderde') + '</th><th>' + t('Oefenen') + '</th><th>' + t('Toets') + '</th></tr></thead><tbody>' +
      log.map((r, i) => '<tr' + (r.t === top ? ' class="nu"' : '') + '><td>' + esc(verschil(b, p, r, log[i - 1])) + '</td><td>' + b.score.toon(r.o) + '</td><td><b>' + b.score.toon(r.t) + '</b></td></tr>').join('') + '</tbody></table></div><p class="note">' + t('De gekleurde regel is de beste toets.') + '</p>' : '<p>' + t('Er staat nog niets in. Train je model en toets het.') + '</p>') +
    '<p>' + t('Verander één ding tegelijk. Anders weet je niet waardoor de uitslag veranderde.') + '</p><p>' + t('Kies je steeds het model met de beste toets, dan past het ook een beetje bij toeval in de toets. Verse gegevens geven dan het eerlijkste antwoord.') + '</p></section>';
}

/** Onder de motorkap: de getallen van een getraind model. Wat je daar verandert, wordt niet bewaard. */
function motorkap(id: string, programma = false): void {
  const p = haal(id);
  if (!p?.m) { location.replace('#modellenlab' + (p ? '/' + id + '/vraag' : '')); return; }
  view.innerHTML = '<a class="back" href="#modellenlab/' + id + '/gebruiken">' + t('← Gebruiken') + '</a><section class="stack"><h1>' + t('Onder de motorkap') + '</h1><div class="stack" data-vak></div><p class="note">' + t('Verander gerust iets. Je model zelf blijft zoals je het trainde.') + '</p></section>';
  const vak = $('[data-vak]');
  klaar(bankVan(p), p, vak, () => { bankVan(p).kap({ p, vak }); if (programma) vak.querySelector<HTMLElement>('[data-kap="3"]')?.click(); });
}

/** Metingen van een bordje bij de gegevens zetten, en een getraind model er meteen mee laten werken. */
function meten(id: string): void {
  const p = haal(id);
  if (!p || (p.bank !== 'getal' && p.bank !== 'soort') || !bankVan(p).ver(p)) { location.replace('#modellenlab' + (p ? '/' + id + '/vraag' : '')); return; }
  const basis = '#modellenlab/' + id + '/';
  view.innerHTML = '<a class="back" href="' + basis + 'gegevens">' + t('← Gegevens') + '</a><section class="stack ml-scherm"><h1>' + t('Meten met je bordje') + '</h1><div class="stack" data-vak></div><div class="row"><a class="btn" href="' + basis + 'gegevens">' + icon('next') + t('Naar je gegevens') + '</a></div></section>';
  renderMeten(id, p, $('[data-vak]'), () => bewaar(id, p));
}
/** Een idee kiezen om met een bordje te meten. */
function bordje(): void {
  const taal = lang === 'en' ? 1 : 0;
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack"><h1>' + t('Meten met je bordje') + '</h1><p class="lead">' + t('Laat een micro:bit, Raspberry Pi Pico of ESP32 meten en train een model met die metingen. Zonder bordje kan het ook, met een nagebootst bordje.') + '</p><ul class="tiles">' +
    IDEEEN.map((x) => '<li><button type="button" class="help-tile" data-idee="' + x.sleutel + '">' + uiIcon(BANKEN[x.maak(taal).bank].icoon) + '<span><b>' + x.titel[taal] + '</b><small>' + x.sub[taal] + '</small></span></button></li>').join('') +
    '</ul><p class="note">' + t('Heb je al een eigen model? Open het en kies bij Gegevens voor Meet met je bordje.') + '</p><p role="status" data-say></p></section>';
  view.onclick = (e) => {
    const x = IDEEEN.find((y) => y.sleutel === (e.target as HTMLElement).closest<HTMLElement>('[data-idee]')?.dataset.idee);
    if (!x) return;
    const id = nieuw(x.maak(taal));
    if (id) { zetBronnen(id, [...x.bron]); location.hash = 'modellenlab/' + id + '/meten'; } else $('[data-say]').textContent = VOL();
  };
}

/** Meer uitleg bij een stap. Kan de stap zelf nog niet, dan de uitleg van de stap waar je bent. */
function uitleg(id: string, stap: Stap): void {
  const p = haal(id);
  if (!p) { location.replace('#modellenlab'); return; }
  const b = bankVan(p), terug = '#modellenlab/' + id + '/' + stap;
  if (STAPPEN.indexOf(stap) > b.ver(p)) { location.replace('#modellenlab/' + id + '/uitleg-' + STAPPEN[b.ver(p)]); return; }
  if (stap === 'trainen') { view.innerHTML = '<section class="stack" data-vak></section>'; klaar(b, p, $('[data-vak]'), () => toonFouten(terug, b.fouten(p))); } else toonUitleg(terug, STAPNAAM()[stap], stap, b.uitleg(stap));
}

/** Hoe de lagen en parameters van dit model bepaald zijn. */
function bouw(id: string): void {
  const p = haal(id), lagen = p && bankVan(p).bouw?.(p);
  if (lagen) toonBouw('#modellenlab/' + id + '/trainen', STAPNAAM().trainen, lagen); else location.replace('#modellenlab');
}

/** Een model van iemand anders: eerst proberen en zien wat het is, dan pas bewaren. */
function bekijk(p: LabProject, terug: string, wie: string): void {
  const b = bankVan(p), kaart = (): string => kaartHtml([...b.kaart(p), ...(p.niet ? [[t('Gebruik het niet voor'), p.niet] as [string, string]] : [])]);
  view.innerHTML = terug + '<section class="stack"><h1>' + esc(titelVan(p)) + '</h1><p class="lead">' + wie + '</p>' + (p.m ? '<div class="card stack" data-vak></div>' : '') +
    '<section class="card stack"><h2>' + t('Over dit model') + '</h2><div data-kaart>' + kaart() + '</div></section><div class="row"><button type="button" class="btn primary" data-houd>' + icon('save') + t('Bewaar en open') + '</button></div><p class="note">' + t('Bewaar het om de gegevens te zien, onder de motorkap te kijken en het zelf verder te trainen.') + '</p><p role="status" data-say></p></section>';
  $('[data-houd]').onclick = () => { const id = nieuw(p); if (id) location.hash = 'modellenlab/' + id + '/' + STAPPEN[b.ver(p)]; else $('[data-say]').textContent = VOL(); };
  if (p.m) { const vak = $('[data-vak]'); klaar(b, p, vak, () => { b.stappen.gebruiken({ p, vak, bewaar: () => undefined, kan: () => undefined }); $('[data-kaart]').innerHTML = kaart(); }); }
}
function gedeeld(code: string): void {
  const p = uitpakken(code), terug = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a>';
  if (p) bekijk(p, terug, t('Iemand heeft een model met je gedeeld.'));
  else view.innerHTML = terug + '<section class="stack"><h1>' + t('Deze link werkt niet') + '</h1><p class="lead">' + t('Er mist een stuk van de link. Vraag of je hem nog eens kunt krijgen.') + '</p></section>';
}

/** De galerij: modellen van Schakel, die ook zonder internet werken, en daaronder wat anderen instuurden. */
function galerij(sleutel?: string): void {
  const taal = lang === 'en' ? 1 : 0, g = GALERIJ_MODELLEN.find((x) => x.sleutel === sleutel);
  if (g) return bekijk(g.maak(taal), '<a class="back" href="#modellenlab/galerij">' + t('← Galerij met modellen') + '</a>', g.over[taal]);
  view.innerHTML = '<a class="back" href="#modellenlab">' + t('← Modellenlab') + '</a><section class="stack"><h1>' + t('Galerij met modellen') + '</h1><p class="lead">' + t('Deze modellen zijn al getraind. Probeer er een, kijk hoe goed het is en maak er je eigen versie van.') + '</p><ul class="ml-galerij" data-lijst>' +
    GALERIJ_MODELLEN.map((x) => '<li class="card stack"><p class="eyebrow">' + BANKEN[x.bank].titel() + '</p><h2>' + x.titel[taal] + '</h2><p>' + x.over[taal] + '</p><p class="note">' + t('Gemaakt door ') + 'Schakel</p><div class="row"><a class="btn" href="#modellenlab/galerij/' + x.sleutel + '">' + icon('next') + t('Probeer het') + '</a></div></li>').join('') + '</ul>' +
    '<section class="card stack"><h2>' + t('Jouw model in de galerij?') + '</h2><p>' + t('Open een model dat je trainde, ga naar Gebruiken en kies Deel je model. Daar stuur je het in. Schakel kijkt alle teksten na voordat het hier komt.') + '</p><div class="row"><a class="btn" href="#modellenlab">' + icon('back') + t('Naar je modellen') + '</a></div></section></section>';
  loadGallery($('[data-lijst]'), 'model');
}

export function renderModellenlab(h: string): void {
  if (h.startsWith('modellenlab-deel-')) return gedeeld(h.slice(17));
  const [, id, wat] = h.split('/');
  if (!id) overzicht();
  else if (id === 'nieuw') kiesBegin((BANKEN[wat as keyof typeof BANKEN] ?? GETAL) as unknown as Bank);
  else if (id === 'netwerk') toonKijknet(view, (p) => { const nr = nieuw(p); if (nr) location.hash = 'modellenlab/' + nr + '/trainen'; else $('[data-vol]').textContent = VOL(); });
  else if (id === 'spelen') renderSpel(view);
  else if (id === 'tekenen' && wat?.startsWith('bouw-')) toonBouw('#modellenlab/tekenen', t('Tekeningen herkennen'), [25, NEURONEN_T.find((x) => x === Number(wat.slice(5))) ?? NEURONEN_T[1], 3]);
  else if (id === 'tekenen') renderTeken(view);
  else if (id === 'galerij') galerij(wat);
  else if (id === 'bewegen') renderBeweeg(view);
  else if (id === 'bordje') bordje();
  else if (id === 'proeven') renderProeven();
  else if (id === 'proef') renderProef(wat, (p) => { const nr = nieuw(p); if (nr) location.hash = 'modellenlab/' + nr + '/gegevens'; return nr ? '' : VOL(); });
  else if (wat === 'meten') meten(id);
  else if (wat === 'bouw') bouw(id);
  else if (wat === 'logboek') logboek(id);
  else if (wat === 'motorkap' || wat === 'programma') motorkap(id, wat === 'programma');
  else if (wat?.startsWith('uitleg-')) uitleg(id, STAPPEN.find((s) => s === wat.slice(7)) ?? 'vraag');
  else project(id, STAPPEN.find((s) => s === wat) ?? 'vraag');
}
