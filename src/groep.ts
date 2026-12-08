/**
 * Leren in een groep, zonder server (#groep). Een begeleider maakt een groepslink met lessen; deelnemers doen mee
 * met een bijnaam en sturen hun stand terug als link of QR-code. De begeleider ziet alles in één overzicht.
 */
import { cleanName, decodeGroup, decodeStand, encodeGroup, encodeStand, newGroupId, standDone, standFor, type GroupDef } from './groep-core';
import { icon } from './icons';
import { t } from './i18n';
import { statusChip } from './pages';
import { PATHS, pathItems } from './paths';
import { linkTo, sharePanel, wireShare } from './share';
import { $, C, save, store, view } from './shared';

interface OwnGroup { name: string; lessons: string[]; made: string; members: Record<string, { marks: string; at: string }> }
interface Joined { name: string; lessons: string[]; nick: string }
type GroupStore = { groups?: Record<string, OwnGroup>; joined?: Record<string, Joined> };
const gs = (): GroupStore => store as unknown as GroupStore;
const today = (): string => new Date().toISOString().slice(0, 10);
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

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
  view.innerHTML = '<a class="back" href="#samen">' + t('← Samen maken') + '</a><section class="stack"><h1>' + t('Leren in een groep') + '</h1><p class="lead">' + t('Voor een klas, een club of thuis met een paar kinderen. De begeleider kiest de lessen, iedereen werkt op een eigen toestel, en deelnemers kunnen laten zien hoe ver ze zijn. Er is geen account en geen server: alles gaat via links.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Ik begeleid') + '</h2>' + (own.length ? '<ul class="path">' + own.map(([id, g]) => '<li><a href="#groep-beheer-' + id + '"><span class="n">' + icon('list') + '</span><span><b>' + esc(g.name) + '</b><small>' + g.lessons.length + t(' lessen · ') + Object.keys(g.members).length + (Object.keys(g.members).length === 1 ? t(' deelnemer') : t(' deelnemers')) + '</small></span></a></li>').join('') + '</ul>' : '<p class="note">' + t('Je begeleidt nog geen groep.') + '</p>') +
    '<div class="row"><a class="btn primary" href="#groep-nieuw">' + icon('plus') + t('Maak een groep') + '</a></div></section>' +
    '<section class="card stack"><h2>' + t('Ik doe mee') + '</h2>' + (joined.length ? '<ul class="path">' + joined.map(([id, j]) => '<li><a href="#groep-' + encodeGroup({ id, name: j.name, lessons: j.lessons }) + '"><span class="n">' + icon('play') + '</span><span><b>' + esc(j.name) + '</b><small>' + t('Als ') + esc(j.nick) + '</small></span></a></li>').join('') + '</ul>' : '<p class="note">' + t('Kreeg je een groepslink of QR-code van je begeleider? Open hem op dit toestel, dan staat de groep hier.') + '</p>') + '</section>';
}

function renderNew(): void {
  view.innerHTML = '<a class="back" href="#groep">' + t('← Groepen') + '</a><section class="stack"><h1>' + t('Maak een groep') + '</h1><p class="lead">' + t('Geef de groep een naam en kies de lessen. Daarna krijg je een link en QR-code om te delen.') + '</p></section>' +
    '<form class="card stack" id="gnew"><label class="field"><span>' + t('Naam van de groep') + '</span><input name="name" maxlength="40" required placeholder="' + t('Bijvoorbeeld: Codeclub woensdag') + '"></label>' +
    catalog().map(({ path, items }) => '<details class="fold"><summary><b>' + path.title + '</b> <small class="note">(' + items.length + ')</small></summary><label class="check"><input type="checkbox" data-all="' + path.key + '"> ' + t('Het hele pad') + '</label>' +
      items.map((i) => '<label class="check"><input type="checkbox" name="l" value="' + i.slug + '" data-path="' + path.key + '"> ' + i.title + '</label>').join('') + '</details>').join('') +
    '<p class="say" id="gmsg" aria-live="polite"></p><div class="row"><button class="btn primary" type="submit">' + icon('check') + t('Maak de groep') + '</button></div></form>';
  const form = $<HTMLFormElement>('#gnew');
  form.onchange = (e) => {
    const el = e.target as HTMLInputElement;
    if (el.dataset.all) form.querySelectorAll<HTMLInputElement>('[data-path="' + el.dataset.all + '"]').forEach((x) => { x.checked = el.checked; });
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const name = cleanName((form.elements.namedItem('name') as HTMLInputElement).value, 40);
    const lessons = [...form.querySelectorAll<HTMLInputElement>('input[name="l"]:checked')].map((x) => x.value);
    if (!name || !lessons.length) { $('#gmsg').textContent = t('Geef de groep een naam en kies minstens één les.'); return; }
    const id = newGroupId();
    (gs().groups ??= {})[id] = { name, lessons, made: today(), members: {} };
    save(); location.hash = 'groep-beheer-' + id;
  };
}

function renderOwn(id: string): void {
  const g = gs().groups?.[id];
  if (!g) { location.replace('#groep'); return; }
  const invite = linkTo('groep-' + encodeGroup({ id, name: g.name, lessons: g.lessons }));
  const members = Object.entries(g.members).sort((a, b) => a[0].localeCompare(b[0]));
  const cell = (c: string) => c === '2' ? '<td class="g-built" title="' + t('Echt gebouwd') + '">★</td>' : c === '1' ? '<td class="g-done" title="' + t('Klaar') + '">✓</td>' : '<td class="g-none">·</td>';
  view.innerHTML = '<a class="back" href="#groep">' + t('← Groepen') + '</a><section class="stack"><h1>' + esc(g.name) + '</h1><p class="lead">' + g.lessons.length + t(' lessen · ') + members.length + (members.length === 1 ? t(' deelnemer') : t(' deelnemers')) + '</p></section>' +
    '<section class="stack"><h2>' + t('Nodig deelnemers uit') + '</h2><p class="note">' + t('Laat de QR-code zien of stuur de link. Deelnemers kiezen zelf een bijnaam.') + '</p>' + sharePanel(invite, g.name) + '</section>' +
    '<section class="card stack"><h2>' + t('Hoe ver is iedereen?') + '</h2>' +
    (members.length ? '<div class="g-scroll"><table class="g-table"><thead><tr><th>' + t('Bijnaam') + '</th>' + g.lessons.map((s, i) => '<th title="' + esc(lessonInfo(s)?.title ?? s) + '">' + (i + 1) + '</th>').join('') + '<th>' + t('Klaar') + '</th><th>' + t('Bijgewerkt') + '</th><th></th></tr></thead><tbody>' +
      members.map(([nick, m]) => '<tr><th>' + esc(nick) + '</th>' + m.marks.split('').map(cell).join('') + '<td>' + standDone(m.marks) + '/' + g.lessons.length + '</td><td>' + m.at + '</td><td><button type="button" class="btn small" data-drop="' + esc(nick) + '" aria-label="' + t('Haal weg: ') + esc(nick) + '">' + icon('trash') + '</button></td></tr>').join('') + '</tbody></table></div><p class="note">' + t('✓ klaar · ★ echt gebouwd · een getal bovenaan is de les met dat nummer hieronder.') + '</p>'
      : '<p class="note">' + t('Nog geen standen binnen. Deelnemers kiezen in de groep Laat zien hoe ver je bent en sturen jou de link of laten de QR-code zien. Open die op dit toestel.') + '</p>') + '</section>' +
    '<section class="stack"><h2>' + t('De lessen') + '</h2>' + lessonList(g.lessons, false) + '</section>' +
    '<section class="card stack"><div class="row"><button type="button" class="btn" data-delete>' + icon('trash') + t('Verwijder de groep') + '</button></div><p class="say" id="gmsg" aria-live="polite"></p></section>';
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.closest('.share-panel')) return;
    if (b.dataset.drop) { delete g.members[b.dataset.drop]; save(); renderOwn(id); }
    else if (b.dataset.delete !== undefined) {
      if (b.dataset.sure) { delete gs().groups![id]; save(); location.hash = 'groep'; }
      else { b.dataset.sure = '1'; $('#gmsg').textContent = t('Weet je het zeker? Druk nog een keer om de groep en alle standen te verwijderen.'); }
    }
  };
}

function renderJoin(code: string): void {
  const g = decodeGroup(code);
  if (!g) { view.innerHTML = '<section class="card stack"><h1>' + t('Deze groepslink werkt niet') + '</h1><p>' + t('Misschien is de link niet helemaal gekopieerd. Vraag je begeleider om hem nog een keer te sturen.') + '</p><a class="btn" href="#groep">' + t('Naar groepen') + '</a></section>'; return; }
  const me = gs().joined?.[g.id];
  if (me) { me.lessons = g.lessons; me.name = g.name; save(); }
  view.innerHTML = '<a class="back" href="#groep">' + t('← Groepen') + '</a><section class="stack"><p class="eyebrow">' + t('Groep') + '</p><h1>' + esc(g.name) + '</h1>' +
    (me ? '<p class="lead">' + t('Je doet mee als ') + '<b>' + esc(me.nick) + '</b>. ' + t('Dit zijn de lessen van de groep.') + '</p>' : '<p class="lead">' + t('Je bent uitgenodigd. Kies een bijnaam om mee te doen: gebruik niet je echte naam.') + '</p>') + '</section>' +
    (me ? '' : '<form class="card stack" id="gjoin"><label class="field"><span>' + t('Jouw bijnaam') + '</span><input name="nick" maxlength="24" required placeholder="' + t('Bijvoorbeeld: Robotfan') + '"></label><div class="row"><button class="btn primary" type="submit">' + icon('check') + t('Doe mee') + '</button></div></form>') +
    '<section class="stack"><h2>' + t('De lessen') + '</h2>' + lessonList(g.lessons, true) + '</section>' +
    (me ? '<section class="card stack"><h2>' + t('Laat zien hoe ver je bent') + '</h2><p class="note">' + t('Maak een link met je stand. Laat je begeleider de QR-code scannen of stuur de link. Alleen je bijnaam en welke lessen klaar zijn gaan mee.') + '</p><div class="row"><button type="button" class="btn primary" data-stand>' + icon('share') + t('Maak mijn stand') + '</button><button type="button" class="btn" data-leave>' + icon('x') + t('Verlaat de groep') + '</button></div><div id="gstand"></div></section>' : '');
  const form = view.querySelector<HTMLFormElement>('#gjoin');
  if (form) form.onsubmit = (e) => {
    e.preventDefault();
    const nick = cleanName((form.elements.namedItem('nick') as HTMLInputElement).value);
    if (!nick) return;
    (gs().joined ??= {})[g.id] = { name: g.name, lessons: g.lessons, nick };
    save(); renderJoin(code);
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || !me || b.closest('.share-panel')) return;
    if (b.dataset.stand !== undefined) $('#gstand').innerHTML = sharePanel(linkTo('groep-stand-' + encodeStand(standFor(g, me.nick, store, today()))), g.name);
    else if (b.dataset.leave !== undefined) { delete gs().joined![g.id]; save(); location.hash = 'groep'; }
  };
}

function receiveStand(code: string): void {
  const s = decodeStand(code), g = s ? gs().groups?.[s.group] : undefined;
  if (!s || !g || s.marks.length !== g.lessons.length) {
    view.innerHTML = '<section class="card stack"><h1>' + t('Deze stand past hier niet') + '</h1><p>' + t('Een stand open je op het toestel van de begeleider die de groep maakte. Klopt dat, vraag dan om een nieuwe stand: misschien zijn de lessen van de groep veranderd.') + '</p><a class="btn" href="#groep">' + t('Naar groepen') + '</a></section>';
    return;
  }
  g.members[s.nick] = { marks: s.marks, at: s.at }; save();
  location.replace('#groep-beheer-' + s.group);
}
