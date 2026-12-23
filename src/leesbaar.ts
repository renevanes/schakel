/**
 * Lesteksten prettiger leesbaar maken, zonder de inhoud te veranderen.
 *
 * - Een kop als "Een voorbeeld: twee of thee" krijgt een klein label boven de kop (Een voorbeeld) en de kop zelf (Twee of thee).
 * - Een lange uitleg wordt in alinea's van een paar zinnen verdeeld, zodat het oog rustpunten heeft.
 * - Een som als 855 + 60 = 915 staat in vaste letters en breekt nooit halverwege af.
 * - Een getal blijft op dezelfde regel als het woord erna: 55 procent, 140 gigabyte.
 *
 * Werkt op tekst die al veilig is gemaakt (geen eigen HTML-tags erin); de functies voegen alleen hun eigen tags toe.
 */

/** Labels die boven een kop mogen staan. Alleen deze, zodat een gewone kop met een dubbele punt heel blijft. */
const LABELS = /^((?:Een )?(?:echt )?voorbeeld|Reken mee|Reken het na|Een valkuil|Stap \d+|Laag \d+|(?:An )?(?:real )?example|Work it out|Calculate along|A pitfall|Step \d+|Layer \d+): (.+)$/i;

/** De binnenkant van een kop: met label als de kop begint met bijvoorbeeld "Een voorbeeld:". */
export function leesKop(title: string): string {
  const m = LABELS.exec(title);
  if (!m) return title;
  const rest = m[2].charAt(0).toUpperCase() + m[2].slice(1);
  return '<span class="kop-label">' + m[1] + '</span>' + rest;
}

/* Een nieuwe zin begint na . ! ? of … gevolgd door een spatie en een hoofdletter, cijfer of aanhalingsteken. */
const ZIN = /(?<=[.!?…])\s+(?=[A-ZÀ-Ý0-9“"‘'(])/u;
/* Afkortingen waarna geen nieuwe zin begint. */
const AFKORTING = /\b(?:bijv|bv|o\.a|d\.w\.z|e\.d|enz|ca|nr|vs|e\.g|i\.e|etc|Mr|Dr|St)\.$/i;

export function zinnen(text: string): string[] {
  const out: string[] = [];
  for (const part of text.split(ZIN)) {
    if (out.length && AFKORTING.test(out[out.length - 1])) out[out.length - 1] += ' ' + part;
    else out.push(part);
  }
  return out;
}

/** Hoe lang een stuk tekst mag zijn voordat het in alinea's wordt verdeeld. */
const LANG = 260;

/** Verdeel zinnen in alinea's van ongeveer gelijke lengte, elk met minstens twee zinnen. */
export function alineas(text: string): string[] {
  /* Een aanvulling voor een niveau begint altijd op een nieuwe alinea (kaart-tekst.ts). */
  if (text.includes('\n')) return text.split('\n').flatMap(alineas);
  const s = zinnen(text);
  if (text.length <= LANG || s.length < 4) return [text];
  const parts = text.length > 2 * LANG && s.length >= 6 ? 3 : 2;
  const total = s.reduce((sum, x) => sum + x.length, 0);
  const out: string[][] = [[]];
  let seen = 0;
  s.forEach((zin, i) => {
    const cur = out[out.length - 1];
    const left = s.length - i;
    /* Begin een nieuwe alinea als de vorige zijn deel vol heeft, er minstens twee zinnen in staan en er nog twee overblijven. */
    if (out.length < parts && cur.length >= 2 && left >= 2 && seen + zin.length / 2 > (total * out.length) / parts) out.push([zin]);
    else cur.push(zin);
    seen += zin.length;
  });
  return out.map(x => x.join(' '));
}

/* 855 + 60 = 915, 0,9 × 0,95 + 0,1 × 0,6 = 0,915, 17 × 23 = 391 */
const SOM = /\d[\d.,]*(?:\s?[+−×÷·/-]\s?\d[\d.,]*)+\s?=\s?\d[\d.,]*/g;

/** Kleine opmaak binnen een zin: sommen heel houden en een getal bij zijn woord houden. */
export function zinOpmaak(text: string): string {
  return text
    .replace(SOM, som => '<span class="som">' + som.replace(/ /g, ' ') + '</span>')
    .replace(/(\d) (?=[a-zA-Zµ%])/g, '$1 ');
}

/**
 * Een uitlegtekst als één alinea, of als een blok met alinea's. Het blok telt in de kaart als één onderdeel,
 * zodat een tekening op een breed scherm netjes naast de hele tekst blijft staan.
 */
export function leesTekst(text: string, cls = ''): string {
  const open = cls ? '<p class="' + cls + '">' : '<p>', parts = alineas(text);
  const html = parts.map(x => open + zinOpmaak(x) + '</p>').join('');
  return parts.length > 1 ? '<div class="lees">' + html + '</div>' : html;
}
