/** Ontdekken (src/ontdekken.ts): hoofdstukvragen, plekken om je heen en Verras me. */
import { describe, expect, it } from 'vitest';
import { HANDVOL, NIET_LOS, PROEF_LESSEN, alleHoofdstukken, hoofdstukVragen, kiesVragen, verrassing } from '../src/ontdekken-core.ts';
import { PLEKKEN } from '../src/content/plekken.ts';
import { ONDERWERPEN } from '../src/content/onderwerpen.ts';
import { PAD_PROGRAMMA } from '../src/content/pad-programma.ts';
import { nl } from '../src/content/nl.ts';
import { PATHS, homeOf, pathItems, pathTabs } from '../src/paths.ts';
import { heeftArt } from '../src/plek-art.ts';

describe('Ontdekken', () => {
  it('heeft voor elk hoofdstuk een vraag, in het Nederlands en het Engels', () => {
    const zonder = PATHS.flatMap((p) => pathTabs(nl, p).filter((x) => x.list.length && !(PAD_PROGRAMMA[p.key]?.vragen?.[x.id]?.length === 2)).map((x) => p.key + '/' + x.id));
    expect(zonder).toEqual([]);
    const alle = PATHS.flatMap((p) => pathTabs(nl, p).map((x) => p.key + '/' + x.id));
    expect(NIET_LOS.filter((x) => !alle.includes(x))).toEqual([]);
  });
  it('heeft bij elk onderwerp vragen, en elke vraag heeft een onderwerp', () => {
    const v = hoofdstukVragen(nl);
    expect(v.filter((x) => !x.onderwerpen.length).map((x) => x.id)).toEqual([]);
    expect(ONDERWERPEN.filter((o) => !v.some((x) => x.onderwerpen.includes(o.key))).map((o) => o.key)).toEqual([]);
  });
  it('brengt je van Start via een onderwerp en een hoofdstuk bij elke les', () => {
    const via = new Set(alleHoofdstukken(nl).filter((h) => h.onderwerpen.length).flatMap((h) => h.tab.list.map((l) => l.slug)));
    expect(PATHS.flatMap((p) => pathItems(nl, p).map((x) => x.slug)).filter((x) => !via.has(x))).toEqual([]);
  });
  it('toont een handvol vragen uit verschillende paden, en daarna andere', () => {
    const v = hoofdstukVragen(nl), een = kiesVragen(v, new Set()), twee = kiesVragen(v, new Set(een.map((x) => x.id)));
    expect(een.length).toBe(HANDVOL);
    expect(new Set(een.map((x) => x.pad.key)).size).toBe(HANDVOL);
    expect(twee.filter((x) => een.includes(x))).toEqual([]);
  });
  it('heeft bij Proberen plaatjes van lessen die bestaan', () => { for (const s of PROEF_LESSEN) expect(homeOf(nl, s), s).toBeTruthy(); });
  it('verrast met een les die bestaat', () => {
    for (let i = 0; i < 50; i++) expect(homeOf(nl, verrassing(nl, {}))).toBeTruthy();
    const alles = Object.fromEntries(PATHS.flatMap((p) => pathItems(nl, p).map((x) => [x.slug, 1]))), { 'app-de-magnetron': _, ...rest } = alles;
    expect(verrassing(nl, rest)).toBe('app-de-magnetron');
    expect(homeOf(nl, verrassing(nl, alles))).toBeTruthy();
  });
  it('wijst bij elk ding naar een bestaande les, met een tekening en een vak binnen de plaat dat groot genoeg is om op te tikken', () => {
    const dingen = PLEKKEN.flatMap((p) => p.dingen.map((d) => ({ p, d })));
    expect(dingen.filter(({ p, d }) => !homeOf(nl, d.les) || !heeftArt(p.key, d.key)).map(({ d }) => d.key)).toEqual([]);
    expect(dingen.filter(({ d: { vak: [x, y, w, h] } }) => x < 0 || y < 0 || x + w > 400 || y + h > 300 || Math.min(w, h) < 48).map(({ d }) => d.key)).toEqual([]);
    expect(new Set(dingen.map(({ d }) => d.les)).size).toBe(dingen.length);
  });
  it('laat vakken op één plek niet over elkaar vallen', () => {
    const over = PLEKKEN.flatMap((p) => p.dingen.flatMap((a, i) => p.dingen.slice(i + 1).filter((b) => {
      const [x, y, w, h] = a.vak, [x2, y2, w2, h2] = b.vak;
      return Math.min(x + w, x2 + w2) - Math.max(x, x2) > 4 && Math.min(y + h, y2 + h2) - Math.max(y, y2) > 4;
    }).map((b) => p.key + ': ' + a.key + ' en ' + b.key)));
    expect(over).toEqual([]);
  });
});
