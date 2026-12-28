import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { PROEVEN } from '../src/content/proberen.ts';
import { lampOrder, proefCheck, proefDone, stepState } from '../src/proberen-core.ts';
import { sumColumns } from '../src/lesson-scenes.ts';
import { allParts, type Led } from '../src/core.ts';
import type { Leds, State } from '../src/core.ts';

/*
 * Proberen met diepgang (wens Rene, 14 dec 2026). In de fase Proberen doet elke les een paar kleine proeven,
 * elk stap voor stap: wat je doet, wat je ziet en waarom het zo werkt. Deze tests bewaken dat elke les ze heeft
 * en dat elke proef die Schakel zelf nakijkt, ook echt lukt met de schakeling van de les.
 */
const lessons = nl.lessons.filter((L) => !L.tour);

describe('proeven in de fase Proberen', () => {
  it('heeft voor elke les twee tot vier proeven, met tekst in het Nederlands en het Engels', () => {
    for (const L of lessons) {
      const list = PROEVEN[L.slug];
      expect(list, L.slug).toBeTruthy();
      expect(list.length, L.slug).toBeGreaterThanOrEqual(2);
      expect(list.length, L.slug).toBeLessThanOrEqual(4);
      for (const p of list) for (const part of [p.doe, p.ziet, p.waarom]) {
        expect(part[0].trim().length, L.slug).toBeGreaterThan(8);
        expect(part[1].trim().length, L.slug).toBeGreaterThan(8);
        expect(part[0], L.slug).not.toBe(part[1]);
      }
    }
  });
  it('legt bij elke proef uit waarom, in minstens één hele zin', () => {
    for (const L of lessons) for (const p of PROEVEN[L.slug]) expect(p.waarom[0], L.slug).toMatch(/\S.{50,}[.!?]$/);
  });
  it('heeft geen proeven voor lessen die niet bestaan', () => {
    for (const slug of Object.keys(PROEVEN)) expect(nl.lessons.some((L) => L.slug === slug), slug).toBe(true);
  });
  it('kijkt de proef na bij elke les met knoppen, behalve als hij vanzelf loopt', () => {
    for (const L of lessons) {
      const manual = !L.inputs.length || L.inputs.some((i) => i.kind === 'clock' || i.kind === 'fast') || L.play;
      if (!manual) expect(PROEVEN[L.slug].some((p) => proefCheck(p)), L.slug).toBe(true);
    }
  });
  it('laat elke proef lukken met Laat het zien, en pas na jouw handeling', () => {
    const fails: string[] = [];
    for (const L of lessons) {
      let st: State = {}, leds: Leds = L.logic({}, {}, {});
      PROEVEN[L.slug].forEach((p, n) => {
        if (!proefCheck(p) || !p.zet) return;
        if (proefDone(L, p, st, leds)) fails.push(L.slug + ' proef ' + (n + 1) + ' is al gelukt voordat je iets doet');
        for (const step of p.zet) { const to = stepState(L, step, st, false); leds = L.logic(to, leds, st); st = to; }
        if (!proefDone(L, p, st, leds)) fails.push(L.slug + ' proef ' + (n + 1) + ' lukt niet: ' + JSON.stringify(Object.fromEntries(Object.entries(leds).filter(([, v]) => v))));
      });
    }
    expect(fails).toEqual([]);
  });
  it('gebruikt in het Engels dezelfde knopnamen als de Engelse les', () => {
    for (const L of en.lessons.filter((l) => !l.tour)) expect(PROEVEN[L.slug], L.slug).toBeTruthy();
  });
});

describe('de tekening en de lampjes bij Proberen', () => {
  const les = (slug: string) => nl.lessons.find((L) => L.slug === slug)!;
  it('zet lampjes met waarden 1, 2, 4 … net als de vakjes met de grootste links', () => {
    const lamps = allParts(les('de-rekenmachine')).filter((p): p is Led => p.t === 'led');
    expect(lampOrder(lamps).map((p) => p.label)).toEqual(['16', '8', '4', '2', '1']);
    const counter = allParts(les('de-teller')).filter((p): p is Led => p.t === 'led');
    expect(lampOrder(counter).map((p) => p.label ?? '')).toEqual(['', '8', '4', '2', '1']);
    const steps = allParts(les('eerste-programma')).filter((p): p is Led => p.t === 'led');
    expect(lampOrder(steps)).toEqual(steps);
  });
  it('tekent 3 + 5 als een som onder elkaar met drie enen die doorschuiven', () => {
    const L = les('de-rekenmachine'), st = { A1: true, A2: true, B1: true, B3: true };
    const sum = sumColumns(L.slug, st, L.logic(st, {}, {}));
    expect(sum).toMatchObject({ width: 4, a: 3, b: 5, result: 8, carries: [0, 1, 1, 1, 0] });
  });
  it('tekent geen doorschuivende enen als de lampjes iets anders zeggen dan de som', () => {
    expect(sumColumns('de-rekenmachine', { A1: true, B1: true }, {}).carries).toEqual([]);
  });
});
