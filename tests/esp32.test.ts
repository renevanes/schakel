import { describe, expect, it } from 'vitest';
import { Runner, emptyProgram, fillWifi, toPython } from '../src/code-core';
import { ESP32_CHAPTERS, ESP32_LESSONS } from '../src/content/esp32-lessen';
import { PATHS, findCodeLesson, pathItems } from '../src/paths';
import { nl } from '../src/content/nl';
import { PAD_VERHALEN } from '../src/content/pad-verhaal';
const verhaal = (k: string): string[] => PAD_VERHALEN.find((v) => v.pad === k)!.lessons.map((l) => l.slug);

const lesson = (slug: string) => ESP32_LESSONS.find((l) => l.slug === slug)!;
const py = (slug: string) => toPython(lesson(slug).solution, lesson(slug).kit);

describe('de ESP32', () => {
  it('maakt MicroPython met GPIO-nummers en een ADC met het volle bereik', () => {
    const code = py('lichtmeter-esp32');
    expect(code).toContain('from machine import Pin, ADC');
    expect(code).toMatch(/ADC\(Pin\(3\), atten=ADC\.ATTN_11DB\)/);
    expect(code).not.toMatch(/microbit|display|"LED"/);
    expect(py('hallo-esp32')).toContain('Pin(5, Pin.OUT)');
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
  it('heeft geldige hoofdstukken en staat in het pad ESP32', () => {
    for (const l of ESP32_LESSONS) expect(ESP32_CHAPTERS.some((c) => c.key === l.chapter), l.slug).toBe(true);
    const items = pathItems(nl, PATHS.find((p) => p.key === 'esp32')!);
    expect(items.map((i) => i.slug)).toEqual([...verhaal('esp32'), ...ESP32_LESSONS.map((l) => l.slug)]);
    expect(findCodeLesson('slim-nachtlampje')?.path.key).toBe('esp32');
  });
});
