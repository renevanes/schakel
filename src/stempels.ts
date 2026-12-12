/**
 * Stempels en badges. Per pad krijg je drie stempels in je bouwpas; per hoofdstuk van Computer bouwen een badge;
 * en een paar geheime badges die pas zichtbaar worden als je ze hebt. Geen DOM; draait ook in de tests.
 * Stempels zeggen wat je gedaan hebt, niet hoe hoog je staat (keuze Rene, 12 dec 2026).
 * - Op weg: een derde van de lessen van het pad klaar.
 * - Alle lessen klaar.
 * - Echt gebouwd: alle lessen klaar en minstens de helft echt gebouwd (met onderdelen, of op je eigen bordje).
 */
import type { Content } from './content/types';
import { PATHS, pathItems, pathProgress, type PathDef, type ProgressStore } from './paths';
import { t } from './i18n';

export type Stamps = 0 | 1 | 2 | 3;
/** Hoeveel stempels je in een pad hebt (0 tot 3), en de naam van de laatste. */
export const STAMP_NAMES = (): string[] => [t('Nog geen stempel'), t('Op weg'), t('Alle lessen klaar'), t('Echt gebouwd')];
export const STAMP_ICONS = ['', '🚶', '✅', '🔧'];

export interface StampInfo { stamps: Stamps; /** Wat je nog moet doen voor de volgende stempel, of leeg als je ze alle drie hebt. */ todo: string }

export function pathStamps(c: Content, s: ProgressStore, p: PathDef): StampInfo {
  const pr = pathProgress(c, s, p);
  if (!pr.total) return { stamps: 0, todo: '' };
  const third = Math.ceil(pr.total / 3), half = Math.ceil(pr.total / 2);
  if (pr.done < third) return { stamps: 0, todo: t('Op weg: nog ') + (third - pr.done) + t(' lessen klaar maken.') };
  if (pr.done < pr.total) return { stamps: 1, todo: t('Alle lessen klaar: nog ') + (pr.total - pr.done) + t(' lessen klaar maken.') };
  if (pr.built < half) return { stamps: 2, todo: t('Echt gebouwd: nog ') + (half - pr.built) + t(' lessen echt bouwen.') };
  return { stamps: 3, todo: '' };
}

export interface Badge { id: string; icon: string; title: string; goal: string; n: number; target: number; hidden?: boolean; group: 'stempel' | 'hoofdstuk' | 'geheim' }

const CHAPTER_ICONS: Record<number, string> = { 0: '📦', 1: '💡', 2: '🧠', 3: '➕', 4: '⏱️', 5: '🖥️', 6: '🔬', 7: '🧮', 8: '💾' };

/** Alle badges die bij de lessen horen: stempels per pad, hoofdstukken en geheime badges. */
export function lessonBadges(c: Content, s: ProgressStore): Badge[] {
  const out: Badge[] = [];
  for (const p of PATHS) {
    const pr = pathProgress(c, s, p);
    if (!pr.total) continue;
    const r = pathStamps(c, s, p).stamps;
    ([1, 2, 3] as const).forEach((k) => out.push({
      id: 'stempel-' + p.key + '-' + k, icon: STAMP_ICONS[k], title: p.title + ': ' + STAMP_NAMES()[k], group: 'stempel',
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
  const begun = PATHS.filter((p) => pathItems(c, p).length).map((p) => pathStamps(c, s, p).stamps >= 1);
  out.push(
    { id: 'geheim-255', icon: '🔢', title: t('Tot 255'), goal: t('Bouw de rekenmachine van 255 echt na.'), group: 'geheim', hidden: true, n: built('de-rekenmachine-van-255'), target: 1 },
    { id: 'geheim-computer', icon: '🧑‍💻', title: t('Je eigen computer draait'), goal: t('Bouw de computer van Schakel echt na en laat je eigen programma lopen.'), group: 'geheim', hidden: true, n: built('jouw-programma'), target: 1 },
    { id: 'geheim-alle-paden', icon: '🗺️', title: t('Overal geweest'), goal: t('Haal de stempel Op weg in elk pad.'), group: 'geheim', hidden: true, n: begun.filter(Boolean).length, target: begun.length },
  );
  return out;
}

export const earnedIds = (bs: Badge[]): Set<string> => new Set(bs.filter((b) => b.n >= b.target).map((b) => b.id));
