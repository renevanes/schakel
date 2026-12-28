import { describe, expect, it } from 'vitest';
import { ESP32_MA, Runner, averageMa, emptyProgram, fillWifi, pair, toPython } from '../src/code-core.ts';
import { ESP32_CHAPTERS, ESP32_LESSONS } from '../src/content/esp32-lessen.ts';
import { PATHS, findCodeLesson, pathItems } from '../src/paths.ts';
import { nl } from '../src/content/nl.ts';
import { PAD_VERHALEN } from '../src/content/pad-verhaal.ts';
const verhaal = (k: string): string[] => PAD_VERHALEN.find((v) => v.pad === k)!.lessons.map((l) => l.slug);

const lesson = (slug: string) => ESP32_LESSONS.find((l) => l.slug === slug)!;
const py = (slug: string) => toPython(lesson(slug).solution, lesson(slug).kit);

describe('de ESP32', () => {
  it('maakt MicroPython met GPIO-nummers en een ADC met het volle bereik', () => {
    const code = py('zuinig-meten-esp32');
    expect(code).toContain('from machine import Pin, ADC, deepsleep');
    expect(code).toMatch(/ADC\(Pin\(3\), atten=ADC\.ATTN_11DB\)/);
    expect(code).toContain('deepsleep(10000)');
    expect(code).not.toMatch(/microbit|display|"LED"|deeptime/);
    expect(py('schakelaar-esp32')).toContain('Pin(5, Pin.OUT)');
  });
  it('zendt en ontvangt met ESP-NOW, zonder wifi-netwerk', () => {
    const code = py('bericht-esp32');
    expect(code).toContain('import network');
    expect(code).toContain('import espnow');
    expect(code).not.toMatch(/socket|WIFI_NAAM|deepsleep/);
    expect(code).toContain("IEDEREEN = b'\\xff' * 6");
    expect(code).toContain('stuur(1)');
    expect(code).toContain('radio.recv(0)');
    expect(code).toContain('bericht = int(data)');
  });
  it('een bericht van het ene bordje zet het lampje van het andere aan', () => {
    const l = lesson('bericht-esp32'), a = new Runner(l.solution, 1, undefined, l.kit), b = new Runner(l.solution, 2, undefined, l.kit);
    pair(a, b);
    a.advance(100); b.advance(100);
    a.press('A'); a.advance(40); b.advance(40);
    expect(b.board.out[0]).toBeTruthy();
    expect(a.board.out[0]).toBeFalsy();
  });
  it('slaapt diep: uitgangen uit, daarna begint het programma opnieuw met lege variabelen', () => {
    const l = lesson('zuinig-meten-esp32'), r = new Runner(l.solution, 1, undefined, l.kit);
    r.advance(100);
    expect(r.board.out[1]).toBeTruthy();
    r.advance(500);
    expect(r.board.asleep).toBe(true);
    expect(r.board.out[1]).toBeFalsy();
    r.advance(9700);
    expect(r.board.asleep).toBe(false);
    expect(r.board.out[1]).toBeTruthy();
    r.advance(60000);
    expect(averageMa(r.board)).toBeLessThan(1);
    expect(averageMa(r.board)).toBeGreaterThan(ESP32_MA.asleep);
  });
  it('maakt geen wifi als de les geen webpagina heeft', () => {
    expect(py('schakelaar-esp32')).not.toMatch(/network|socket/);
  });
  it('maakt een webpagina met knoppen die het programma als knop A en B ziet', () => {
    const code = py('lamp-via-telefoon');
    expect(code).toContain('import network');
    expect(code).toContain('import socket');
    expect(code).toContain('gevraagd = web()');
    expect(code).toContain("if gevraagd == 'A':");
    expect(code).toContain('Lamp aan');
    expect(code).toContain('WIFI_NAAM = "jouw-wifi"');
  });
  it('een echte knop en de knop op de pagina doen hetzelfde', () => {
    const code = py('slim-nachtlampje');
    expect(code).toContain('gevraagd = web()');
    expect(code).toContain('Automatisch');
    expect(code).toContain('Altijd uit');
  });
  it('vult de wifi in zonder dat aanhalingstekens de code breken', () => {
    const code = fillWifi(py('lamp-via-telefoon'), 'Thuis "boven"', 'ge\\heim\n');
    expect(code).toContain('WIFI_NAAM = "Thuis \\"boven\\""');
    expect(code).toContain('WIFI_WACHTWOORD = "ge\\\\heim"');
    expect(fillWifi(py('lamp-via-telefoon'))).toContain('WIFI_WACHTWOORD = "jouw-wachtwoord"');
  });
  it('drukt knop A in als de telefoon /a opvraagt', () => {
    const l = lesson('lamp-via-telefoon'), r = new Runner(l.solution, 1, undefined, l.kit);
    r.advance(100); r.press('A'); r.advance(100);
    expect(r.board.out[0]).toBeTruthy();
  });
});

describe('de ESP32-lessen', () => {
  it.each(ESP32_LESSONS.map((l) => [l.slug, l] as const))('%s: het voorbeeld slaagt, een leeg programma niet', (_, l) => {
    expect(l.check(() => new Runner(l.solution, 1, undefined, l.kit))).toBeNull();
    expect(l.check(() => new Runner(emptyProgram(), 1, undefined, l.kit))).not.toBeNull();
    expect(l.kit?.board).toBe('esp32');
  });
  it('heeft geldige hoofdstukken en staat in Zelf apparaten maken, bij Verdieping', () => {
    for (const l of ESP32_LESSONS) expect(ESP32_CHAPTERS.some((c) => c.key === l.chapter), l.slug).toBe(true);
    const items = pathItems(nl, PATHS.find((p) => p.key === 'maken')!), mine = [...verhaal('esp32'), ...ESP32_LESSONS.map((l) => l.slug)];
    expect(items.map((i) => i.slug).filter((s) => mine.includes(s))).toEqual(mine);
    expect(findCodeLesson('slim-nachtlampje')?.path.key).toBe('maken');
  });
});
