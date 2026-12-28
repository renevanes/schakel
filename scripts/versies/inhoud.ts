/**
 * De inhoud van alle lessen als vingerafdrukken per deel (src/les-versies-core.ts): kijklessen, codelessen en bouwlessen met hun theorie.
 * Alleen tekst, tekeningen en gegevens tellen, geen functies: een andere schrijfwijze van de code is geen nieuwe versie van de les.
 * Geen gemaakte lijsten nodig (src/content/*.gen.ts).
 */
import { createHash } from 'node:crypto';
import { KIJK_LOAD } from '../../src/content/kijk-index.ts';
import { KERNPUNTEN } from '../../src/content/kernpunten.ts';
import { lessonArt, makeArt } from '../../src/lesson-art.ts';
import { theory } from '../../src/content/theorie.ts';
import { theoryEn } from '../../src/content/en-theorie.ts';
import { course } from '../../src/content/course.ts';
import { beginner } from '../../src/content/course-beginner.ts';
import { lessonQuestions } from '../../src/content/lesson-questions.ts';
import { extraLessonQuestions } from '../../src/content/lesson-questions-extra.ts';
import { CODE_LESSONS } from '../../src/content/code-lessen.ts';
import { ROBOT_LESSONS } from '../../src/content/robot-lessen.ts';
import { SENSOR_LESSONS } from '../../src/content/sensor-lessen.ts';
import { PICO_LESSONS } from '../../src/content/pico-lessen.ts';
import { ESP32_LESSONS } from '../../src/content/esp32-lessen.ts';
import { bouwNl } from '../../src/content/nl-bouw.ts';
import { bouwEn } from '../../src/content/en-bouw.ts';
import type { LesStand, Scherm, Stand } from '../../src/les-versies-core.ts';

type Paar = readonly [string, string];
const isPaar = (x: unknown): x is Paar => Array.isArray(x) && x.length === 2 && x.every((s) => typeof s === 'string');
/** Gesorteerde sleutels en geen functies: de volgorde van velden zie je in de les niet. */
const vast = (x: unknown): unknown => (typeof x === 'function' ? undefined : Array.isArray(x) ? x.map(vast) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined && typeof v !== 'function').sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => [k, vast(v)])) : x);
/** Alleen de tekst in één taal: van elk paar [Nederlands, Engels] blijft er één over. */
const taal = (x: unknown, i: 0 | 1): unknown => (isPaar(x) ? x[i] : Array.isArray(x) ? x.map((y) => taal(y, i)) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, taal(v, i)])) : x);
const hash = (x: unknown): string => createHash('sha256').update(JSON.stringify(vast(x)) ?? '').digest('hex').slice(0, 8);
const nl = (x: unknown): string => hash(taal(x, 0));
/** Alle Engelse teksten achter elkaar, zonder de vorm eromheen: een nieuw veld in het lesformaat is geen andere vertaling. erbij zijn namen van niveaus, geen tekst. */
const engelsVan = (x: unknown): string[] => (isPaar(x) ? [x[1]] : x && typeof x === 'object' ? Object.entries(x).flatMap(([k, v]) => (k === 'erbij' ? [] : engelsVan(v))) : []);

/** Een tekening telt zonder de nummers die bij het tekenen vanzelf oplopen. */
const beeld = (html: string): string => (html ? hash(html.replace(/\b(id|for|href|aria-labelledby|aria-describedby)="[^"]*"/g, '').replace(/url\(#[^)]*\)/g, '')) : '');
const banken = (slug: string): unknown[] => [...(lessonQuestions[slug] ?? []), ...(extraLessonQuestions[slug] ?? [])];
const vragen = (slug: string, eigen: readonly unknown[]): string[] => [...eigen, ...banken(slug)].map(nl);

async function inhoud(): Promise<Stand> {
  const uit: Stand = {};
  const zet = (slug: string, l: Omit<LesStand, 'delen'> & { delen: Record<string, unknown> }): void => {
    uit[slug] = { ...l, delen: Object.fromEntries(Object.entries(l.delen).filter(([, v]) => v !== undefined && v !== null).map(([k, v]) => [k, hash(v)])) };
  };
  for (const mod of Object.keys(KIJK_LOAD).sort()) for (const l of await KIJK_LOAD[mod]()) {
    if (uit[l.slug]) continue;
    const kern = KERNPUNTEN[l.slug];
    zet(l.slug, {
      naam: l.title[0],
      schermen: l.cards.map((c, n): Scherm => [c.h[0], c.h[1], nl(c.p), nl(c.levels ?? null), beeld(lessonArt(l.slug, n) ?? '')]),
      delen: { doel: [taal(l.goal, 0), taal(l.learn, 0)], proef: taal(l.widget, 0), maak: l.make && [taal(l.make, 0), l.make.steps.map((_, n) => beeld(makeArt(l.slug, n) ?? ''))], kern: taal(kern, 0) },
      vragen: vragen(l.slug, l.quiz),
      engels: hash(engelsVan([vast(l), kern, banken(l.slug)])),
    });
  }
  for (const l of [...CODE_LESSONS, ...ROBOT_LESSONS, ...SENSOR_LESSONS, ...PICO_LESSONS, ...ESP32_LESSONS]) {
    const kern = KERNPUNTEN[l.slug];
    zet(l.slug, {
      naam: l.title[0], schermen: [],
      delen: { doel: [taal(l.goal, 0), taal(l.what, 0), taal(l.learn, 0), taal([l.levels.bouwer.learn, l.levels.maker.learn], 0)], stappen: taal(l.steps, 0), bouwplan: [l.solution, l.world, l.kit, l.omgeving, l.inputs], slot: [taal(l.snap, 0), taal(l.challenge, 0), taal(l.real, 0), taal([l.levels.bouwer.snap, l.levels.maker.snap], 0)], kern: taal(kern, 0) },
      vragen: vragen(l.slug, []),
      engels: hash(engelsVan([vast(l), kern, banken(l.slug)])),
    });
  }
  const bouw = bouwNl(), engels = bouwEn(bouw), modules = theory.flatMap((d) => d.modules);
  bouw.forEach((l, i) => {
    const e = engels[i], kern = KERNPUNTEN[l.slug], ch = course.find((c) => c.practice.lesson === l.id), gids = ch && beginner[ch.key], theorie = modules.filter((m) => m.lesson === l.slug);
    zet(l.slug, {
      naam: l.title,
      schermen: [
        ...(gids?.steps ?? []).map((s): Scherm => [s.title[0], s.title[1], nl([s.body, s.term ?? null]), nl(null), '']),
        ...theorie.flatMap((m) => m.cards.map((c, n): Scherm => [c.h, theoryEn[m.slug].cards[n][0], hash([c.p, c.goal, c.w]), nl(null), ''])),
      ],
      delen: {
        doel: [l.goal, l.tech, l.intro], stappen: l.steps.map((s) => [s.text, s.why, s.without]),
        bouwplan: { ...l, id: 0, slug: '', chapter: 0, estimate: 0, title: '', tech: '', goal: '', intro: 0, steps: l.steps.map((s) => [s.add, s.remove]), tryText: '', predict: 0, help: 0, snap: '', names: 0, deeper: 0, challenge: '', coach: '', expect: '' },
        proef: [l.tryText, l.predict, l.expect, gids && taal(gids.tryIt, 0)], slot: [l.snap, l.names, l.deeper, l.challenge, l.coach, ch && taal([ch.flow, ch.text], 0)], hulp: l.help, kern: taal(kern, 0),
      },
      vragen: [...vragen(l.slug, gids ? [gids.check] : []), ...theorie.flatMap((m) => m.quiz).map(hash)],
      engels: hash([e, engelsVan([kern, banken(l.slug), gids, ch]), theorie.map((m) => theoryEn[m.slug])]),
    });
  });
  return uit;
}

/** Alles is geladen voordat de module klaar is, want de module runner sluit daarna. */
export const stand = await inhoud();
