/** Wat Ontdekken (src/ontdekken.ts) kiest: de hoofdstukvragen, een handvol daarvan, en de les van Verras me. Geen DOM. */
import type { Content } from './content/types';
import { lang } from './i18n';
import { PATHS, pathItems, pathTabs, type PathDef, type PathTab } from './paths';
import { PAD_PROGRAMMA } from './content/pad-programma';
import type { OnderwerpKey } from './content/onderwerpen';
import { onderwerpenVan } from './bibliotheek-index';

const wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
/** Zoveel vragen staan er tegelijk. */
export const HANDVOL = 6;
/** Vragen die alleen in hun eigen pad te begrijpen zijn. */
export const NIET_LOS = ['computer/0', 'computer/2', 'ai/10-9', 'ai-bouwen/60-1'];

export interface HoofdstukVraag { id: string; pad: PathDef; tab: PathTab; vraag: string; onderwerpen: OnderwerpKey[] }
let cache: HoofdstukVraag[] | undefined;
/** Alle hoofdstukken met hun vraag, in de volgorde van de paden. Een onderwerp telt als minstens de helft van de lessen erover gaat. */
export function alleHoofdstukken(C: Content): HoofdstukVraag[] {
  return (cache ??= PATHS.flatMap((pad) => pathTabs(C, pad).flatMap((tab) => {
    const v = PAD_PROGRAMMA[pad.key]?.vragen?.[tab.id], id = pad.key + '/' + tab.id;
    if (!v || !tab.list.length) return [];
    const tel = new Map<OnderwerpKey, number>();
    for (const l of tab.list) for (const o of onderwerpenVan(pad, l.chapter.key, l.slug)) tel.set(o, (tel.get(o) ?? 0) + 1);
    return [{ id, pad, tab, vraag: wd(v), onderwerpen: [...tel].filter(([, n]) => n * 2 >= tab.list.length).map(([o]) => o) }];
  })));
}
/** De hoofdstukvragen die los te lezen zijn. */
export const hoofdstukVragen = (C: Content): HoofdstukVraag[] => alleHoofdstukken(C).filter((v) => !NIET_LOS.includes(v.id));

/** Kiest een handvol vragen: eerst die je net niet zag, en zo veel mogelijk uit verschillende paden. */
export function kiesVragen(lijst: HoofdstukVraag[], gezien: ReadonlySet<string>, n = HANDVOL, toeval: () => number = Math.random): HoofdstukVraag[] {
  const rij = lijst.map((v) => ({ v, r: toeval() + (gezien.has(v.id) ? 1 : 0) })).sort((a, b) => a.r - b.r).map((x) => x.v), uit: HoofdstukVraag[] = [];
  for (const anderPad of [true, false]) for (const v of rij) if (uit.length < n && !uit.includes(v) && !(anderPad && uit.some((x) => x.pad === v.pad))) uit.push(v);
  return uit;
}

/** Eén les die je nog niet af hebt, liever uit een pad waar je nog niets van deed. */
export function verrassing(C: Content, done: Readonly<Record<string, unknown>>, laatste?: string, toeval: () => number = Math.random): string {
  const open = (p: PathDef): string[] => pathItems(C, p).filter((x) => !done[x.slug] && x.slug !== laatste).map((x) => x.slug);
  const met = PATHS.filter((p) => open(p).length), nieuw = met.filter((p) => !pathItems(C, p).some((x) => done[x.slug]));
  const paden = nieuw.length ? nieuw : met.length ? met : PATHS;
  const pad = paden[Math.floor(toeval() * paden.length)], lessen = met.length ? open(pad) : pathItems(C, pad).map((x) => x.slug);
  return lessen[Math.floor(toeval() * lessen.length)];
}

/** De lessen waarvan het plaatje bij Proberen staat: bij het proefbord, het Modellenlab en Samen maken. */
export const PROEF_LESSEN = ['je-eerste-lampje', 'ai-fiets-raden', 'kloppend-hart'];
