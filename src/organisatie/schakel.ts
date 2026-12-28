/** De lessen van Schakel zelf, voor de controle van eigen inhoud (src/organisatie/controle.ts). Geen DOM. */
import type { Content } from '../content/types.ts';
import { PATHS, homeOf, pathItems } from '../paths.ts';
import type { Schakel } from './controle.ts';

export function schakelLessen(c: Content): Schakel {
  const slugs = [...new Set(PATHS.flatMap((p) => pathItems(c, p).map((it) => it.slug)))];
  return { bestaat: (slug) => !!homeOf(c, slug), slugs };
}
