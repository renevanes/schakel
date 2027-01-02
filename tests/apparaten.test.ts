import { readFileSync } from 'node:fs';
import { VLIEGEN_PROEVEN } from '../src/content/vliegen-proeven.ts';
import { TREIN_PROEVEN } from '../src/content/trein-proeven.ts';
import { KRACHT_PROEVEN } from '../src/content/kracht-proeven.ts';
import { LICHT_PROEVEN } from '../src/content/licht-proeven.ts';
import { FABRIEK_PROEVEN } from '../src/content/fabriek-proeven.ts';
import { PRINTEN_PROEVEN } from '../src/content/printen-proeven.ts';
import { describe, expect, it } from 'vitest';
import { BAND_KEUZES, BAND_RONDES, BLOK_KEUZES, BLOK_RONDES, DB_KEUZES, DB_RONDES, DCT_KEUZES, DCT_RONDES, RC_KEUZES, RC_RONDES, SHANNON_KEUZES, SHANNON_RONDES, ECHO_KEUZES, ECHO_RONDES, FOTO_STAPPEN, GPS_KEUZES, GPS_RONDES, SENSOREN, SENSOR_RONDES, TELEFOON_DELEN, TELEFOON_RONDES, IR_KNOPPEN, IR_RONDES, MAGNETRON_KEUZES, MAGNETRON_RONDES, PANNEN, WAS_OVERGANGEN, WAS_STANDEN, AANRAAK_DOELEN, KABEL_BEELDEN, KABEL_FPS, KABEL_GBIT, LCD_DOELEN, LIJN_BEELD, OLED_LCD, SIGNAAL_RONDES, TV_STAPPEN, CAMERA_STAPPEN, RGB_DOELEN, SCHERP_KEUZES, SCHERP_SCHERM, STAAF_KEGEL, VIDEO_PAREN, AFSTEM_SPOEL, AFSTEM_ZENDERS, ANTENNE_GOLVEN, ANTENNE_KEUZES, HOOG_LAAG, KLIF_KM, LUCHT_GOLVEN, ONTVANGER_BLOKKEN, APP_CHAPTER_ID, APP_LESSONS, APP_PARTS, BITS_GRENS, DAC_RIJ, MEET_KEUZES, MEET_TONEN, MP3_DELEN, STREAM_AANVOER, KLANK_DOELEN, OOR_GELUIDEN, ONWEER_SECONDEN, TOON_DOELEN, VERSTERKER } from '../src/content/apparaten-lessen.ts';
import { OPLADEN_MAG, POWERBANKS, POWERBANK_KEUZES, POWERBANK_MAX, THUIS_ACCU, THUIS_DAGEN, THUIS_KEUZES, CLIP_DOELEN, DYNAMO_DOEL, MOTOR_HALVE_SLAGEN, STAPPEN_RONDJE, STAP_HOEKEN, STAP_KEUZES, ACCU_GEBRUIK, ACCU_KEUZES, ACCU_MAH, BATTERIJ_DOELEN, CEL_VOLT, KWH_APPARATEN, KWH_KEUZES, NET_RONDES, NET_STAPPEN, OPSLAG_DUUR, TRAFO, TRAFO_DOELEN, WIND, WISSEL_DOELEN, WISSEL_TOP, ZON_HOOGTES } from '../src/content/energie-lessen.ts';
import { PAD_VERHAAL_IDS } from '../src/content/pad-verhaal.ts';
import { bandbreedte, blokSterkte, dbErbij, kantelHz, shannonMax, echoAfstand, gpsKm, bitsNaarPauzes, magnetronSec, pauzesNaarBits, volgendeStand, motorRichting, paperclips, stappenVoor, accuUren, wattuur, vanHetNet, kwh, netFreq, netSpanning, serieVolt, trafoVolt, windDeel, zonDeel, kabelBeste, kabelGbit, lcdDoor, signaalNiveaus, beeldje, nodigePixels, oogPuntje, scherpKeuze, verschil, afstemFreq, antenneLengte, digitaalKwaliteit, fmKwaliteit, gevonden, golflengte, DAC_WAARDEN, dacGetal, dacVolt, grootsteFout, haperingen, kleinsteBits, kleinsteVoorraad, laagsteMeetsnelheid, vangtToon, afronden, besteVersterking, afgeplat, isToon, onweerKm, oorVeilig, schuifNaarHz, uitTop, veiligeUren, zelfdeKlank, zelfdeToon } from '../src/apparaten-core.ts';
import { PATHS } from '../src/paths.ts';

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
      for (const q of L.quiz) { if (q.kind) expect(q.opts.length).toBeGreaterThanOrEqual(4); else { expect(q.a).toBe(0); expect(q.opts.length).toBe(4); } }
    }
  });

  it('heeft voor elk proefje een werkend onderdeel', () => {
    const src = readFileSync('src/apparaten.ts', 'utf8');
    const m = src.match(/widgets: \{([^}]*)\}/);
    expect(m).toBeTruthy();
    const keys = m![1].split(',').map((x) => x.split(':')[0].trim()).concat(Object.keys(VLIEGEN_PROEVEN), Object.keys(PRINTEN_PROEVEN), Object.keys(TREIN_PROEVEN), Object.keys(KRACHT_PROEVEN), Object.keys(LICHT_PROEVEN), Object.keys(FABRIEK_PROEVEN));
    for (const L of APP_LESSONS) expect(keys, L.slug).toContain(L.widget.w);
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
  it('rekent energie goed uit', () => {
    // Elk apparaat is te halen met 1 tot 6 cellen, en de eerste stand (1 cel) is nog geen doel.
    for (const d of BATTERIJ_DOELEN) expect([1, 2, 3, 4, 5, 6].some((n) => serieVolt(n, CEL_VOLT) === d.volt), String(d.volt)).toBe(true);
    expect(BATTERIJ_DOELEN.some((d) => d.volt === serieVolt(1, CEL_VOLT))).toBe(false);
    for (const g of ACCU_GEBRUIK) expect(ACCU_KEUZES.filter((k) => k === accuUren(ACCU_MAH, g.ma))).toHaveLength(1);
    expect(OPLADEN_MAG.some((x) => x.mag) && OPLADEN_MAG.some((x) => !x.mag)).toBe(true);
    // Elke powerbank heeft precies één goede keuze; minstens één mag mee en minstens één niet.
    expect(POWERBANKS.map((p) => wattuur(p.mah, p.volt))).toEqual([36, 74, 180]);
    for (const p of POWERBANKS) expect(POWERBANK_KEUZES.filter((k) => k === wattuur(p.mah, p.volt))).toHaveLength(1);
    expect(POWERBANKS.some((p) => wattuur(p.mah, p.volt) <= POWERBANK_MAX) && POWERBANKS.some((p) => wattuur(p.mah, p.volt) > POWERBANK_MAX)).toBe(true);
    // De thuisbatterij: genoeg over, te weinig over (winter) en een te kleine batterij.
    expect(THUIS_DAGEN.map((d) => vanHetNet(d.over, d.avond, THUIS_ACCU))).toEqual([0, 3, 2]);
    for (const d of THUIS_DAGEN) expect(THUIS_KEUZES.filter((k) => k === vanHetNet(d.over, d.avond, THUIS_ACCU))).toHaveLength(1);
    for (const a of KWH_APPARATEN) expect(KWH_KEUZES.filter((k) => k === kwh(a.w, a.uur)), String(a.w)).toHaveLength(1);
    expect(WISSEL_DOELEN.map((d) => netSpanning(d.ms, WISSEL_TOP))).toEqual([325, 0, -325]);
    expect(WISSEL_DOELEN.some((d) => d.ms === 2)).toBe(false);
    // Elk trafodoel is te halen met 1 tot 60 wikkelingen; de schuif begint op 40, geen doel.
    for (const v of TRAFO_DOELEN) expect(Array.from({ length: 60 }, (_, i) => trafoVolt(i + 1, TRAFO.wikkelingen, TRAFO.volt)).includes(v), String(v)).toBe(true);
    expect(TRAFO_DOELEN.includes(trafoVolt(40, TRAFO.wikkelingen, TRAFO.volt))).toBe(false);
    expect(NET_STAPPEN).toHaveLength(6);
    // De zon is recht te vangen met de schuif van 0 tot 90 in stappen van 5; de schuif begint op 45.
    for (const h of ZON_HOOGTES) { expect(zonDeel(90 - h, h)).toBe(1); expect((90 - h) % 5).toBe(0); expect(zonDeel(45, h)).toBeLessThan(1); }
    expect(windDeel(WIND.vol, WIND)).toBe(1);
    expect(windDeel(WIND.vol / 2, WIND)).toBeCloseTo(1 / 8);
    expect(windDeel(WIND.storm, WIND)).toBe(0);
    expect(OPSLAG_DUUR.some((x) => x.uren) && OPSLAG_DUUR.some((x) => !x.uren)).toBe(true);
    // Elk moment is in balans te brengen met 0 tot 12 GW gas, en de gas-stand van het vorige moment past niet meteen.
    let vorige = 0;
    for (const r of NET_RONDES) {
      const gas = r.vraag - r.zon - r.wind;
      expect(gas).toBeGreaterThanOrEqual(0); expect(gas).toBeLessThanOrEqual(12);
      expect(netFreq(r.zon + r.wind + gas, r.vraag)).toBe(50);
      expect(gas).not.toBe(vorige);
      vorige = gas;
    }
  });
  it('rekent magneten en motoren goed uit', () => {
    // Elk doel is te halen met de schuiven (0 tot 50 wikkelingen per 10, 0 tot 1 A per 0,2), en de beginstand is geen doel.
    for (const d of CLIP_DOELEN) {
      let ok = false;
      for (let n = 0; n <= 50; n += 10) for (let i = 0; i <= 5; i++) if (paperclips(n, i / 5) === d) ok = true;
      expect(ok, String(d)).toBe(true);
    }
    expect(CLIP_DOELEN.includes(paperclips(10, 0.2))).toBe(false);
    expect(Array.from({ length: MOTOR_HALVE_SLAGEN }, (_, i) => motorRichting(i))).toEqual(['+', '-', '+', '-']);
    expect(DYNAMO_DOEL % 5).toBe(0);
    for (const h of STAP_HOEKEN) expect(STAP_KEUZES.filter((k) => k === stappenVoor(h, STAPPEN_RONDJE))).toHaveLength(1);
  });
  it('rekent apparaten in huis goed uit', () => {
    expect(MAGNETRON_RONDES.map((r) => magnetronSec(r.ml, r.watt))).toEqual([105, 210, 420]);
    for (const r of MAGNETRON_RONDES) expect(MAGNETRON_KEUZES).toContain(magnetronSec(r.ml, r.watt));
    expect(PANNEN.some((p) => p.yes)).toBe(true);
    expect(PANNEN.some((p) => !p.yes)).toBe(true);
    // De overgangen lopen het hele programma rond: elke stand komt aan de beurt en het eindigt bij Klaar.
    let stand = 0;
    WAS_OVERGANGEN.forEach((o, i) => { expect(volgendeStand(WAS_OVERGANGEN, stand, i)).toBe(o.naar); stand = o.naar; });
    expect(stand).toBe(0);
    expect(new Set(WAS_OVERGANGEN.map((o) => o.van)).size).toBe(WAS_STANDEN.length);
    // Elke knop heeft een eigen code, en de pauzes lezen terug als dezelfde code.
    expect(new Set(IR_KNOPPEN.map((k) => k.code)).size).toBe(IR_KNOPPEN.length);
    for (const k of IR_KNOPPEN) expect(pauzesNaarBits(bitsNaarPauzes(k.code))).toBe(k.code);
    expect(new Set(IR_RONDES).size).toBe(IR_RONDES.length);
  });
  it('rekent waar ben je en je telefoon goed uit', () => {
    expect(GPS_RONDES.map(gpsKm)).toEqual([21000, 24000, 300]);
    for (const r of GPS_RONDES) expect(GPS_KEUZES.filter((k) => k === gpsKm(r))).toHaveLength(1);
    expect(ECHO_RONDES.map((r) => echoAfstand(r.v, r.t))).toEqual([1.7, 1500, 150000]);
    // Wie vergeet door twee te delen, kiest het dubbele: dat staat er ook tussen.
    for (const r of ECHO_RONDES) { expect(ECHO_KEUZES).toContain(echoAfstand(r.v, r.t)); expect(ECHO_KEUZES).toContain(echoAfstand(r.v, r.t) * 2); }
    for (const r of SENSOR_RONDES) expect(r.s).toBeLessThan(SENSOREN.length);
    expect(new Set(SENSOR_RONDES.map((r) => r.s)).size).toBe(SENSOREN.length);
    expect(new Set(TELEFOON_RONDES.map((r) => r.d)).size).toBe(TELEFOON_DELEN.length);
    expect(FOTO_STAPPEN).toHaveLength(6);
  });
  it('rekent de vakroute signalen goed uit', () => {
    expect(DB_RONDES.map(dbErbij)).toEqual([3, 10, 20]);
    expect(BLOK_RONDES.map(blokSterkte)).toEqual([0.33, 0, 0.2]);
    expect(RC_RONDES.map((r) => kantelHz(r.r, r.c))).toEqual([159, 16, 1592]);
    expect(BAND_RONDES.map((r) => bandbreedte(r.zwaai, r.toon))).toEqual([10, 180, 9]);
    expect(SHANNON_RONDES.map((sr) => shannonMax(1, sr))).toEqual([1, 2, 4]);
    expect(DCT_RONDES.map((n) => 64 / n)).toEqual([8, 16, 4]);
    for (const [goed, keuzes] of [[DB_RONDES.map(dbErbij), DB_KEUZES], [BLOK_RONDES.map(blokSterkte), BLOK_KEUZES], [RC_RONDES.map((r) => kantelHz(r.r, r.c)), RC_KEUZES], [BAND_RONDES.map((r) => bandbreedte(r.zwaai, r.toon)), BAND_KEUZES], [SHANNON_RONDES.map((sr) => shannonMax(1, sr)), SHANNON_KEUZES], [DCT_RONDES.map((n) => 64 / n), DCT_KEUZES]] as const)
      for (const g of goed) expect(keuzes.filter((k) => k === g)).toHaveLength(1);
  });
});

describe('Energie uitgerekend', () => {
  it('rekent accu, kabel, motor en zonnepaneel goed uit, en elk goed antwoord staat tussen de keuzes', async () => {
    const c = await import('../src/apparaten-core.ts');
    const d = await import('../src/content/apparaten/vakroute-energie.ts');
    expect(d.VAK_ACCU_RONDES.map(c.accuVak)).toEqual([15, 5, 504, 2]);
    for (const r of d.VAK_ACCU_RONDES) expect(d.VAK_ACCU_KEUZES).toContain(c.accuVak(r));
    expect(c.stroomBij(23000, 230)).toBe(100);
    expect(c.draadVerlies(100, 0.5)).toBe(5000);
    for (const r of d.VERLIES_RONDES) { const a = c.stroomBij(d.VERLIES_WATT, r.volt); expect(d.VERLIES_KEUZES).toContain(r.vraag === 'stroom' ? a : c.draadVerlies(a, d.VERLIES_OHM)); }
    expect(c.motorStroom(12, 0, 0.5)).toBe(24);
    for (const r of d.VAK_MOTOR_RONDES) expect(d.VAK_MOTOR_KEUZES).toContain('pwm' in r ? c.pwmVolt(d.VAK_MOTOR_VOLT, r.pwm) : c.motorStroom(d.VAK_MOTOR_VOLT, r.tegen, d.VAK_MOTOR_OHM));
    for (const p of d.PANEEL_PUNTEN) expect(d.PANEEL_KEUZES).toContain(c.paneelWatt(p));
    expect(c.bestePunt(d.PANEEL_PUNTEN)).toEqual([34, 9]);
  });
});
