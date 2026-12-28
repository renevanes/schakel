import { describe, expect, it } from 'vitest';
import { BTN, CHIP, LED, NPN, R, W, allParts, terminals } from '../src/core.ts';
import { nl } from '../src/content/nl.ts';
import { t } from '../src/i18n.ts';
import { BASE, addPreviousSteps, inheritedParts, partsStillToRemove, buildProgress, layered, powered, stock, toolKey, compareLesson, diagnose, explain, flipPart, moveEnd, movePart, offBy, onProefbord, pinned, placeProblem, proefbordCircuit, rotatePart } from '../src/proefbord-core.ts';

const keys = (p: Parameters<typeof terminals>[0]) => terminals(p).map((h) => h.key);
const lamp = [R('L+:5', 'a5', 220), LED('c5', 'c8', 'red', 'D1'), W('a8', 'L-:8')];

describe('het proefbord: verschuiven en draaien', () => {
  it('schuift een onderdeel mee over het bord, ook over de gleuf', () => {
    expect(keys(movePart(R('a5', 'a9', 220), 1, 2)!)).toEqual(['b7', 'b11']);
    expect(keys(movePart(R('e5', 'e9', 220), 1, 0)!)).toEqual(['f5', 'f9']);
    expect(movePart(R('a1', 'a4', 220), 0, -1)).toBeNull();
    expect(movePart(BTN(5, 'K1'), 3, 2)).toMatchObject({ row: 7 });
    expect(movePart(NPN('j', 5), 1, 0)).toBeNull();
  });
  it('schrijft een plus-rij zonder rij voluit, zodat hij mee kan schuiven', () => {
    expect(pinned(W('L+', 'a7'))).toMatchObject({ from: 'L+:7', to: 'a7' });
  });
  it('draait een stroomrem een kwartslag en een lampje om', () => {
    expect(keys(rotatePart(R('c10', 'c14', 220))!)).toEqual(['c10', 'L+:10']);
    expect(keys(rotatePart(R('a10', 'd10', 220))!)).toEqual(['a10', 'a13']);
    expect(flipPart(LED('a5', 'a6', 'red', 'D1'))).toMatchObject({ a: 'a6', k: 'a5' });
    expect(rotatePart(CHIP('74HC08', 3, 'U1'))).toBeNull();
    expect(moveEnd(R('a5', 'a9', 220), 1, 'b12')).toMatchObject({ from: 'a5', to: 'b12' });
    expect(moveEnd(R('a5', 'a9', 220), 1, 'a5')).toBeNull();
  });
  it('weigert een plek die bezet is of buiten het bord valt', () => {
    expect(placeProblem([R('a5', 'a9', 220)], LED('a5', 'a6', 'red', 'D1'))).toBe('bezet');
    expect(placeProblem([], CHIP('74HC08', 28, 'U1'))).toBe('buiten');
    expect(placeProblem([], LED('b5', 'b6', 'red', 'D1'))).toBeNull();
  });
});

describe('het proefbord: wat er mis is en waarom', () => {
  it('ziet niets mis aan een goed lampje en legt uit welke weg de stroom neemt', () => {
    const c = proefbordCircuit(lamp), { leds, problems } = diagnose(c);
    expect(leds.D1).toBe(1);
    expect(problems).toEqual([]);
    expect(explain(c, {}, leds, problems)[0].text).toContain('220');
  });
  it('wijst bij kortsluiting het draadje aan dat het veroorzaakt', () => {
    const short = W('L+:12', 'L-:12'), { problems } = diagnose(proefbordCircuit([...lamp, short]));
    expect(problems[0]).toMatchObject({ level: 'fout', parts: [short] });
    expect(problems[0].why.length).toBeGreaterThan(20);
  });
  it('ziet een lampje zonder stroomrem en een lampje dat andersom zit', () => {
    const bare = LED('L+:3', 'L-:3', 'green', 'D2');
    expect(diagnose(proefbordCircuit([bare])).problems[0]).toMatchObject({ level: 'let', parts: [bare] });
    const turned = LED('c8', 'c5', 'red', 'D1');
    expect(diagnose(proefbordCircuit([lamp[0], turned, lamp[2]])).problems.map((p) => p.parts[0])).toContain(turned);
  });
  it('ziet een stroomrem met beide pootjes in dezelfde rij en een pootje dat los hangt', () => {
    const same = R('a5', 'c5', 220), loose = R('L+:20', 'a20', 1000);
    const { problems } = diagnose(proefbordCircuit([same, loose]));
    expect(problems.find((p) => p.parts[0] === same)?.level).toBe('fout');
    expect(problems.find((p) => p.parts[0] === loose)?.level).toBe('tip');
  });
  it('legt uit dat een blokje zonder stroom niets doet', () => {
    const chip = CHIP('74HC08', 5, 'U1'), { problems } = diagnose(proefbordCircuit([chip]));
    expect(problems[0]).toMatchObject({ level: 'fout', parts: [chip] });
    expect(problems[0].fix).toContain('14');
  });
});

describe('een les op het proefbord', () => {
  const les = nl.lessons.find((l) => l.slug === 'de-seinlamp')!;
  it('kan elke les met een schakeling op één bord openen', () => {
    expect(onProefbord(les)).toBe(true);
    expect(onProefbord(nl.lessons[0])).toBe(false);
    for (const l of nl.lessons.filter(onProefbord)) expect(diagnose(l, {}).problems.filter((p) => p.level === 'fout'), l.slug).toEqual([]);
  });
  it('kan ieder constructiebord laden, inclusief draden tussen meerdere borden', () => {
    const lessons = nl.lessons.filter(l => l.steps.length && !l.tour);
    expect(lessons.filter(l => !onProefbord(l)).map(l => l.slug)).toEqual([]);
    expect(lessons.some(l => (l.boards ?? 1) > 1)).toBe(true);
    for (const l of lessons.filter(onProefbord)) {
      expect(compareLesson(l, allParts(l).map(pinned)), l.slug).toEqual([]);
      const power = allParts(l).filter(p => p.t === 'power');
      const staged = addPreviousSteps(l, power, l.steps.length);
      expect(staged, l.slug).not.toBeNull();
      expect(buildProgress(l.steps, staged!).missing.flat(), l.slug).toEqual([]);
    }
  });
  it('laadt voor overgenomen bouwsels eerst de oude schakeling en laat de leerling de oude onderdelen verwijderen', () => {
    for (const lesson of nl.lessons.filter(l => l.steps[0]?.kept)) {
      const first = lesson.steps[0], old = inheritedParts(lesson.steps), remove = partsStillToRemove(first, old);
      expect(remove, lesson.slug).toHaveLength(first.remove!.length);
      /* Een les die alles laat staan heeft niets om weg te halen. */
      expect(remove.length > 0 || !first.remove!.length).toBe(true);
      expect(buildProgress([first], old).missing).toEqual([[]]);
      const next = old.filter(p => !remove.includes(p));
      expect(partsStillToRemove(first, next)).toEqual([]);
      expect(next).toEqual(first.add.map(pinned));
      expect(partsStillToRemove(first, allParts(lesson).map(pinned))).toEqual([]);
    }
  });
  it('houdt de bordnummers aan bij het plaatsen, bewegen en controleren', () => {
    const first = CHIP('74HC08', 5, 'U1'), second = CHIP('74HC08', 5, 'U2', 2);
    expect(placeProblem([first], second, 30, 2)).toBeNull();
    expect(placeProblem([first], second, 30, 1)).toBe('buiten');
    expect(buildProgress([{add:[first,second]}],[first]).missing).toEqual([[second]]);
    expect(movePart(second, 0, 1, 30)).toMatchObject({board:2,row:6});
    const wire = W('2:a5', '3:L+:7');
    expect(pinned(wire)).toMatchObject(wire);
    expect(movePart(wire, 0, 2, 30, -1)).toMatchObject(W('a7', '2:L+:9'));
  });
  it('vervangt geen eigen werk bij het klaarzetten van de vorige stappen', () => {
    const own = W('a3','a4');
    expect(addPreviousSteps(les, [own], 1)).toBeNull();
    const clear = W('a16','a17'), board = addPreviousSteps(les, [clear], 1);
    expect(board?.[0]).toBe(clear);
    expect(board).toHaveLength(2);
  });
  it('telt een onderdeel als goed als het in dezelfde rij zit, ook in een ander gaatje', () => {
    const start = allParts(les).filter((p) => p.t === 'power');
    expect(buildProgress(les.steps, start).missing.flat().length).toBe(allParts(les).length - 1);
    const all = allParts(les).map((p) => (p.t === 'led' ? moveEnd(p, 0, (p.a[0] === 'a' ? 'b' : 'a') + p.a.slice(1))! : p));
    expect(all.find((p) => p.t === 'led')).not.toEqual(allParts(les).find((p) => p.t === 'led'));
    expect(buildProgress(les.steps, all).missing.flat()).toEqual([]);
    const res = allParts(les).find((p) => p.t === 'res')!, lower = movePart(res, 0, 1);
    if (lower) expect(offBy(lower, res)).toBe(t('zit één rij te laag'));
  });
  it('doet de les zonder wijzigingen precies wat de les vraagt, en ziet het als je iets weghaalt', () => {
    expect(compareLesson(les, allParts(les).map(pinned))).toEqual([]);
    const withoutLed = allParts(les).filter((p) => p.t !== 'led');
    expect(compareLesson(les, withoutLed).length).toBeGreaterThan(0);
  });
  it('rekent licht en donker na uit de echte bedrading van het nachtlampje', () => {
    const lesson = nl.lessons.find(l => l.slug === 'het-nachtlampje')!;
    expect(diagnose(lesson, {N:false}).leds.D1).toBe(0);
    expect(diagnose(lesson, {N:true}).leds.D1).toBe(1);
    const changed = allParts(lesson).map(p => p.t === 'res' && p.ohm === 100000 ? {...p, from:'b10', to:'L-:10'} :
      p.t === 'ldr' ? {...p, from:'a10', to:'L+:10'} : p);
    const swapped = {...lesson, steps:[{add:changed}]};
    expect(diagnose(swapped, {N:false}).leds.D1).toBe(1);
    expect(diagnose(swapped, {N:true}).leds.D1).toBe(0);
  });
  it('houdt de vaste voeding op het vrije bord', () => {
    expect(proefbordCircuit([]).steps[0].add).toEqual(BASE);
  });
});

describe('het proefbord: gelaagd nakijken in de lessen', () => {
  it('meldt tijdens het bouwen geen fout die bij een latere stap hoort, en de hele les komt er goed door', () => {
    for (const L of nl.lessons.filter(onProefbord)) {
      const power = allParts(L).filter((p) => p.t === 'power');
      for (let k = 0; k < L.steps.length; k++) {
        const done = k === L.steps.length - 1, now = done ? k : k + 1;
        const list = [...power, ...L.steps.slice(0, k + 1).flatMap((s) => s.add).filter((p) => p.t !== 'power').map(pinned)];
        const { problems } = diagnose({ ...L, steps: [{ add: list }] });
        const shown = layered(problems, L.steps, now, done).filter((p) => p.level !== 'tip');
        expect(shown.map((p) => p.what), L.slug + ' na stap ' + (k + 1)).toEqual([]);
        if (!done && k + 1 < L.steps.findIndex((s) => s.add.some((p) => p.t === 'power'))) expect(powered(L.steps, now, false), L.slug).toBe(false);
      }
    }
  }, 30_000); // alle lessen stap voor stap: duurt langer nu het hoofdstuk De computer van Schakel erbij is
  it('zet stroom en werking pas aan bij de stap met de voeding, en een kortsluiting altijd', () => {
    const L = nl.lessons.find((l) => l.slug === 'je-eerste-lampje')!;
    expect(powered(L.steps, 0, false)).toBe(false);
    expect(powered(L.steps, 3, false)).toBe(true);
    const short = diagnose(proefbordCircuit([W('L+:5', 'L-:5')])).problems;
    expect(layered(short, L.steps, 0, false).map((p) => p.kind)).toEqual(['kort']);
    const noBrake = diagnose(proefbordCircuit([LED('a5', 'a6', 'red', 'D1'), W('L+:5', 'b5'), W('b6', 'L-:6')])).problems;
    expect(noBrake.some((p) => p.kind === 'rem')).toBe(true);
    expect(layered(noBrake, L.steps, 0, false).some((p) => p.kind === 'rem')).toBe(false);
    expect(layered(noBrake, [{ add: [], check: { add: ['rem'] } }], 0, false).some((p) => p.kind === 'rem')).toBe(true);
  });
  it('telt de onderdelen die de les klaarlegt', () => {
    const L = nl.lessons.find((l) => l.slug === 'de-seinlamp')!, s = stock(allParts(L));
    expect(Object.fromEntries(s)).toEqual({ wire: 1, btn: 1, 'res:220': 1, led: 1 });
    expect(toolKey(R('a1', 'a5', 1000))).toBe('res:1000');
  });
});
