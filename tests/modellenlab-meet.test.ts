import { describe, expect, it } from 'vitest';
import { FlashProblem, volg, type PortLike } from '../src/board-serial.ts';
import { MAX_NAAM } from '../src/modellenlab-basis.ts';
import { beste, toets as toetsGetal, type Getal } from '../src/modellenlab-core.ts';
import { IDEEEN, SENSOREN, gemeten, isVol, kolommen, leesMeting, meetCode, neemOp, zegtNu, type Meetbaar } from '../src/modellenlab-meet-core.ts';
import { inpakken, uitpakken } from '../src/modellenlab-pak.ts';
import { begin, bewaarNet, samples, stap, toets, verdeel, type Soort } from '../src/modellenlab-soort-core.ts';

const idee = (k: string): Meetbaar => IDEEEN.find((x) => x.sleutel === k)!.maak(0);

describe('meten met een bordje', () => {
  it('schrijft per bordje een programma dat alle sensoren op één regel zet', () => {
    expect(meetCode('microbit', ['kx', 'temp'])).toBe("from microbit import *\nwhile True:\n    print(accelerometer.get_x(), temperature(), sep=';')\n    sleep(200)\n");
    expect(meetCode('esp32', ['a0'])).toContain('a0 = ADC(Pin(34), atten=ADC.ATTN_11DB)');
    expect(meetCode('pico', ['temp', 'a1'])).toContain('chip = ADC(4)\na1 = ADC(Pin(27))');
    for (const b of ['microbit', 'pico', 'esp32'] as const) expect(meetCode(b, SENSOREN[b])).not.toContain('undefined');
  });
  it('leest hele regels en slaat halve over', () => {
    expect(leesMeting('12;-340.5', 2)).toEqual([12, -340.5]);
    for (const x of ['12', '12;', '12;x', '1;2;3', '', '1;1e9']) expect(leesMeting(x, 2), x).toBeNull();
    expect(gemeten([[10, 200], [11, 203], [12, 206]])).toEqual([11, 203]);
  });
  it('de ideeën zijn hele modellen, met een sensor of eigen invoer bij elke kolom', () => {
    for (const x of IDEEEN) for (const taal of [0, 1] as const) {
      const p = x.maak(taal);
      expect(uitpakken(inpakken(p))).toEqual(p);
      expect(x.bron).toHaveLength(kolommen(p).length);
      expect([p.titel, ...kolommen(p)].every((n) => n && n.length <= MAX_NAAM)).toBe(true);
    }
  });
  it('maakt het bereik ruimer als een meting er niet in past, en laat het oude model los', () => {
    const p = idee('plat') as Soort; p.m = { w: [], b: [], n: 1 };
    expect(neemOp(p, [20, 30], 0)).toBe(false);
    expect(neemOp(p, [1203.4, -5], 1)).toBe(true);
    expect(p.assen[0].tot).toBe(1204); expect(p.m).toBeUndefined();
    expect(uitpakken(inpakken(p))).toEqual(p);
    while (!isVol(p)) neemOp(p, [0, 0], 0);
    expect(uitpakken(inpakken(p))).not.toBeNull();
  });
  it('leert plat en scheef van tien metingen per soort en zegt het daarna zelf', () => {
    const p = idee('plat') as Soort;
    for (let i = 0; i < 10; i++) { const h = i * 0.63; neemOp(p, [80 * Math.cos(h), 80 * Math.sin(h)], 0); neemOp(p, [700 * Math.cos(h), 700 * Math.sin(h)], 1); }
    const d = samples(p, verdeel(p).oefen); let n = begin(p); for (let i = 0; i < 2000; i++) n = stap(n, d, p.maat);
    p.m = bewaarNet(n, 2000);
    expect(toets(p).toets).toBe(1);
    expect(zegtNu(p, [0, 0])).toMatchObject({ soort: 'Plat' });
    expect(zegtNu(p, [600, -300])).toMatchObject({ soort: 'Scheef' });
    expect(zegtNu(p, [NaN, 0])).toBeNull();
  });
  it('leert de draaiknop: bij het voorspellen is de uitkomst niet nodig', () => {
    const p = idee('knop') as Getal;
    for (let i = 0; i <= 10; i++) neemOp(p, [i * 10, i * 27], 0);
    p.m = { ...beste(p.rijen, [0]), n: 1 };
    expect(toetsGetal(p).oordeel).toBe('goed');
    expect((zegtNu(p, [50, NaN]) as { getal: number }).getal).toBeCloseTo(135, 0);
  });
});

/** Een nagebootst bordje dat na het programma regels blijft sturen tot Ctrl-C. */
function meetbord(regels: string[]) {
  const enc = new TextEncoder(), dec = new TextDecoder();
  let push: (s: string) => void = () => undefined, code = '', raw = false, loopt = false, dicht = false;
  const ontvangen: string[] = [];
  const readable = new ReadableStream<Uint8Array>({ start(c) { push = (s) => c.enqueue(enc.encode(s)); } });
  const writable = new WritableStream<Uint8Array>({
    write(b) {
      for (const ch of dec.decode(b)) {
        if (ch === '\x01') { raw = true; code = ''; push('raw REPL; CTRL-B to exit\r\n>'); }
        else if (ch === '\x02') { raw = false; ontvangen.push('uit'); }
        else if (ch === '\x03') loopt = false;
        else if (ch === '\x04') { if (raw) { ontvangen.push(code); push('OK'); loopt = true; void (async () => { for (const r of regels) { if (!loopt) return; push(r); await new Promise((x) => setTimeout(x, 5)); } })(); } else ontvangen.push('herstart'); }
        else if (raw) code += ch;
      }
    },
  });
  const port: PortLike = { async open() { /* open */ }, async close() { dicht = true; }, readable, writable };
  return { port, ontvangen, dicht: () => dicht };
}
describe('de verbinding tijdens het meten', () => {
  it('geeft elke regel door, schrijft niets naar het bordje en start het oude programma weer', async () => {
    const b = meetbord(['1;2\r\n', '3;', '4\r\n5;6\r\n', '7;8\r\n']), uit: string[] = [];
    await volg(b.port, 'print(1)\n', (r) => uit.push(r), () => uit.length >= 3, 500);
    expect(uit).toEqual(['1;2', '3;4', '5;6']);
    expect(b.ontvangen).toEqual(['print(1)\n', 'uit', 'herstart']);
    expect(b.dicht()).toBe(true);
  });
  it('meldt een fout in het programma en sluit de verbinding', async () => {
    const b = meetbord(['\x04Traceback (most recent call last):\r\n', "NameError: name 'microphone' isn't defined\r\n\x04>"]);
    const fout = await volg(b.port, 'x', () => undefined, () => false, 500).catch((e: unknown) => e);
    expect(fout).toBeInstanceOf(FlashProblem);
    expect(fout).toMatchObject({ code: 'fout-in-code', detail: "NameError: name 'microphone' isn't defined" });
    expect(b.dicht()).toBe(true);
  });
});
