/** Maakt de begrippen per kijkles (src/content/kijk-begrippen*.gen.ts). Heeft kijk-index.gen.ts al nodig. Staat niet in git. */
import { KIJK_LOAD } from '../../src/content/kijk-index.ts';
import { collect } from '../../src/begrippen-plekken.ts';
import { findTerms } from '../../src/begrippen-core.ts';
import { nietInLes } from '../../src/content/term-links.ts';
import { nl } from '../../src/content/nl.ts';
import { en } from '../../src/content/en.ts';
import { DEEL, KOP } from './kijk.ts';

export const TERMS = 'src/content/kijk-begrippen.gen.ts';

/** Per kijkles de begrippen in de gewone tekst, Met vakwoorden en Technisch, in het Nederlands en het Engels; verdeeld over kijk-begrippen-<n>.gen.ts. */
export async function buildTerms(): Promise<Record<string, string>> {
  const out: Record<string, string[]> = {};
  for (const mod of Object.keys(KIJK_LOAD)) for (const l of await KIJK_LOAD[mod]()) {
    out[l.slug] = (['nl', 'en'] as const).flatMap((lang) => {
      const t = collect(l, lang, { main: [], bouwer: [], maker: [] }), g = (lang === 'en' ? en : nl).glossary, niet = nietInLes(l.slug, lang);
      return (['main', 'bouwer', 'maker'] as const).map((k) => [...findTerms(t[k].join('\n'), g, lang)].filter((id) => !niet.includes(id)).sort().join(' '));
    });
  }
  const delen: string[][] = [[]];
  let maat = 0;
  for (const [slug, terms] of Object.entries(out)) {
    const j = JSON.stringify(slug) + ':' + JSON.stringify(terms);
    if (maat + j.length > DEEL && delen[delen.length - 1].length) { delen.push([]); maat = 0; }
    delen[delen.length - 1].push(j); maat += j.length;
  }
  const files: Record<string, string> = {};
  delen.forEach((d, i) => { files['src/content/kijk-begrippen-' + (i + 1) + '.gen.ts'] = KOP + 'export const KIJK_TERMS_' + (i + 1) + ': Record<string, string[]> = {' + d.join(',') + '};\n'; });
  files[TERMS] = KOP + delen.map((_, i) => 'import { KIJK_TERMS_' + (i + 1) + " } from './kijk-begrippen-" + (i + 1) + ".gen.ts';\n").join('') +
    '/** Per kijkles de begrippen: [nl gewoon, nl vakwoorden, nl technisch, en gewoon, en vakwoorden, en technisch]. */\n' +
    'export const KIJK_TERMS: Record<string, string[]> = { ' + delen.map((_, i) => '...KIJK_TERMS_' + (i + 1)).join(', ') + ' };\n';
  return files;
}

