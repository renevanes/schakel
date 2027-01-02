import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { AI_BOUW_LESSONS, AI_BOUW_PARTS, AI_GEBRUIK_LESSONS, AI_WERELD_LESSONS, AI_WERK_LESSONS, AI_CHAPTER_ID, AI_START, AI_LESSONS, AI_MAIN_LESSONS, AI_TECH_CHAPTER_ID, AI_TECH_LESSONS, AI_TECH_PARTS, SOFTWARE_CHAPTER_ID, SOFTWARE_LESSONS } from '../src/content/ai-lessen.ts';
import { AI_GEBRUIK_PROEVEN } from '../src/content/ai-gebruik-proeven.ts';
import { AI_WERELD_PROEVEN as WERELD_PROEVEN } from '../src/content/ai-wereld-proeven.ts';
import { AI_ONTSTAAN_PROEVEN } from '../src/content/ai-ontstaan-proeven.ts';
import { AI_DOORBRAAK_PROEVEN } from '../src/content/ai-doorbraak-proeven.ts';
import { AI_WERK_PROEVEN } from '../src/content/ai-werk-proeven.ts';
import { AI_BOUW_PROEVEN } from '../src/content/ai-bouw-proeven.ts';
import { AI_MEER_PROEVEN } from '../src/content/ai-meer-proeven.ts';
import { AI_VORM_PROEVEN } from '../src/content/ai-vorm-proeven.ts';
import { AI_MAAT_PROEVEN } from '../src/content/ai-maat-proeven.ts';
import { currentPath, isExtra, kijkOf, pathItems, pathOf, pathProgress } from '../src/paths.ts';
import { START_TRAIN, START_TEST, startGuess } from '../src/ai-start.ts';
import { BAD_WRITE, FILE_BYTES, TARGET_TRIANGLES, TRIANGLE_STEPS, asPixels, asText, fps, gameGoal, ownerOf, writeAs } from '../src/ai-software-core.ts';
import { CHATBOT_START, CHATBOT_STEPS, FIT_TEST, FIT_TRAIN, LAYER_START, RULE_OR_LEARNED, SHAPES, WORLD_CASES, WORLD_ISSUES, bestRound, isXor, oneNeuronXor, pixelFires, shapeGrid } from '../src/ai-core.ts';
import { BIKE, CORPUS, INPUTS3, LEARN_START, MUSIC_WAIT, SORT_TASKS, bestQuantum, bigrams, compile, firstWords, followers, isMajority, learnStep, learnedRight, osStats, runLines, schedule } from '../src/ai-core.ts';

const AI_WERELD_PROEVEN = { ...WERELD_PROEVEN, ...AI_ONTSTAAN_PROEVEN, ...AI_DOORBRAAK_PROEVEN };

describe('Hoe AI werkt', () => {
  it('behoudt alle kijklessen en voegt één instaples toe met uitleg, een proefje en vragen, in het Nederlands en het Engels', () => {
    expect(AI_LESSONS).toHaveLength(255);
    expect(new Set(AI_LESSONS.map((l) => l.slug)).size).toBe(255);
    expect(new Set(AI_LESSONS.map((l) => l.widget.w)).size).toBe(255);
    const src = readFileSync('src/ai.ts', 'utf8') + readFileSync('src/ai-motor.ts', 'utf8') + readFileSync('src/ai-taal.ts', 'utf8') + readFileSync('src/ai-zien.ts', 'utf8') + readFileSync('src/ai-eind.ts', 'utf8') + readFileSync('src/ai-fiets.ts', 'utf8') + readFileSync('src/ai-groei.ts', 'utf8') + readFileSync('src/ai-vorm.ts', 'utf8') + readFileSync('src/ai-gewicht.ts', 'utf8') + readFileSync('src/ai-score.ts', 'utf8') + readFileSync('src/ai-verhaal.ts', 'utf8') + readFileSync('src/ai-stap.ts', 'utf8') + readFileSync('src/ai-vak.ts', 'utf8') + readFileSync('src/ai-diep.ts', 'utf8') + readFileSync('src/ai-software.ts', 'utf8') + readFileSync('src/os.ts', 'utf8') + readFileSync('src/ai-praktijk.ts', 'utf8') + readFileSync('src/ai-denken.ts', 'utf8') + readFileSync('src/ai-data.ts', 'utf8');
    for (const l of AI_LESSONS) {
      expect(l.slug).toMatch(/^ai-[a-z0-9-]+$/);
      /* AI goed gebruiken en AI en de wereld: sorteer- en volgordespellen uit een beschrijving in content/ai-gebruik-proeven.ts en ai-wereld-proeven.ts. */
      if (l.widget.w in AI_GEBRUIK_PROEVEN || l.widget.w in AI_WERELD_PROEVEN || l.widget.w in AI_WERK_PROEVEN || l.widget.w in AI_BOUW_PROEVEN || l.widget.w in AI_MEER_PROEVEN || l.widget.w in AI_VORM_PROEVEN || l.widget.w in AI_MAAT_PROEVEN) expect({ ...AI_GEBRUIK_PROEVEN, ...AI_WERELD_PROEVEN, ...AI_WERK_PROEVEN, ...AI_BOUW_PROEVEN, ...AI_MEER_PROEVEN, ...AI_VORM_PROEVEN, ...AI_MAAT_PROEVEN }[l.widget.w], l.widget.w).toBeTruthy();
      else expect(src, l.widget.w).toContain('\n  ' + l.widget.w + ': ');
      expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(3);
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(3);
      const words = [l.title, l.goal, l.learn, l.widget.h, l.widget.p, l.widget.goal, ...l.cards.flatMap((c) => [c.h, c.p]), ...l.quiz.flatMap((q) => [q.q, q.why, ...q.opts])];
      for (const [a, b] of words) { expect(a.trim(), l.slug).not.toBe(''); expect(b.trim(), l.slug).not.toBe(''); }
      if (l.built) expect(nl.lessons.some((x) => x.slug === l.built!.slug), l.built.slug).toBe(true);
    }
  });
  it('is een eigen pad met hoofdstuk 10, in beide talen', () => {
    const p = pathOf('ai')!;
    expect(p.chapters).toEqual([AI_CHAPTER_ID]);
    expect(pathOf('ai-binnen')!.chapters).toContain(AI_TECH_CHAPTER_ID);
    for (const c of [nl, en]) expect(c.chapters.some((x) => x.id === AI_CHAPTER_ID)).toBe(true);
    const items = pathItems(nl, p);
    expect(items.filter((i) => !i.lesson).map((i) => i.href)).toEqual(AI_MAIN_LESSONS.map((l) => '#' + l.slug));
    expect(pathProgress(nl, { done: {} }, p).next?.slug).toBe(AI_START);
    expect(pathProgress(nl, { done: {} }, p).extra.total, 'alleen de twee bouwlessen op het prikbord zijn een extra').toBe(items.filter((i) => i.lesson).length);
    for (const ai of AI_LESSONS.filter((l) => l.bouw && nl.lessons.some((x) => x.slug === l.bouw))) {
      const at = items.findIndex((i) => i.slug === ai.slug);
      expect(items[at + 1].slug, ai.slug).toBe(ai.bouw);
    }
    expect(currentPath(nl, { done: {}, started: { [AI_LESSONS[3].slug]: 99 } }).key).toBe('ai');
    expect(readFileSync('src/main.ts', 'utf8')).toContain('renderAiLesson(h)');
  });
  it('houdt de compiler, het besturingssysteem, bestanden, geheugen en spellen in een extra route met hun oude links en voortgang', () => {
    const p = pathOf('computer')!;
    const chapters = pathItems(nl, p).filter((l) => l.chapter.key === String(SOFTWARE_CHAPTER_ID));
    const slugs = ['ai-van-woorden-naar-getallen', 'ai-het-besturingssysteem', 'ai-wat-een-bestand-is', 'ai-een-app-krijgt-geheugen', 'ai-hoe-een-spel-een-wereld-tekent'];
    expect(chapters.map((l) => l.href).slice(0, slugs.length)).toEqual(slugs.map((slug) => '#' + slug));
    for (const slug of slugs) expect(kijkOf(slug)?.id).toBe(SOFTWARE_CHAPTER_ID);
    expect(chapters.every((l) => isExtra(p, l))).toBe(true);
    expect(pathProgress(nl, { done: { [slugs[0]]: true } }, p).extra.done).toBe(1);
    expect([...AI_MAIN_LESSONS, ...AI_TECH_LESSONS, ...AI_BOUW_LESSONS, ...AI_GEBRUIK_LESSONS, ...AI_WERELD_LESSONS, ...AI_WERK_LESSONS, ...SOFTWARE_LESSONS].map((l) => l.slug).sort()).toEqual(AI_LESSONS.map((l) => l.slug).sort());
  });
  it('de proefjes van Van computer tot software kloppen: één rij bytes, een muur om elke app, en alleen de videokaart haalt het doel', () => {
    expect(asText(FILE_BYTES)).toBe('Robot!');
    expect(asPixels(FILE_BYTES)).toEqual([[82, 111, 98], [111, 116, 33]]);
    expect(ownerOf(BAD_WRITE)).toBe('muziek');
    expect(writeAs('spel', BAD_WRITE, true)).toEqual({ running: ['muziek', 'browser'] });
    expect(writeAs('spel', BAD_WRITE, false)).toEqual({ running: ['browser', 'spel'], broken: 'muziek' });
    expect(writeAs('spel', 12, false).running).toHaveLength(3);
    expect(TRIANGLE_STEPS).toContain(TARGET_TRIANGLES);
    expect(TRIANGLE_STEPS.some((n) => gameGoal(n, 'processor'))).toBe(false);
    expect(gameGoal(TARGET_TRIANGLES, 'videokaart')).toBe(true);
    expect(fps(TARGET_TRIANGLES, 'processor')).toBe(7);
  });
  it('voorspelt de twee aparte tekeningen echt anders na training met twee extra voorbeelden', () => {
    expect(START_TEST.some((a) => START_TRAIN.some((b) => b.pixels === a.pixels))).toBe(false);
    expect(startGuess(START_TEST[0], [])).toBeUndefined();
    expect(START_TEST.map((a) => startGuess(a, START_TRAIN.slice(0, 2))?.digit)).toEqual([0, 1]);
    expect(START_TEST.map((a) => startGuess(a, START_TRAIN)?.digit)).toEqual([1, 0]);
  });
  it('de compiler maakt een programma dat de computer van Schakel echt uitrekent', () => {
    const lines = compile([30, 12, 5], ['+', '-']);
    expect(lines.filter((l) => !l.data).map((l) => l.value)).toEqual([16 + 5, 32 + 6, 48 + 7, 80, 0]);
    expect(runLines(lines).out).toBe(37);
    expect(runLines(compile([20, 20, 2], ['+', '+'])).out).toBe(42);
  });
  it('het besturingssysteem: kleine beurten kosten wissels, grote laten de muziek haperen', () => {
    const one = osStats(schedule(1)), two = osStats(schedule(2)), three = osStats(schedule(3));
    expect(one.switches).toBeGreaterThan(two.switches);
    expect(two.wait).toBeLessThanOrEqual(MUSIC_WAIT);
    expect(three.wait).toBeGreaterThan(MUSIC_WAIT);
    expect(bestQuantum()).toBe(2);
  });
  it('een neuron met gewichten 1, 1, 1 en drempel 2 is de meerderheid, met drempel 3 niet', () => {
    expect(INPUTS3).toHaveLength(8);
    expect(isMajority([1, 1, 1], 2)).toBe(true);
    expect(isMajority([1, 1, 1], 3)).toBe(false);
    expect(isMajority([2, 1, 1], 3)).toBe(false);
  });
  it('het neuron leert alle fietsvoorbeelden goed', () => {
    let l = LEARN_START;
    for (let i = 0; i < 100 && !learnedRight(l).every(Boolean); i++) l = learnStep(l);
    expect(learnedRight(l).every(Boolean)).toBe(true);
    expect(l.steps).toBeLessThan(50);
    expect(BIKE).toHaveLength(7);
  });
  it('het taalmodel telt welke woorden na elkaar komen, en kan een zin van zes woorden maken', () => {
    for (const k of [0, 1]) {
      const lines = CORPUS.map((x) => x[k]), m = bigrams(lines);
      expect(firstWords(lines).length).toBeGreaterThan(1);
      expect(followers(m, firstWords(lines)[0]).length).toBeGreaterThan(1);
      expect(lines.some((x) => x.split(' ').length >= 6)).toBe(true);
    }
  });
  it('slim en veilig sorteert in drie bakken', () => {
    expect(new Set(SORT_TASKS.map((x) => x.bin)).size).toBe(3);
  });
  it('regels of geleerd: van allebei vier voorbeelden', () => {
    expect(RULE_OR_LEARNED.filter((x) => x.yes)).toHaveLength(4);
    expect(RULE_OR_LEARNED.filter((x) => !x.yes)).toHaveLength(4);
  });
  it('één neuron kan geen ANDERS zijn, drie neuronen in twee lagen wel', () => {
    expect(oneNeuronXor()).toBe(false);
    expect(isXor(LAYER_START)).toBe(false);
    expect(isXor([1, -1, 2])).toBe(true);
  });
  it('elke streepzoeker zegt alleen ja bij zijn eigen streep', () => {
    for (const s of SHAPES) for (const g of SHAPES) expect(pixelFires(shapeGrid(g), s), s + ' bij ' + g).toBe(s === g);
    expect(pixelFires(Array(9).fill(1), 'staand')).toBe(false);
  });
  it('oefenen en toetsen: de oefenscore stijgt, de toetsscore heeft een top in het midden', () => {
    expect(FIT_TRAIN.every((v, i) => i === 0 || v >= FIT_TRAIN[i - 1])).toBe(true);
    expect(FIT_TEST).toHaveLength(FIT_TRAIN.length);
    expect(bestRound()).toBeGreaterThan(1);
    expect(bestRound()).toBeLessThan(FIT_TRAIN.length);
  });
  it('de chatbotstappen beginnen door elkaar, en elk geval van AI en de wereld heeft een bestaand probleem', () => {
    expect([...CHATBOT_START].sort()).toEqual(CHATBOT_STEPS.map((_, i) => i));
    expect(CHATBOT_START.some((s, i) => s !== i)).toBe(true);
    for (const c of WORLD_CASES) expect(WORLD_ISSUES[c.right]).toBeTruthy();
    expect(new Set(WORLD_CASES.map((c) => c.right)).size).toBe(WORLD_ISSUES.length);
  });
});

describe('AI onder de motorkap: de rekenkern', () => {
  it('terugrekenen geeft dezelfde hellingen als een heel klein beetje schuiven', async () => {
    const { makeNet, grads, sampleLoss, predict, copyNet } = await import('../src/ai-nn.ts');
    for (const acts of [['sigmoid', 'sigmoid'], ['relu', 'lineair']] as const) {
      const n = makeNet([3, 4, 2], [...acts], 7), x = [0.3, -0.8, 0.5], t = [0.2, 0.9];
      const g = grads(n, x, t), eps = 1e-6;
      n.w.forEach((l, li) => l.forEach((r, j) => r.forEach((_, i) => {
        const up = copyNet(n), dn = copyNet(n); up.w[li][j][i] += eps; dn.w[li][j][i] -= eps;
        const num = (sampleLoss(predict(up, x), t) - sampleLoss(predict(dn, x), t)) / (2 * eps);
        expect(g.gw[li][j][i]).toBeCloseTo(num, 5);
      })));
    }
  });
  it('leert een ANDERS met twee lagen', async () => {
    const { makeNet, train, predict, lossOf } = await import('../src/ai-nn.ts');
    const data = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]].map(([a, b, y]) => ({ x: [a, b], t: [y] }));
    const n0 = makeNet([2, 3, 1], ['sigmoid', 'sigmoid'], 3), n = train(n0, data, 2, 3000);
    expect(lossOf(n, data)).toBeLessThan(lossOf(n0, data) / 10);
    for (const d of data) expect(Math.round(predict(n, d.x)[0])).toBe(d.t[0]);
  });
  it('rekent een laag als rij keer rij', async () => {
    const { matVec } = await import('../src/ai-nn.ts');
    expect(matVec([[1, 2, 0], [0, 1, 3]], [2, 1, 2])).toEqual([4, 7]);
  });
});

describe('Van score naar kans: de proefjes', () => {
  it('kan elk proefje af, en rekent hetzelfde als de lessen', async () => {
    const { GEWICHTEN_BEGIN, KANSEN, KETTINGEN, MAIL_OMA, MAIL_PRIJS, SCORES_BEGIN, aankomst, filterGoed, kansFout, kansenUit, mailScore } = await import('../src/ai-score-core.ts');
    const les = [1, 2, -4];
    expect([mailScore(MAIL_PRIJS, les), mailScore(MAIL_OMA, les)]).toEqual([4, -3]);
    expect([filterGoed(GEWICHTEN_BEGIN), filterGoed(les)]).toEqual([false, true]);
    expect(kansenUit(SCORES_BEGIN).kans.map((k) => Math.round(k * 100))).toEqual([67, 24, 9]);
    expect(kansenUit([4, 1, 0]).kans[0]).toBeGreaterThan(0.9);
    expect(KANSEN.map((p) => Math.round(kansFout(p) * 10) / 10)).toEqual([4.6, 3, 2, 1, 0.5, 0.1, 0]);
    for (const k of KETTINGEN) expect(k.keuzes.filter((n) => n === aankomst(k.schakels))).toHaveLength(1);
  });
});
describe('Van gewicht naar fout: de proefjes', () => {
  it('kan elk proefje af, en rekent hetzelfde als de lessen', async () => {
    const { DAL_GEWICHTEN, DOEL_MIN, DUW_GEWICHTEN, GEWICHT_BEGIN, GEWICHT_MAX, RITTEN, goedeKant, ritFout, zegt } = await import('../src/ai-gewicht-core.ts');
    const goed = DOEL_MIN / RITTEN[RITTEN.length - 1];
    expect(Number.isInteger(goed) && goed <= GEWICHT_MAX && goed !== GEWICHT_BEGIN).toBe(true);
    expect(zegt(5, 4)).toBe(20);
    expect(DAL_GEWICHTEN.map(ritFout)).toEqual([36, 16, 4, 0, 4, 16, 36]);
    expect(ritFout(5.1)).toBeCloseTo(4.84);
    expect(ritFout(3.1)).toBeCloseTo(3.24);
    expect(DUW_GEWICHTEN.map(goedeKant)).toEqual([-1, 1, -1, 1]);
  });
});

describe('AI onder de motorkap: de proefjes', () => {
  it('de beste lijn met stapjes van 0,5 heeft fout 1,25, en het begin is ver weg', async () => {
    const { bestLineLoss, lineLoss, LINE_START } = await import('../src/ai-core.ts');
    expect(bestLineLoss()).toBeCloseTo(1.25);
    expect(lineLoss(LINE_START.a, LINE_START.b)).toBeGreaterThan(100);
  });
  it('bergaf met de goede kant komt binnen tien stapjes beneden, bergop niet', async () => {
    const { VALLEY_START, valleyStep, downhill, atBottom } = await import('../src/ai-core.ts');
    let w = VALLEY_START, k = 0;
    while (!atBottom(w) && k < 10) { w = valleyStep(w, downhill(w)); k++; }
    expect(atBottom(w)).toBe(true);
    expect(valleyStep(VALLEY_START, 1)).toBeGreaterThan(VALLEY_START);
  });
  it('de leersnelheden laten elk gedrag zien, en precies één is het snelst', async () => {
    const { LEARN_RATES, rateResult, fastestRate } = await import('../src/ai-core.ts');
    expect(new Set(LEARN_RATES.map(rateResult))).toEqual(new Set(['traag', 'goed', 'schommelt', 'ontploft']));
    expect(fastestRate()).toBe(0.45);
  });
  it('terugrekenen in de keten klopt met de kettingregel en brengt de fout onder 0,01', async () => {
    const { CHAIN, CHAIN_DONE, chainCalc, chainLearn } = await import('../src/ai-core.ts');
    const g = chainCalc({ w1: CHAIN.w1, w2: CHAIN.w2, steps: 0 });
    expect([g.y, g.loss, g.dy, g.dw2, g.dw1]).toEqual([1, 4, -4, -2, -8]);
    let c = { w1: CHAIN.w1, w2: CHAIN.w2, steps: 0 };
    while (chainCalc(c).loss >= CHAIN_DONE && c.steps < 30) c = chainLearn(c);
    expect(c.steps).toBeLessThan(15);
  });
  it('de laag met de hand heeft precies één antwoord', async () => {
    const { MAT_W, MAT_GOAL, MAT_MAX } = await import('../src/ai-core.ts');
    const hits: number[][] = [];
    for (let a = 0; a <= MAT_MAX; a++) for (let b = 0; b <= MAT_MAX; b++) for (let c = 0; c <= MAT_MAX; c++) { const x = [a, b, c]; if (MAT_W.every((r, j) => r.reduce((s, w, i) => s + w * x[i], 0) === MAT_GOAL[j])) hits.push(x); }
    expect(hits).toEqual([[2, 1, 2]]);
  });
});

describe('AI onder de motorkap: netwerken die praten', () => {
  it('rekent met woorden: koning − man + vrouw is koningin, en meer', async () => {
    const { WORD_VECS, wordSum, WORD_SUM_START, WORD_SUM_GOAL } = await import('../src/ai-core.ts');
    const ix = (s: string) => WORD_VECS.findIndex((x) => x.w[0] === s);
    expect(wordSum(ix('koning'), ix('man'), ix('vrouw'))).toBe(ix('koningin'));
    expect(wordSum(ix('prins'), ix('jongen'), ix('meisje'))).toBe(ix('prinses'));
    expect(wordSum(ix('kitten'), ix('kat'), ix('hond'))).toBe(ix('puppy'));
    expect(wordSum(...WORD_SUM_START)).not.toBe(WORD_SUM_GOAL);
    expect(WORD_SUM_GOAL).toBe(ix('koningin'));
  });
  it('aandacht telt op tot 1 en hij kijkt het meest naar kat', async () => {
    const { attention, ATTN_WORDS, ATTN_GOAL } = await import('../src/ai-core.ts');
    for (let i = 0; i < ATTN_WORDS.length; i++) expect(attention(i).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
    const a = attention(ATTN_GOAL).slice(0, ATTN_GOAL);
    expect(a.indexOf(Math.max(...a))).toBe(1);
    expect(ATTN_WORDS[1]).toEqual(['kat', 'cat']);
    expect(ATTN_WORDS[ATTN_GOAL]).toEqual(['hij', 'it']);
  });
  it('de blokken maken de kansen steeds scherper, en tellen op tot 100', async () => {
    const { BLOCK_STAGES } = await import('../src/ai-core.ts');
    for (const s of BLOCK_STAGES) expect(s.p.reduce((a, b) => a + b, 0)).toBe(100);
    BLOCK_STAGES.forEach((s, i) => { if (i) expect(s.p[0]).toBeGreaterThan(BLOCK_STAGES[i - 1].p[0]); });
  });
  it('lage temperatuur kiest vijf keer hetzelfde, hoge temperatuur minstens drie woorden', async () => {
    const { sampleWords, TEMPS } = await import('../src/ai-core.ts');
    expect(new Set(sampleWords(TEMPS[0], 1)).size).toBe(1);
    const rounds = [1, 2, 3, 4, 5].map((r) => new Set(sampleWords(TEMPS[TEMPS.length - 1], r)).size);
    expect(rounds.some((n) => n >= 3)).toBe(true);
  });
  it('het venster vindt de naam alleen als hij erin past, in beide talen', async () => {
    const { windowAnswer, STORY, STORY_QUESTION, WINDOWS, STORY_NAME } = await import('../src/ai-core.ts');
    for (const k of [0, 1]) {
      const r = WINDOWS.map((n) => windowAnswer(STORY[k], STORY_QUESTION[k], n));
      expect(r[0].right).toBe(false);
      expect(r[r.length - 1].answer).toBe(STORY_NAME);
    }
  });
});

describe('AI onder de motorkap: zien, belonen en maken', () => {
  it('de buren zijn het soms oneens, maar niet op de startplek', async () => {
    const { FRUIT_MAX, FRUIT_START, knn, knnDiffers } = await import('../src/ai-core.ts');
    expect(knnDiffers(...FRUIT_START)).toBe(false);
    let spots = 0;
    for (let x = 0; x <= FRUIT_MAX[0]; x++) for (let y = 0; y <= FRUIT_MAX[1]; y++) if (knnDiffers(x, y)) spots++;
    expect(spots).toBeGreaterThan(2);
    expect(knn(6, 4, 1).vote).toBe(0);
    expect(knn(6, 4, 5).vote).toBe(1);
  });
  it('een boom met veren en vacht heeft alle dieren goed, de startboom niet', async () => {
    const { ANIMALS, TREE_START, treeScore } = await import('../src/ai-core.ts');
    expect(treeScore(TREE_START)).toBeLessThan(ANIMALS.length);
    expect(treeScore([2, -1, 3])).toBe(ANIMALS.length);
  });
  it('het filter vindt de staande randen van het huisje', async () => {
    const { CONV_SIZE, FILTERS, HOUSE, convMap } = await import('../src/ai-core.ts');
    const m = convMap(HOUSE, FILTERS[0].k);
    expect(m).toHaveLength(CONV_SIZE);
    expect(Math.max(...m.flat())).toBeGreaterThan(1);
    expect(Math.min(...m.flat())).toBeLessThan(-1);
  });
  it('de cijferherkenner herkent alle tien cijfers en leert bij', async () => {
    const { DIGITS, digitGuess, digitNet, digitTeach } = await import('../src/ai-core.ts');
    const n = digitNet();
    DIGITS.forEach((d, k) => expect(digitGuess(n, d).best).toBe(k));
    const odd = [...DIGITS[7]]; odd[0] = 0; odd[20] = 1; odd[21] = 1;
    expect(digitGuess(digitTeach(n, odd, 7), odd).best).toBe(7);
  });
  it('het robotje leert de kortste weg', async () => {
    const { Q_START, qEpisode, qPath, mazeShortest } = await import('../src/ai-core.ts');
    let s = Q_START();
    for (let i = 0; i < 100; i++) s = qEpisode(s);
    expect(qPath(s.q).length - 1).toBe(mazeShortest());
  });
  it('ruis weghalen eindigt bij het plaatje', async () => {
    const { NOISE_STEPS, SHAPES_8, denoise } = await import('../src/ai-core.ts');
    expect(denoise(0, NOISE_STEPS, 3)).toEqual(SHAPES_8[0].img);
    expect(denoise(0, 0, 3)).not.toEqual(SHAPES_8[0].img);
  });
  it('de cijferherkenner heeft 442 gewichten, en modellen groeien', async () => {
    const { MODEL_SIZES } = await import('../src/ai-core.ts');
    expect(MODEL_SIZES[1].params).toBe(442);
    for (let i = 1; i < MODEL_SIZES.length; i++) expect(MODEL_SIZES[i].params).toBeGreaterThan(MODEL_SIZES[i - 1].params);
  });
});

describe('AI onder de motorkap: opleiding en eindproject', () => {
  it('heeft zeven hoofddelen (Het verhaal voorop) en twee verdiepingsdelen die elk bij een les beginnen, in volgorde', async () => {
    const { AI_PARTS } = await import('../src/content/ai-lessen.ts');
    expect(AI_PARTS).toHaveLength(12);
    expect(AI_TECH_PARTS).toHaveLength(17);
    expect(AI_BOUW_PARTS).toHaveLength(9);
    for (const [parts, lessons] of [[AI_PARTS, AI_MAIN_LESSONS], [AI_TECH_PARTS, AI_TECH_LESSONS], [AI_BOUW_PARTS, AI_BOUW_LESSONS]] as const) {
      const at = parts.map((x) => lessons.findIndex((l) => l.slug === x.first));
      expect(at[0]).toBe(0);
      for (let i = 1; i < at.length; i++) expect(at[i]).toBeGreaterThan(at[i - 1]);
    }
    /* Het eindproject sluit het deel Verantwoord gebruiken en zelf maken af; de delen die er later bij kwamen (21 dec 2026) staan erachter. */
    expect(AI_MAIN_LESSONS[AI_MAIN_LESSONS.findIndex((l) => l.slug === AI_PARTS[10].first) - 1]?.slug).toBe('ai-eindproject');
  });
  it('een eindproject gaat heel door een link en leert eigen tekeningen', async () => {
    const { gridToPx, projDecode, projEncode, projReady, projScore, projTrain } = await import('../src/ai-core.ts');
    const shapes = [[0, 4, 6, 8, 12, 16, 18, 20, 24], [1, 2, 3, 5, 9, 10, 14, 15, 19, 21, 22, 23], [2, 7, 12, 17, 22]];
    const ex = shapes.flatMap((on, c) => [0, 1, 2, 3].map((k) => { const g = Array.from({ length: 25 }, (_, i) => (on.includes(i) ? 1 : 0)); if (k) g[(k * 7 + c) % 25] ^= 1; return { px: gridToPx(g), c, test: k === 3 }; }));
    const p = { names: ['kruis, groot', 'rondje', 'streep~'], ex };
    expect(projReady(p)).toBe(true);
    const back = projDecode(projEncode(p))!;
    expect(back).toEqual(p);
    expect(projDecode('kapot')).toBeUndefined();
    const s = projScore(projTrain(p, 8, 1.5, 200), p);
    expect(s.train[0]).toBe(s.train[1]);
    expect(s.test[0]).toBeGreaterThanOrEqual(2);
  });
});
