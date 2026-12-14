/**
 * Reacties via giscus (14 dec 2026): reacties en ideeën staan als GitHub Discussions in de repository.
 * Schakel laadt zelf geen script van giscus. Pas als iemand op Toon reacties tikt, komt er één iframe van giscus.app.
 * Hier staan de stukjes zonder scherm: de instellingen, het thema en het adres van het iframe.
 */

/** De categorieën in GitHub Discussions. De workflow Publiceren zoekt hun id op en geeft ze aan de bouw (vite.config.ts). */
export type GiscusConfig = { repo: string; repoId: string; les?: { name: string; id: string }; idee?: { name: string; id: string } };
declare const __GISCUS__: GiscusConfig | null;
export const GISCUS: GiscusConfig | null = typeof __GISCUS__ !== 'undefined' ? __GISCUS__ : null;
export const GISCUS_ORIGIN = 'https://giscus.app';
export const SESSION_KEY = 'giscus-session';
/** Het onderwerp van de algemene pagina: één gesprek voor ideeën, vragen en gevonden fouten. */
export const GENERAL_TERM = 'algemeen';

/** Kan er bij deze plek gereageerd worden? Lessen gebruiken de lescategorie, de algemene pagina de ideeëncategorie. */
export const category = (cfg: GiscusConfig | null, general: boolean) => (general ? cfg?.idee : cfg?.les) ?? null;
export const reactionsOn = (cfg: GiscusConfig | null = GISCUS): boolean => !!(cfg?.les || cfg?.idee);

/** Een lesadres als vaste sleutel: les-16, pc-cpu, verhaal-1. Zo blijft een gesprek bij zijn les, in elke taal en op elk niveau. */
export const lessonKey = (hash: string): string | null => {
  const base = hash.replace(/^#/, '').split('?', 1)[0];
  return /^[a-z0-9][a-z0-9-]{0,60}$/.test(base) ? base : null;
};

/** Het giscus-thema volgt Weergave: licht of donker, en Meer contrast. */
export function giscusTheme(theme: 'system' | 'light' | 'dark', contrast: 'normal' | 'more', systemDark: boolean): string {
  const base = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;
  return contrast === 'more' ? base + '_high_contrast' : base;
}

/** Na inloggen stuurt giscus je terug met ?giscus=… in het adres. Haal die eruit; het hekje met de pagina blijft staan. */
export function takeSession(href: string): { session: string; clean: string } {
  const url = new URL(href);
  const session = url.searchParams.get('giscus') ?? '';
  url.searchParams.delete('giscus');
  return { session, clean: url.toString() };
}

export type FrameInput = { cfg: GiscusConfig; general: boolean; term: string; origin: string; session: string; theme: string; lang: 'nl' | 'en'; description: string };
/** Het adres van het iframe, met dezelfde velden als het script van giscus zelf meegeeft (client.ts van giscus). */
export function frameSrc(f: FrameInput): string | null {
  const cat = category(f.cfg, f.general);
  if (!cat) return null;
  const params = new URLSearchParams({
    origin: f.origin, session: f.session, theme: f.theme, reactionsEnabled: '1', emitMetadata: '0', inputPosition: 'top',
    repo: f.cfg.repo, repoId: f.cfg.repoId, category: cat.name, categoryId: cat.id, strict: '1',
    description: f.description, backLink: f.origin, term: f.term,
  });
  return GISCUS_ORIGIN + '/' + f.lang + '/widget?' + params;
}

/** Het adres van alle gesprekken op GitHub, voor wie liever daar leest. */
export const discussionsUrl = (cfg: GiscusConfig | null): string => 'https://github.com/' + (cfg?.repo ?? 'renevanes/schakel') + '/discussions';
/** Waar de site op het web staat. De Android-app stuurt je hierheen om te reageren: inloggen bij GitHub lukt alleen in een browser. */
export const SITE_URL = 'https://renevanes.github.io/schakel/';
