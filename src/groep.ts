/**
 * Leren in een groep, zonder server (#groep). Een begeleider maakt een groepslink met lessen of een hele route; deelnemers
 * doen mee en sturen hun stand terug als link of QR-code. De begeleider ziet alles in één overzicht. Bij een route kiest de
 * deelnemer zelf of zijn naam erbij staat, en het overzicht toont alleen aantallen per hoofdstuk en of de route af is.
 */
import { cleanName, decodeGroup, decodeStand, encodeGroup, encodeStand, newGroupId, routeGroup, standDone, standFor, teamOverview, type GroupDef, type GroupRoute } from './groep-core';
import { LEER_ROUTES, MATEN, routeOf, type Maat } from './content/leerroutes';
import { icon } from './icons';
import { lang, t } from './i18n';
import { statusChip } from './pages';
import { MAAT_NAMES, PATHS, pathItems, setRouteMaat } from './paths';
import { linkTo, sharePanel, wireShare } from './share';
import { $, C, save, store, view } from './shared';

interface Member { marks: string; at: string; nick?: string; chapters?: string[]; finished?: boolean }
interface OwnGroup { name: string; lessons: string[]; made: string; route?: GroupRoute; members: Record<string, Member> }
interface Joined { name: string; lessons: string[]; nick: string; route?: GroupRoute; who?: string }
type GroupStore = { groups?: Record<string, OwnGroup>; joined?: Record<string, Joined> };
const gs = (): GroupStore => store as unknown as GroupStore;
const today = (): string => new Date().toISOString().slice(0, 10);
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
const defOf = (id: string, g: { name: string; lessons: string[]; route?: GroupRoute }): GroupDef => {
  const r = g.route && routeOf(g.route.key);
  return r ? routeGroup(id, g.name, r, g.route!.maat) : { id, name: g.name, lessons: g.lessons };
};
const sizeLine = (g: GroupDef): string => g.route ? wd(routeOf(g.route.key)!.title) + ' · ' + MAAT_NAMES[g.route.maat] : g.lessons.length + t(' lessen');
const people = (n: number): string => n + (n === 1 ? t(' deelnemer') : t(' deelnemers'));
/** Een route opent in de maat van de groep. */
const routeLink = (r: GroupRoute): string => '<p class="note">' + t('De groep volgt de route ') + '<b>' + wd(routeOf(r.key)!.title) + '</b>' + t(' in de maat ') + MAAT_NAMES[r.maat] + '.</p><div class="row"><a class="btn primary" href="#route-' + r.key + '" data-maat="' + r.maat + '">' + icon('play') + t('Open de route') + '</a></div>';

/** Alle lessen die je in een groep kunt zetten, per pad. */
const catalog = () => PATHS.map((p) => ({ path: p, items: pathItems(C, p) })).filter((x) => x.items.length);
const lessonInfo = (slug: string) => { for (const { items } of catalog()) { const i = items.find((x) => x.slug === slug); if (i) return i; } return undefined; };
const lessonList = (slugs: string[], withStatus: boolean): string => '<ol class="path">' + slugs.map((slug, n) => {
  const i = lessonInfo(slug);
  if (!i) return '';
  return '<li><a href="' + i.href + '" class="' + (store.done[slug] ? 'done' : '') + '"><span class="n">' + (store.done[slug] ? '✓' : n + 1) + '</span><span><b>' + i.title + '</b><small>' + i.goal + '</small>' + (withStatus ? statusChip(slug) : '') + '</span></a></li>';
}).join('') + '</ol>';

export function renderGroups(h: string): void {
  wireShare(view);
  if (h === 'groep-nieuw') return renderNew();
  if (h.startsWith('groep-beheer-')) return renderOwn(h.slice(13));
  if (h.startsWith('groep-stand-')) return receiveStand(h.slice(12));
  if (h.startsWith('groep-')) return renderJoin(h.slice(6));
  const own = Object.entries(gs().groups ?? {}), joined = Object.entries(gs().joined ?? {});
  view.innerHTML = '<a class="back" href="#samen">' + t('← Samen maken') + '</a><section class="stack"><h1>' + t('Leren in een groep') + '</h1><p class="lead">' + t('Voor een club, thuis of op het werk. De begeleider kiest de lessen of een hele route, iedereen werkt op een eigen toestel, en deelnemers kunnen laten zien hoe ver ze zijn. Er is geen account en geen server: alles gaat via links.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Ik begeleid') + '</h2>' + (own.length ? '<ul class="path">' + own.map(([id, g]) => '<li><a href="#groep-beheer-' + id + '"><span class="n">' + icon('list') + '</span><span><b>' + esc(g.name) + '</b><small>' + sizeLine(defOf(id, g)) + ' · ' + people(Object.keys(g.members).length) + '</small></span></a></li>').join('') + '</ul>' : '<p class="note">' + t('Je begeleidt nog geen groep.') + '</p>') +
    '<div class="row"><a class="btn primary" href="#groep-nieuw">' + icon('plus') + t('Maak een groep') + '</a></div></section>' +
    '<section class="card stack"><h2>' + t('Ik doe mee') + '</h2>' + (joined.length ? '<ul class="path">' + joined.map(([id, j]) => '<li><a href="#groep-' + encodeGroup(defOf(id, j)) + '"><span class="n">' + icon('play') + '</span><span><b>' + esc(j.name) + '</b><small>' + (j.nick ? t('Meedoen als ') + esc(j.nick) : t('Zonder naam')) + '</small></span></a></li>').join('') + '</ul>' : '<p class="note">' + t('Kreeg je een groepslink of QR-code van je begeleider? Open hem op dit toestel, dan staat de groep hier.') + '</p>') + '</section>';
}

function renderNew(): void {
  view.innerHTML = '<a class="back" href="#groep">' + t('← Groepen') + '</a><section class="stack"><h1>' + t('Maak een groep') + '</h1><p class="lead">' + t('Geef de groep een naam en kies een route of losse lessen. Daarna krijg je een link en QR-code om te delen.') + '</p></section>' +
    '<form class="card stack g-form" id="gnew"><label class="field"><span>' + t('Naam van de groep') + '</span><input name="name" maxlength="40" required placeholder="' + t('Bijvoorbeeld: Codeclub woensdag') + '"></label>' +
    '<label class="field"><span>' + t('Wat gaat de groep doen?') + '</span><select name="route"><option value="">' + t('Losse lessen') + '</option>' +
      LEER_ROUTES.map((r) => '<option value="' + r.key + '">' + t('Route: ') + wd(r.title) + '</option>').join('') + '</select></label>' +
    '<label class="field" id="gmaat" hidden><span>' + t('Hoeveel van de route?') + '</span><select name="maat">' + MATEN.map((m) => '<option value="' + m + '">' + MAAT_NAMES[m] + '</option>').join('') + '</select></label>' +
    '<div class="stack" id="glessons">' + catalog().map(({ path, items }) => '<details class="fold"><summary><b>' + path.title + '</b> <small class="note">(' + items.length + ')</small></summary><label class="check"><input type="checkbox" data-all="' + path.key + '"> ' + t('Het hele pad') + '</label>' +
      items.map((i) => '<label class="check"><input type="checkbox" name="l" value="' + i.slug + '" data-path="' + path.key + '"> ' + i.title + '</label>').join('') + '</details>').join('') + '</div>' +
    '<p class="say" id="gmsg" aria-live="polite"></p><div class="row"><button class="btn primary" type="submit">' + icon('check') + t('Maak de groep') + '</button></div></form>';
  const form = $<HTMLFormElement>('#gnew');
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;
  form.onchange = (e) => {
    const el = e.target as HTMLInputElement;
    if (el.dataset.all) form.querySelectorAll<HTMLInputElement>('[data-path="' + el.dataset.all + '"]').forEach((x) => { x.checked = el.checked; });
    if (el.name === 'route') { $('#gmaat').hidden = !el.value; $('#glessons').hidden = !!el.value; }
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const name = cleanName(field('name').value, 40), r = routeOf(field('route').value);
    const lessons = r ? [] : [...form.querySelectorAll<HTMLInputElement>('input[name="l"]:checked')].map((x) => x.value);
    if (!name || (!r && !lessons.length)) { $('#gmsg').textContent = t('Geef de groep een naam en kies een route of minstens één les.'); return; }
    const id = newGroupId();
    const def = r ? routeGroup(id, name, r, field('maat').value as Maat) : { id, name, lessons };
    (gs().groups ??= {})[id] = { name, lessons: def.lessons, made: today(), ...(def.route ? { route: def.route } : {}), members: {} };
    save(); location.hash = 'groep-beheer-' + id;
  };
}

/** Het overzicht van een routegroep: aantallen per hoofdstuk, en per deelnemer alleen hoofdstukken en of de route af is. */
function routeOverview(def: GroupDef, members: [string, Member][]): string {
  const r = routeOf(def.route!.key)!, ov = teamOverview(def, members.map(([, m]) => m));
  const title = (id: string) => { const ch = r.chapters.find((c) => c.id === id); return ch ? wd(ch.title) : id; };
  return '<div class="g-scroll"><table class="g-table g-route"><thead><tr><th>' + t('Hoofdstuk') + '</th><th>' + t('Af') + '</th></tr></thead><tbody>' +
    ov.chapters.map((c) => '<tr><th>' + title(c.id) + '</th><td>' + c.done + t(' van ') + ov.total + '</td></tr>').join('') +
    '<tr class="g-sum"><th>' + t('Hele route') + '</th><td>' + ov.finished + t(' van ') + ov.total + '</td></tr></tbody></table></div>' +
    '<h3>' + t('Deelnemers') + '</h3><div class="g-scroll"><table class="g-table g-route"><thead><tr><th>' + t('Naam') + '</th><th>' + t('Hoofdstukken af') + '</th><th>' + t('Route af') + '</th><th>' + t('Bijgewerkt') + '</th><th></th></tr></thead><tbody>' +
    members.map(([key, m]) => { const who = m.nick ? esc(m.nick) : t('Zonder naam'); return '<tr><th>' + who + '</th><td>' + (m.chapters?.length ?? 0) + '/' + ov.chapters.length + '</td><td>' + (m.finished ? '<span class="g-done">✓</span>' : '·') + '</td><td>' + m.at + '</td><td><button type="button" class="btn small" data-drop="' + esc(key) + '" aria-label="' + t('Haal weg: ') + who + '">' + icon('trash') + '</button></td></tr>'; }).join('') +
    '</tbody></table></div><p class="note">' + t('Je ziet alleen welke hoofdstukken af zijn en of de route af is. Antwoorden en scores gaan nooit mee.') + '</p>';
}

function renderOwn(id: string): void {
  const g = gs().groups?.[id];
  if (!g) { location.replace('#groep'); return; }
  const def = defOf(id, g), invite = linkTo('groep-' + encodeGroup(def));
  const members = Object.entries(g.members).sort((a, b) => (def.route ? (a[1].nick || '\uffff').localeCompare(b[1].nick || '\uffff') : a[0].localeCompare(b[0])));
  const cell = (c: string) => c === '2' ? '<td class="g-built" title="' + t('Echt gebouwd') + '">★</td>' : c === '1' ? '<td class="g-done" title="' + t('Klaar') + '">✓</td>' : '<td class="g-none">·</td>';
  const lessonTable = () => '<div class="g-scroll"><table class="g-table"><thead><tr><th>' + t('Bijnaam') + '</th>' + g.lessons.map((s, i) => '<th title="' + esc(lessonInfo(s)?.title ?? s) + '">' + (i + 1) + '</th>').join('') + '<th>' + t('Klaar') + '</th><th>' + t('Bijgewerkt') + '</th><th></th></tr></thead><tbody>' +
    members.map(([nick, m]) => '<tr><th>' + esc(nick) + '</th>' + m.marks.split('').map(cell).join('') + '<td>' + standDone(m.marks) + '/' + g.lessons.length + '</td><td>' + m.at + '</td><td><button type="button" class="btn small" data-drop="' + esc(nick) + '" aria-label="' + t('Haal weg: ') + esc(nick) + '">' + icon('trash') + '</button></td></tr>').join('') + '</tbody></table></div><p class="note">' + t('✓ klaar · ★ echt gebouwd · een getal bovenaan is de les met dat nummer hieronder.') + '</p>';
  view.innerHTML = '<a class="back" href="#groep">' + t('← Groepen') + '</a><section class="stack"><h1>' + esc(g.name) + '</h1><p class="lead">' + sizeLine(def) + ' · ' + people(members.length) + '</p></section>' +
    '<section class="stack"><h2>' + t('Nodig deelnemers uit') + '</h2><p class="note">' + (def.route ? t('Laat de QR-code zien of stuur de link. Deelnemers kiezen zelf of hun naam erbij staat.') : t('Laat de QR-code zien of stuur de link. Deelnemers kiezen zelf een bijnaam.')) + '</p>' + sharePanel(invite, g.name) + '</section>' +
    '<section class="card stack"><h2>' + t('Hoe ver is iedereen?') + '</h2>' +
    (members.length ? (def.route ? routeOverview(def, members) : lessonTable())
      : '<p class="note">' + t('Nog geen standen binnen. Deelnemers kiezen in de groep Laat zien hoe ver je bent en sturen jou de link of laten de QR-code zien. Open die op dit toestel.') + '</p>') + '</section>' +
    (def.route ? '<section class="stack"><h2>' + t('De route') + '</h2>' + routeLink(def.route) + '</section>' : '<section class="stack"><h2>' + t('De lessen') + '</h2>' + lessonList(g.lessons, false) + '</section>') +
    '<section class="card stack"><div class="row"><button type="button" class="btn" data-delete>' + icon('trash') + t('Verwijder de groep') + '</button></div><p class="say" id="gmsg" aria-live="polite"></p></section>';
  view.onclick = (e) => {
    if (openRoute(e)) return;
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.closest('.share-panel')) return;
    if (b.dataset.drop) { delete g.members[b.dataset.drop]; save(); renderOwn(id); }
    else if (b.dataset.delete !== undefined) {
      if (b.dataset.sure) { delete gs().groups![id]; save(); location.hash = 'groep'; }
      else { b.dataset.sure = '1'; $('#gmsg').textContent = t('Weet je het zeker? Druk nog een keer om de groep en alle standen te verwijderen.'); }
    }
  };
}

/** Een tik op Open de route zet de route in de maat van de groep. */
function openRoute(e: Event): boolean {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-maat]');
  if (!a) return false;
  setRouteMaat(a.getAttribute('href')!.slice(7), a.dataset.maat as Maat);
  return true;
}

function renderJoin(code: string): void {
  const g = decodeGroup(code);
  if (!g) { view.innerHTML = '<section class="card stack"><h1>' + t('Deze groepslink werkt niet') + '</h1><p>' + t('Misschien is de link niet helemaal gekopieerd. Vraag je begeleider om hem nog een keer te sturen.') + '</p><a class="btn" href="#groep">' + t('Naar groepen') + '</a></section>'; return; }
  const me = gs().joined?.[g.id];
  if (me) { me.lessons = g.lessons; me.name = g.name; if (g.route) me.route = g.route; save(); }
  const lead = g.route
    ? (me ? (me.nick ? t('Je doet mee als ') + '<b>' + esc(me.nick) + '</b>. ' : t('Je doet mee zonder naam. ')) + t('De groep volgt een route.') : t('Je bent uitgenodigd. Je kiest zelf of je naam erbij staat: je kunt ook zonder naam meedoen.'))
    : (me ? t('Je doet mee als ') + '<b>' + esc(me.nick) + '</b>. ' + t('Dit zijn de lessen van de groep.') : t('Je bent uitgenodigd. Kies een bijnaam om mee te doen: gebruik niet je echte naam.'));
  const nameField = g.route
    ? '<label class="field"><span>' + t('Naam of bijnaam (hoeft niet)') + '</span><input name="nick" maxlength="24" placeholder="' + t('Laat leeg voor zonder naam') + '"></label>'
    : '<label class="field"><span>' + t('Jouw bijnaam') + '</span><input name="nick" maxlength="24" required placeholder="' + t('Bijvoorbeeld: Robotfan') + '"></label>';
  const standNote = g.route
    ? t('Maak een link met je stand. Laat je begeleider de QR-code scannen of stuur de link. Alleen welke hoofdstukken af zijn gaan mee, en je naam als je dat kiest. Nooit antwoorden of scores.')
    : t('Maak een link met je stand. Laat je begeleider de QR-code scannen of stuur de link. Alleen je bijnaam en welke lessen klaar zijn gaan mee.');
  view.innerHTML = '<a class="back" href="#groep">' + t('← Groepen') + '</a><section class="stack"><p class="eyebrow">' + t('Groep') + '</p><h1>' + esc(g.name) + '</h1><p class="lead">' + lead + '</p></section>' +
    (me ? '' : '<form class="card stack g-form" id="gjoin">' + nameField + '<div class="row"><button class="btn primary" type="submit">' + icon('check') + t('Doe mee') + '</button></div></form>') +
    (g.route ? '<section class="stack"><h2>' + t('De route') + '</h2>' + routeLink(g.route) + '</section>' : '<section class="stack"><h2>' + t('De lessen') + '</h2>' + lessonList(g.lessons, true) + '</section>') +
    (me ? '<section class="card stack"><h2>' + t('Laat zien hoe ver je bent') + '</h2><p class="note">' + standNote + '</p>' +
      (g.route && me.nick ? '<label class="check"><input type="checkbox" id="gname" checked> ' + t('Zet mijn naam erbij') + '</label>' : '') +
      '<div class="row"><button type="button" class="btn primary" data-stand>' + icon('share') + t('Maak mijn stand') + '</button><button type="button" class="btn" data-leave>' + icon('x') + t('Verlaat de groep') + '</button></div><div id="gstand"></div></section>' : '');
  const form = view.querySelector<HTMLFormElement>('#gjoin');
  if (form) form.onsubmit = (e) => {
    e.preventDefault();
    const nick = cleanName((form.elements.namedItem('nick') as HTMLInputElement).value);
    if (!nick && !g.route) return;
    (gs().joined ??= {})[g.id] = { name: g.name, lessons: g.lessons, nick, ...(g.route ? { route: g.route, who: newGroupId() } : {}) };
    save(); renderJoin(code);
  };
  view.onclick = (e) => {
    if (openRoute(e)) return;
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || !me || b.closest('.share-panel')) return;
    if (b.dataset.stand !== undefined) {
      const named = !g.route || !!view.querySelector<HTMLInputElement>('#gname')?.checked;
      $('#gstand').innerHTML = sharePanel(linkTo('groep-stand-' + encodeStand(standFor(g, named ? me.nick : '', store, today(), me.who ??= newGroupId()))), g.name);
      save();
    } else if (b.dataset.leave !== undefined) { delete gs().joined![g.id]; save(); location.hash = 'groep'; }
  };
}

function receiveStand(code: string): void {
  const s = decodeStand(code), g = s ? gs().groups?.[s.group] : undefined;
  const fits = !!s && !!g && (g.route ? !!s.chapters && !!s.who : !s.chapters && s.marks.length === g.lessons.length);
  if (!fits) {
    view.innerHTML = '<section class="card stack"><h1>' + t('Deze stand past hier niet') + '</h1><p>' + t('Een stand open je op het toestel van de begeleider die de groep maakte. Klopt dat, vraag dan om een nieuwe stand: misschien zijn de lessen van de groep veranderd.') + '</p><a class="btn" href="#groep">' + t('Naar groepen') + '</a></section>';
    return;
  }
  if (g!.route) g!.members[s!.who!] = { marks: '', at: s!.at, nick: s!.nick, chapters: s!.chapters, finished: s!.finished };
  else g!.members[s!.nick] = { marks: s!.marks, at: s!.at };
  save();
  location.replace('#groep-beheer-' + s!.group);
}
