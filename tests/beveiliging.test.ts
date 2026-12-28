import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { VEILIG_CHAPTER_ID } from '../src/content/netwerk-lessen.ts';
import { BEV_CHAPTER_ID, BEV_LESSONS, BEV_PARTS, CRIB, FEISTEL, KLADBLOK, SLEUTELWOORD, TOEVAL_RONDES, LAWINE_BEGIN, RASTER , KLOK_SOMMEN, KLOK_KEUZES, RSA_KLEIN, RSA_KEUZES, STEMPEL, LENGTE_RONDES, LENGTE_KEUZES, HYBRIDE_STAPPEN, HYBRIDE_START, QUANTUM_RIJEN , ACME_STAPPEN, ACME_START, TLS_VERSIES, TLS_START, HANDDRUK_STAPPEN, HANDDRUK_START, MIDDEN_RIJEN, CERT_BEWERINGEN, KETENS, INTREK_RIJEN, CT_RIJEN, VOORWAARTS_RIJEN, THUIS_RIJEN, WAARBIJ_RONDES, WAARBIJ_KEUZES } from '../src/content/beveiliging/pad.ts';
import { PAD_VERHAAL_IDS } from '../src/content/pad-verhaal.ts';
import { PATHS } from '../src/paths.ts';
import { HART, bitsVerschil, blokken, cbc, cribPlekken, ecb, feistel, feistelTerug, klein, rijGoed, schuifRij, sleutelVoor, slechtToeval, toevalsRij, vigenere, xorTekst , verjaardagKans, machtMod, omgekeerde, stempel } from '../src/beveiliging-core.ts';

describe('pad Beveiliging', () => {
  it('heeft lessen met kaarten, niveaus en vragen', () => {
    const slugs = new Set<string>();
    for (const L of BEV_LESSONS) {
      expect(L.slug.startsWith('bev-'), L.slug).toBe(true);
      expect(slugs.has(L.slug), L.slug).toBe(false);
      slugs.add(L.slug);
      expect(L.cards.length, L.slug).toBeGreaterThanOrEqual(4);
      for (const c of L.cards) expect(c.levels, L.slug).toBeTruthy();
      expect(L.quiz.length, L.slug).toBeGreaterThanOrEqual(3);
      for (const q of L.quiz) { if (q.kind) expect(q.opts.length).toBeGreaterThanOrEqual(4); else { expect(q.a).toBe(0); expect(q.opts.length).toBe(4); } }
    }
  });

  it('heeft voor elk proefje een werkend onderdeel', () => {
    const src = readFileSync('src/beveiliging.ts', 'utf8');
    for (const L of BEV_LESSONS) expect(src, L.widget.w).toMatch(new RegExp('\\n  ' + L.widget.w + ': '));
  });

  it('staat als pad met verhaal en hoofdstuk, en elk deel begint bij een bestaande les', () => {
    expect(PATHS.find((x) => x.key === 'beveiliging')?.chapters).toEqual([PAD_VERHAAL_IDS.beveiliging, VEILIG_CHAPTER_ID, BEV_CHAPTER_ID]);
    for (const d of BEV_PARTS) expect(BEV_LESSONS.some((L) => L.slug === d.first), d.first).toBe(true);
  });

  it('rekent het geheimschrift goed uit', () => {
    for (const [i, tekst] of SLEUTELWOORD.tekst.entries()) expect(vigenere(vigenere(tekst, SLEUTELWOORD.sleutel[i]), SLEUTELWOORD.sleutel[i], true)).toBe(tekst);
    expect(vigenere('EEEE', [10, 0, 19])).toBe('OEXO');
    expect(cribPlekken(CRIB.geheim, CRIB.woord)).toEqual([4]);
    for (const woorden of KLADBLOK.woorden) for (const w of woorden) expect(xorTekst(KLADBLOK.geheim, sleutelVoor(KLADBLOK.geheim, w))).toBe(w);
    expect(toevalsRij(7, 5)).toEqual([7, 6, 1, 8, 11]);
    for (const s of TOEVAL_RONDES) expect(toevalsRij(s, 4)[3]).toBe(slechtToeval(toevalsRij(s, 3)[2]));
  });

  it('draait de mini-DES terug met de sleutels andersom', () => {
    const [k1, k2] = FEISTEL.sleutels, uit = feistel(FEISTEL.blok, [k1, k2]);
    expect(feistelTerug(feistelTerug(uit, k2), k1)).toEqual(FEISTEL.blok);
    expect(feistelTerug(feistelTerug(uit, k1), k2)).not.toEqual(FEISTEL.blok);
  });

  it('laat met meer rondes ongeveer de helft omslaan', () => {
    const gem = (r: number) => Array.from({ length: 16 }, (_, b) => bitsVerschil(klein(LAWINE_BEGIN, r), klein(LAWINE_BEGIN ^ (1 << b), r))).reduce((a, x) => a + x, 0) / 16;
    expect(gem(1)).toBeLessThan(4);
    expect(gem(4)).toBeGreaterThan(6);
  });

  it('schuift de rijen zoals AES en laat ECB de vorm zien', () => {
    RASTER.forEach((rij, r) => expect(rijGoed(schuifRij(rij, r), rij, r)).toBe(true));
    const bs = blokken(HART), uniek = (x: number[]) => new Set(x.map((v, i) => v + ':' + bs[i])).size;
    expect(uniek(ecb(bs))).toBe(new Set(bs).size);
    expect(uniek(cbc(bs))).toBeGreaterThan(new Set(bs).size);
  });
});

describe('Beveiliging, deel Vingerafdrukken en sleutelparen', () => {
  it('rekent de verjaardagsparadox goed uit', () => {
    expect(verjaardagKans(22)).toBeLessThan(0.5);
    expect(verjaardagKans(23)).toBeGreaterThan(0.5);
    expect(verjaardagKans(1)).toBe(0);
  });
  it('heeft klokrekensommen waarvan het antwoord tussen de keuzes staat', () => {
    for (const s of KLOK_SOMMEN) {
      const uit = s.soort === '+' ? (s.a + s.b) % s.n : s.soort === '×' ? (s.a * s.b) % s.n : machtMod(s.a, s.b, s.n);
      expect(KLOK_KEUZES).toContain(uit);
    }
  });
  it('maakt een RSA-sleutelpaar dat heen en terug werkt', () => {
    const { p, q, e, m } = RSA_KLEIN;
    const n = p * q, phi = (p - 1) * (q - 1), d = omgekeerde(e, phi);
    expect((e * d) % phi).toBe(1);
    const c = machtMod(m, e, n);
    expect(machtMod(c, d, n)).toBe(m);
    for (const x of [n, phi, d, c]) expect(RSA_KEUZES).toContain(x);
    expect(machtMod(2, 1000, 1009)).toBe(Number((2n ** 1000n) % 1009n));
  });
  it('heeft een stempel dat verandert als het bericht of de sleutel verandert', () => {
    const goed = stempel(STEMPEL.sleutel, 'betaal 100 aan Sam');
    expect(stempel(STEMPEL.sleutel, 'betaal 900 aan Sam')).not.toBe(goed);
    expect(stempel('andere', 'betaal 100 aan Sam')).not.toBe(goed);
    expect(stempel(STEMPEL.sleutel, 'betaal 100 aan Sam')).toBe(goed);
  });
  it('heeft sleutellengtes en een hybride volgorde die kloppen', () => {
    for (const r of LENGTE_RONDES) expect(LENGTE_KEUZES).toContain(r.goed);
    expect([...HYBRIDE_START].sort()).toEqual(HYBRIDE_STAPPEN.map((_, i) => i));
    expect(HYBRIDE_START.some((v, i) => v !== i)).toBe(true);
    expect(QUANTUM_RIJEN.some((r) => r.yes) && QUANTUM_RIJEN.some((r) => !r.yes)).toBe(true);
  });
});

describe('Beveiliging, deel Certificaten en het slotje', () => {
  it('husselt de volgordeproefjes echt', () => {
    for (const [stappen, start] of [[ACME_STAPPEN, ACME_START], [TLS_VERSIES, TLS_START], [HANDDRUK_STAPPEN, HANDDRUK_START]] as const) {
      expect([...start].sort()).toEqual(stappen.map((_, i) => i));
      expect(start.some((v, i) => v !== i)).toBe(true);
    }
  });
  it('heeft bij elk keuzeproefje goede en foute rijen', () => {
    for (const rijen of [MIDDEN_RIJEN, CERT_BEWERINGEN, KETENS, INTREK_RIJEN, CT_RIJEN, VOORWAARTS_RIJEN, THUIS_RIJEN]) {
      expect(rijen.some((r) => r.yes) && rijen.some((r) => !r.yes)).toBe(true);
    }
    for (const r of WAARBIJ_RONDES) expect(WAARBIJ_KEUZES[r.goed]).toBeTruthy();
    expect(new Set(WAARBIJ_RONDES.map((r) => r.goed)).size).toBe(WAARBIJ_KEUZES.length);
  });
});

import { ADRES_RONDES, ADRESBOEK, BEWERING_RIJEN, DRIEA_KEUZES, DRIEA_RONDES, JWT_INHOUD, JWT_KOP, JWT_RIJEN, KERBEROS_START, KERBEROS_STAPPEN, OAUTH_RIJEN, OIDC_KEUZES, OIDC_RONDES, ROLLEN_RIJEN, SAML_START, SAML_STAPPEN, SESSIE_RIJEN, SSO_KEUZES, SSO_RONDES, TOTP, TOTP_KEUZES, VERTREK_RIJEN } from '../src/content/beveiliging/pad.ts';
import { base64url, miniCode, tijdstap, vanBase64url } from '../src/beveiliging-core.ts';

describe('Beveiliging, deel Inloggen en toegang', () => {
  it('husselt de volgordeproefjes echt', () => {
    for (const [stappen, start] of [[KERBEROS_STAPPEN, KERBEROS_START], [SAML_STAPPEN, SAML_START]] as const) {
      expect([...start].sort()).toEqual(stappen.map((_, i) => i));
      expect(start.some((v, i) => v !== i)).toBe(true);
    }
  });
  it('heeft bij elk keuzeproefje goede en foute rijen', () => {
    for (const rijen of [SESSIE_RIJEN, ROLLEN_RIJEN, BEWERING_RIJEN, OAUTH_RIJEN, JWT_RIJEN, VERTREK_RIJEN]) {
      expect(rijen.some((r) => r.yes) && rijen.some((r) => !r.yes)).toBe(true);
    }
    for (const [rondes, keuzes] of [[DRIEA_RONDES, DRIEA_KEUZES], [SSO_RONDES, SSO_KEUZES], [OIDC_RONDES, OIDC_KEUZES]] as const) {
      expect(new Set(rondes.map((r) => r.goed)).size).toBe(keuzes.length);
    }
  });
  it('rekent de speelgoedcodes goed uit, en elk antwoord is te kiezen', () => {
    expect(tijdstap(125)).toBe(4);
    expect(miniCode(TOTP.geheim, 125)).toBe(5);
    expect(miniCode(TOTP.geheim, 150)).toBe(1);
    for (const v of [tijdstap(TOTP.tijden[0]), miniCode(TOTP.geheim, TOTP.tijden[0]), miniCode(TOTP.geheim, TOTP.tijden[1])]) expect(TOTP_KEUZES).toContain(v);
  });
  it('klopt het adresboek met de vragen', () => {
    const in_ = (g: string) => ADRESBOEK.map((p, i) => [i, p.groepen.map((x) => x[0])] as const).filter(([, gs]) => gs.includes(g)).map(([i]) => i);
    expect(in_('Beheerders')).toEqual([ADRES_RONDES[0].goed]);
    expect(in_('Verkoop').filter((i) => in_('HR').includes(i))).toEqual([ADRES_RONDES[1].goed]);
    expect(ADRESBOEK[ADRES_RONDES[2].goed].groepen.map((x) => x[0])).toEqual(['Verkoop']);
    expect(in_('HR').filter((i) => ADRESBOEK[i].naam !== 'Noor')).toEqual([ADRES_RONDES[3].goed]);
  });
  it('zet het webtoken heen en terug met base64url', () => {
    const kop = base64url(JSON.stringify(JWT_KOP));
    expect(kop.startsWith('eyJ')).toBe(true);
    expect(kop).not.toMatch(/[+/=]/);
    expect(JSON.parse(vanBase64url(base64url(JSON.stringify(JWT_INHOUD))))).toEqual(JWT_INHOUD);
    /* 1797585300 is 18 december 2026, 10.15 uur Nederlandse tijd, zoals de les zegt. */
    expect(new Date(JWT_INHOUD.exp * 1000).toISOString()).toBe('2026-12-18T09:15:00.000Z');
  });
});

import { DOT1X_KEUZES, DOT1X_RONDES, OPSTART_START, OPSTART_STAPPEN, PIN_KEUZES, PIN_RONDES, SCHIJF_RIJEN, TPM_KEUZES, TPM_RONDES, VPN_RIJEN, WIFI_START, WIFI_TIJD, WIREGUARD_RIJEN } from '../src/content/beveiliging/pad.ts';

describe('Beveiliging, deel Schijven, wifi en tunnels', () => {
  it('husselt de volgordeproefjes echt', () => {
    for (const [stappen, start] of [[OPSTART_STAPPEN, OPSTART_START], [WIFI_TIJD, WIFI_START]] as const) {
      expect([...start].sort()).toEqual(stappen.map((_, i) => i));
      expect(start.some((v, i) => v !== i)).toBe(true);
    }
  });
  it('zet de wifi-tijdlijn op jaartal', () => {
    const jaren = WIFI_TIJD.map((x) => Number(x[0].slice(0, 4)));
    expect([...jaren].sort()).toEqual(jaren);
    expect(WIFI_TIJD.every((x) => x[0].slice(0, 4) === x[1].slice(0, 4))).toBe(true);
  });
  it('heeft bij elk keuzeproefje goede en foute rijen', () => {
    for (const rijen of [SCHIJF_RIJEN, VPN_RIJEN, WIREGUARD_RIJEN]) expect(rijen.some((r) => r.yes) && rijen.some((r) => !r.yes)).toBe(true);
    expect(new Set(DOT1X_RONDES.map((r) => r.goed)).size).toBe(DOT1X_KEUZES.length);
  });
  it('rekent de speelgoed-TPM uit zoals de les zegt', () => {
    const ext = (oud: number, m: number) => (oud * 31 + m) % 97;
    expect(TPM_RONDES.map((r) => ext(r.oud, r.meting))).toEqual([12, 24, 25, 70]);
    expect(TPM_RONDES[1].oud).toBe(ext(0, 12));
    for (const r of TPM_RONDES) expect(TPM_KEUZES).toContain(ext(r.oud, r.meting));
  });
  it('rekent de pincodes goed uit', () => {
    expect(PIN_RONDES.map((r) => r.goed)).toEqual([10 ** 4, 10 ** 6, 10 ** 4 / 10, 10 ** 6 / 10]);
    for (const r of PIN_RONDES) expect(PIN_KEUZES).toContain(r.goed);
  });
});
