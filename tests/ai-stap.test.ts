import { describe, expect, it } from 'vitest';
import { ANIMALS, DAYS, clueSays, cluesOk, noorCycles, weightRight, weighted, BIKE_MODEL, CHANCE_START, CHECK_CLAIMS, FILM_CASES, FILM_GOAL, PIX_TARGET, PLACES, STEP_EXAMPLES, STEP_START, TOKEN_SENTENCES, WFW_STEPS, bikeModel, chanceGoal, filmSteps, learnOnce, nearestPlace, net2, pixSame, placeDist, shares, sunnyNo, wfwText } from '../src/ai-stap-core.ts';
import { AI_MAIN_LESSONS } from '../src/content/ai-lessen.ts';

/* De twaalf lessen die een begrip stap voor stap uitrekenen (src/lessen/ai/). */
const STAP = ['ai-wat-is-een-model', 'ai-reken-een-neuron-na', 'ai-een-leerstap-van-dichtbij', 'ai-een-netwerk-narekenen', 'ai-een-plaatje-is-getallen', 'ai-tekst-in-stukjes', 'ai-woorden-als-plekken', 'ai-van-scores-naar-kansen', 'ai-een-antwoord-woord-voor-woord', 'ai-een-antwoord-controleren', 'ai-waarom-neuronen', 'ai-wat-is-een-gewicht'];
const AI_STAP_LESSONS = AI_MAIN_LESSONS.filter((l) => STAP.includes(l.slug));

/* De getallen in de uitlegkaarten moeten kloppen met wat de proefjes uitrekenen (keuze Rene, 14 dec 2026). */
describe('stap-voor-staplessen van Hoe AI werkt', () => {
  it('staan alle tien in de hoofdroute, met vijf uitlegkaarten met niveauteksten en vier vragen', () => {
    expect(AI_STAP_LESSONS).toHaveLength(12);
    for (const l of AI_STAP_LESSONS) {
      expect(AI_MAIN_LESSONS.some((m) => m.slug === l.slug), l.slug).toBe(true);
      expect(l.cards.length, l.slug).toBeGreaterThanOrEqual(5);
      for (const c of l.cards) expect(c.levels?.bouwer && c.levels?.maker, l.slug + ' ' + c.h[0]).toBeTruthy();
      expect(l.quiz.length, l.slug).toBeGreaterThanOrEqual(4);
    }
  });
  it('kat of geen kat en de gewichten van Noor rekenen zoals de kaarten', () => {
    expect(clueSays([1, 1, -2, 0], ANIMALS[0].x)).toBe(true);
    expect(cluesOk([0, 0, 0, 0])).toBe(false);
    expect(cluesOk([0, 1, -1, 0])).toBe(true);
    expect(cluesOk([1, 1, -1, 0])).toBe(false);
    expect(weighted([6, 8], [1, 3])).toBe(7.5);
    expect(DAYS).toHaveLength(8);
    expect(DAYS.filter(noorCycles)).toHaveLength(3);
    expect(weightRight([1, 1, -2])).toBe(8);
    expect(weightRight([2, 1, -3])).toBe(8);
    expect(weightRight([0, 0, 0])).toBe(5);
  });
  it('het fietsmodel rekent zoals de kaart: vandaag 3 (ja), morgen −2 (nee)', () => {
    expect(BIKE_MODEL.threshold).toBe(2);
    expect(bikeModel([1, 1, 0])).toEqual({ sum: 3, yes: true });
    expect(bikeModel([0, 1, 1])).toEqual({ sum: -2, yes: false });
    expect(sunnyNo([1, 0, 1])).toBe(true);
    expect(sunnyNo([1, 1, 0])).toBe(false);
  });
  it('het filmneuron: grappig en lang geeft 2 (ja), met eng erbij 0 (nee)', () => {
    expect(filmSteps([1, 1, 0])).toEqual({ products: [3, -1, -0], sum: 2, yes: true });
    expect(filmSteps([1, 1, 1]).sum).toBe(0);
    expect(filmSteps([1, 1, 1]).yes).toBe(false);
    expect(FILM_CASES.length).toBeGreaterThan(FILM_GOAL);
  });
  it('één leerstap: fout +1 zet zon en warm op 1 en de drempel op 0; daarna zakt regen naar −1', () => {
    const a = learnOnce(STEP_START, STEP_EXAMPLES[0]);
    expect(a).toMatchObject({ sum: 0, guess: false, error: 1, after: true, next: { w: [1, 1, 0], threshold: 0 } });
    const b = learnOnce(a.next, STEP_EXAMPLES[1]);
    expect(b).toMatchObject({ guess: true, error: -1, after: false, next: { w: [1, 1, -1], threshold: 1 } });
  });
  it('het kleine netwerk is precies ANDERS (XOR)', () => {
    expect([[0, 0], [1, 0], [0, 1], [1, 1]].map((x) => net2(x).out)).toEqual([0, 1, 1, 0]);
    expect(net2([1, 0])).toMatchObject({ sa: 1, sb: -1, so: 2 });
  });
  it('het plaatje is 25 getallen en de woorden liggen zoals de kaart zegt', () => {
    expect(PIX_TARGET).toHaveLength(25);
    expect(pixSame([...PIX_TARGET])).toBe(true);
    const i = (nl: string) => PLACES.findIndex((p) => p.w[0] === nl);
    expect(placeDist(i('kat'), i('hond'))).toBe(1);
    expect(placeDist(i('kat'), i('bus'))).toBe(13);
    expect(placeDist(i('kat'), i('muis'))).toBe(2);
    expect(nearestPlace(i('kat'))).toBe(i('hond'));
  });
  it('kansen: 5, 2, 1 geeft 62,5%, en het doel 50% is haalbaar', () => {
    expect(shares(CHANCE_START)).toEqual([0.625, 0.25, 0.125]);
    expect(chanceGoal([6, 3, 3])).toBe(true);
    expect(chanceGoal(CHANCE_START)).toBe(false);
  });
  it('tekst in stukjes: het lange woord heeft de meeste stukjes per letter, en de punt heeft overal hetzelfde nummer', () => {
    for (const lang of ['nl', 'en'] as const) {
      const per = TOKEN_SENTENCES.map((s) => s[lang].length / s[lang].map((x) => x[0]).join('').length);
      expect(per.indexOf(Math.max(...per)), lang).toBe(2);
      expect(new Set(TOKEN_SENTENCES.flatMap((s) => s[lang].filter((x) => x[0] === '.').map((x) => x[1]))).size).toBe(1);
    }
  });
  it('het antwoord stukje voor stukje kiest steeds de grootste kans en eindigt met een punt', () => {
    for (const st of WFW_STEPS) {
      const p = st.top.map((x) => x[1]);
      expect(p[0]).toBe(Math.max(...p));
      expect(p.reduce((a, b) => a + b, 0)).toBeLessThanOrEqual(1);
    }
    expect(wfwText(WFW_STEPS.length, false)).toBe(' Zonlicht bevat alle kleuren. Blauw licht verstrooit het meest.');
    expect(wfwText(WFW_STEPS.length, true)).toBe(' Sunlight contains all colours. Blue light scatters the most.');
  });
  it('controleren: twee beweringen staan in de bron, twee niet', () => {
    expect(CHECK_CLAIMS.filter((c) => c.ok)).toHaveLength(2);
  });
});
