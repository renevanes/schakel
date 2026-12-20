/**
 * De lesmaker (keuze Rene, 20 dec 2026): lessen voor je eigen organisatie schrijven in de browser, in dezelfde tekst
 * als in de map organisatie/ (docs/organisaties.md). Schakel kijkt alles meteen na met dezelfde controle als
 * npm run organisatie:controle, en Bekijk toont de indeling en de lessen zoals ze in het pakket komen.
 * Alles blijft in deze browser (localStorage) tot je het opslaat als zip.
 * - #lesmaker: de bestanden, met per bestand hoeveel er nog mis is; Nieuwe les, Bekijk, Opslaan, Open.
 * - #lesmaker/<bestand>: één bestand bewerken, met de meldingen eronder.
 * - #lesmaker-insturen: de eigen lessen insturen voor de bibliotheek (insturen.ts).
 */
import { C, view } from '../shared';
import { t } from '../i18n';
import { icon as btnIcon } from '../icons';
import { focusTextField } from '../text-focus';
import { controleerMap } from './controle';
import { schakelLessen } from './schakel';
import { bewaarLesmaker, lesmakerBestanden } from './bron';
import { opHunPlek, type Bestanden, type Melding } from './lezen';
import { leesZip, maakZip } from './zip';
import { insturenKan } from './insturen';
import { eigenLessen } from './naar-bibliotheek';

const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** In de app kan de WebView geen bestanden kiezen of downloaden (android/LEESMIJ.md). */
const inApp = typeof navigator !== 'undefined' && /SchakelApp\//.test(navigator.userAgent);

const VOORBEELD = import.meta.glob('/docs/organisatie-voorbeeld/**/*.md', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>;
async function voorbeeld(): Promise<Bestanden> {
  const uit: Bestanden = {};
  for (const [p, laad] of Object.entries(VOORBEELD)) uit[p.replace(/^\/docs\/organisatie-voorbeeld\//, '')] = await laad();
  return uit;
}

const NIEUWE_LES = (n: number) => `# Titel van de les
Doel: Wat je na deze les snapt, in één zin.

## Eerste uitlegscherm
Leg hier in gewone woorden uit hoe het werkt. Gebruik een voorbeeld uit je eigen werk. Schrijf een paar zinnen, zodat het echt uitgelegd is en iemand zonder voorkennis het snapt.
### Met vakwoorden
Dezelfde uitleg met de vakwoorden erbij. Dit mag je weglaten.

## Opdracht
Iets wat je op de werkplek of op papier doet. Dit mag je weglaten.

## Vraag: Een vraag over hoe iets werkt, nummer ${n}?
- Fout antwoord een
- [x] Het goede antwoord
- Fout antwoord twee
- Fout antwoord drie
Waarom: Waarom het goede antwoord klopt.

## Kernpunten
- Het eerste wat je onthoudt.
- Het tweede wat je onthoudt.
- Het derde wat je onthoudt.
`;
const NIEUWE_ORG = `# Naam van je organisatie of opleiding
Wat je hier leert, in een of twee zinnen.

## Eerste hoofdstuk
Vraag: Welke vraag kun je na dit hoofdstuk beantwoorden?
Aan het eind: Wat je dan begrijpt of kunt.
`;

/** Een naam voor een bestand: de titel van een les, of wat het bestand is. */
function titelVan(pad: string, tekst: string): string {
  if (pad === 'organisatie.md') return t('Indeling');
  if (pad === 'organisatie.en.md') return t('Indeling (Engels)');
  if (pad === 'begrippen.md') return t('Begrippen');
  if (pad === 'begrippen.en.md') return t('Begrippen (Engels)');
  const kop = /^#\s+(.+)$/m.exec(tekst)?.[1]?.trim();
  return (kop || pad.replace(/^lessen\//, '')) + (pad.endsWith('.en.md') ? ' ' + t('(Engels)') : '');
}
const volgorde = (a: string, b: string): number => {
  const groep = (p: string) => (p.startsWith('organisatie') ? 0 : p.startsWith('begrippen') ? 1 : 2);
  return groep(a) - groep(b) || a.localeCompare(b);
};

function meldingen(map: Bestanden): Melding[] {
  return Object.keys(map).length ? controleerMap(map, schakelLessen(C)).meldingen : [];
}
const telling = (lijst: readonly Melding[]): string => {
  const f = lijst.filter((m) => m.ernst === 'fout').length, l = lijst.length - f;
  if (!lijst.length) return '<span class="st st-klaar">' + btnIcon('check') + t('Klopt') + '</span>';
  return '<span class="st ' + (f ? 'st-fout' : 'st-letop') + '">' + btnIcon(f ? 'flag' : 'info') + (f ? f + (f === 1 ? t(' fout') : t(' fouten')) : '') + (f && l ? ', ' : '') + (l ? l + t(' keer let op') : '') + '</span>';
};
const meldingLijst = (lijst: readonly Melding[]): string => lijst.length
  ? '<ul class="lesmaker-meldingen">' + [...lijst].sort((a, b) => (a.ernst === b.ernst ? (a.regel ?? 0) - (b.regel ?? 0) : a.ernst === 'fout' ? -1 : 1)).map((m) =>
    '<li class="' + (m.ernst === 'fout' ? 'is-fout' : 'is-letop') + '">' + btnIcon(m.ernst === 'fout' ? 'flag' : 'info') + '<span><b>' + (m.ernst === 'fout' ? t('Fout') : t('Let op')) + (m.regel ? ' · ' + t('regel ') + m.regel : '') + '</b> ' + esc(m.tekst) + '</span></li>').join('') + '</ul>'
  : '<p class="note lesmaker-ok">' + btnIcon('check') + t('Alles klopt in dit bestand.') + '</p>';

function download(naam: string, data: Uint8Array): void {
  const url = URL.createObjectURL(new Blob([data as BlobPart], { type: 'application/zip' }));
  const a = document.createElement('a');
  a.href = url; a.download = naam;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function openBestanden(files: FileList): Promise<Bestanden> {
  const lijst: { naam: string; tekst: string }[] = [];
  const dec = new TextDecoder();
  for (const f of [...files]) {
    if (/\.zip$/i.test(f.name)) for (const z of await leesZip(new Uint8Array(await f.arrayBuffer()))) lijst.push({ naam: z.naam, tekst: dec.decode(z.data) });
    else lijst.push({ naam: (f as File & { webkitRelativePath?: string }).webkitRelativePath || f.name, tekst: await f.text() });
  }
  return opHunPlek(lijst);
}

/** Een les erbij: een vrij bestand, en meteen in het laatste hoofdstuk van de indeling. */
function nieuweLes(map: Bestanden): string {
  let n = 1;
  while (('lessen/nieuwe-les-' + n + '.md') in map) n++;
  const pad = 'lessen/nieuwe-les-' + n + '.md';
  map[pad] = NIEUWE_LES(n);
  map['organisatie.md'] = (map['organisatie.md'] ?? NIEUWE_ORG).replace(/\s*$/, '\n') + '- eigen: nieuwe-les-' + n + '\n';
  bewaarLesmaker(map);
  return pad;
}

export function renderLesmaker(sub?: string): void {
  const map = lesmakerBestanden();
  if (sub !== undefined) { renderBestand(decodeURIComponent(sub)); return; }
  /* Een vertaling staat niet als eigen rij: je opent hem vanuit het Nederlandse bestand. Zijn meldingen tellen daar mee. */
  const alles = meldingen(map), paden = Object.keys(map).filter((p) => !p.endsWith('.en.md')).sort(volgorde);
  const vanBestand = (p: string) => alles.filter((m) => m.bestand === p || m.bestand === p.replace(/\.md$/, '.en.md'));
  const fouten = alles.filter((m) => m.ernst === 'fout').length;
  const leeg = !paden.length;
  const rij = (p: string) => '<li><a class="lesson-row" href="#lesmaker/' + encodeURIComponent(p) + '"><span class="lr-t"><b>' + esc(titelVan(p, map[p])) + '</b><small>' + esc(p) + '</small>' + telling(vanBestand(p)) + (map[p.replace(/\.md$/, '.en.md')] !== undefined ? ' <small class="note">' + t('ook in het Engels') + '</small>' : '') + '</span></a></li>';
  const openKnop = inApp ? '' : '<label class="btn">' + btnIcon('folder') + t('Open bestanden') + '<input type="file" accept=".md,.zip,text/markdown" multiple hidden data-open></label>';
  view.innerHTML = '<section class="stack lesmaker"><h1>' + t('Lesmaker') + '</h1>' +
    '<p class="lead">' + t('Schrijf lessen voor je eigen organisatie, in gewone tekst. Schakel kijkt ze meteen na en laat zien hoe ze eruitzien.') + '</p>' +
    (leeg
      ? '<section class="card stack"><h2>' + t('Begin') + '</h2><p>' + t('Begin met het voorbeeld van een werkplaats en pas het aan, of open bestanden die je eerder opsloeg.') + '</p>' +
        '<div class="row"><button class="btn primary" type="button" data-voorbeeld>' + btnIcon('play') + t('Begin met voorbeeld') + '</button><button class="btn" type="button" data-leeg>' + btnIcon('plus') + t('Begin leeg') + '</button>' + openKnop + '</div></section>'
      : '<p class="lesmaker-stand">' + telling(alles) + (fouten ? ' <span class="note">' + t('Herstel de fouten voordat je het pakket bouwt.') + '</span>' : '') + '</p>' +
        '<ol class="lesson-rows lesmaker-bestanden">' + paden.map(rij).join('') + '</ol>' +
        '<div class="row"><button class="btn" type="button" data-nieuw>' + btnIcon('plus') + t('Nieuwe les') + '</button>' +
        (map['organisatie.md'] ? '<a class="btn" href="#lesmaker-bekijk">' + btnIcon('eye') + t('Bekijk') + '</a>' : '') +
        /* Insturen voor de bibliotheek (src/organisatie/insturen.ts): niet in het organisatiepakket en niet zonder server. */
        (insturenKan() && eigenLessen(map).length ? '<a class="btn" href="#lesmaker-insturen">' + btnIcon('send') + t('Insturen') + '</a>' : '') + '</div>' +
        (inApp ? '<p class="note">' + t('Opslaan en openen gaat in een browser, niet in de app.') + '</p>'
          : '<section class="card stack"><h2>' + t('Bewaren') + '</h2><p>' + t('Alles staat nu alleen in deze browser. Sla het op als zip: die map zet je in organisatie/ om het pakket te bouwen, of open je hier later weer.') + '</p>' +
            '<div class="row"><button class="btn primary" type="button" data-opslaan>' + btnIcon('save') + t('Opslaan als zip') + '</button>' + openKnop + '</div>' +
            '<p class="note">' + t('Dit haalt alles uit de lesmaker in deze browser. Sla eerst op wat je wilt houden.') + '</p><div class="row"><button class="btn" type="button" data-wis>' + btnIcon('trash') + t('Alles weghalen') + '</button></div></section>')) +
    '<details class="card fold"><summary>' + t('Zo schrijf je een les') + '</summary><ul class="plain">' +
    '<li>' + t('Bovenaan staat # met de titel en een regel Doel:.') + '</li>' +
    '<li>' + t('Elk ## kopje is een uitlegscherm. Daaronder kan ### Met vakwoorden en ### Technisch.') + '</li>' +
    '<li>' + t('## Opdracht is iets wat je op de werkplek of op papier doet.') + '</li>' +
    '<li>' + t('## Vraag: met vier antwoorden; zet [x] voor het goede, en daaronder Waarom:.') + '</li>' +
    '<li>' + t('## Kernpunten met drie korte zinnen.') + '</li>' +
    '<li>' + t('In de indeling is elk ## een hoofdstuk, met - les: voor een les van Schakel en - eigen: voor je eigen les.') + '</li></ul></details></section>';
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.voorbeeld !== undefined) void voorbeeld().then((m) => { bewaarLesmaker(m); renderLesmaker(); });
    else if (b.dataset.leeg !== undefined) { bewaarLesmaker({ 'organisatie.md': NIEUWE_ORG }); renderLesmaker(); }
    else if (b.dataset.nieuw !== undefined) location.hash = 'lesmaker/' + encodeURIComponent(nieuweLes(map));
    else if (b.dataset.opslaan !== undefined) {
      const enc = new TextEncoder();
      download('organisatie.zip', maakZip(Object.keys(map).sort(volgorde).map((p) => ({ naam: 'organisatie/' + p, data: enc.encode(map[p]) }))));
    } else if (b.dataset.wis !== undefined) {
      if (b.dataset.zeker === undefined) { b.dataset.zeker = ''; b.innerHTML = btnIcon('trash') + t('Echt weghalen'); b.classList.add('danger'); return; }
      bewaarLesmaker({}); renderLesmaker();
    }
  };
  view.onchange = (e) => {
    const input = (e.target as HTMLElement).closest<HTMLInputElement>('[data-open]');
    if (!input?.files?.length) return;
    void openBestanden(input.files).then((nieuw) => { bewaarLesmaker({ ...lesmakerBestanden(), ...nieuw }); renderLesmaker(); })
      .catch(() => { view.querySelector('.lead')!.insertAdjacentHTML('afterend', '<p class="say" role="status">' + t('Dit bestand kon Schakel niet openen.') + '</p>'); });
  };
}

function renderBestand(pad: string): void {
  const map = lesmakerBestanden();
  if (!(pad in map)) {
    /* Een vertaling die er nog niet is: begin met een kopie van het Nederlands. */
    const nl = pad.replace(/\.en\.md$/, '.md');
    if (pad.endsWith('.en.md') && nl in map) { map[pad] = map[nl]; bewaarLesmaker(map); } else { location.replace('#lesmaker'); return; }
  }
  const les = /^lessen\/([^/]+?)(\.en)?\.md$/.exec(pad), engels = pad.endsWith('.en.md');
  const ander = engels ? pad.replace(/\.en\.md$/, '.md') : pad.replace(/\.md$/, '.en.md');
  view.innerHTML = '<a class="back" href="#lesmaker">← ' + t('Lesmaker') + '</a><section class="stack lesmaker"><h1>' + esc(titelVan(pad, map[pad])) + '</h1>' +
    '<p class="note">' + esc(pad) + '</p>' +
    '<label class="field lesmaker-veld"><span class="sr">' + t('Tekst van het bestand') + '</span><textarea spellcheck="true" autocapitalize="sentences" rows="18" data-tekst>' + esc(map[pad]) + '</textarea></label>' +
    '<div data-meldingen aria-live="polite"></div>' +
    '<div class="row">' + (les ? '<a class="btn primary" href="#lesmaker-les-' + les[1] + '">' + btnIcon('eye') + t('Bekijk de les') + '</a>' : '<a class="btn primary" href="#lesmaker-bekijk">' + btnIcon('eye') + t('Bekijk') + '</a>') +
    (/^(organisatie|begrippen|lessen\/)/.test(pad) ? '<a class="btn" href="#lesmaker/' + encodeURIComponent(ander) + '">' + btnIcon('swap') + (engels ? t('Nederlands') : t('Engels')) + '</a>' : '') + '</div>' +
    /* Eén uitklapblok voor de bijzaken: de naam in het adres en weghalen. */
    (pad !== 'organisatie.md' ? '<details class="card fold"><summary>' + (les && !engels ? t('Naam en weghalen') : t('Bestand weghalen')) + '</summary>' +
      (les && !engels ? '<p>' + t('Alleen kleine letters, cijfers en streepjes. De indeling verwijst met - eigen: naar deze naam.') + '</p>' +
        '<div class="row"><label class="field"><span class="sr">' + t('Naam in het adres') + '</span><input type="text" value="' + esc(les[1]) + '" data-naam autocapitalize="none" spellcheck="false"></label><button class="btn" type="button" data-hernoem>' + t('Hernoem') + '</button></div>' : '') +
      '<div class="row"><button class="btn" type="button" data-weg>' + btnIcon('trash') + t('Haal weg') + '</button></div></details>' : '') + '</section>';
  const area = view.querySelector<HTMLTextAreaElement>('[data-tekst]')!, box = view.querySelector<HTMLElement>('[data-meldingen]')!;
  const toon = () => { box.innerHTML = meldingLijst(meldingen(lesmakerBestanden()).filter((m) => m.bestand === pad)); };
  let wacht = 0;
  area.oninput = () => {
    clearTimeout(wacht);
    wacht = window.setTimeout(() => { const m = lesmakerBestanden(); m[pad] = area.value; bewaarLesmaker(m); toon(); }, 300);
  };
  toon();
  /* Het toetsenbord gaat op een telefoon pas open als iemand zelf het veld aantikt (AGENTS.md). */
  focusTextField(area, view.querySelector('h1'));
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const m = lesmakerBestanden();
    if (b.dataset.weg !== undefined) {
      if (b.dataset.zeker === undefined) { b.dataset.zeker = ''; b.innerHTML = btnIcon('trash') + t('Echt weghalen'); return; }
      delete m[pad]; bewaarLesmaker(m); location.hash = 'lesmaker';
    } else if (b.dataset.hernoem !== undefined && les) {
      const naam = view.querySelector<HTMLInputElement>('[data-naam]')!.value.trim().toLowerCase();
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(naam) || naam === les[1]) return;
      const nieuw = 'lessen/' + naam + '.md';
      if (nieuw in m) return;
      m[nieuw] = m[pad]; delete m[pad];
      if (('lessen/' + les[1] + '.en.md') in m) { m['lessen/' + naam + '.en.md'] = m['lessen/' + les[1] + '.en.md']; delete m['lessen/' + les[1] + '.en.md']; }
      for (const o of ['organisatie.md']) if (m[o]) m[o] = m[o].replace(new RegExp('(eigen:\\s*)' + les[1] + '(\\.md)?\\s*$', 'gm'), '$1' + naam);
      bewaarLesmaker(m); location.replace('#lesmaker/' + encodeURIComponent(nieuw));
    }
  };
}
