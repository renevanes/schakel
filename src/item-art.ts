/**
 * Het plaatje van een les in de lesoverzichten (padpagina's, Alvast beginnen, de knop Ga verder).
 * Elke soort les hergebruikt zijn eigen tekeningen:
 * - een bouwles de tekening van het belangrijkste nieuwe onderdeel, met klein het apparaat uit In het echt;
 * - een kijkles de tekening van zijn eerste uitlegkaart;
 * - een programmeerles wat het voorbeeldprogramma laat zien (lichtscherm, bordje of robotspoor).
 */
import type { Lesson } from './content/types';
import type { CodeLessonDef } from './content/code-lessen';
import { previewArt } from './code-preview';
import { coverArt, makeArt } from './lesson-art';
import { realWorldIcon } from './real-world';
import { stepArts } from './step-art';
import { artThumb, termSvg } from './term-art';
import { thumb } from './art';
import './item-art.css';

/** Welke tekening een bouwles het best laat zien: het blokje of onderdeel dat de les draagt, niet de draadjes en stroomremmen. */
const SIGN = ['ascii', 'eeprom', 'register', 'decoder', 'teller', 'klok', 'carry', 'flipflop', 'xor', 'nand', 'and', 'or', 'not', 'segment', 'ldr', 'transistor', 'condensator', 'schakelaar', 'led'];

/** De tekening (240 × 120) die bij een bouwles hoort, als begrip-id. */
export function lessonArtId(L: Lesson): string | undefined {
  if (L.tour) return 'led';
  if (L.play === 'board') return 'breadboard';
  if (L.play === 'bits') return 'binair';
  if (L.play === 'computer') return 'programma';
  const ids = new Set(stepArts(L.steps).filter((x): x is string => !!x));
  return SIGN.find((x) => ids.has(x));
}

const box = (inner: string, extra = ''): string => '<span class="lthumb wide' + extra + '" aria-hidden="true">' + inner + '</span>';

/** Het plaatje van een bouwles: de tekening, met rechtsonder klein waar je hem in het echt tegenkomt. */
export function buildThumb(L: Lesson): string {
  const id = lessonArtId(L), svg = id ? termSvg(id) : '', real = realWorldIcon(L.slug);
  if (!svg) return box(real || thumb('led', undefined, 'red'), real ? ' real-thumb' : '');
  return box(artThumb(svg) + (real ? '<span class="lthumb-real real-thumb">' + real + '</span>' : ''));
}

/** Het plaatje van een kijkles (Van jouw computer naar je laptop, Van opdracht tot AI, Nog dieper, Netwerk, Pc samenstellen). */
export function kijkThumb(slug: string, fallback = ''): string {
  const svg = coverArt(slug) || makeArt(slug, 0);
  return svg ? box(svg) : '<span class="lthumb" aria-hidden="true">' + fallback + '</span>';
}

const codeCache = new Map<string, string>();
/** Het plaatje van een programmeerles: het voorbeeldprogramma, zonder onderschrift. Eén keer uitgerekend per les. */
export function codeThumb(L: CodeLessonDef, fallback = ''): string {
  let svg = codeCache.get(L.slug);
  if (svg === undefined) { svg = /<svg[\s\S]*<\/svg>/.exec(previewArt(L))?.[0].replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true" focusable="false"') ?? ''; codeCache.set(L.slug, svg); }
  return svg ? box(svg, ' code-thumb') : '<span class="lthumb" aria-hidden="true">' + fallback + '</span>';
}
