import { REPLACED_LESSONS, moveProgress, profileStorageKey, withoutProfileData, type ResetSection } from './progress-core.ts';
import { loadLes } from './les-laden.ts';
import { VERPLAATST } from './content/verplaatst.ts';
import { scoped } from './profiles.ts';
import { emptyLog, mergeLog, type BuilderLog } from './reward-core.ts';
import type { PracticeLog } from './practice-core.ts';
import type { AttemptBook } from './question-core.ts';
/** Wat alle schermen delen: de inhoud, de opgeslagen voortgang en kleine hulpjes voor opmaak. */
import changelog from '../changelog.json' with { type: 'json' };
import { nl } from './content/nl.ts';
import { thumb } from './art.ts';
import { caseOk, termMatcher } from './begrippen-core.ts';
import { chipNote } from './content/chips.ts';
import type { Lesson } from './content/types.ts';
import { decode, encode } from './transfer.ts';
import { lang, t } from './i18n.ts';
import type { Program } from './code-core.ts';
import { loadBouw } from './bouw-laden.ts';
import { applyLevel, chooseLevel, lessonLevel, levelOf, type Level } from './levels.ts';
import { niveausNl } from './content/niveaus.ts';
import { pack } from './lang-pack.ts';
import { beeldVan, zetBeeld } from './beeld.ts';

export const C = lang === 'en' && pack.en ? pack.en : nl;
export const LOG: { version: string; date: string; changes: string[] }[] = changelog;
export const VERSION = LOG[0].version;

export interface TestLog { steps: boolean[]; result?: 'ok' | 'nok'; note?: string }
/** done en order gebruiken de vaste naam (slug) van een les, zodat voortgang blijft kloppen als de volgorde verandert. */
/** Waar je in een les was: de fase, de theoriekaart en de bouwstap, en hoeveel stapjes je van het totaal had. */
export interface LessonAt { p: string; th: number; step: number; n: number; of: number }
export interface Store { questionAttempts?: AttemptBook; builder?: BuilderLog; practice?: PracticeLog; kit?: boolean; shopMode?: 'advies' | 'goedkoop' | 'weinig'; orderTouched?: boolean; extra?: Record<string, number>; orders?: Record<string, { status: 'besteld' | 'binnen'; at: string }>; seen?: Record<string, number>; done: Record<string, boolean>; have: Record<string, boolean>; test: Record<string, TestLog>; order: string[]; theory?: Record<string, number>; course?: Record<string, boolean>; pace?: 'rustig' | 'snel'; level?: Level; levels?: Record<string, Level>; games?: Record<string, number>; started?: Record<string, number>; at?: Record<string, LessonAt>; viewed?: Record<string, string[]>; looked?: Record<string, number>; code?: Record<string, Program>; robotWorld?: string; aiProject?: string; /** Eigen fietsritten voor Maak zelf een model, zie ai-fiets-core.ts. */ aiRitten?: string; /** Eigen modellen uit het Modellenlab: nummer en ingepakt model, zie modellenlab-core.ts. */ lab?: Record<string, string>; tour?: Record<string, number> }

const KEY = 'schakel.v4';
export const store: Store = { done: {}, have: {}, test: {}, order: [] };
export function loadProfile(): void {
  Object.keys(store).forEach(key => delete store[key as keyof Store]);
  Object.assign(store, { done: {}, have: {}, test: {}, order: [] });
  try {
  const now = localStorage.getItem(scoped(KEY)), old = scoped(KEY) === KEY && localStorage.getItem('schakel.v3');
  if (now) Object.assign(store, JSON.parse(now));
  else if (old) {
    /* Versie 0.1 bewaarde voortgang op lesnummer. Sindsdien staan er twee lessen voor. */
    const v3 = JSON.parse(old) as { done?: Record<string, boolean>; have?: Record<string, boolean> };
    for (const [n, v] of Object.entries(v3.done ?? {})) { const l = C.lessons.find((lesson) => lesson.id === +n + 2); if (v && l) store.done[l.slug] = true; }
    Object.assign(store.have, v3.have ?? {});
  }
} catch { /* zonder opslag werkt alles ook */ }
  moveProgress(store, { ...VERPLAATST, ...REPLACED_LESSONS });
  setLevel(levelOf(store.level), false);
}
/** Kies hoe de uitleg klinkt in alle lessen. Keuzes die je in losse lessen maakte vervallen. De lesteksten wisselen meteen mee. */
export function setLevel(level: Level, keep = true): void {
  if (keep) { store.level = level; delete store.levels; save(); }
  zetBeeld(beeldVan(store.level));
  applyLevel(C, lang === 'en' && pack.niveausEn ? pack.niveausEn : niveausNl, (slug) => lessonLevel(store, slug));
}
/** Kies hoe de uitleg klinkt in één les (of programmeerles). Die les onthoudt het, en een nieuwe les begint ermee. */
export function setLessonLevel(key: string, level: Level): void {
  chooseLevel(store, key, level); save();
  zetBeeld(beeldVan(level));
  applyLevel(C, lang === 'en' && pack.niveausEn ? pack.niveausEn : niveausNl, (slug) => lessonLevel(store, slug));
}
/**
 * Laadt de bouwlessen (laden per pad) en zet daarna de gekozen niveaus in hun teksten.
 * Alles wat de lessen zelf nodig heeft (stappen, uitleg, schakeling) wacht hierop.
 */
let bouwLessen: Promise<void> | undefined;
export const loadBouwLessen = (): Promise<void> => (bouwLessen ??= Promise.all([loadBouw(), loadLes()]).then(() => undefined).then(() => applyLevel(C, lang === 'en' && pack.niveausEn ? pack.niveausEn : niveausNl, (slug) => lessonLevel(store, slug))));
/** Het niveau van een les of programmeerles. */
export const levelFor = (key: string): Level => lessonLevel(store, key);
/** Buiten een les tekent Schakel in de stijl van het laatst gekozen niveau; nog niets gekozen is Helder (beeld.ts). */
export const algemeenBeeld = (): void => zetBeeld(beeldVan(store.level));
/** In een les tekent Schakel in de stijl van het niveau van die les, ook als je daar eerder iets anders koos. */
export const lesBeeld = (key: string): void => { if (store.level || store.levels?.[key]) zetBeeld(beeldVan(lessonLevel(store, key))); };
loadProfile();
/** Wie wil weten dat de voortgang veranderd is, zoals de synchronisatie met een Schakel-account. */
export const afterSave: (() => void)[] = [];
export const save = (notify = true): void => { try { localStorage.setItem(scoped(KEY), JSON.stringify(store)); } catch { /* idem */ } if (notify) afterSave.forEach((f) => f()); };

/** Schrijf eerst de reset weg; bij geblokkeerde browseropslag blijft de voortgang intact. */
export function resetLocalProfileData(sections: ReadonlySet<ResetSection>): boolean {
  const clean = withoutProfileData(store, sections);
  const suffix = scoped('');
  try {
    localStorage.setItem(scoped(KEY), JSON.stringify(clean));
    for (const key of Object.keys(localStorage)) if (profileStorageKey(key, suffix, sections)) localStorage.removeItem(key);
  } catch { return false; }
  for (const key of Object.keys(store) as (keyof Store)[]) if (!(key in clean)) delete store[key];
  Object.assign(store, clean);
  if (sections.has('settings')) setLevel(levelOf(store.level), false);
  return true;
}

export const $ = <E extends HTMLElement>(sel: string, el: ParentNode = document): E => el.querySelector<E>(sel)!;
export const view = $('#view');
export const euro = (n: number): string => (lang === 'en' ? '€' + n.toFixed(2) : '€\u00a0' + n.toFixed(2).replace('.', ','));
export const lessonById = (id: number): Lesson | undefined => C.lessons.find((l) => l.id === id);
export const doneCount = (): number => C.lessons.filter((l) => store.done[l.slug]).length;
export const nextLesson = (): Lesson => C.lessons.find((l) => !store.done[l.slug]) ?? C.lessons[0];
export const LED_CSS: Record<string, string> = { red: '#e23b3b', green: '#2fb457', yellow: '#e0b000' };

/** [[gewoon woord|begrip]] wordt een knop met de echte naam erachter: stroomrem (weerstand). */
export const rich = (text: string): string => text.replace(/\[\[([^|\]]+)\|([^|\]]+)(?:\|([^\]]+))?\]\]/g, (_, label: string, id: string, plural?: string) => {
  const real = plural ?? C.glossary[id]?.inline;
  return '<button class="word" type="button" data-term="' + id + '">' + label + (real && real.toLowerCase() !== label.toLowerCase() ? ' (' + real + ')' : '') + '</button>';
});

const ICONS: Record<string, string> = {
  story: '<path d="M20 10c-4-3-9-3-14-2v22c5-1 10-1 14 2 4-3 9-3 14-2V8c-5-1-10-1-14 2zM20 10v22"/>',
  box: '<path d="M6 13l14-7 14 7v15l-14 7-14-7zM6 13l14 7 14-7M20 20v15"/>',
  lamp: '<path d="M14 26h12M16 31h8M20 5a9 9 0 0 0-6 15.7c1.3 1.2 2 2.4 2 4.3h8c0-1.9.7-3.1 2-4.3A9 9 0 0 0 20 5z"/>',
  lock: '<rect x="9" y="18" width="22" height="16" rx="3"/><path d="M14 18v-5a6 6 0 0 1 12 0v5M20 24v4"/>',
  /* Een schild met een vinkje, voor Digitaal veilig werken. */
  shield: '<path d="M20 5l13 5v9c0 8-5.5 13.5-13 16-7.5-2.5-13-8-13-16v-9z"/><path d="M14 20l4.5 4.5L27 16"/>',
  calc: '<rect x="10" y="5" width="20" height="30" rx="3"/><path d="M14 11h12M15 19h2M23 19h2M15 25h2M23 25h2M15 30h2M23 30h2"/>',
  memory: '<rect x="8" y="12" width="24" height="16" rx="2"/><path d="M14 12V7M20 12V7M26 12V7M14 33v-5M20 33v-5M26 33v-5M15 20h10"/>',
  npn: '<circle cx="20" cy="20" r="14"/><path d="M16 12v16M16 20H4M16 16l9-6V4M16 24l9 6v6"/>',
  computer: '<rect x="6" y="8" width="28" height="19" rx="2"/><path d="M14 33h12M20 27v6M12 15l4 3-4 3M19 21h8"/>',
  /* Een klein programmeerbaar bordje: vijf bij vijf lichtjes, twee knoppen en aansluitingen onderaan. */
  board: '<rect x="5" y="9" width="30" height="22" rx="3"/><circle cx="10" cy="17" r="2"/><circle cx="30" cy="17" r="2"/><path d="M16 14h.01M20 14h.01M24 14h.01M16 18h.01M20 18h.01M24 18h.01M16 22h.01M20 22h.01M24 22h.01M9 31v3M15 31v3M20 31v3M25 31v3M31 31v3"/>',
  robot: '<rect x="8" y="12" width="24" height="15" rx="4"/><circle cx="12" cy="30" r="4"/><circle cx="28" cy="30" r="4"/><path d="M15 18h.01M25 18h.01M17 22h6M20 12V7M17 7h6"/>',
  /* Wifi: drie golven en een punt. */
  wifi: '<path d="M5 16a22 22 0 0 1 30 0M10 21a15 15 0 0 1 20 0M15 26a8 8 0 0 1 10 0"/><circle cx="20" cy="31" r="2"/>',
  /* Een Raspberry Pi Pico: een lang plankje met pootjes aan twee kanten en de USB-aansluiting links. */
  pico: '<rect x="7" y="11" width="28" height="18" rx="2"/><path d="M3 17h4v6H3zM11 11V7M16 11V7M21 11V7M26 11V7M31 11V7M11 29v4M16 29v4M21 29v4M26 29v4M31 29v4"/><rect x="18" y="16" width="8" height="8" rx="1"/>',
  /* Een schroevendraaier schuin over een moederbordje. */
  tools: '<rect x="6" y="8" width="22" height="22" rx="2"/><rect x="11" y="13" width="8" height="8"/><path d="M22 34l12-12M30 18l6-6 2 2-6 6"/>',
  /* Een brein: twee helften met kronkels, voor Hoe AI werkt. */
  brain: '<path d="M20 8c-3-3-9-2-10 3-4 1-5 6-3 9-2 3-1 8 3 9 1 4 6 5 10 2V8zM20 8c3-3 9-2 10 3 4 1 5 6 3 9 2 3 1 8-3 9-1 4-6 5-10 2"/><path d="M13 16c2 0 4 1 4 3M27 16c-2 0-4 1-4 3M14 25c2-1 4 0 5 1M26 25c-2-1-4 0-5 1"/>',
  /* Een raket met twee vinnen en een vlammetje, voor Ruimtevaart. */
  rocket: '<path d="M20 4c5 4 7 10 7 17v7H13v-7c0-7 2-13 7-17zM13 22l-5 6v4l5-2M27 22l5 6v4l-5-2M17 32c0 2 1 4 3 5 2-1 3-3 3-5"/><circle cx="20" cy="16" r="3"/>',
  /* Een luidspreker met twee geluidsgolven, voor Hoe apparaten werken. */
  sound: '<path d="M6 15h6l8-7v24l-8-7H6zM26 14a8 8 0 0 1 0 12M30 9a15 15 0 0 1 0 22"/>',
  /* Een atoom: een kern met drie banen eromheen, voor Natuurkunde achter techniek. */
  atom: '<circle cx="20" cy="20" r="2"/><ellipse cx="20" cy="20" rx="15" ry="6"/><ellipse cx="20" cy="20" rx="15" ry="6" transform="rotate(60 20 20)"/><ellipse cx="20" cy="20" rx="15" ry="6" transform="rotate(-60 20 20)"/>',
  /* Een chip met pootjes aan vier kanten, voor Elektronica en digitale techniek. */
  chip: '<rect x="12" y="12" width="16" height="16" rx="2"/><path d="M16 6v6M20 6v6M24 6v6M16 28v6M20 28v6M24 28v6M6 16h6M6 20h6M6 24h6M28 16h6M28 20h6M28 24h6"/>',
  /* Een bliksem, voor Energie. */
  bolt: '<path d="M23 4L9 23h10l-2 13 14-19H21z"/>',
  /* Een weegschaal, voor Wiskunde. */
  scales: '<path d="M20 6v28M13 34h14M7 11h26M7 11l-5 11a5 5 0 0 0 10 0zM33 11l-5 11a5 5 0 0 0 10 0z"/>',
  /* Een tekstballon met drie puntjes, voor AI goed gebruiken. */
  chat: '<path d="M7 9h26v17H17l-8 6v-6H7z"/><path d="M14 17.5h.01M20 17.5h.01M26 17.5h.01"/>',
  /* Een werktas, voor AI in je werk. */
  briefcase: '<rect x="5" y="13" width="30" height="20" rx="3"/><path d="M15 13V9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4M5 21h30M18 21v3h4v-3"/>',
  /* Een wereldbol met lengte- en breedtelijnen, voor AI en de wereld. */
  globe: '<circle cx="20" cy="20" r="14"/><path d="M6 20h28M20 6c-5 4-7 9-7 14s2 10 7 14M20 6c5 4 7 9 7 14s-2 10-7 14M9 12h22M9 28h22"/>',
  plant: '<path d="M20 35V19M20 24c-6 0-10-4-10-10 6 0 10 4 10 10zM20 19c0-6 4-10 10-10 0 6-4 10-10 10zM12 35h16"/>',
};
export const icon = (name: string): string => '<svg class="icon" viewBox="0 0 40 40" aria-hidden="true">' + (ICONS[name] ?? '') + '</svg>';

/* Kleine lijniconen voor menu's, tabbalk en voettekst. */
const UI: Record<string, string> = {
  start: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
  bouwen: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7.5 10h.01M12 10h.01M16.5 10h.01M7.5 14h.01M12 14h.01M16.5 14h.01"/>',
  ontdekken: '<circle cx="12" cy="12" r="9"/><path d="M15.8 8.2l-2.3 5.3-5.3 2.3 2.3-5.3z"/>',
  leren: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>',
  bestellen: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.5 12h11.5l2-8H6.2"/>',
  begrippen: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4M12 17h.01"/>',
  meer: '<path d="M5.5 12h.01M12 12h.01M18.5 12h.01"/>',
  versie: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  nieuw: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
  over: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  reacties: '<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12h5"/>',
  profiel: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  voortgang: '<path d="M4 20V10M10 20V4M16 20v-7M2 20h20"/>',
  beheer: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  test: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3M7.5 15h9"/>',
  spelen: '<rect x="5" y="8" width="14" height="11" rx="2.5"/><path d="M12 8V4.5M2.5 12v4M21.5 12v4M9.5 16h5"/><circle cx="9.3" cy="12.3" r="1.1"/><circle cx="14.7" cy="12.3" r="1.1"/><circle cx="12" cy="3.6" r="1.1"/>',
  bewegen: '<rect x="8.5" y="4" width="7" height="16" rx="1.6"/><path d="M11 17.5h2M5.5 8c-1 2.5-1 5.500 0 8M18.500 8c1 2.500 1 5.500 0 8M2.800 6.500c-1.300 3.500-1.300 7.500 0 11M21.200 6.500c1.300 3.500 1.300 7.500 0 11"/>',
  galerij: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 15l5-5 4 4 3-3 6 5"/><circle cx="15.5" cy="8.5" r="1.5"/><path d="M8 21h8"/>',
  netwerk: '<circle cx="5" cy="6" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M6.8 7.4l3.5 3.1M6.8 16.6l3.5-3.1M13.7 10.5l3.5-3.1M13.7 13.5l3.5 3.1"/>',
};
export const uiIcon = (name: string): string => '<svg class="ui-ico" viewBox="0 0 24 24" aria-hidden="true">' + (UI[name] ?? '') + '</svg>';

export function partRow(id: string, n: number, withCheck = false): string {
  const p = C.parts[id];
  const name = thumb(id) + '<span><b>' + (n > 1 ? n + ' × ' : '') + p.name + '</b><small>' + p.spec + '</small></span>';
  return '<li>' + (withCheck ? '<label><input type="checkbox" id="have-' + id + '" data-have="' + id + '"' + (store.have[id] ? ' checked' : '') + '>' + name + '</label>' : '<span class="pn">' + name + '</span>') +
    '<span class="price">' + (p.price === null ? t('zie winkel') : euro(p.price * Math.ceil(n / (p.pack ?? 1)))) + '</span>' +
    '<small class="what">' + p.what + (p.note ? ' ' + p.note : '') + '</small>' + (p.url ? '<a class="buy" href="' + p.url + '" target="_blank" rel="noopener">' + t('Open bij ') + p.shop + '</a>' : '') + '</li>';
}

/* ---------- Overzetcode: voortgang meenemen naar een ander toestel, zonder account ---------- */
const on = (r: Record<string, boolean>): string[] => Object.keys(r).filter((k) => r[k]);
export const exportCode = (): string => encode({ done: on(store.done), have: on(store.have), order: store.order, kit: store.kit, builder:store.builder });
/** Voegt samen met wat er al op dit toestel staat; er gaat niets verloren. */
export function importCode(code: string): boolean {
  const c = decode(code, C);
  if (!c) return false;
  for (const s of c.done) store.done[s] = true;
  for (const id of c.have) store.have[id] = true;
  if(c.builder) store.builder=mergeLog(store.builder??emptyLog(),c.builder);
  if (c.kit !== undefined) store.kit = c.kit;
  if (c.order.length) store.order = c.order;
  save();
  return true;
}

/* ---------- Installeren op het beginscherm ---------- */
export const install: { event: { prompt(): Promise<unknown> } | null } = { event: null };


export function lessonGuide(lesson: Lesson): string {
  const [min, max, level] = lesson.estimate;
  const labels = [t('Instap'), t('Een stap verder'), t('Uitdagend')];
  return min + '–' + max + t(' min') + ' · ' + labels[level - 1];
}

/* ---------- Begrippen vanzelf aantikbaar maken ---------- */
const SKIP = new Set(['button', 'a', 'summary', 'svg', 'h1', 'h2', 'h3', 'code', 'textarea', 'select', 'option', 'title', 'text', 'caption']);
export function linkTerms(html: string, skip: string[] = []): string {
  const { re, key, original } = termMatcher(C.glossary, lang), done = new Set<string>(skip);
  /* Begrippen die al als knop in de tekst staan, krijgen er niet nog een. */
  for (const m of html.matchAll(/class="word" type="button" data-term="([^"]+)"/g)) done.add(m[1]);
  const stack: string[] = [];
  return html.split(/(<[^>]+>)/).map((part) => {
    if (part.startsWith('<')) {
      const m = /^<(\/?)([a-zA-Z0-9]+)/.exec(part);
      if (m && !part.endsWith('/>')) { const tag = m[2].toLowerCase(); if (m[1]) { const i = stack.lastIndexOf(tag); if (i >= 0) stack.length = i; } else if (!['br', 'img', 'input', 'hr', 'circle', 'rect', 'path', 'line'].includes(tag)) stack.push(tag); }
      return part;
    }
    if (!part.trim() || stack.some((tg) => SKIP.has(tg))) return part;
    return part.replace(re, (...args: unknown[]) => {
      /* Na de vangroepen komen de plek van de treffer en de hele tekst. */
      const found = args[0] as string, i = args.map((a) => typeof a).lastIndexOf('number'), at = args[i] as number, whole = args[i + 1] as string;
      const low = found.toLowerCase(), id = key.get(low);
      if (!id || done.has(id) || !caseOk(found, original.get(low) ?? found)) return found;
      done.add(id);
      /* Een chipnaam zegt meteen wat de chip is: 74HC86 (vier ANDERS-poorten). Tenzij dat er al tussen haakjes achter staat. */
      const note = chipNote(id, whole.slice(at + found.length), lang), what = note ? ' <small class="chip-kid">' + note.trim() + '</small>' : '';
      return '<button class="word auto" type="button" data-term="' + id + '">' + found + what + '</button>';
    });
  }).join('');
}
