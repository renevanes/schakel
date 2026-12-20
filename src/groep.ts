/**
 * Leren in een groep, zonder server (#groep). Iemand maakt een groepslink met lessen of een hele route en deelt hem;
 * iedereen leert op een eigen toestel. Hoe ver iemand is blijft op dat toestel: er is geen overzicht van anderen
 * (plan Schakel 1.0 fase 2, keuze Rene 20 dec 2026: geen functies voor leraren of managers). Oude standlinks sturen door.
 */
import { cleanName, decodeGroup, encodeGroup, newGroupId, routeGroup, type GroupDef, type GroupRoute } from './groep-core';
import { LEER_ROUTES, MATEN, routeOf, type Maat } from './content/leerroutes';
import { icon } from './icons';
import { lang, t } from './i18n';
import { statusChip } from './pages';
import { MAAT_NAMES, PATHS, pathItems, setRouteMaat } from './paths';
import { linkTo, sharePanel, wireShare } from './share';
import { $, C, save, store, view } from './shared';

/* Groepen van vóór 20 dec 2026 hebben nog members, nick en who; die worden niet meer gebruikt. */
interface OwnGroup { name: string; lessons: string[]; made: string; route?: GroupRoute }
interface Joined { name: string; lessons: string[]; route?: GroupRoute }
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
  /* Standen terugsturen kan niet meer: hoe ver je bent blijft op je eigen toestel. */
  if (h.startsWith('groep-stand-')) { location.replace('#groep'); return; }
  if (h.startsWith('groep-')) return renderJoin(h.slice(6));
  const own = Object.entries(gs().groups ?? {}), joined = Object.entries(gs().joined ?? {});
  view.innerHTML = '<a class="back" href="#samen">' + t('← Samen maken') + '</a><section class="stack"><h1>' + t('Leren in een groep') + '</h1><p class="lead">' + t('Voor een club, thuis of op het werk. Kies lessen of een hele route en deel de link. Iedereen leert op een eigen toestel, en hoe ver je bent blijft op je eigen toestel. Er is geen account en geen server.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Jouw groepslinks') + '</h2>' + (own.length ? '<ul class="path">' + own.map(([id, g]) => '<li><a href="#groep-beheer-' + id + '"><span class="n">' + icon('list') + '</span><span><b>' + esc(g.name) + '</b><small>' + sizeLine(defOf(id, g)) + '</small></span></a></li>').join('') + '</ul>' : '<p class="note">' + t('Je hebt nog geen groepslink gemaakt.') + '</p>') +
    '<div class="row"><a class="btn primary" href="#groep-nieuw">' + icon('plus') + t('Maak een groep') + '</a></div></section>' +
    '<section class="card stack"><h2>' + t('Ik doe mee') + '</h2>' + (joined.length ? '<ul class="path">' + joined.map(([id, j]) => '<li><a href="#groep-' + encodeGroup(defOf(id, j)) + '"><span class="n">' + icon('play') + '</span><span><b>' + esc(j.name) + '</b><small>' + sizeLine(defOf(id, j)) + '</small></span></a></li>').join('') + '</ul>' : '<p class="note">' + t('Kreeg je een groepslink of QR-code? Open hem op dit toestel, dan staat de groep hier.') + '</p>') + '</section>';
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
    (gs().groups ??= {})[id] = { name, lessons: def.lessons, made: today(), ...(def.route ? { route: def.route } : {}) };
    save(); location.hash = 'groep-beheer-' + id;
  };
}

function renderOwn(id: string): void {
  const g = gs().groups?.[id];
  if (!g) { location.replace('#groep'); return; }
  const def = defOf(id, g), invite = linkTo('groep-' + encodeGroup(def));
  view.innerHTML = '<a class="back" href="#groep">' + t('← Groepen') + '</a><section class="stack"><h1>' + esc(g.name) + '</h1><p class="lead">' + sizeLine(def) + '</p></section>' +
    '<section class="stack"><h2>' + t('Deel de groepslink') + '</h2><p class="note">' + t('Laat de QR-code zien of stuur de link. Wie hem opent, ziet dezelfde lessen. Hoe ver iemand is, blijft op het eigen toestel.') + '</p>' + sharePanel(invite, g.name) + '</section>' +
    (def.route ? '<section class="stack"><h2>' + t('De route') + '</h2>' + routeLink(def.route) + '</section>' : '<section class="stack"><h2>' + t('De lessen') + '</h2>' + lessonList(g.lessons, true) + '</section>') +
    '<section class="card stack"><div class="row"><button type="button" class="btn" data-delete>' + icon('trash') + t('Verwijder de groep') + '</button></div><p class="say" id="gmsg" aria-live="polite"></p></section>';
  view.onclick = (e) => {
    if (openRoute(e)) return;
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.closest('.share-panel')) return;
    if (b.dataset.delete !== undefined) {
      if (b.dataset.sure) { delete gs().groups![id]; save(); location.hash = 'groep'; }
      else { b.dataset.sure = '1'; $('#gmsg').textContent = t('Weet je het zeker? Druk nog een keer om de groep te verwijderen.'); }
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
  if (!g) { view.innerHTML = '<section class="card stack"><h1>' + t('Deze groepslink werkt niet') + '</h1><p>' + t('Misschien is de link niet helemaal gekopieerd. Vraag of iemand hem nog een keer stuurt.') + '</p><a class="btn" href="#groep">' + t('Naar groepen') + '</a></section>'; return; }
  const me = gs().joined?.[g.id];
  if (me) { me.lessons = g.lessons; me.name = g.name; if (g.route) me.route = g.route; save(); }
  view.innerHTML = '<a class="back" href="#groep">' + t('← Groepen') + '</a><section class="stack"><p class="eyebrow">' + t('Groep') + '</p><h1>' + esc(g.name) + '</h1><p class="lead">' +
    (me ? t('Je doet mee. Hoe ver je bent, blijft op dit toestel.') : t('Je bent uitgenodigd. Doe mee, dan staat de groep bij Groepen. Hoe ver je bent, blijft op dit toestel.')) + '</p>' +
    '<div class="row">' + (me ? '<button type="button" class="btn" data-leave>' + icon('x') + t('Verlaat de groep') + '</button>' : '<button type="button" class="btn primary" data-join>' + icon('check') + t('Doe mee') + '</button>') + '</div></section>' +
    (g.route ? '<section class="stack"><h2>' + t('De route') + '</h2>' + routeLink(g.route) + '</section>' : '<section class="stack"><h2>' + t('De lessen') + '</h2>' + lessonList(g.lessons, true) + '</section>');
  view.onclick = (e) => {
    if (openRoute(e)) return;
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.join !== undefined) { (gs().joined ??= {})[g.id] = { name: g.name, lessons: g.lessons, ...(g.route ? { route: g.route } : {}) }; save(); renderJoin(code); }
    else if (b.dataset.leave !== undefined && me) { delete gs().joined![g.id]; save(); location.hash = 'groep'; }
  };
}
