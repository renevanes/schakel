/**
 * Maakt de lijst van alle kijklessen zonder hun kaarten, vragen en proefjes (src/content/kijk-index.gen.ts, met de
 * lesgegevens verdeeld over kijk-data-<n>.gen.ts) en de begrippen per kijkles (kijk-begrippen*.gen.ts).
 * Deze bestanden staan niet in git: scripts/lijsten.mjs maakt ze voor dev, test, typecheck en build.
 */
import { KIJK_LOAD } from '../../src/content/kijk-index.ts';
import { PC_CHAPTER, PC_CHAPTER_ID, PC_PARTS } from '../../src/content/pc-lessen.ts';
import { AI_BOUW_CHAPTER, AI_BOUW_CHAPTER_ID, AI_BOUW_PARTS, AI_GEBRUIK_CHAPTER, AI_GEBRUIK_CHAPTER_ID, AI_GEBRUIK_PARTS, AI_WERELD_CHAPTER, AI_WERELD_CHAPTER_ID, AI_WERELD_PARTS, AI_WERK_CHAPTER, AI_WERK_CHAPTER_ID, AI_WERK_PARTS, AI_CHAPTER, AI_CHAPTER_ID, AI_FIRST, AI_PARTS, AI_TECH_CHAPTER, AI_TECH_CHAPTER_ID, AI_TECH_PARTS, SOFTWARE_CHAPTER, SOFTWARE_CHAPTER_ID, SOFTWARE_PARTS } from '../../src/content/ai-lessen.ts';
import { PCB_CHAPTER, PCB_CHAPTER_ID, PCB_PARTS } from '../../src/content/pcbouw-lessen.ts';
import { NET_CHAPTER, NET_CHAPTER_ID, NET_PARTS, NET_SLUGS, VEILIG_CHAPTER, VEILIG_CHAPTER_ID, VEILIG_PARTS, VEILIG_SLUGS } from '../../src/content/netwerk-lessen.ts';
import { APP_CHAPTER, APP_CHAPTER_ID, APP_PARTS } from '../../src/content/apparaten-lessen.ts';
import { ENERGIE_CHAPTER, ENERGIE_CHAPTER_ID, ENERGIE_PARTS } from '../../src/content/energie-lessen.ts';
import { WISKUNDE_CHAPTER, WISKUNDE_CHAPTER_ID, WISKUNDE_PARTS } from '../../src/content/wiskunde-lessen.ts';
import { REKEN_CHAPTER, REKEN_CHAPTER_ID } from '../../src/content/reken-lessen.ts';
import { VERHAAL_CHAPTER, VERHAAL_CHAPTER_ID } from '../../src/content/verhaal-lessen.ts';
import { DIEP_CHAPTER, DIEP_CHAPTER_ID } from '../../src/content/diep-lessen.ts';
import { VAK_CHAPTER, VAK_CHAPTER_ID, VAK_PARTS } from '../../src/content/vak-lessen.ts';
import { GESCHIEDENIS_CHAPTER, GESCHIEDENIS_CHAPTER_ID, GESCHIEDENIS_PARTS } from '../../src/content/geschiedenis-lessen.ts';
import { TOEKOMST_CHAPTER, TOEKOMST_CHAPTER_ID } from '../../src/content/toekomst-lessen.ts';
import { IDEEEN_CHAPTER, IDEEEN_CHAPTER_ID, IDEEEN_PARTS } from '../../src/content/ideeen-lessen.ts';
import { SOFT_CHAPTER, SOFT_CHAPTER_ID } from '../../src/content/software-lessen.ts';
import { AIP_CHAPTER, AIP_CHAPTER_ID } from '../../src/content/ai-programmeren-lessen.ts';
import { TAAL_CHAPTER, TAAL_CHAPTER_ID, TOOLS_CHAPTER, TOOLS_CHAPTER_ID } from '../../src/content/programmeertalen-lessen.ts';
import { SDATA_CHAPTER, SDATA_CHAPTER_ID } from '../../src/content/sensor-data-lessen.ts';
import { BEV_CHAPTER, BEV_CHAPTER_ID, BEV_PARTS } from '../../src/content/beveiliging/pad.ts';
import { RUIMTE_CHAPTER, RUIMTE_CHAPTER_ID, RUIMTE_PARTS } from '../../src/content/ruimtevaart-lessen.ts';
import { MAAK_CHAPTER, MAAK_CHAPTER_ID } from '../../src/content/maken-uitleg-lessen.ts';
import { PAD_VERHALEN, PAD_VERHAAL_IDS, padVerhaalChapter } from '../../src/content/pad-verhaal.ts';
import type { PcLesson } from '../../src/content/pc-lessen.ts';
import { notInReview } from '../../src/herhalen-core.ts';

export const FILE = 'src/content/kijk-index.gen.ts';
type Src = [mod: string, id: number, chapter: unknown, parts?: unknown, slugs?: string[]];
const SOURCES: Src[] = [
  ['pc', PC_CHAPTER_ID, PC_CHAPTER, PC_PARTS], ['ai', AI_CHAPTER_ID, AI_CHAPTER, AI_PARTS], ['ai-tech', AI_TECH_CHAPTER_ID, AI_TECH_CHAPTER, AI_TECH_PARTS], ['ai-bouw', AI_BOUW_CHAPTER_ID, AI_BOUW_CHAPTER, AI_BOUW_PARTS], ['ai-gebruik', AI_GEBRUIK_CHAPTER_ID, AI_GEBRUIK_CHAPTER, AI_GEBRUIK_PARTS], ['ai-wereld', AI_WERELD_CHAPTER_ID, AI_WERELD_CHAPTER, AI_WERELD_PARTS], ['ai-werk', AI_WERK_CHAPTER_ID, AI_WERK_CHAPTER, AI_WERK_PARTS],
  ['software', SOFTWARE_CHAPTER_ID, SOFTWARE_CHAPTER, SOFTWARE_PARTS], ['pcb', PCB_CHAPTER_ID, PCB_CHAPTER, PCB_PARTS], ['net', NET_CHAPTER_ID, NET_CHAPTER, NET_PARTS, NET_SLUGS], ['net', VEILIG_CHAPTER_ID, VEILIG_CHAPTER, VEILIG_PARTS, VEILIG_SLUGS],
  ['app', APP_CHAPTER_ID, APP_CHAPTER, APP_PARTS], ['energie', ENERGIE_CHAPTER_ID, ENERGIE_CHAPTER, ENERGIE_PARTS], ['wiskunde', WISKUNDE_CHAPTER_ID, WISKUNDE_CHAPTER, WISKUNDE_PARTS], ['reken', REKEN_CHAPTER_ID, REKEN_CHAPTER], ['verhaal', VERHAAL_CHAPTER_ID, VERHAAL_CHAPTER],
  ['diep', DIEP_CHAPTER_ID, DIEP_CHAPTER], ['vak', VAK_CHAPTER_ID, VAK_CHAPTER, VAK_PARTS], ['geschiedenis', GESCHIEDENIS_CHAPTER_ID, GESCHIEDENIS_CHAPTER, GESCHIEDENIS_PARTS],
  ['toekomst', TOEKOMST_CHAPTER_ID, TOEKOMST_CHAPTER], ['ideeen', IDEEEN_CHAPTER_ID, IDEEEN_CHAPTER, IDEEEN_PARTS], ['soft', SOFT_CHAPTER_ID, SOFT_CHAPTER], ['aip', AIP_CHAPTER_ID, AIP_CHAPTER], ['taal', TAAL_CHAPTER_ID, TAAL_CHAPTER], ['tools', TOOLS_CHAPTER_ID, TOOLS_CHAPTER], ['sdata', SDATA_CHAPTER_ID, SDATA_CHAPTER], ['bev', BEV_CHAPTER_ID, BEV_CHAPTER, BEV_PARTS], ['ruimte', RUIMTE_CHAPTER_ID, RUIMTE_CHAPTER, RUIMTE_PARTS], ['maak', MAAK_CHAPTER_ID, MAAK_CHAPTER],
  ...PAD_VERHALEN.map((v): Src => ['verhalen', v.id, padVerhaalChapter(v), undefined, v.lessons.map((l) => l.slug)]),
];
const HEAVY = new Set(['cards', 'quiz', 'make', 'widget', 'learn']);
const light = (l: PcLesson) => {
  const skip = notInReview(l);
  return { ...Object.fromEntries(Object.entries(l).filter(([k]) => !HEAVY.has(k))), n: [l.cards.length, l.quiz.length, l.make ? l.make.steps.length : -1], ...(skip.length ? { noReview: skip } : {}) };
};

/** Hoogstens zoveel tekens per bestand met lesgegevens, zodat elk bestand onder de grens van bestandsgrootte.test blijft. */
export const DEEL = 100_000;
export const KOP = '/* Gemaakt door scripts/lijsten.mjs (npm run lijsten). Staat niet in git; niet met de hand aanpassen. */\n';

/** Het hoofdbestand met de nummers, en de lesgegevens verdeeld over kijk-data-<n>.gen.ts. */
export async function build(): Promise<Record<string, string>> {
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
    out['src/content/kijk-data-' + (i + 1) + '.gen.ts'] = KOP + "import type { KijkIndexChapter } from './kijk-types.ts';\n" +
      'export const KIJK_DATA_' + (i + 1) + ': KijkIndexChapter[] = [' + d.join(',') + '];\n';
  });
  const ids = { PC_CHAPTER_ID, AI_CHAPTER_ID, AI_TECH_CHAPTER_ID, AI_BOUW_CHAPTER_ID, AI_GEBRUIK_CHAPTER_ID, AI_WERELD_CHAPTER_ID, AI_WERK_CHAPTER_ID, SOFTWARE_CHAPTER_ID, PCB_CHAPTER_ID, NET_CHAPTER_ID, APP_CHAPTER_ID, ENERGIE_CHAPTER_ID, WISKUNDE_CHAPTER_ID, REKEN_CHAPTER_ID, VERHAAL_CHAPTER_ID, DIEP_CHAPTER_ID, VAK_CHAPTER_ID, GESCHIEDENIS_CHAPTER_ID, TOEKOMST_CHAPTER_ID, IDEEEN_CHAPTER_ID, SOFT_CHAPTER_ID, AIP_CHAPTER_ID, TAAL_CHAPTER_ID, TOOLS_CHAPTER_ID, SDATA_CHAPTER_ID, BEV_CHAPTER_ID, RUIMTE_CHAPTER_ID, VEILIG_CHAPTER_ID, MAAK_CHAPTER_ID };
  out[FILE] = KOP + "import type { KijkIndexChapter } from './kijk-types.ts';\n" +
    delen.map((_, i) => 'import { KIJK_DATA_' + (i + 1) + " } from './kijk-data-" + (i + 1) + ".gen.ts';\n").join('') +
    Object.entries(ids).map(([k, v]) => 'export const ' + k + ' = ' + v + ';\n').join('') +
    'export const AI_FIRST = ' + JSON.stringify(AI_FIRST) + ';\n' +
    'export const PAD_VERHAAL_IDS = ' + JSON.stringify(PAD_VERHAAL_IDS) + ' as const;\n' +
    'export const KIJK_DATA: KijkIndexChapter[] = [' + delen.map((_, i) => '...KIJK_DATA_' + (i + 1)).join(', ') + '];\n';
  return out;
}

