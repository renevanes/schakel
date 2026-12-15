import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { AANRAAK_DOELEN, KABEL_BEELDEN, KABEL_FPS, KABEL_GBIT, LCD_DOELEN, LIJN_BEELD, OLED_LCD, SIGNAAL_RONDES, TV_STAPPEN, CAMERA_STAPPEN, RGB_DOELEN, SCHERP_KEUZES, SCHERP_SCHERM, STAAF_KEGEL, VIDEO_PAREN, AFSTEM_SPOEL, AFSTEM_ZENDERS, ANTENNE_GOLVEN, ANTENNE_KEUZES, HOOG_LAAG, KLIF_KM, LUCHT_GOLVEN, ONTVANGER_BLOKKEN, APP_CHAPTER_ID, APP_LESSONS, APP_PARTS, BITS_GRENS, DAC_RIJ, MEET_KEUZES, MEET_TONEN, MP3_DELEN, STREAM_AANVOER, KLANK_DOELEN, OOR_GELUIDEN, ONWEER_SECONDEN, TOON_DOELEN, VERSTERKER } from '../src/content/apparaten-lessen';
import { PAD_VERHAAL_IDS } from '../src/content/pad-verhaal';
import { kabelBeste, kabelGbit, lcdDoor, signaalNiveaus, beeldje, nodigePixels, oogPuntje, scherpKeuze, verschil, afstemFreq, antenneLengte, digitaalKwaliteit, fmKwaliteit, gevonden, golflengte, DAC_WAARDEN, dacGetal, dacVolt, grootsteFout, haperingen, kleinsteBits, kleinsteVoorraad, laagsteMeetsnelheid, vangtToon, afronden, besteVersterking, afgeplat, isToon, onweerKm, oorVeilig, schuifNaarHz, uitTop, veiligeUren, zelfdeKlank, zelfdeToon } from '../src/apparaten-core';
import { PATHS } from '../src/paths';
import { VOEDING_WIDGETS } from '../src/voeding';

describe('pad Hoe apparaten werken', () => {
  it('heeft lessen met kaarten, niveaus en vragen', () => {
    const slugs = new Set<string>();
    for (const L of APP_LESSONS) {
      expect(L.slug.startsWith('app-'), L.slug).toBe(true);
      expect(slugs.has(L.slug), L.slug).toBe(false);
      slugs.add(L.slug);
      expect(L.cards.length, L.slug).toBeGreaterThanOrEqual(4);
      for (const c of L.cards) expect(c.levels, L.slug).toBeTruthy();
      expect(L.quiz.length, L.slug).toBeGreaterThanOrEqual(3);
      for (const q of L.quiz) { expect(q.a).toBe(0); expect(q.opts.length).toBe(4); }
    }
  });

  it('heeft voor elk proefje een werkend onderdeel', () => {
    const src = readFileSync('src/apparaten.ts', 'utf8');
    const m = src.match(/widgets: \{([^}]*)\}/);
    expect(m).toBeTruthy();
    const keys = m![1].split(',').map((x) => x.split(':')[0].trim());
    for (const L of APP_LESSONS) expect([...keys, ...Object.keys(VOEDING_WIDGETS)], L.slug).toContain(L.widget.w);
  });

  it('staat als pad met verhaal en hoofdstuk, en elk deel begint bij een bestaande les', () => {
    const p = PATHS.find((x) => x.key === 'apparaten');
    expect(p?.chapters).toEqual([PAD_VERHAAL_IDS.apparaten, APP_CHAPTER_ID]);
    for (const d of APP_PARTS) expect(APP_LESSONS.some((L) => L.slug === d.first), d.first).toBe(true);
  });

  it('rekent geluid goed uit', () => {
    expect(onweerKm(3)).toBe(1);
    expect(onweerKm(12)).toBe(4);
    for (const s of ONWEER_SECONDEN) expect(onweerKm(s)).toBeGreaterThan(0);
    expect(zelfdeToon(205, 4, [200, 4])).toBe(true);
    expect(zelfdeToon(230, 4, [200, 4])).toBe(false);
    expect(zelfdeToon(200, 3, [200, 4])).toBe(false);
    expect(TOON_DOELEN.length).toBeGreaterThan(0);
    expect(veiligeUren(85)).toBe(8);
    expect(veiligeUren(88)).toBe(4);
    for (const g of OOR_GELUIDEN) expect(typeof oorVeilig(g.db, g.uur)).toBe('boolean');
    expect(OOR_GELUIDEN.some((g) => oorVeilig(g.db, g.uur))).toBe(true);
    expect(OOR_GELUIDEN.some((g) => !oorVeilig(g.db, g.uur))).toBe(true);
    expect(isToon(19)).toBe(false);
    expect(isToon(20)).toBe(true);
    expect(schuifNaarHz(0)).toBe(1);
    expect(schuifNaarHz(100)).toBe(1000);
    expect(zelfdeKlank(KLANK_DOELEN[0], [...KLANK_DOELEN[0]])).toBe(true);
    expect(zelfdeKlank(KLANK_DOELEN[0], KLANK_DOELEN[1])).toBe(false);
  });

  it('vindt de grootste versterking zonder afplatten', () => {
    const v = besteVersterking(VERSTERKER.in, VERSTERKER.voeding);
    expect(v).toBe(16);
    expect(afgeplat(VERSTERKER.in, v, VERSTERKER.voeding)).toBe(false);
    expect(afgeplat(VERSTERKER.in, v + 1, VERSTERKER.voeding)).toBe(true);
    expect(uitTop(VERSTERKER.in, 30, VERSTERKER.voeding)).toBe(VERSTERKER.voeding);
  });

  it('rekent geluid als getallen goed uit', () => {
    expect(vangtToon(8000, 4000)).toBe(false);
    expect(vangtToon(44100, 20000)).toBe(true);
    expect(MEET_TONEN.map((f) => laagsteMeetsnelheid(f, MEET_KEUZES))).toEqual([4000, 8000, 16000, 44100]);
    expect(afronden(1, 3)).toBe(1);
    expect(afronden(-1, 3)).toBe(-1);
    expect(afronden(0.1, 1)).toBe(1);
    expect(grootsteFout(4)).toBeCloseTo(1 / 15);
    expect(kleinsteBits(BITS_GRENS)).toBe(5);
    for (let x = -1; x <= 1; x += 0.01) expect(Math.abs(afronden(x, 5) - x)).toBeLessThanOrEqual(grootsteFout(5) + 1e-9);
    expect(dacGetal([true, false, true, false])).toBe(10);
    expect(dacVolt(15)).toBe(5);
    for (const g of DAC_RIJ) expect(g).toBeLessThanOrEqual(DAC_WAARDEN.reduce((a, b) => a + b, 0));
    expect(haperingen(STREAM_AANVOER, 0)).toBeGreaterThan(0);
    expect(kleinsteVoorraad(STREAM_AANVOER)).toBe(4);
    expect(haperingen(STREAM_AANVOER, 4)).toBe(0);
    expect(haperingen(STREAM_AANVOER, 3)).toBeGreaterThan(0);
    expect(MP3_DELEN.some((d) => d.weg) && MP3_DELEN.some((d) => !d.weg)).toBe(true);
  });

  it('rekent radio goed uit', () => {
    expect(golflengte(100e6)).toBeCloseTo(3);
    for (const f of ANTENNE_GOLVEN) expect(ANTENNE_KEUZES.filter((m) => Math.abs(m - antenneLengte(f)) < 1e-6), String(f)).toHaveLength(1);
    // Elke zender is te vinden met de schuif van 20 tot 34 pF in stapjes van 0,05.
    for (const z of AFSTEM_ZENDERS) {
      let ok = false;
      for (let c = 20; c <= 34; c += 0.05) if (gevonden(afstemFreq(AFSTEM_SPOEL, +c.toFixed(2)), z)) ok = true;
      expect(ok, String(z)).toBe(true);
    }
    expect(afstemFreq(AFSTEM_SPOEL, 20)).toBeGreaterThan(108);
    expect(afstemFreq(AFSTEM_SPOEL, 34)).toBeLessThan(87.5);
    expect(digitaalKwaliteit(KLIF_KM - 1, KLIF_KM)).toBe(1);
    expect(digitaalKwaliteit(KLIF_KM, KLIF_KM)).toBe(0);
    expect(fmKwaliteit(KLIF_KM)).toBeGreaterThan(0);
    expect(ONTVANGER_BLOKKEN).toHaveLength(6);
    for (const lijst of [LUCHT_GOLVEN.map((g) => g.lucht), HOOG_LAAG.map((g) => g.hoog)]) expect(lijst.includes(true) && lijst.includes(false)).toBe(true);
  });

  it('rekent beeld goed uit', () => {
    expect(oogPuntje(300)).toBeCloseTo(0.0873, 3);
    expect(nodigePixels(70, 300)).toBe(803);
    expect(scherpKeuze(SCHERP_SCHERM.breedte, SCHERP_SCHERM.afstand, SCHERP_KEUZES)).toBe(1440);
    for (const d of RGB_DOELEN) for (const v of d.rgb) expect(v % 51).toBe(0);
    expect(VIDEO_PAREN.map((p) => verschil(beeldje(p.a), beeldje(p.b)))).toEqual([8, 0, 4, 64]);
    expect(CAMERA_STAPPEN).toHaveLength(6);
    expect(STAAF_KEGEL.some((x) => x.staaf) && STAAF_KEGEL.some((x) => !x.staaf)).toBe(true);
  });
  it('rekent televisie en schermen goed uit', () => {
    for (const r of LIJN_BEELD) expect(r).toMatch(/^[01]{6}$/);
    expect(LIJN_BEELD.every((r) => r.includes('1'))).toBe(true);
    for (const r of SIGNAAL_RONDES) {
      expect(new Set(r.lijnen).size).toBe(r.lijnen.length);
      expect(r.goed).toBeLessThan(r.lijnen.length);
      expect(signaalNiveaus(r.lijnen[r.goed])[0]).toBe(0);
    }
    // Elk doel van het LCD-proefje is te halen met de schuif van 0 tot 90 graden in stappen van 5, en de schuif begint niet op een doel.
    for (const d of LCD_DOELEN) expect(Array.from({ length: 19 }, (_, i) => lcdDoor(i * 5)).includes(d), String(d)).toBe(true);
    expect(LCD_DOELEN.includes(lcdDoor(30))).toBe(false);
    expect(OLED_LCD.some((x) => x.oled) && OLED_LCD.some((x) => !x.oled)).toBe(true);
    expect(kabelGbit(1920, 1080, 60)).toBeCloseTo(2.99, 2);
    expect(kabelBeste(KABEL_BEELDEN, KABEL_FPS, KABEL_GBIT)).toEqual([2, 1]);
    expect(kabelGbit(3840, 2160, 120)).toBeGreaterThan(KABEL_GBIT);
    expect(TV_STAPPEN).toHaveLength(6);
    for (const [r, k] of AANRAAK_DOELEN) { expect(r).toBeLessThan(6); expect(k).toBeLessThan(6); }
  });
});
