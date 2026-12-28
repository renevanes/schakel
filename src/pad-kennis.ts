/** De paden met hun hoofdstukken voor de kennis van Sam (buddy-knowledge.ts), in de gevraagde taal, ook als Node een andere taal heeft. Alleen voor het bouwen van de site. */
import type { PadKennis } from './buddy-knowledge.ts';
import { ui } from './content/en-ui.ts';
import type { Content } from './content/types.ts';
import { KIJK, MAKEN_DELEN, PATHS, kijkOf, pathItems, sectionKey } from './paths.ts';

export function padKennis(c: Content, lng: 'nl' | 'en'): PadKennis[] {
  const k = lng === 'en' ? 1 : 0, vertaal = (s: string) => (k ? ui[s] ?? s : s);
  const delen = new Map<string, string>();
  for (const ch of KIJK) {
    let n = 0;
    for (const x of ch.parts ?? []) delen.set(ch.id + '-' + (x.nr ?? ++n), x.title[k]);
  }
  return PATHS.map((p) => {
    const titels = pathItems(c, p).map((it) => {
      const key = sectionKey(it);
      return delen.get(key) || (p.key === 'maken' ? MAKEN_DELEN.find((d) => d.key === it.chapter.key)?.title[k] : undefined) ||
        (it.lesson ? c.chapters.find((x) => x.id === it.lesson!.chapter)?.title : kijkOf(it.slug)?.chapter.title[k]) || it.chapter.title;
    });
    return { key: p.key, title: vertaal(p.title), sub: vertaal(p.sub), hoofdstukken: [...new Set(titels)].filter(Boolean) };
  });
}
