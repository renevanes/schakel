/**
 * SCORM-koppeling (src/scorm-core.ts, src/scorm-manifest.ts): Schakel meldt het leerplatform alleen afgerond en tijd (AGENTS.md).
 */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { MAG_MELDEN, doelPagina, doelParameters, leesDoel, scormSessie, scormTijd, zoekApi, type ScormApi, type Venster } from '../src/scorm-core.ts';
import { maakManifest } from '../src/scorm-manifest.ts';
import { manifest } from '../scripts/scorm/manifest.ts';
import { LEER_ROUTES } from '../src/content/leerroutes.ts';

function nepLms(status = 'not attempted', init = 'true') {
  const data: Record<string, string> = { 'cmi.core.lesson_status': status };
  const log: string[][] = [];
  const api: ScormApi = {
    LMSInitialize: () => (log.push(['init']), init),
    LMSFinish: () => (log.push(['finish']), 'true'),
    LMSGetValue: (k) => (log.push(['get', k]), data[k] ?? ''),
    LMSSetValue: (k, v) => { log.push(['set', k, v]); data[k] = v; return 'true'; },
    LMSCommit: () => (log.push(['commit']), 'true'),
    LMSGetLastError: () => '0',
  };
  return { api, data, log };
}

describe('SCORM', () => {
  it('vindt het aanspreekpunt in een omliggend venster of de opener', () => {
    const { api } = nepLms();
    const top: Venster = { API: api }; top.parent = top;
    const midden: Venster = { parent: top }, kind: Venster = { parent: midden };
    expect(zoekApi(kind)).toBe(api);
    const los: Venster = { opener: kind }; los.parent = los;
    expect(zoekApi(los)).toBe(api);
    const alleen: Venster = {}; alleen.parent = alleen;
    expect(zoekApi(alleen)).toBeUndefined();
  });

  it('schrijft tijd als HHHH:MM:SS.SS', () => {
    expect(scormTijd(0)).toBe('0000:00:00.00');
    expect(scormTijd(3_723_450)).toBe('0001:02:03.45');
    expect(scormTijd(-5)).toBe('0000:00:00.00');
  });

  it('leest het doel uit het startadres en schrijft het terug', () => {
    expect(leesDoel('?doel=route-ai-op-het-werk&maat=kort')).toEqual({ soort: 'route', key: 'ai-op-het-werk', maat: 'kort' });
    expect(leesDoel('?doel=route-ai-op-het-werk')).toEqual({ soort: 'route', key: 'ai-op-het-werk', maat: 'volledig' });
    expect(leesDoel('?doel=hoofdstuk-veilig')).toEqual({ soort: 'hoofdstuk', id: 'veilig' });
    expect(leesDoel('?doel=<script>')).toBeUndefined();
    expect(leesDoel('')).toBeUndefined();
    const d = { soort: 'route', key: 'x', maat: 'vak' } as const;
    expect(leesDoel(doelParameters(d))).toEqual(d);
    expect(doelPagina(d)).toBe('#route-x');
    expect(doelPagina({ soort: 'hoofdstuk', id: 'h' })).toBe('#organisatie/h');
  });

  it('meldt alleen afgerond en tijd, en afgerond maar één keer', () => {
    const { api, log, data } = nepLms();
    let af = false, t = 1000;
    const s = scormSessie(api, () => af, () => t);
    expect(data['cmi.core.lesson_status']).toBe('incomplete');
    s.kijk();
    expect(data['cmi.core.lesson_status']).toBe('incomplete');
    af = true; s.kijk(); s.kijk();
    expect(log.filter((x) => x[0] === 'set' && x[2] === 'completed')).toHaveLength(1);
    t = 1000 + 65_000; s.sluit(); s.sluit();
    expect(data['cmi.core.session_time']).toBe('0000:01:05.00');
    expect(log.filter((x) => x[0] === 'finish')).toHaveLength(1);
    for (const x of log.filter((y) => y[0] === 'set')) expect(MAG_MELDEN as readonly string[]).toContain(x[1]);
    expect(MAG_MELDEN.some((k) => /score|interaction|suspend_data|objectives/.test(k))).toBe(false);
  });

  it('laat een afgerond onderdeel afgerond en doet niets zonder LMS-sessie', () => {
    const a = nepLms('completed');
    scormSessie(a.api, () => false).sluit();
    expect(a.data['cmi.core.lesson_status']).toBe('completed');
    const b = nepLms('not attempted', 'false');
    const s = scormSessie(b.api, () => true); s.kijk(); s.sluit();
    expect(b.log.filter((x) => x[0] === 'set')).toEqual([]);
  });

  it('src/scorm-core.ts schrijft nergens anders naar het LMS', () => {
    const src = readFileSync('src/scorm-core.ts', 'utf8') + readFileSync('src/scorm.ts', 'utf8');
    expect(src.match(/LMSSetValue\(/g)).toHaveLength(2); // in de interface en in zet()
    expect(src).not.toMatch(/cmi\.(core\.score|interactions|suspend_data|objectives)/);
  });

  it('maakt een manifest met één onderdeel per route of eigen hoofdstuk', () => {
    const alle = manifest({ versie: '1.0', bestanden: ['index.html'] });
    expect(alle.onderdelen).toHaveLength(LEER_ROUTES.length);
    expect(alle.xml).toContain('<schemaversion>1.2</schemaversion>');
    expect(alle.xml).toContain('adlcp:scormtype="sco" href="index.html"');
    expect(alle.xml.match(/<item /g)).toHaveLength(LEER_ROUTES.length);
    const twee = manifest({ versie: '1.0', bestanden: [], routes: [LEER_ROUTES[0].key, LEER_ROUTES[1].key], maat: 'kort' });
    expect(twee.xml).toContain('parameters="?doel=route-' + LEER_ROUTES[0].key + '&amp;maat=kort"');
    expect(() => manifest({ versie: '1.0', bestanden: [], routes: ['bestaat-niet'] })).toThrow(/Onbekende route/);
    const map: Record<string, string> = {};
    for (const f of ['organisatie.md', 'begrippen.md', 'lessen/werkplaats-de-oven-houdt-zijn-warmte.md', 'lessen/werkplaats-als-de-oven-alarm-geeft.md', 'lessen/werkplaats-inloggen-op-het-werk.md'])
      map[f] = readFileSync('docs/organisatie-voorbeeld/' + f, 'utf8');
    const org = manifest({ versie: '1.0', bestanden: [], org: map });
    expect(org.onderdelen.length).toBeGreaterThan(0);
    expect(org.xml).toMatch(/parameters="\?doel=hoofdstuk-[a-z0-9-]+"/);
    expect(org.xml).not.toContain('doel=route-');
    expect(() => maakManifest({ titel: 'x', versie: '1', onderdelen: [], bestanden: [] })).toThrow();
    expect(maakManifest({ titel: 'A & <B>', versie: '1', onderdelen: [{ titel: '"x"', doel: { soort: 'hoofdstuk', id: 'h' } }], bestanden: [] })).toContain('A &amp; &lt;B&gt;');
  });
});
