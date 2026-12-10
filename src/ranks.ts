/**
 * Rangen en badges. Per pad verdien je Brons, Zilver en Goud; per hoofdstuk van Computer bouwen een badge;
 * en een paar geheime badges die pas zichtbaar worden als je ze hebt. Geen DOM; draait ook in de tests.
 * - Brons: een derde van de lessen van het pad klaar.
 * - Zilver: alle lessen klaar.
 * - Goud: alle lessen klaar en minstens de helft echt gebouwd (met onderdelen, of op je eigen bordje).
 */
import type { Content } from './content/types';
import { PATHS, pathItems, pathProgress, type PathDef, type ProgressStore } from './paths';
import { t } from './i18n';

export type Rank = 0 | 1 | 2 | 3;
export const RANK_NAMES = (): string[] => [t('Nog geen rang'), t('Brons'), t('Zilver'), t('Goud')];
export const RANK_MEDALS = ['', '🥉', '🥈', '🥇'];

export interface RankInfo { rank: Rank; /** Wat je nog moet doen voor de volgende rang, of leeg bij Goud. */ todo: string }

export function pathRank(c: Content, s: ProgressStore, p: PathDef): RankInfo {
  const pr = pathProgress(c, s, p);
  if (!pr.total) return { rank: 0, todo: '' };
  const third = Math.ceil(pr.total / 3), half = Math.ceil(pr.total / 2);
  if (pr.done < third) return { rank: 0, todo: t('Brons: nog ') + (third - pr.done) + t(' lessen klaar maken.') };
  if (pr.done < pr.total) return { rank: 1, todo: t('Zilver: nog ') + (pr.total - pr.done) + t(' lessen klaar maken.') };
  if (pr.built < half) return { rank: 2, todo: t('Goud: nog ') + (half - pr.built) + t(' lessen echt bouwen.') };
  return { rank: 3, todo: '' };
}

export interface Badge { id: string; icon: string; title: string; goal: string; n: number; target: number; hidden?: boolean; group: 'rang' | 'hoofdstuk' | 'geheim' }

const CHAPTER_ICONS: Record<number, string> = { 0: '📦', 1: '💡', 2: '🧠', 3: '➕', 4: '⏱️', 5: '🖥️', 6: '🔬', 7: '🧮', 8: '💾' };

/** Alle badges die bij de lessen horen: rangen per pad, hoofdstukken en geheime badges. */
export function lessonBadges(c: Content, s: ProgressStore): Badge[] {
  const out: Badge[] = [];
  for (const p of PATHS) {
    const pr = pathProgress(c, s, p);
    if (!pr.total) continue;
    const r = pathRank(c, s, p).rank;
    ([1, 2, 3] as const).forEach((k) => out.push({
      id: 'rang-' + p.key + '-' + k, icon: RANK_MEDALS[k], title: p.title + ': ' + RANK_NAMES()[k], group: 'rang',
      goal: k === 1 ? t('Maak een derde van de lessen van dit pad klaar.') : k === 2 ? t('Maak alle lessen van dit pad klaar.') : t('Maak alle lessen klaar en bouw er minstens de helft echt.'),
      n: r >= k ? 1 : 0, target: 1,
    }));
  }
  const computer = PATHS[0];
  for (const id of computer.chapters) {
    const ch = c.chapters.find((x) => x.id === id), ls = c.lessons.filter((l) => l.chapter === id);
    if (!ch || !ls.length) continue;
    out.push({ id: 'hoofdstuk-' + id, icon: CHAPTER_ICONS[id] ?? '⭐', title: ch.title, goal: t('Maak alle lessen van dit hoofdstuk klaar.'), group: 'hoofdstuk', n: ls.filter((l) => s.done[l.slug]).length, target: ls.length });
  }
  const built = (slug: string): number => +!!s.builder?.builds.includes(slug);
  const bronze = PATHS.filter((p) => pathItems(c, p).length).map((p) => pathRank(c, s, p).rank >= 1);
  out.push(
    { id: 'geheim-255', icon: '🔢', title: t('Tot 255'), goal: t('Bouw de rekenmachine van 255 echt na.'), group: 'geheim', hidden: true, n: built('de-rekenmachine-van-255'), target: 1 },
    { id: 'geheim-computer', icon: '🧑‍💻', title: t('Je eigen computer draait'), goal: t('Bouw de computer van Schakel echt na en laat je eigen programma lopen.'), group: 'geheim', hidden: true, n: built('jouw-programma'), target: 1 },
    { id: 'geheim-alle-paden', icon: '🗺️', title: t('Overal geweest'), goal: t('Haal Brons in elk pad.'), group: 'geheim', hidden: true, n: bronze.filter(Boolean).length, target: bronze.length },
  );
  return out;
}

export const earnedIds = (bs: Badge[]): Set<string> => new Set(bs.filter((b) => b.n >= b.target).map((b) => b.id));
