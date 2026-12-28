/**
 * Het plaatje van een les in de lesoverzichten (padpagina's, Alvast beginnen, de knop Ga verder).
 * Elke soort les hergebruikt zijn eigen tekeningen:
 * - een bouwles de tekening van het belangrijkste nieuwe onderdeel, met klein het apparaat uit In het echt;
 * - een kijkles de tekening van zijn eerste uitlegkaart;
 * - een programmeerles wat het voorbeeldprogramma laat zien (lichtscherm, bordje of robotspoor).
 */
import { BOUW_ART } from './content/bouw.ts';
import type { Lesson } from './content/types.ts';
import type { CodeLessonDef } from './content/code-lessen.ts';
import { previewArt } from './code-preview.ts';
import { realWorldIcon } from './real-world.ts';
import { stepArts } from './step-art.ts';
import { artThumb, termSvg } from './term-art.ts';
import { thumb } from './art.ts';
import './item-art.css';

/** Welke tekening een bouwles het best laat zien: het blokje of onderdeel dat de les draagt, niet de draadjes en stroomremmen. */
const SIGN = ['ascii', 'eeprom', 'register', 'decoder', 'teller', 'klok', 'carry', 'flipflop', 'xor', 'nand', 'and', 'or', 'not', 'segment', 'ldr', 'transistor', 'condensator', 'schakelaar', 'led'];

/** De tekening (240 × 120) die bij een bouwles hoort, als begrip-id. */
export function lessonArtId(L: Lesson): string | undefined {
  /* Laden per pad: het plaatje van een bouwles staat al in de lijst (bouw-index.gen.ts), ook als de les zelf er nog niet is. */
  return L.slug in BOUW_ART ? BOUW_ART[L.slug] : rekenArtId(L);
}
/** Rekent het plaatje van een bouwles uit de les zelf uit. scripts/lijsten/bouw.ts zet het zo in de lijst. */
export function rekenArtId(L: Lesson): string | undefined {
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

/*
 * Tekeningen later laden (keuze Rene, 17 dec 2026): de tekeningen van de kijklessen (ruim 1 MB) horen niet bij de eerste keer
 * openen. Een overzicht zet eerst een leeg vakje van dezelfde maat neer; zodra de tekeningen binnen zijn, komen ze erin.
 * Daarna gaat het meteen, zonder wachten.
 */
type Art = typeof import('./lesson-art.ts');
let art: Art | undefined, loading: Promise<Art> | undefined;
const waiting = new Map<string, string>();
const kijkSvg = (a: Art, slug: string): string => a.coverArt(slug) || a.makeArt(slug, 0);
const filled = (svg: string, fallback: string): string => (svg ? box(svg) : '<span class="lthumb" aria-hidden="true">' + fallback + '</span>');
/** Laadt de tekeningen van de kijklessen en vult de lege vakjes die al op het scherm staan. */
export function loadLessonArt(): Promise<Art> {
  return (loading ??= import('./lesson-art.ts').then((a) => {
    art = a;
    if (typeof document !== 'undefined') for (const el of document.querySelectorAll<HTMLElement>('[data-cover]')) {
      const slug = el.dataset.cover!;
      el.outerHTML = filled(kijkSvg(a, slug), waiting.get(slug) ?? '');
    }
    waiting.clear();
    return a;
  }));
}

/** De tekeningen zelf, voor het lesscherm. Wacht eerst op loadLessonArt(). */
export function lessonArtNow(): Art {
  if (!art) throw new Error('Wacht eerst op loadLessonArt()');
  return art;
}

/** Het plaatje van een kijkles (Van jouw computer naar je laptop, Hoe AI werkt, Nog dieper, Netwerk, Pc samenstellen). */
export function kijkThumb(slug: string, fallback = ''): string {
  if (art) return filled(kijkSvg(art, slug), fallback);
  waiting.set(slug, fallback);
  void loadLessonArt();
  return '<span class="lthumb wide" aria-hidden="true" data-cover="' + slug + '"></span>';
}

const codeCache = new Map<string, string>();
/** Het plaatje van een programmeerles: het voorbeeldprogramma, zonder onderschrift. Eén keer uitgerekend per les. */
export function codeThumb(L: CodeLessonDef, fallback = ''): string {
  let svg = codeCache.get(L.slug);
  if (svg === undefined) { svg = /<svg[\s\S]*<\/svg>/.exec(previewArt(L))?.[0].replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true" focusable="false"') ?? ''; codeCache.set(L.slug, svg); }
  return svg ? box(svg, ' code-thumb') : '<span class="lthumb" aria-hidden="true">' + fallback + '</span>';
}
