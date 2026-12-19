/**
 * Maakt src/content/kijk-index.gen.ts: de lijst van alle kijklessen zonder hun kaarten, vragen en proefjes. De lesgegevens
 * staan verdeeld over kijk-data-<n>.gen.ts, zodat geen bestand te groot wordt.
 * Klopt het bestand niet meer met de lessen, dan faalt deze test. Maak het opnieuw met: SCHRIJF=1 npx vitest run tests/kijk-index.test.ts
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'fs';
import { KIJK_LOAD } from '../src/content/kijk-index';
import { PC_CHAPTER, PC_CHAPTER_ID, PC_PARTS } from '../src/content/pc-lessen';
import { AI_CHAPTER, AI_CHAPTER_ID, AI_FIRST, AI_PARTS, AI_TECH_CHAPTER, AI_TECH_CHAPTER_ID, AI_TECH_PARTS, SOFTWARE_CHAPTER, SOFTWARE_CHAPTER_ID, SOFTWARE_PARTS } from '../src/content/ai-lessen';
import { PCB_CHAPTER, PCB_CHAPTER_ID, PCB_PARTS } from '../src/content/pcbouw-lessen';
import { NET_CHAPTER, NET_CHAPTER_ID, NET_PARTS, NET_SLUGS, VEILIG_CHAPTER, VEILIG_CHAPTER_ID, VEILIG_PARTS, VEILIG_SLUGS } from '../src/content/netwerk-lessen';
import { APP_CHAPTER, APP_CHAPTER_ID, APP_PARTS } from '../src/content/apparaten-lessen';
import { REKEN_CHAPTER, REKEN_CHAPTER_ID } from '../src/content/reken-lessen';
import { VERHAAL_CHAPTER, VERHAAL_CHAPTER_ID } from '../src/content/verhaal-lessen';
import { DIEP_CHAPTER, DIEP_CHAPTER_ID } from '../src/content/diep-lessen';
import { VAK_CHAPTER, VAK_CHAPTER_ID, VAK_PARTS } from '../src/content/vak-lessen';
import { GESCHIEDENIS_CHAPTER, GESCHIEDENIS_CHAPTER_ID, GESCHIEDENIS_PARTS } from '../src/content/geschiedenis-lessen';
import { TOEKOMST_CHAPTER, TOEKOMST_CHAPTER_ID } from '../src/content/toekomst-lessen';
import { IDEEEN_CHAPTER, IDEEEN_CHAPTER_ID, IDEEEN_PARTS } from '../src/content/ideeen-lessen';
import { SOFT_CHAPTER, SOFT_CHAPTER_ID } from '../src/content/software-lessen';
import { AIP_CHAPTER, AIP_CHAPTER_ID } from '../src/content/ai-programmeren-lessen';
import { SDATA_CHAPTER, SDATA_CHAPTER_ID } from '../src/content/sensor-data-lessen';
import { BEV_CHAPTER, BEV_CHAPTER_ID, BEV_PARTS } from '../src/content/beveiliging/pad';
import { RUIMTE_CHAPTER, RUIMTE_CHAPTER_ID, RUIMTE_PARTS } from '../src/content/ruimtevaart-lessen';
import { MAAK_CHAPTER, MAAK_CHAPTER_ID } from '../src/content/maken-uitleg-lessen';
import { PAD_VERHALEN, PAD_VERHAAL_IDS, padVerhaalChapter } from '../src/content/pad-verhaal';
import type { PcLesson } from '../src/content/pc-lessen';
import { notInReview } from '../src/herhalen-core';
import { collect } from '../src/begrippen-plekken';
import { findTerms } from '../src/begrippen-core';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';

const FILE = 'src/content/kijk-index.gen.ts', TERMS = 'src/content/kijk-begrippen.gen.ts';
type Src = [mod: string, id: number, chapter: unknown, parts?: unknown, slugs?: string[]];
const SOURCES: Src[] = [
  ['pc', PC_CHAPTER_ID, PC_CHAPTER, PC_PARTS], ['ai', AI_CHAPTER_ID, AI_CHAPTER, AI_PARTS], ['ai-tech', AI_TECH_CHAPTER_ID, AI_TECH_CHAPTER, AI_TECH_PARTS],
  ['software', SOFTWARE_CHAPTER_ID, SOFTWARE_CHAPTER, SOFTWARE_PARTS], ['pcb', PCB_CHAPTER_ID, PCB_CHAPTER, PCB_PARTS], ['net', NET_CHAPTER_ID, NET_CHAPTER, NET_PARTS, NET_SLUGS], ['net', VEILIG_CHAPTER_ID, VEILIG_CHAPTER, VEILIG_PARTS, VEILIG_SLUGS],
  ['app', APP_CHAPTER_ID, APP_CHAPTER, APP_PARTS], ['reken', REKEN_CHAPTER_ID, REKEN_CHAPTER], ['verhaal', VERHAAL_CHAPTER_ID, VERHAAL_CHAPTER],
  ['diep', DIEP_CHAPTER_ID, DIEP_CHAPTER], ['vak', VAK_CHAPTER_ID, VAK_CHAPTER, VAK_PARTS], ['geschiedenis', GESCHIEDENIS_CHAPTER_ID, GESCHIEDENIS_CHAPTER, GESCHIEDENIS_PARTS],
  ['toekomst', TOEKOMST_CHAPTER_ID, TOEKOMST_CHAPTER], ['ideeen', IDEEEN_CHAPTER_ID, IDEEEN_CHAPTER, IDEEEN_PARTS], ['soft', SOFT_CHAPTER_ID, SOFT_CHAPTER], ['aip', AIP_CHAPTER_ID, AIP_CHAPTER], ['sdata', SDATA_CHAPTER_ID, SDATA_CHAPTER], ['bev', BEV_CHAPTER_ID, BEV_CHAPTER, BEV_PARTS], ['ruimte', RUIMTE_CHAPTER_ID, RUIMTE_CHAPTER, RUIMTE_PARTS], ['maak', MAAK_CHAPTER_ID, MAAK_CHAPTER],
  ...PAD_VERHALEN.map((v): Src => ['verhalen', v.id, padVerhaalChapter(v), undefined, v.lessons.map((l) => l.slug)]),
];
const HEAVY = new Set(['cards', 'quiz', 'make', 'widget', 'learn']);
const light = (l: PcLesson) => {
  const skip = notInReview(l);
  return { ...Object.fromEntries(Object.entries(l).filter(([k]) => !HEAVY.has(k))), n: [l.cards.length, l.quiz.length, l.make ? l.make.steps.length : -1], ...(skip.length ? { noReview: skip } : {}) };
};

/** Per kijkles de begrippen in de gewone tekst, Met vakwoorden en Technisch, in het Nederlands en het Engels; verdeeld over kijk-begrippen-<n>.gen.ts. */
async function buildTerms(): Promise<Record<string, string>> {
  const out: Record<string, string[]> = {};
  for (const mod of Object.keys(KIJK_LOAD)) for (const l of await KIJK_LOAD[mod]()) {
    out[l.slug] = (['nl', 'en'] as const).flatMap((lang) => {
      const t = collect(l, lang, { main: [], bouwer: [], maker: [] }), g = (lang === 'en' ? en : nl).glossary;
      return (['main', 'bouwer', 'maker'] as const).map((k) => [...findTerms(t[k].join('\n'), g, lang)].sort().join(' '));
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
  files[TERMS] = KOP + delen.map((_, i) => 'import { KIJK_TERMS_' + (i + 1) + " } from './kijk-begrippen-" + (i + 1) + ".gen';\n").join('') +
    '/** Per kijkles de begrippen: [nl gewoon, nl vakwoorden, nl technisch, en gewoon, en vakwoorden, en technisch]. */\n' +
    'export const KIJK_TERMS: Record<string, string[]> = { ' + delen.map((_, i) => '...KIJK_TERMS_' + (i + 1)).join(', ') + ' };\n';
  return files;
}

/** Hoogstens zoveel tekens per bestand met lesgegevens, zodat elk bestand onder de grens van bestandsgrootte.test blijft. */
const DEEL = 100_000;
const KOP = '/* Gemaakt door tests/kijk-index.test.ts. Niet met de hand aanpassen: SCHRIJF=1 npx vitest run tests/kijk-index.test.ts */\n';

/** Het hoofdbestand met de nummers, en de lesgegevens verdeeld over kijk-data-<n>.gen.ts. */
async function build(): Promise<Record<string, string>> {
  const chapters = [];
  for (const [mod, id, chapter, parts, slugs] of SOURCES) {
    const all = await KIJK_LOAD[mod]();
    const lessons = slugs ? all.filter((l) => slugs.includes(l.slug)) : all;
    chapters.push({ mod, id, chapter, ...(parts ? { parts } : {}), lessons: lessons.map(light) });
  }
  const delen: string[][] = [[]];
  let maat = 0;
  for (const c of chapters) {
    const j = JSON.stringify(c);
    if (maat + j.length > DEEL && delen[delen.length - 1].length) { delen.push([]); maat = 0; }
    delen[delen.length - 1].push(j); maat += j.length;
  }
  const out: Record<string, string> = {};
  delen.forEach((d, i) => {
    out['src/content/kijk-data-' + (i + 1) + '.gen.ts'] = KOP + "import type { KijkIndexChapter } from './kijk-types';\n" +
      'export const KIJK_DATA_' + (i + 1) + ': KijkIndexChapter[] = [' + d.join(',') + '];\n';
  });
  const ids = { PC_CHAPTER_ID, AI_CHAPTER_ID, AI_TECH_CHAPTER_ID, SOFTWARE_CHAPTER_ID, PCB_CHAPTER_ID, NET_CHAPTER_ID, APP_CHAPTER_ID, REKEN_CHAPTER_ID, VERHAAL_CHAPTER_ID, DIEP_CHAPTER_ID, VAK_CHAPTER_ID, GESCHIEDENIS_CHAPTER_ID, TOEKOMST_CHAPTER_ID, IDEEEN_CHAPTER_ID, SOFT_CHAPTER_ID, AIP_CHAPTER_ID, SDATA_CHAPTER_ID, BEV_CHAPTER_ID, RUIMTE_CHAPTER_ID, VEILIG_CHAPTER_ID, MAAK_CHAPTER_ID };
  out[FILE] = KOP + "import type { KijkIndexChapter } from './kijk-types';\n" +
    delen.map((_, i) => 'import { KIJK_DATA_' + (i + 1) + " } from './kijk-data-" + (i + 1) + ".gen';\n").join('') +
    Object.entries(ids).map(([k, v]) => 'export const ' + k + ' = ' + v + ';\n').join('') +
    'export const AI_FIRST = ' + JSON.stringify(AI_FIRST) + ';\n' +
    'export const PAD_VERHAAL_IDS = ' + JSON.stringify(PAD_VERHAAL_IDS) + ' as const;\n' +
    'export const KIJK_DATA: KijkIndexChapter[] = [' + delen.map((_, i) => '...KIJK_DATA_' + (i + 1)).join(', ') + '];\n';
  return out;
}

describe('kijk-index', () => {
  it('kijk-index.gen.ts klopt met de lessen', async () => {
    const want = { ...(await build()), ...(await buildTerms()) };
    const GEN = /^kijk-(data|begrippen)-\d+\.gen\.ts$/;
    const oud = readdirSync('src/content').filter((f) => GEN.test(f)).map((f) => 'src/content/' + f);
    if (process.env.SCHRIJF) {
      for (const f of oud) if (!(f in want)) unlinkSync(f);
      for (const [f, inhoud] of Object.entries(want)) writeFileSync(f, inhoud);
    }
    for (const [f, inhoud] of Object.entries(want)) expect(existsSync(f) && readFileSync(f, 'utf8') === inhoud, f + ': maak het bestand opnieuw: SCHRIJF=1 npx vitest run tests/kijk-index.test.ts').toBe(true);
    expect(readdirSync('src/content').filter((f) => GEN.test(f)).map((f) => 'src/content/' + f).filter((f) => !(f in want)), 'oude bestanden: SCHRIJF=1 npx vitest run tests/kijk-index.test.ts').toEqual([]);
  }, 120_000);
});
