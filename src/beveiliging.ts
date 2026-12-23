/**
 * Pad Beveiliging: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten en gegevens staan in content/beveiliging/, het rekenwerk in beveiliging-core.ts.
 */
import type { Words } from './content/pc-lessen';
import { ADRES_RONDES, ADRESBOEK, BEWERING_RIJEN, DRIEA_KEUZES, DRIEA_RONDES, JWT_INHOUD, JWT_KOP, JWT_RIJEN, KERBEROS_START, KERBEROS_STAPPEN, OAUTH_RIJEN, OIDC_KEUZES, OIDC_RONDES, ROLLEN_RIJEN, SAML_START, SAML_STAPPEN, SESSIE_RIJEN, SSO_KEUZES, SSO_RONDES, TOTP, TOTP_KEUZES, VERTREK_RIJEN } from './content/beveiliging/pad';
import { ACME_START, ACME_STAPPEN, CERT_BEWERINGEN, CERT_VELDEN, CT_RIJEN, HANDDRUK_START, HANDDRUK_STAPPEN, INTREK_RIJEN, KETENS, MIDDEN_RIJEN, THUIS_RIJEN, TLS_START, TLS_VERSIES, VOORWAARTS_RIJEN, WAARBIJ_KEUZES, WAARBIJ_RONDES } from './content/beveiliging/pad';
import { BEV_CHAPTER, BEV_LESSONS, BEWAARWIJZEN, CRIB, FEISTEL, HYBRIDE_START, HYBRIDE_STAPPEN, KLADBLOK, KLOK_KEUZES, KLOK_SOMMEN, LAWINE_BEGIN, LENGTE_KEUZES, LENGTE_RONDES, QUANTUM_RIJEN, RASTER, RSA_KEUZES, RSA_KLEIN, SLEUTELWOORD, STEMPEL, TOEVAL_RONDES } from './content/beveiliging/pad';
import { DOT1X_KEUZES, DOT1X_RONDES, OPSTART_START, OPSTART_STAPPEN, PIN_KEUZES, PIN_RONDES, SCHIJF_RIJEN, TPM_KEUZES, TPM_RONDES, VPN_RIJEN, WIFI_START, WIFI_TIJD, WIREGUARD_RIJEN } from './content/beveiliging/pad';
import { BOTNET_KEUZES, BOTNET_RONDES, KWAAD_MANIEREN, KWAAD_SCANNER_RIJEN, KWAAD_SOORT_RIJEN, KWAAD_SOORTEN, KWAAD_WEGEN, botnetGbit } from './content/beveiliging/kwaadaardig';
import { base64url, miniCode, tijdstap } from './beveiliging-core';
import { ABC, HART, bitsVerschil, blokken, cbc, cribPast, ecb, feistelHeen, feistelTerug, klein, machtMod, nibble, omgekeerde, rijGoed, stempel, verjaardagKans, schuifRij, slechtToeval, toevalsRij, vigenere, xorTekst } from './beveiliging-core';
import { icon } from './icons';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import './beveiliging.css';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];

/** Een stepper met min en plus, voor één letter of getal. */
const stepper = (i: number, label: string): string => '<span class="stepper"><button type="button" data-dn="' + i + '" aria-label="' + t('Minder') + ' ' + label + '">' + icon('minus') + '</button><b data-v="' + i + '"></b><button type="button" data-up="' + i + '" aria-label="' + t('Meer') + ' ' + label + '">' + icon('plus') + '</button></span>';

/** Een raster van 8 × 8 puntjes, uit 16 blokken van vier puntjes (twee per rij). */
const beeld = (bs: number[]): string => '<div class="bev-beeld" aria-hidden="true">' + bs.map((b) => nibble(b).split('').map((x) => '<i class="' + (x === '1' ? 'aan' : '') + '"></i>').join('')).join('') + '</div>';

/** Een vast stuk boven een proefje, zoals het certificaat waarover de vragen gaan. */
const metKop = (kop: () => string, wg: Widget): Widget => ({ html: () => kop() + wg.html(), mount: wg.mount });

const pct = (x: number): string => Math.round(x * 100) + '%';
const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL');
/** RSA met kleine getallen: de vier stappen en hun goede antwoorden. */
const RSA_N = RSA_KLEIN.p * RSA_KLEIN.q, RSA_PHI = (RSA_KLEIN.p - 1) * (RSA_KLEIN.q - 1), RSA_D = omgekeerde(RSA_KLEIN.e, RSA_PHI), RSA_C = machtMod(RSA_KLEIN.m, RSA_KLEIN.e, RSA_N);
const RSA_VRAGEN = [
  () => t('Stap 1: hoeveel is ') + RSA_KLEIN.p + ' × ' + RSA_KLEIN.q + '?',
  () => t('Stap 2: hoeveel is ') + '(' + RSA_KLEIN.p + ' − 1) × (' + RSA_KLEIN.q + ' − 1)?',
  () => t('Stap 3: welk getal d geeft ') + RSA_KLEIN.e + ' × d ' + t('een rest 1 na delen door ') + RSA_PHI + '?',
  () => t('Stap 4: versleutel ') + RSA_KLEIN.m + ': ' + RSA_KLEIN.m + t(' tot de macht ') + RSA_KLEIN.e + t(' modulo ') + RSA_N + '?',
];
const RSA_GOED = [RSA_N, RSA_PHI, RSA_D, RSA_C];
const klokVraag = (i: number): string => { const k = KLOK_SOMMEN[i]; return (k.soort === '^' ? k.a + t(' tot de macht ') + k.b : k.a + ' ' + k.soort + ' ' + k.b) + t(' modulo ') + k.n + '?'; };
const klokGoed = (i: number): number => { const k = KLOK_SOMMEN[i]; return k.soort === '^' ? machtMod(k.a, k.b, k.n) : k.soort === '+' ? (k.a + k.b) % k.n : (k.a * k.b) % k.n; };

/** De drie rijen van de slechte toevalsmaker: je ziet er drie en raadt de vierde. */
const TOEVAL = TOEVAL_RONDES.map((s) => toevalsRij(s, 4));

const TOTP_VRAGEN = [
  () => t('Op') + ' ' + TOTP.tijden[0] + ' ' + t('seconden: welke tijdstap?'),
  () => t('Op') + ' ' + TOTP.tijden[0] + ' ' + t('seconden: welke mini-code?'),
  () => t('Op') + ' ' + TOTP.tijden[1] + ' ' + t('seconden: welke mini-code?'),
];
const TOTP_GOED = [tijdstap(TOTP.tijden[0]), miniCode(TOTP.geheim, TOTP.tijden[0]), miniCode(TOTP.geheim, TOTP.tijden[1])];
const JWT_DELEN = [base64url(JSON.stringify(JWT_KOP)), base64url(JSON.stringify(JWT_INHOUD)), 'SflKxwRJSMeKKF2QT4fw'];
const jwtKop = (): string => '<p class="bev-jwt"><code><span class="kop">' + JWT_DELEN[0] + '</span>.<span class="inhoud">' + JWT_DELEN[1] + '</span>.<span class="hand">' + JWT_DELEN[2] + '</span></code></p>'
  + '<dl class="bev-cert"><dt>' + t('Kop') + '</dt><dd><code>' + JSON.stringify(JWT_KOP) + '</code></dd><dt>' + t('Inhoud') + '</dt><dd><code>' + JSON.stringify(JWT_INHOUD) + '</code></dd><dt>exp</dt><dd>' + t('18 december 2026, 10.15 uur') + '</dd></dl>';
const adresKop = (): string => '<dl class="bev-cert">' + ADRESBOEK.map((p) => '<dt>' + p.naam + '</dt><dd>' + p.groepen.map(w).join(', ') + '</dd>').join('') + '</dl>';

const tpmGoed = (i: number): number => (TPM_RONDES[i].oud * 31 + TPM_RONDES[i].meting) % 97;
const tpmVraag = (i: number): string => { const r = TPM_RONDES[i]; return t('Register ') + r.oud + ', ' + w(r.wie) + t(' meet ') + r.meting + t('. Wat komt erin?'); };

const WIDGETS: Record<string, Widget> = {
  sleutelwoord: {
    html: () => '<p class="pc-big bev-mono" data-geheim></p><div class="row bev-sleutel">' + [0, 1, 2].map((i) => stepper(i, t('letter ') + (i + 1))).join('') + '</div><p class="pc-big bev-mono" data-plain aria-live="polite"></p><p data-say role="status"></p>',
    mount: (root, done) => {
      const juist = SLEUTELWOORD.sleutel[lang === 'en' ? 1 : 0], geheim = vigenere(w(SLEUTELWOORD.tekst), juist);
      const sleutel = [0, 0, 0];
      const draw = () => {
        root.querySelector('[data-geheim]')!.textContent = t('Geheim: ') + geheim;
        sleutel.forEach((k, i) => { root.querySelector('[data-v="' + i + '"]')!.textContent = ABC[k]; });
        root.querySelector('[data-plain]')!.textContent = t('Terug: ') + vigenere(geheim, sleutel, true);
        const goed = sleutel.filter((k, i) => k === juist[i]).length;
        root.querySelector('[data-say]')!.textContent = goed === 3 ? t('Goed: het sleutelwoord is ') + sleutel.map((k) => ABC[k]).join('') + t('. Nu kun je het bericht lezen.') : '';
        if (goed === 3) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        const i = +(b.dataset.up ?? b.dataset.dn ?? 0);
        sleutel[i] = (sleutel[i] + ('up' in b.dataset ? 1 : 25)) % 26;
        draw(); b.focus();
      };
      draw();
    },
  },
  crib: {
    html: () => '<div class="bev-crib" data-crib aria-hidden="true"></div><p class="pc-big" data-plek></p><div class="row"><button type="button" class="btn" data-links aria-label="' + t('Schuif naar links') + '">' + icon('back') + '</button><button type="button" class="btn" data-rechts aria-label="' + t('Schuif naar rechts') + '">' + icon('next') + '</button><button type="button" class="btn primary" data-kies>' + icon('check') + t('Kies deze plek') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let plek = 0;
      const max = CRIB.geheim.length - CRIB.woord.length;
      const draw = () => {
        const cel = (c: string, k = '') => '<span class="' + k + '">' + c + '</span>';
        root.querySelector('[data-crib]')!.innerHTML = '<div>' + [...CRIB.geheim].map((c) => cel(c)).join('') + '</div><div>' + [...CRIB.geheim].map((c, i) => {
          const j = i - plek;
          if (j < 0 || j >= CRIB.woord.length) return cel('');
          return cel(CRIB.woord[j], CRIB.woord[j] === c ? 'bots' : 'past');
        }).join('') + '</div>';
        root.querySelector('[data-plek]')!.textContent = t('Plek ') + (plek + 1) + t(' van ') + (max + 1);
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        const say = root.querySelector('[data-say]')!;
        if ('links' in b.dataset) plek = Math.max(0, plek - 1);
        if ('rechts' in b.dataset) plek = Math.min(max, plek + 1);
        if ('kies' in b.dataset) {
          if (cribPast(CRIB.geheim, CRIB.woord, plek)) { say.textContent = t('Goed: hier valt geen enkele letter boven zichzelf. Alleen op deze plek kan WETTER staan.'); done(); }
          else say.textContent = t('Hier kan het niet: een letter valt boven zichzelf, en dat doet de Enigma nooit.');
        } else say.textContent = '';
        draw(); b.focus();
      };
      draw();
    },
  },
  kladblok: {
    html: () => '<p class="pc-big bev-mono" data-geheim></p><div class="bev-kladblok" data-bits></div><p class="pc-big bev-mono" data-uit aria-live="polite"></p><p data-say role="status"></p>',
    mount: (root, done) => {
      const woorden = KLADBLOK.woorden[lang === 'en' ? 1 : 0];
      const sleutel = [0, 0, 0];
      const gevonden = new Set<string>();
      const draw = () => {
        root.querySelector('[data-geheim]')!.textContent = t('Geheim: ') + KLADBLOK.geheim.map((g) => g.toString(2).padStart(5, '0')).join(' ');
        root.querySelector('[data-bits]')!.innerHTML = sleutel.map((k, i) => '<div class="bitrow" role="group" aria-label="' + t('Sleutel voor letter ') + (i + 1) + '">' + [4, 3, 2, 1, 0].map((b) => {
          const aan = (k >> b) & 1;
          return '<button type="button" class="bit' + (aan ? ' on' : '') + '" data-l="' + i + '" data-b="' + b + '" aria-pressed="' + !!aan + '">' + aan + '</button>';
        }).join('') + '</div>').join('');
        const uit = xorTekst(KLADBLOK.geheim, sleutel);
        root.querySelector('[data-uit]')!.textContent = t('Er staat: ') + uit;
        const say = root.querySelector('[data-say]')!;
        if (woorden.includes(uit)) gevonden.add(uit);
        const nog = woorden.filter((x) => !gevonden.has(x));
        say.textContent = nog.length === 0 ? t('Klaar: dezelfde geheimtekst zegt allebei. Zonder de echte sleutel weet niemand welke het is.') : t('Laat de geheimtekst dit zeggen: ') + nog[0];
        if (nog.length === 0) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-b]');
        if (!b) return;
        sleutel[+b.dataset.l!] ^= 1 << +b.dataset.b!;
        const l = b.dataset.l, bit = b.dataset.b;
        draw();
        root.querySelector<HTMLElement>('[data-l="' + l + '"][data-b="' + bit + '"]')?.focus();
      };
      draw();
    },
  },
  toeval: keuzeRondes(TOEVAL.length, (i) => t('De toevalsmaker gaf: ') + TOEVAL[i].slice(0, 3).join(', ') + t('. Wat komt er hierna?'), (i) => TOEVAL[i][3], [3, 7, 8, 9, 11, 14],
    (v) => String(v), t('Reken het na: het laatste getal keer 5, plus 3, en dan de rest na delen door 16.'), (i) => t('Goed: ') + TOEVAL[i][2] + ' × 5 + 3 = ' + (TOEVAL[i][2] * 5 + 3) + t(', en de rest is ') + slechtToeval(TOEVAL[i][2]) + '.',
    t("Klaar: wie de regel kent, weet elk volgend getal. Zo’n toevalsmaker is niet goed genoeg voor een sleutel.")),
  feistel: {
    html: () => '<p class="pc-big bev-mono" data-begin></p><ol class="bev-stappen" data-stappen></ol><p class="pc-big bev-mono" data-nu aria-live="polite"></p><div class="row"><button type="button" class="btn" data-k="0">' + icon('undo') + t('Terug met sleutel 1') + '</button><button type="button" class="btn" data-k="1">' + icon('undo') + t('Terug met sleutel 2') + '</button><button type="button" class="btn" data-opnieuw>' + icon('again') + t('Begin opnieuw') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const blok = FEISTEL.blok, [k1, k2] = FEISTEL.sleutels;
      const na1 = feistelHeen(blok, k1), na2 = feistelHeen(na1, k2);
      let nu: [number, number] = na2, terug: [number, [number, number]][] = [];
      const toon = (b: [number, number]) => nibble(b[0]) + ' ' + nibble(b[1]);
      const draw = () => {
        root.querySelector('[data-begin]')!.textContent = t('Het blok: ') + toon(blok);
        root.querySelector('[data-stappen]')!.innerHTML = '<li>' + t('Ronde 1, sleutel 1 (') + nibble(k1) + '): ' + toon(na1) + '</li><li>' + t('Ronde 2, sleutel 2 (') + nibble(k2) + '): ' + toon(na2) + '</li>' +
          terug.map(([k, b]) => '<li>' + t('Terug met sleutel ') + (k + 1) + ': ' + toon(b) + '</li>').join('');
        root.querySelector('[data-nu]')!.textContent = t('Nu: ') + toon(nu);
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        const say = root.querySelector('[data-say]')!;
        if ('opnieuw' in b.dataset) { nu = na2; terug = []; say.textContent = ''; }
        else if (terug.length < 2) {
          const k = +b.dataset.k!;
          nu = feistelTerug(nu, FEISTEL.sleutels[k]);
          terug.push([k, nu]);
          if (terug.length === 2) {
            if (nu[0] === blok[0] && nu[1] === blok[1]) { say.textContent = t('Goed: het blok is terug. Je draait de rondes om, met de laatste sleutel eerst.'); done(); }
            else say.textContent = t('Dat is niet het blok van het begin. Begin opnieuw en probeer de sleutels andersom.');
          } else say.textContent = '';
        } else say.textContent = t('Twee rondes zijn al teruggedraaid. Begin opnieuw.');
        draw(); b.focus();
      };
      draw();
    },
  },
  lawine: {
    html: () => '<div class="row" role="group" aria-label="' + t('Hoeveel rondes') + '"><button type="button" class="chip" data-r="1" aria-pressed="true">' + t('1 ronde') + '</button><button type="button" class="chip" data-r="4" aria-pressed="false">' + t('4 rondes') + '</button></div>' +
      '<p>' + t('Het bericht:') + '</p><div class="bev-bits" data-in></div><p>' + t('De uitkomst:') + '</p><div class="bev-bits" data-uit aria-hidden="true"></div><p class="pc-big" data-tel aria-live="polite"></p><p data-say role="status"></p>',
    mount: (root, done) => {
      let x = LAWINE_BEGIN, rondes = 1;
      const gezien = new Set<number>();
      const rij = (v: number, knop: boolean, anders?: number) => Array.from({ length: 16 }, (_, i) => {
        const b = 15 - i, aan = (v >> b) & 1, om = anders !== undefined && ((v ^ anders) >> b) & 1;
        return knop ? '<button type="button" class="bit' + (aan ? ' on' : '') + (om ? ' om' : '') + '" data-bit="' + b + '" aria-pressed="' + !!aan + '" aria-label="' + t('Bit ') + (i + 1) + '">' + aan + '</button>' : '<span class="bit' + (aan ? ' on' : '') + (om ? ' om' : '') + '">' + aan + '</span>';
      }).join('');
      const draw = () => {
        const uit = klein(x, rondes), basis = klein(LAWINE_BEGIN, rondes);
        root.querySelector('[data-in]')!.innerHTML = rij(x, true, LAWINE_BEGIN);
        root.querySelector('[data-uit]')!.innerHTML = rij(uit, false, basis);
        root.querySelectorAll<HTMLElement>('[data-r]').forEach((c) => c.setAttribute('aria-pressed', String(+c.dataset.r! === rondes)));
        root.querySelector('[data-tel]')!.textContent = t('Anders in het bericht: ') + bitsVerschil(x, LAWINE_BEGIN) + t(' · anders in de uitkomst: ') + bitsVerschil(uit, basis) + t(' van 16');
        const say = root.querySelector('[data-say]')!;
        if (gezien.has(1) && gezien.has(4)) { say.textContent = t('Klaar: met meer rondes slaat ongeveer de helft van de uitkomst om, waar je ook tikt.'); done(); }
        else say.textContent = gezien.size ? (gezien.has(1) ? t('Kies nu 4 rondes en zet weer een bit om.') : t('Kies nu 1 ronde en zet weer een bit om.')) : '';
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.r) { rondes = +b.dataset.r; x = LAWINE_BEGIN; }
        if (b.dataset.bit) { x ^= 1 << +b.dataset.bit; if (x !== LAWINE_BEGIN) gezien.add(rondes); }
        const sel = b.dataset.bit ? '[data-bit="' + b.dataset.bit + '"]' : '[data-r="' + b.dataset.r + '"]';
        draw();
        root.querySelector<HTMLElement>(sel)?.focus();
      };
      draw();
    },
  },
  rijen: {
    html: () => '<div class="bev-raster" data-raster></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const stand = [0, 0, 0, 0];
      const draw = () => {
        root.querySelector('[data-raster]')!.innerHTML = RASTER.map((rij, r) => {
          const nu = schuifRij(rij, stand[r]), goed = rijGoed(nu, rij, r);
          return '<div class="bev-rij' + (goed ? ' goed' : '') + '"><span class="bev-mono">' + nu.map((x) => '<b>' + x + '</b>').join('') + '</span><button type="button" class="btn" data-rij="' + r + '" aria-label="' + t('Schuif rij ') + (r + 1) + t(' naar links') + '">' + icon('back') + '</button>' + (goed ? icon('check') : '<span class="bev-leeg"></span>') + '</div>';
        }).join('');
        const klaar = stand.every((s, r) => s === r);
        root.querySelector('[data-say]')!.textContent = klaar ? t('Goed: zo komen de bytes van één kolom in vier verschillende kolommen terecht.') : t('Rij 1 blijft, rij 2 schuift 1 plek, rij 3 schuift 2 plekken, rij 4 schuift 3 plekken.');
        if (klaar) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-rij]');
        if (!b) return;
        const r = +b.dataset.rij!;
        stand[r] = (stand[r] + 1) % 4;
        draw();
        root.querySelector<HTMLElement>('[data-rij="' + r + '"]')?.focus();
      };
      draw();
    },
  },
  blokstand: {
    html: () => '<div class="bev-beelden"><figure>' + beeld(blokken(HART)) + '<figcaption>' + t('Het origineel') + '</figcaption></figure><figure data-fig hidden><div data-beeld></div><figcaption data-cap></figcaption></figure></div>' +
      '<div class="row" role="group" aria-label="' + t('Stand') + '"><button type="button" class="chip" data-stand="ecb" aria-pressed="false">ECB</button><button type="button" class="chip" data-stand="cbc" aria-pressed="false">CBC</button></div>' +
      '<div data-vraag hidden><p>' + t('Welke stand verraadt de vorm?') + '</p><div class="row"><button type="button" class="chip" data-antw="ecb">ECB</button><button type="button" class="chip" data-antw="cbc">CBC</button></div></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const gezien = new Set<string>();
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        const say = root.querySelector('[data-say]')!;
        if (b.dataset.stand) {
          const s = b.dataset.stand;
          gezien.add(s);
          root.querySelectorAll<HTMLElement>('[data-stand]').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
          const fig = root.querySelector<HTMLElement>('[data-fig]')!;
          fig.hidden = false;
          fig.querySelector('[data-beeld]')!.innerHTML = beeld(s === 'ecb' ? ecb(blokken(HART)) : cbc(blokken(HART)));
          fig.querySelector('[data-cap]')!.textContent = s === 'ecb' ? t('Versleuteld met ECB') : t('Versleuteld met CBC');
          root.querySelector<HTMLElement>('[data-vraag]')!.hidden = gezien.size < 2;
          say.textContent = gezien.size < 2 ? t('Kies nu ook de andere stand.') : '';
        }
        if (b.dataset.antw) {
          if (b.dataset.antw === 'ecb') { say.textContent = t('Goed: bij ECB worden gelijke blokjes gelijke geheime blokjes, dus de vorm blijft zichtbaar. CBC mengt elk blokje met het vorige.'); done(); }
          else say.textContent = t('Kijk nog eens: in welk plaatje herken je het hartje nog?');
        }
      };
    },
  },
  verjaardag: {
    html: () => '<div class="row"><span>' + t('Mensen in de kamer') + '</span><span class="stepper"><button type="button" data-dn aria-label="' + t('Minder') + '">' + icon('minus') + '</button><b data-k></b><button type="button" data-up aria-label="' + t('Meer') + '">' + icon('plus') + '</button></span></div>' +
      '<div class="bev-kans" aria-hidden="true"><i data-balk></i><span class="bev-helft"></span></div><p class="pc-big" data-kans aria-live="polite"></p><p data-say role="status"></p>',
    mount: (root, done) => {
      let k = 10;
      const draw = () => {
        const kans = verjaardagKans(k);
        root.querySelector('[data-k]')!.textContent = String(k);
        root.querySelector<HTMLElement>('[data-balk]')!.style.width = pct(kans);
        root.querySelector('[data-kans]')!.textContent = t('Kans op twee dezelfde verjaardagen: ') + pct(kans);
        const say = root.querySelector('[data-say]')!;
        if (k === 23) { say.textContent = t('Goed: bij 23 mensen is de kans net groter dan de helft. Er zijn dan al 253 paren.'); done(); }
        else say.textContent = kans > 0.5 ? t('Meer dan de helft. Kan het met minder mensen?') : t('Nog minder dan de helft.');
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        k = Math.max(2, Math.min(60, k + ('up' in b.dataset ? 1 : -1)));
        draw(); b.focus();
      };
      draw();
    },
  },
  zout: twoWayWidget(BEWAARWIJZEN, ['check', () => t('Veilig genoeg')], ['x', () => t('Niet veilig')], () => t('Alles goed. Alleen een trage rekenregel met een eigen zout per gebruiker houdt een gestolen lijst lang genoeg dicht.')),
  stempel: {
    html: () => '<p class="pc-big" data-bericht></p><div class="row"><span>' + t('Bedrag') + '</span><span class="stepper"><button type="button" data-dn aria-label="' + t('Minder') + '">' + icon('minus') + '</button><b data-bedrag></b><button type="button" data-up aria-label="' + t('Meer') + '">' + icon('plus') + '</button></span></div>' +
      '<p>' + t('Stempel bij het bericht: ') + '<b class="bev-mono" data-mee></b></p><p>' + t('Stempel dat de bank uitrekent: ') + '<b class="bev-mono" data-bank></b></p><p class="pc-big" data-oordeel aria-live="polite"></p>',
    mount: (root, done) => {
      let bedrag = STEMPEL.bedrag, gezien = false;
      const tekst = (x: number) => t('Betaal ') + x + t(' euro aan ') + STEMPEL.aan;
      const mee = stempel(STEMPEL.sleutel, tekst(STEMPEL.bedrag));
      const draw = () => {
        const bank = stempel(STEMPEL.sleutel, tekst(bedrag)), ok = bank === mee;
        root.querySelector('[data-bericht]')!.textContent = tekst(bedrag);
        root.querySelector('[data-bedrag]')!.textContent = String(bedrag);
        root.querySelector('[data-mee]')!.textContent = mee;
        root.querySelector('[data-bank]')!.textContent = bank;
        root.querySelector('[data-oordeel]')!.textContent = ok ? t('Klopt: de bank voert de betaling uit.') : t('Klopt niet: iemand heeft aan het bericht gezeten. De bank weigert.');
        if (!ok) gezien = true;
        if (ok && gezien) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        bedrag = Math.max(100, Math.min(900, bedrag + ('up' in b.dataset ? 100 : -100)));
        draw(); b.focus();
      };
      draw();
    },
  },
  klok: keuzeRondes(KLOK_SOMMEN.length, klokVraag, klokGoed, KLOK_KEUZES, (v) => String(v), t('Reken de gewone uitkomst uit en houd alleen de rest over na delen.'), (i) => t('Goed: de rest is ') + klokGoed(i) + '.', t('Klaar: zo rekent ook RSA, alleen met getallen van honderden cijfers.')),
  rsa: keuzeRondes(RSA_VRAGEN.length, (i) => RSA_VRAGEN[i](), (i) => RSA_GOED[i], RSA_KEUZES, (v) => String(v), t('Reken het na. Tip bij stap 3: probeer d en kijk of de rest 1 is.'), (i) => t('Goed: ') + RSA_GOED[i] + '.',
    t('Klaar: de openbare sleutel is (55, 3), de geheime (55, 27). Het getal 7 wordt 13, en alleen met 27 komt er weer 7 uit.')),
  sleutellengte: keuzeRondes(LENGTE_RONDES.length, (i) => (LENGTE_RONDES[i].soort === 'rsa' ? t('Hoeveel bits heeft RSA nodig voor ') : t('Hoeveel bits heeft een kromme nodig voor ')) + LENGTE_RONDES[i].bits + t(' bits veiligheid?'),
    (i) => LENGTE_RONDES[i].goed, LENGTE_KEUZES, (v) => num(v), t('Op een kromme is de sleutel twee keer de veiligheid; bij RSA veel meer.'), () => t('Goed.'), t('Klaar: hoe sterker je wilt, hoe groter het verschil tussen RSA en een kromme.')),
  hybride: orderWidget(HYBRIDE_STAPPEN, HYBRIDE_START, () => t('Goed: alleen de kleine AES-sleutel gaat door het trage sleutelpaar, het bericht zelf gaat snel met AES.')),
  quantum: twoWayWidget(QUANTUM_RIJEN, ['x', () => t('Gebroken')], ['check', () => t('Blijft veilig')], () => t('Alles goed. Shor breekt de sleutelparen van nu; AES, vingerafdrukken en ML-KEM blijven staan.')),
  midden: twoWayWidget(MIDDEN_RIJEN, ['eye', () => t('Leest mee')], ['lock', () => t('Ziet niets')], () => t('Alles goed. Een geldig certificaat houdt de man in het midden buiten; doorklikken of een vreemde wortel laat hem binnen.')),
  velden: metKop(() => '<dl class="bev-cert">' + CERT_VELDEN.map(([k, v]) => '<dt>' + w(k) + '</dt><dd>' + w(v) + '</dd>').join('') + '</dl>',
    twoWayWidget(CERT_BEWERINGEN, ['check', () => t('Klopt')], ['x', () => t('Klopt niet')], () => t('Alles goed. Je browser kijkt naar de namen, de tijd, het gebruik en de handtekening van de uitgever.'))),
  keten: twoWayWidget(KETENS, ['check', () => t('Vertrouwd')], ['x', () => t('Niet vertrouwd')], () => t('Alles goed. Elke schakel moet geldig zijn, mogen uitgeven, en eindigen bij een wortel uit je lijst.')),
  acme: orderWidget(ACME_STAPPEN, ACME_START, () => t('Goed: de geheime sleutel blijft op de server, en de uitgever ondertekent pas na het bewijs.')),
  intrekken: twoWayWidget(INTREK_RIJEN, ['check', () => t('Geldig')], ['x', () => t('Ongeldig')], () => t('Alles goed. Een certificaat moet vandaag geldig zijn, niet ingetrokken, en van een uitgever die nog vertrouwd wordt.')),
  ctlog: twoWayWidget(CT_RIJEN, ['check', () => t('Past')], ['x', () => t('Verdacht')], () => t('Alles goed. Een onbekende uitgever en een naam die erop lijkt: allebei reden om in actie te komen.')),
  tijdlijn: orderWidget(TLS_VERSIES, TLS_START, () => t('Goed: van SSL 2.0 uit 1995 tot TLS 1.3 uit 2018.')),
  handdruk: orderWidget(HANDDRUK_STAPPEN, HANDDRUK_START, () => t('Goed: één keer heen en terug, en daarna is alles versleuteld.')),
  voorwaarts: twoWayWidget(VOORWAARTS_RIJEN, ['x', () => t('Leesbaar')], ['lock', () => t('Blijft dicht')], () => t('Alles goed. Alleen de oude RSA-sleutelafspraak laat een gestolen sleutel oude gesprekken openen.')),
  waarbij: keuzeRondes(WAARBIJ_RONDES.length, (i) => w(WAARBIJ_RONDES[i].vraag), (i) => WAARBIJ_RONDES[i].goed, WAARBIJ_KEUZES.map((_, i) => i), (v) => w(WAARBIJ_KEUZES[v]), t('Kijk wie hier de wortel van vertrouwen is.'), () => t('Goed.'), t('Klaar: overal hetzelfde idee, alleen een andere wortel.')),
  drieA: keuzeRondes(DRIEA_RONDES.length, (i) => w(DRIEA_RONDES[i].vraag), (i) => DRIEA_RONDES[i].goed, DRIEA_KEUZES.map((_, i) => i), (v) => w(DRIEA_KEUZES[v]), t('Vraag je af: zegt dit wie je bent, bewijst het dat, of gaat het om wat je mag?'), () => t('Goed.'), t('Klaar: zeggen, bewijzen en toestaan zijn drie aparte stappen.')),
  sessie: twoWayWidget(SESSIE_RIJEN, ['user', () => t('Komt erin')], ['lock', () => t('Buiten')], () => t('Alles goed. Zolang de sessie op de server leeft, is de cookie een sleutel.')),
  totp: keuzeRondes(TOTP_VRAGEN.length, (i) => TOTP_VRAGEN[i](), (i) => TOTP_GOED[i], TOTP_KEUZES, (v) => String(v), t('Reken eerst de tijdstap uit: seconden gedeeld door 30, naar beneden.'), () => t('Goed.'), t('Klaar: elke halve minuut een nieuwe code, uit alleen het geheim en de klok.')),
  rollen: twoWayWidget(ROLLEN_RIJEN, ['check', () => t('Nodig')], ['x', () => t('Te veel')], () => t('Alles goed. De kassa kan zijn werk doen, en een gestolen kassa-account kan weinig.')),
  adresboek: metKop(adresKop, keuzeRondes(ADRES_RONDES.length, (i) => w(ADRES_RONDES[i].vraag), (i) => ADRES_RONDES[i].goed, ADRESBOEK.map((_, i) => i), (v) => ADRESBOEK[v].naam, t('Kijk in het adresboek hierboven bij welke groepen iemand staat.'), () => t('Goed.'), t('Klaar: rechten volgen de groepen, dus een groep wisselen verandert alles.'))),
  kerberos: orderWidget(KERBEROS_STAPPEN, KERBEROS_START, () => t('Goed: je wachtwoord bleef op je laptop, en elke server kreeg alleen een kaartje.')),
  sso: keuzeRondes(SSO_RONDES.length, (i) => w(SSO_RONDES[i].vraag), (i) => SSO_RONDES[i].goed, SSO_KEUZES.map((_, i) => i), (v) => w(SSO_KEUZES[v]), t('Alleen de identiteitsleverancier kent je wachtwoord.'), () => t('Goed.'), t('Klaar: de browser draagt, de identiteitsleverancier tekent, het programma controleert.')),
  saml: orderWidget(SAML_STAPPEN, SAML_START, () => t('Goed: het rooster zag nooit je wachtwoord, alleen een ondertekende bewering.')),
  bewering: twoWayWidget(BEWERING_RIJEN, ['check', () => t('Ja')], ['x', () => t('Nee')], () => t('Alles goed. Handtekening, ontvanger, tijd en nummer moeten alle vier kloppen.')),
  oauth: twoWayWidget(OAUTH_RIJEN, ['check', () => t('Geven')], ['x', () => t('Weigeren')], () => t('Alles goed. De app krijgt precies genoeg voor je agenda op je horloge.')),
  oidc: keuzeRondes(OIDC_RONDES.length, (i) => w(OIDC_RONDES[i].vraag), (i) => OIDC_RONDES[i].goed, OIDC_KEUZES.map((_, i) => i), (v) => w(OIDC_KEUZES[v]), t('Gaat het om wie je bent, of alleen om wat een app mag?'), () => t('Goed.'), t('Klaar: OAuth voor toestemming, SAML en OpenID Connect voor inloggen.')),
  jwt: metKop(jwtKop, twoWayWidget(JWT_RIJEN, ['check', () => t('Ja')], ['x', () => t('Nee')], () => t('Alles goed. Eerst de handtekening en het algoritme, dan aud en exp, pas dan sub.'))),
  vertrek: twoWayWidget(VERTREK_RIJEN, ['lock', () => t('Dicht')], ['check', () => t('Laat staan')], () => t('Alles goed. Alles wat Noor toegang gaf gaat dicht; het werk zelf blijft.')),
  schijf: twoWayWidget(SCHIJF_RIJEN, ['eye', () => t('Kan lezen')], ['lock', () => t('Ziet ruis')], () => t('Alles goed. Versleuteling helpt als de laptop uit staat en de herstelsleutel niet bij de laptop ligt.')),
  tpm: keuzeRondes(TPM_RONDES.length, tpmVraag, tpmGoed, TPM_KEUZES, (v) => String(v), t('Reken: register keer 31, plus de meting, en dan de rest na delen door 97.'), (i) => t('Goed: ') + tpmGoed(i) + '.', t('Klaar: een andere opstartlader geeft een ander getal, en dan blijft de kluis dicht.')),
  opstartketen: orderWidget(OPSTART_STAPPEN, OPSTART_START, () => t('Goed: elke schakel controleert de volgende, en de TPM geeft de sleutel pas als alles klopt.')),
  telefoon: keuzeRondes(PIN_RONDES.length, (i) => w(PIN_RONDES[i].vraag), (i) => PIN_RONDES[i].goed, PIN_KEUZES, (v) => num(v), t('Elk cijfer erbij geeft tien keer zoveel codes. Deel daarna door het aantal pogingen.'), (i) => t('Goed: ') + num(PIN_RONDES[i].goed) + '.', t('Klaar: twee cijfers erbij maken raden honderd keer moeilijker.')),
  wifitijd: orderWidget(WIFI_TIJD, WIFI_START, () => t('Goed: van WEP uit 1999 tot Wi-Fi 7, dat alleen nog WPA3 kent.')),
  dot1x: keuzeRondes(DOT1X_RONDES.length, (i) => w(DOT1X_RONDES[i].vraag), (i) => DOT1X_RONDES[i].goed, DOT1X_KEUZES.map((_, i) => i), (v) => w(DOT1X_KEUZES[v]), t('Het toegangspunt bewaakt de deur maar beslist niets.'), () => t('Goed.'), t('Klaar: de laptop vraagt, het toegangspunt wacht, de server beslist.')),
  kwaadSoorten: matchWidget(KWAAD_SOORT_RIJEN, () => KWAAD_SOORTEN.map(w)),
  kwaadWegen: twoWayWidget(KWAAD_WEGEN, ['check', () => t('Veilig')], ['x', () => t('Gevaarlijk')], () => t('Alles goed. Kwaadaardige software komt binnen via wat jij opent of installeert, en via lekken zonder update.')),
  kwaadScanner: matchWidget(KWAAD_SCANNER_RIJEN, () => KWAAD_MANIEREN.map(w)),
  kwaadBotnet: keuzeRondes(BOTNET_RONDES.length, (i) => num(BOTNET_RONDES[i].apparaten) + t(' apparaten sturen elk ') + BOTNET_RONDES[i].mbit + t(' megabit per seconde. Hoeveel gigabit per seconde is dat samen?'), botnetGbit, BOTNET_KEUZES, (v) => num(v) + t(' gigabit'), t('Vermenigvuldig het aantal apparaten met het verkeer per apparaat, en deel door 1000.'), (i) => t('Goed: ') + num(botnetGbit(i)) + t(' gigabit per seconde.'), t('Klaar: een gewone glasvezelaansluiting haalt 1 gigabit. Zo’n botnet is honderden keren meer.')),
  vpn: twoWayWidget(VPN_RIJEN, ['check', () => t('Helpt')], ['x', () => t('Helpt niet')], () => t('Alles goed. Een VPN beschermt de weg, niet de bestemming.')),
  wireguard: twoWayWidget(WIREGUARD_RIJEN, ['check', () => t('Erdoor')], ['x', () => t('Geweigerd')], () => t('Alles goed. Sleutel en afzender moeten bij elkaar horen; al het andere verdwijnt zonder antwoord.')),
  thuis: twoWayWidget(THUIS_RIJEN, ['x', () => t('Waarschuwt')], ['lock', () => t('Slotje')], () => t('Alles goed. Je browser waarschuwt als hij de uitgever niet kent of het certificaat verlopen is.')),
};

const BEV_SET: KijkSet = {
  lessons: BEV_LESSONS, chapter: BEV_CHAPTER, home: '#pad-beveiliging', widgets: WIDGETS,
  cover: () => '',
  end: t('Je weet nu hoe geheimschrift werkt, van letters verschuiven tot AES. Een goed geheim zit in de sleutel, niet in de werkwijze.'),
};
export const renderBevLesson = (slug: string): void => renderKijkLesson(BEV_SET, slug);
