import { describe, expect, it } from 'vitest';
import { PATHS } from '../src/paths';
import { routeOf } from '../src/content/leerroutes';
import { INTERESSES, KAART_LAGEN, KAART_LIJNEN, MANIEREN, kiesStart } from '../src/samenhang-core';

describe('Samenhangskaart en Waar begin ik?', () => {
  it('de lagen bevatten elk van de tien paden precies één keer', () => {
    const alle = KAART_LAGEN.flatMap((l) => l.paden);
    expect(alle.sort()).toEqual(PATHS.map((p) => p.key).sort());
    expect(new Set(alle).size).toBe(PATHS.length);
  });

  it('elke lijn op de kaart verbindt twee verschillende bestaande paden', () => {
    const keys = new Set(PATHS.map((p) => p.key));
    for (const [a, b] of KAART_LIJNEN) {
      expect(keys.has(a), a).toBe(true);
      expect(keys.has(b), b).toBe(true);
      expect(a).not.toBe(b);
    }
  });

  it('elke combinatie van manier en interesse geeft een bestaand primair en tweede advies in NL en EN', () => {
    const pathKeys = new Set(PATHS.map((p) => p.key));
    for (const m of MANIEREN) for (const it of INTERESSES) {
      const advies = kiesStart(m.key, it.key);
      for (const item of [advies.hoofd, advies.ook]) {
        if (item.soort === 'pad') expect(pathKeys.has(item.key as typeof PATHS[number]['key']), m.key + '/' + it.key + ' ' + item.key).toBe(true);
        else expect(routeOf(item.key), m.key + '/' + it.key + ' ' + item.key).toBeDefined();
        expect(item.reden[0].trim().length).toBeGreaterThan(10);
        expect(item.reden[1].trim().length).toBeGreaterThan(10);
        expect(item.reden[0]).not.toBe(item.reden[1]);
      }
      expect(advies.hoofd.soort + ':' + advies.hoofd.key).not.toBe(advies.ook.soort + ':' + advies.ook.key);
    }
  });
});
