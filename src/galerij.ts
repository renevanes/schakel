/**
 * De galerij met projecten van bouwers. Insturen gaat met een Schakel-account: een kind stuurt in, de ouder of begeleider
 * keurt goed en daarna kijkt Schakel het na. Alleen bijnamen, geen reacties: wel sterren en "ik heb het nagebouwd".
 * Zonder serveradres (buddy-config.json) of zonder internet blijft de galerij gewoon de voorbeelden van Schakel tonen.
 */
import { ROBOT_WORLDS } from './content/robot-lessen';
import { icon } from './icons';
import { lang, t } from './i18n';
import { accountState, scoped } from './profiles';
import { AccountError, accountsOn, me, request } from './schakel-account';

export type GallerySort = 'schakeling' | 'programma' | 'robot' | 'model';
export type GalleryStatus = 'ouder' | 'claude' | 'gepubliceerd' | 'afgewezen';
export interface GalleryEntry {
  id: string; bijnaam: string; soort: GallerySort; wereld: string | null; titel: string; uitleg: string; code: string;
  gepubliceerd: number | null; sterren: number; nagebouwd: number;
}
export interface OwnEntry extends GalleryEntry { bouwer: string | null; status: GalleryStatus; reden: string; gemaakt: number }

const esc = (s: string): string => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const galleryApi = {
  list: () => request<{ inzendingen: GalleryEntry[] }>('GET', '/galerij', undefined, '').then((r) => r.inzendingen),
  mine: () => request<{ inzendingen: OwnEntry[] }>('GET', '/galerij/mijn').then((r) => r.inzendingen),
  submit: (b: { soort: GallerySort; code: string; wereld?: string; titel: string; uitleg: string; bouwer?: string }) => request<OwnEntry>('POST', '/galerij', b),
  approve: (id: string) => request<OwnEntry>('POST', '/galerij/' + id + '/goedkeuren', {}),
  reject: (id: string) => request<OwnEntry>('POST', '/galerij/' + id + '/afwijzen', {}),
  remove: (id: string) => request('DELETE', '/galerij/' + id),
  vote: (id: string, soort: 'ster' | 'nagebouwd') => request<{ sterren: number; nagebouwd: number; aan: boolean }>('POST', '/galerij/' + id + '/' + soort, {}),
};

/** Waar je een project opent. Dezelfde routes als de deellinks. */
export function entryLink(e: Pick<GalleryEntry, 'soort' | 'code' | 'wereld'>): string {
  if (e.soort === 'schakeling') return '#proefbord-deel-' + e.code;
  if (e.soort === 'robot') return '#robot-deel-' + e.wereld + '-' + e.code;
  if (e.soort === 'model') return '#modellenlab-deel-' + e.code;
  return '#code-deel-' + e.code;
}
export function kindLabel(e: Pick<GalleryEntry, 'soort' | 'wereld'>): string {
  if (e.soort === 'schakeling') return t('Schakeling');
  if (e.soort === 'programma') return t('Bordje');
  if (e.soort === 'model') return t('Model uit het Modellenlab');
  const world = ROBOT_WORLDS.find((x) => x.key === e.wereld);
  return t('Robotauto') + (world ? ' · ' + world.name[lang === 'en' ? 1 : 0] : '');
}

function problem(e: unknown): string {
  const code = e instanceof AccountError ? e.code : 'offline';
  const words: Record<string, string> = {
    titel: t('Kies een titel van 3 tot 60 tekens.'),
    uitleg: t('De uitleg is te lang. Houd het bij 300 tekens.'),
    code: t('Dit project is te groot voor de galerij.'),
    bouwer: t('Kies voor welke bouwer dit project is.'),
    vol: t('Er wachten al tien projecten op nakijken. Wacht tot die klaar zijn.'),
    'te-snel': t('Even wachten: probeer het over een minuut opnieuw.'),
    'geen-toegang': t('Log opnieuw in bij je Schakel-account.'),
  };
  return words[code] ?? t('Dit is niet gelukt. Controleer je verbinding en probeer het opnieuw.');
}

/* ---------- Stemmen: onthouden per bouwer op dit toestel, zodat de knop weet of hij aan staat ---------- */
const VOTES = 'schakel.galerij-stemmen';
function votes(): Record<string, string[]> {
  try { return JSON.parse(localStorage.getItem(scoped(VOTES)) || '{}') as Record<string, string[]>; } catch { return {}; }
}
function setVote(id: string, soort: string, on: boolean): void {
  const all = votes(), list = new Set(all[id] ?? []);
  if (on) list.add(soort); else list.delete(soort);
  all[id] = [...list];
  try { localStorage.setItem(scoped(VOTES), JSON.stringify(all)); } catch { /* vol of privé: niet erg */ }
}

/* ---------- Kaarten in de galerij ---------- */
function counts(e: GalleryEntry): string {
  return '<span class="pill">' + icon('star') + ' ' + e.sterren + '</span>' + (e.soort === 'model' ? '' : '<span class="pill">' + icon('wrench') + ' ' + e.nagebouwd + t(' keer nagebouwd') + '</span>');
}
export function entryCard(e: GalleryEntry): string {
  const mine = votes()[e.id] ?? [], on = (s: string) => String(mine.includes(s));
  const voting = accountState()
    ? '<button type="button" class="btn small" data-vote="ster" aria-pressed="' + on('ster') + '">' + icon('star') + t('Ster') + '</button>' +
      (e.soort === 'model' ? '' : '<button type="button" class="btn small" data-vote="nagebouwd" aria-pressed="' + on('nagebouwd') + '">' + icon('wrench') + t('Ik heb het nagebouwd') + '</button>')
    : '';
  return '<li class="card stack gallery-entry" data-entry="' + esc(e.id) + '" data-soort="' + esc(e.soort) + '"><p class="eyebrow">' + esc(kindLabel(e)) + '</p><h3>' + esc(e.titel) + '</h3>' +
    (e.uitleg ? '<p>' + esc(e.uitleg) + '</p>' : '') + '<p class="note">' + t('Gemaakt door ') + esc(e.bijnaam) + '</p>' +
    '<div class="row pills" data-counts>' + counts(e) + '</div>' +
    '<div class="row"><a class="btn" href="' + esc(entryLink(e)) + '">' + icon('play') + t('Probeer het') + '</a>' + voting + '</div><p class="say" aria-live="polite"></p></li>';
}

/** Haalt de ingestuurde projecten op en zet ze vóór de voorbeelden in de lijst. Met soort komen er alleen projecten van die soort in, na de voorbeelden. */
export function loadGallery(list: HTMLElement, soort?: GallerySort): void {
  if (!accountsOn) return;
  void galleryApi.list().then((alle) => {
    const entries = soort ? alle.filter((e) => e.soort === soort) : alle;
    if (!list.isConnected || !entries.length) return;
    list.insertAdjacentHTML(soort ? 'beforeend' : 'afterbegin', entries.map(entryCard).join(''));
    const intro = list.parentElement?.querySelector('[data-gallery-intro]');
    if (intro) intro.textContent = entries.length + ' ' + (entries.length === 1 ? t('project van een bouwer') : t('projecten van bouwers')) + t(' en voorbeelden van Schakel. Open er een, kijk hoe het werkt en maak er je eigen versie van.');
  }).catch(() => { /* geen internet of geen server: de voorbeelden staan er al */ });
  if (list.dataset.wired) return;
  list.dataset.wired = '1';
  list.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-vote]');
    const card = b?.closest<HTMLElement>('[data-entry]');
    if (!b || !card) return;
    const id = card.dataset.entry!, soort = b.dataset.vote as 'ster' | 'nagebouwd';
    b.disabled = true;
    galleryApi.vote(id, soort).then((r) => {
      setVote(id, soort, r.aan);
      b.setAttribute('aria-pressed', String(r.aan));
      card.querySelector('[data-counts]')!.innerHTML = counts({ soort: card.dataset.soort, sterren: r.sterren, nagebouwd: r.nagebouwd } as GalleryEntry);
    }).catch((e) => { card.querySelector('.say')!.textContent = problem(e); }).finally(() => { b.disabled = false; });
  });
}

/* ---------- Insturen vanuit een deelblok ---------- */

/** Een blok onder het delen: stuur dit project naar de galerij. Leeg als er geen server is. */
export function galleryOffer(soort: GallerySort, code: string, wereld?: string): string {
  if (!accountsOn) return '';
  const acc = accountState();
  const head = '<h3>' + t('Stuur naar de galerij') + '</h3>';
  if (!acc) return '<div class="gallery-offer card stack">' + head + '<p>' + t('Met een Schakel-account stuur je dit project in voor de galerij. Iedereen kan het dan proberen, met alleen je bijnaam erbij.') + '</p><div class="row"><a class="btn" href="#account">' + icon('user') + t('Naar je account') + '</a></div></div>';
  const kid = acc.rol === 'bouwer';
  return '<form class="gallery-offer card stack" data-soort="' + soort + '" data-code="' + esc(code) + '"' + (wereld ? ' data-wereld="' + esc(wereld) + '"' : '') + '>' + head +
    '<label class="field"><span>' + t('Titel') + '</span><input name="titel" required minlength="3" maxlength="60" autocomplete="off"></label>' +
    '<label class="field"><span>' + t('Wat doet het? (mag leeg)') + '</span><textarea name="uitleg" rows="3" maxlength="300"></textarea></label>' +
    (kid ? '' : '<label class="field"><span>' + t('Van welke bouwer?') + '</span><select name="bouwer" data-builders><option value="">' + t('Even laden…') + '</option></select></label>') +
    '<p class="note">' + (kid
      ? t('Wie het account beheert, keurt het eerst goed; daarna kijkt Schakel het na. Alleen je bijnaam staat erbij. Zet nergens je echte naam, school of woonplaats in.')
      : t('Schakel kijkt het na voordat het in de galerij komt. Alleen de bijnaam staat erbij. Zet nergens een echte naam, school of woonplaats in.')) + '</p>' +
    '<div class="row"><button type="submit" class="btn primary">' + icon('send') + t('Stuur in') + '</button><a class="btn" href="#account">' + icon('list') + t('Mijn inzendingen') + '</a></div><p class="say" aria-live="polite"></p></form>';
}

/** Laat het blok van galleryOffer werken. Roep aan op het element waar het in staat. */
export function wireGalleryOffer(root: HTMLElement): void {
  const form = root.querySelector<HTMLFormElement>('form.gallery-offer');
  if (!form) return;
  const select = form.querySelector<HTMLSelectElement>('[data-builders]');
  if (select) {
    const active = accountState()?.bouwer?.id;
    void me().then(({ bouwers }) => {
      select.innerHTML = (bouwers.length ? '' : '<option value="">' + t('Maak eerst een bouwer bij je account') + '</option>') +
        bouwers.map((b) => '<option value="' + esc(b.id) + '"' + (b.id === active ? ' selected' : '') + '>' + esc(b.bijnaam) + '</option>').join('');
    }).catch((e) => { form.querySelector('.say')!.textContent = problem(e); });
  }
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const say = form.querySelector('.say')!, button = form.querySelector<HTMLButtonElement>('button[type=submit]')!;
    const data = new FormData(form), d = form.dataset;
    button.disabled = true;
    say.textContent = t('Bezig met insturen…');
    galleryApi.submit({
      soort: d.soort as GallerySort, code: d.code!, ...(d.wereld ? { wereld: d.wereld } : {}),
      titel: String(data.get('titel') ?? ''), uitleg: String(data.get('uitleg') ?? ''), ...(select ? { bouwer: select.value } : {}),
    }).then((e) => {
      form.querySelectorAll('input, textarea, select').forEach((x) => { (x as HTMLInputElement).disabled = true; });
      say.textContent = statusText(e);
    }).catch((e) => { say.textContent = problem(e); button.disabled = false; });
  });
}

export function statusText(e: OwnEntry): string {
  if (e.status === 'ouder') return t('Ingestuurd. Wie het account beheert, ziet het daar en keurt het goed.');
  if (e.status === 'claude') return t('Ingestuurd. Schakel kijkt het na; daarna staat het in de galerij.');
  if (e.status === 'gepubliceerd') return t('Het staat in de galerij. Bedankt voor het delen!');
  return t('Niet geplaatst.') + (e.reden ? ' ' + e.reden : '');
}
const statusPill = (s: GalleryStatus): [string, string] => s === 'ouder' ? ['', t('Wacht op goedkeuring')]
  : s === 'claude' ? ['', t('Wordt nagekeken')] : s === 'gepubliceerd' ? ['ok', t('In de galerij')] : ['bad', t('Niet geplaatst')];

/* ---------- Op de accountpagina: eigen inzendingen, en voor de ouder: goedkeuren ---------- */
export function galleryAccount(parent: HTMLElement, isParent: boolean): void {
  if (!accountsOn) return;
  const box = document.createElement('section');
  box.className = 'card stack';
  box.innerHTML = '<h2>' + t('Galerij') + '</h2><p class="muted">' + t('Even laden…') + '</p>';
  parent.append(box);
  const draw = (list: OwnEntry[]) => {
    const waiting = list.filter((e) => e.status === 'ouder');
    const row = (e: OwnEntry) => {
      const [cls, label] = statusPill(e.status);
      const buttons = (isParent && e.status === 'ouder'
        ? '<button type="button" class="btn primary small" data-approve>' + icon('check') + t('Goedkeuren') + '</button><button type="button" class="btn small" data-reject>' + icon('x') + t('Niet plaatsen') + '</button>'
        : '') + '<a class="btn small" href="' + esc(entryLink(e)) + '">' + icon('eye') + t('Bekijk') + '</a><button type="button" class="btn small" data-remove>' + icon('trash') + t('Weghalen') + '</button>';
      return '<li class="card stack" data-entry="' + esc(e.id) + '"><div class="row pills"><b>' + esc(e.titel) + '</b><span class="pill ' + cls + '">' + label + '</span></div>' +
        '<p class="note">' + esc(kindLabel(e)) + ' · ' + esc(e.bijnaam) + (e.status === 'gepubliceerd' ? ' · ' + icon('star') + ' ' + e.sterren + (e.soort === 'model' ? '' : ' · ' + e.nagebouwd + t(' keer nagebouwd')) : '') + '</p>' +
        (e.uitleg ? '<p>' + esc(e.uitleg) + '</p>' : '') + (e.status === 'afgewezen' && e.reden ? '<p class="note">' + esc(e.reden) + '</p>' : '') +
        '<div class="row">' + buttons + '</div></li>';
    };
    box.innerHTML = '<h2>' + t('Galerij') + '</h2>' +
      (isParent && waiting.length ? '<p><b>' + waiting.length + ' ' + (waiting.length === 1 ? t('project wacht op jouw goedkeuring.') : t('projecten wachten op jouw goedkeuring.')) + '</b> ' + t('Kijk of er geen echte namen of andere persoonlijke dingen in staan. Daarna kijkt Schakel het ook na.') + '</p>' : '') +
      (list.length ? '<ul class="plain stack">' + list.map(row).join('') + '</ul>'
        : '<p>' + t('Nog niets ingestuurd. Deel een schakeling op het proefbord, een programma in het programmeerlab of een model in het Modellenlab en kies Stuur naar de galerij.') + '</p>') +
      '<div class="row"><a class="btn" href="#samen">' + icon('star') + t('Naar de galerij') + '</a></div><p class="say" aria-live="polite"></p>';
  };
  const load = () => galleryApi.mine().then(draw).catch((e) => { box.querySelector('.muted, .say')!.textContent = problem(e); });
  void load();
  box.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('button');
    const id = b?.closest<HTMLElement>('[data-entry]')?.dataset.entry;
    if (!b || !id) return;
    const act = b.dataset.approve !== undefined ? galleryApi.approve(id) : b.dataset.reject !== undefined ? galleryApi.reject(id) : b.dataset.remove !== undefined ? galleryApi.remove(id) : null;
    if (!act) return;
    b.disabled = true;
    act.then(load).catch((e) => { box.querySelector('.say')!.textContent = problem(e); b.disabled = false; });
  });
}
