/**
 * Netwerk en veiligheid: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten en gegevens staan in content/netwerk-lessen.ts, de rekenregels in netwerk-core.ts.
 */
import { proefSpellen } from './proef-spel.ts';
import { OPLICHTING_PROEVEN } from './content/oplichting-proeven.ts';
import { SLIM_HUIS_PROEVEN } from './content/slim-huis-proeven.ts';
import { WACHTTIJD_PROEVEN } from './content/wachttijd-proeven.ts';
import { DEVICES, MESSAGES, NET_CHAPTER, NET_LESSONS, PACKETS, PACKET_START, ROUTE_PACKETS, SECRET, SECRET_SHIFT } from './content/netwerk-lessen.ts';
import type { Words } from './content/pc-lessen.ts';
import { adressenIn, bitsBijSnr, dbmOpAfstand, kanalenVrij, kortsteWeg, downloadSec, glasMs, satMs, slotTijd, pariteit, serversNodig, uitUren, WIRE_WORD, YEAR, bitsOf, charset, fingerprint, guessSeconds, numberOf, powMod, shift } from './netwerk-core.ts';
import { FACTORS, FACTOR_KINDS, FINGER_CHANGED, FINGER_ORIGINAL, KEY_MOD, KEY_OPEN, KEY_SECRET, KEY_TRY, AGENT_STEPS, ATTACKS, ATTACK_GOALS, BACKUPS, NAME_BOX, KNOCKS, PATCH_START, PATCH_STEPS, SITES, WIFI } from './content/beveiliging-lessen.ts';
import { icon } from './icons.ts';
import { lang, t, w } from './i18n.ts';
import { renderKijkLesson, type KijkSet, type Widget } from './pc.ts';
import { keuzeRondes, matchWidget, orderWidget, twoWayWidget } from './kijk-widgets.ts';
import { BEL_STAPPEN, CEL_KEUZES, CEL_MBIT, CEL_RONDES, CLOUD_DINGEN, DC_DINGEN, DC_KEUZES, DC_RONDES, DOWNLOAD_KEUZES, DOWNLOAD_MBIT, DOWNLOAD_RONDES, KABEL_KEUZES, KABEL_RONDES, SAT_KEUZES, SAT_RONDES, WEB_STAPPEN } from './content/internet-lessen.ts';
import { DICHTBIJ_DINGEN, NEGEN_KEUZES, NEGEN_RONDES, NEGEN_UREN, PER_SERVER, RAID_RONDES, UITVAL_STAPPEN, UITVAL_START, VERDEEL_KEUZES, VERDEEL_RONDES } from './content/altijd-aan-lessen.ts';
import { DH_A, DH_B, DH_G, DH_KEUZES, DH_P, LOGBOEK, SLOT_CODE } from './content/beveiliging-vak-lessen.ts';
import { LAGEN, LAGEN_START, SUBNET_KEUZES, SUBNET_RONDES, TCP_KEUZES, TCP_RONDES, VERBINDINGEN, WEG_DOELEN, WEG_KEUZES } from './content/netwerk-vak-lessen.ts';
import { BEURT_START, BEURT_STAPPEN, DBM_KEUZES, DBM_OP_1M, DBM_RONDES, KANAAL_PAREN, QAM_TABEL, SNELHEID_KEUZES, SNELHEID_RONDES } from './content/netwerk-draadloos-lessen.ts';
import { APP_VRAGEN, BRON_TEKENS, FOTO_AANWIJZINGEN, MEELEZEN_KEUZES, MEELEZERS, ZOEK_START, ZOEK_STAPPEN } from './content/privacy-lessen.ts';
import { BEWIJS_CASES, PASSKEY_SITUATIES } from './content/vertrouwen-lessen.ts';
import { VERSTUUR_STAPPEN, VERSTUUR_START } from './content/keten-lessen.ts';
import { HERSTEL_START, HERSTEL_STAPPEN, INCIDENT_START, INCIDENT_STAPPEN, KLUIS_KEUZES, PENTEST_KEUZES, ZANDBAK_KEUZES } from './content/beveiliging/veilig-extra.ts';
import { CHAT_RIJEN, COOKIE_RIJEN, DEKKING_RIJEN, DNS_START, DNS_STAPPEN, GASTEN_RIJEN, KASTJE_RIJEN, MAIL_START, MAIL_STAPPEN, PUSH_START, PUSH_STAPPEN, STATUS_KEUZES, STATUS_RONDES, STORING_START, STORING_STAPPEN, THUISADRES_RIJEN } from './content/web-en-thuis-lessen.ts';
import './netwerk.css';

const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: 0 });

/** Hoe lang iets duurt, in gewone woorden. */
function duration(sec: number): string {
  if (sec < 1) return t('minder dan een seconde');
  if (sec < 3600) return Math.ceil(sec / 60) === 1 ? t('1 minuut') : num(Math.ceil(sec / 60)) + t(' minuten');
  if (sec < 86400) return Math.round(sec / 3600) === 1 ? t('1 uur') : num(sec / 3600) + t(' uur');
  if (sec < YEAR) return Math.round(sec / 86400) === 1 ? t('1 dag') : num(sec / 86400) + t(' dagen');
  const y = sec / YEAR;
  return y < 1e9 ? num(y) + t(' jaar') : t('meer dan een miljard jaar');
}

/** Het proefje kortste weg: vijf routers met de tijd van elke verbinding, en vragen hoe snel A bij elke router komt. */
const WEG_AFSTAND = kortsteWeg(VERBINDINGEN, 'A');
const WEG = keuzeRondes(WEG_DOELEN.length, (i) => t('Hoe snel komt een pakketje van A bij router ') + WEG_DOELEN[i] + '?', (i) => WEG_AFSTAND[WEG_DOELEN[i]], WEG_KEUZES, (v) => num(v) + ' ms',
  t('Kijk ook naar een omweg: soms zijn twee korte stukjes samen sneller dan één lang stuk.'), (i) => t('Goed: ') + num(WEG_AFSTAND[WEG_DOELEN[i]]) + ' ms.', t('Klaar: zo rekent elke router voor elk doel de snelste weg uit.'));
const POS: Record<string, [number, number]> = { A: [30, 60], B: [150, 20], C: [150, 100], D: [260, 40], E: [300, 110] };
function grafSvg(): string {
  const lijnen = VERBINDINGEN.map(([a, b, k]) => {
    const [x1, y1] = POS[a], [x2, y2] = POS[b];
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="net-graaf-lijn"/><text x="' + (x1 + x2) / 2 + '" y="' + ((y1 + y2) / 2 - 4) + '" class="net-graaf-kost">' + k + '</text>';
  }).join('');
  const knopen = Object.entries(POS).map(([r, [x, y]]) => '<circle cx="' + x + '" cy="' + y + '" r="14" class="net-graaf-knoop"/><text x="' + x + '" y="' + (y + 5) + '" class="net-graaf-naam">' + r + '</text>').join('');
  return '<svg viewBox="0 0 330 130">' + lijnen + knopen + '</svg>';
}

const WIDGETS: Record<string, Widget> = {
  ...proefSpellen(OPLICHTING_PROEVEN),
  ...proefSpellen(SLIM_HUIS_PROEVEN),
  ...proefSpellen(WACHTTIJD_PROEVEN),
  serieel: {
    html: () => '<div class="net-wave" data-wave aria-hidden="true"></div><div class="bitrow net-bits" data-bits></div><p class="pc-big" data-read></p><p class="pc-big net-word" data-word></p>',
    mount: (root, done) => {
      let at = 0, bits = Array(8).fill(0) as number[];
      const draw = (focus?: number) => {
        const want = bitsOf(WIRE_WORD.charCodeAt(Math.min(at, WIRE_WORD.length - 1)));
        let d = 'M0 40';
        want.forEach((b, i) => { const y = b ? 8 : 40; d += ' V' + y + ' H' + (i + 1) * 40; });
        root.querySelector('[data-wave]')!.innerHTML = '<svg viewBox="0 0 320 50"><path d="' + d + '" class="sig"/>' + want.map((_, i) => '<line x1="' + i * 40 + '" y1="0" x2="' + i * 40 + '" y2="48" class="tick"/>').join('') + '</svg>';
        root.querySelector('[data-bits]')!.innerHTML = bits.map((b, i) => '<button type="button" class="bit' + (b ? ' on' : '') + '" data-bit="' + i + '" aria-pressed="' + !!b + '" aria-label="' + t('Bit ') + (i + 1) + '">' + b + '</button>').join('');
        const n = numberOf(bits);
        root.querySelector('[data-read]')!.innerHTML = t('Getal ') + '<b>' + n + '</b> = ' + t('letter ') + '<b>' + (n >= 32 && n < 127 ? String.fromCharCode(n) : '?') + '</b>';
        root.querySelector('[data-word]')!.textContent = t('Bericht: ') + WIRE_WORD.slice(0, at) + '_'.repeat(WIRE_WORD.length - at);
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-bit="' + focus + '"]')?.focus();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-bit]');
        if (!b || at >= WIRE_WORD.length) return;
        const i = +b.dataset.bit!; bits[i] ^= 1;
        if (numberOf(bits) === WIRE_WORD.charCodeAt(at)) { at++; if (at === WIRE_WORD.length) { draw(); root.querySelector('[data-word]')!.textContent = t('Bericht: ') + WIRE_WORD; done(); return; } bits = Array(8).fill(0); }
        draw(i);
      };
      draw();
    },
  },
  pakketjes: orderWidget(PACKETS.map((p, i) => [p[0] + ' #' + (i + 1), p[1] + ' #' + (i + 1)] as Words), PACKET_START, () => t('Het bericht is weer heel.'), (order) => order.map((i) => w(PACKETS[i])).join(' ')),
  router: matchWidget(ROUTE_PACKETS.map((p) => ({ what: p.what, right: p.device })), () => DEVICES.map((d) => w(d.name) + ' (' + d.ip + ')')),
  wachtwoord: {
    html: () => '<label class="field"><span>' + t('Verzonnen wachtwoord') + '</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-pw></label><p class="pc-big" data-time aria-live="polite"></p><p class="note" data-why></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-pw]')!;
      const show = () => {
        const pw = input.value, sec = guessSeconds(pw);
        root.querySelector('[data-time]')!.innerHTML = pw ? t('Raden duurt gemiddeld: ') + '<b>' + duration(sec) + '</b>' : t('Typ een wachtwoord om te beginnen.');
        root.querySelector('[data-why]')!.textContent = pw ? pw.length + t(' tekens, elk een van ') + charset(pw) + t(' mogelijkheden.') : '';
        if (sec > 1000 * YEAR) done();
      };
      input.oninput = show; show();
    },
  },
  geheim: {
    html: () => '<p class="pc-big net-secret" data-secret></p><div class="row"><span>' + t('Sleutel') + '</span><span class="stepper"><button type="button" data-dn aria-label="' + t('Minder') + '">' + icon('minus') + '</button><b data-key>0</b><button type="button" data-up aria-label="' + t('Meer') + '">' + icon('plus') + '</button></span></div><p class="pc-big net-plain" data-plain aria-live="polite"></p>',
    mount: (root, done) => {
      let key = 0;
      const secret = w(SECRET);
      const draw = () => {
        root.querySelector('[data-secret]')!.textContent = t('Geheim: ') + secret;
        root.querySelector('[data-key]')!.textContent = String(key);
        root.querySelector('[data-plain]')!.textContent = t('Terug geschoven: ') + shift(secret, -key);
        if (key === SECRET_SHIFT) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        key = (key + ('up' in b.dataset ? 1 : 25)) % 26;
        draw(); b.focus();
      };
      draw();
    },
  },
  vingerafdruk: {
    html: () => '<p class="note">' + t('Vingerafdruk van het origineel: ') + '<b class="net-hash">' + fingerprint(w(FINGER_ORIGINAL)) + '</b></p>' +
      '<label class="field"><span>' + t('Het bericht dat binnenkwam') + '</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-msg></label>' +
      '<p class="pc-big" data-hash aria-live="polite"></p><p data-say role="status"></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-msg]')!, want = fingerprint(w(FINGER_ORIGINAL));
      input.value = w(FINGER_CHANGED);
      const show = () => {
        const got = fingerprint(input.value), ok = got === want;
        root.querySelector('[data-hash]')!.innerHTML = t('Vingerafdruk nu: ') + '<b class="net-hash' + (ok ? ' ok' : '') + '">' + got + '</b>';
        root.querySelector('[data-say]')!.textContent = ok ? t('Klopt weer: dit is precies het origineel.') : t('Klopt niet: er is iets veranderd. Kijk naar het bedrag.');
        if (ok) done();
      };
      input.oninput = show; show();
    },
  },
  sleutelpaar: {
    html: () => '<div class="row"><span>' + t('Geheim getal') + '</span><span class="stepper"><button type="button" data-dn aria-label="' + t('Minder') + '">' + icon('minus') + '</button><b data-m>4</b><button type="button" data-up aria-label="' + t('Meer') + '">' + icon('plus') + '</button></span></div>' +
      '<p class="pc-big" data-lock></p><p>' + t('Open met de geheime sleutel:') + '</p><div class="row">' + KEY_TRY.map((k) => '<button type="button" class="chip" data-key="' + k + '" aria-pressed="false">' + icon('lock') + k + '</button>').join('') + '</div>' +
      '<p class="pc-big" data-open aria-live="polite"></p>',
    mount: (root, done) => {
      let m = 4, key = 0;
      const draw = () => {
        const c = powMod(m, KEY_OPEN, KEY_MOD);
        root.querySelector('[data-m]')!.textContent = String(m);
        root.querySelector('[data-lock]')!.innerHTML = t('Afgesloten: ') + m + ' × ' + m + ' × ' + m + ' = ' + m ** 3 + t(', rest na delen door ') + KEY_MOD + ' = <b>' + c + '</b>';
        root.querySelectorAll<HTMLElement>('[data-key]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.key! === key)));
        const back = key ? powMod(c, key, KEY_MOD) : 0;
        root.querySelector('[data-open]')!.innerHTML = key ? t('Met sleutel ') + key + t(' komt er uit: ') + '<b>' + back + '</b>' + (back === m ? ' · ' + t('dat is je geheime getal!') : ' · ' + t('dat is het niet.')) : '';
        if (key === KEY_SECRET) done();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('button');
        if (!b) return;
        if (b.dataset.key) key = +b.dataset.key;
        else { m = 'up' in b.dataset ? Math.min(9, m + 1) : Math.max(2, m - 1); }
        draw(); b.focus();
      };
      draw();
    },
  },
  slotje: twoWayWidget(SITES.map((x) => ({ what: x.what, yes: x.trust })), ['check', () => t('Vertrouw ik')], ['x', () => t('Niet')], () => t('Alles goed. Kijk altijd naar het adres zelf.')),
  tweestaps: matchWidget(FACTORS.map((x) => ({ what: x.what, right: x.kind })), () => FACTOR_KINDS.map(w)),
  firewall: twoWayWidget(KNOCKS.map((x) => ({ what: x.what, yes: x.pass })), ['check', () => t('Doorlaten')], ['x', () => t('Weigeren')], () => t('Alles goed. Antwoorden mogen erin, vreemden blijven buiten.')),
  wifiveilig: twoWayWidget(WIFI.map((x) => ({ what: x.what, yes: x.safe })), ['check', () => t('Veilig')], ['x', () => t('Onveilig')], () => t('Alles goed. Zo blijft je netwerk dicht.')),
  lekdicht: orderWidget(PATCH_STEPS, PATCH_START, () => t('Goed. Het lek is pas dicht als jij de update installeert.')),
  aanval: matchWidget(ATTACKS.map((x) => ({ what: x.what, right: x.goal })), () => ATTACK_GOALS.map(w)),
  overloop: {
    html: () => '<label class="field"><span>' + t('Je naam') + '</span><input type="text" maxlength="14" autocomplete="off" autocapitalize="off" spellcheck="false" data-name></label>' +
      '<div class="net-mem" data-mem aria-hidden="true"></div><p class="pc-big" data-admin aria-live="polite"></p>' +
      '<div class="row"><button type="button" class="btn" data-check aria-pressed="false">' + icon('check') + t('Lengtecontrole') + '</button></div><p data-say role="status"></p>',
    mount: (root, done) => {
      const input = root.querySelector<HTMLInputElement>('[data-name]')!, btn = root.querySelector<HTMLElement>('[data-check]')!;
      let check = false, saw = false;
      const show = () => {
        const name = input.value, refused = check && name.length > NAME_BOX;
        const cells = Array.from({ length: NAME_BOX + 1 }, (_, i) => {
          if (i < NAME_BOX) return '<span class="cell">' + (refused ? '' : (name[i] ?? '')) + '</span>';
          const spill = refused ? '' : name.slice(NAME_BOX);
          return '<span class="cell admin' + (spill ? ' hit' : '') + '">' + (spill ? spill.slice(0, 3) : t('nee')) + '</span>';
        });
        root.querySelector('[data-mem]')!.innerHTML = cells.join('');
        const over = !refused && name.length > NAME_BOX;
        if (over) saw = true;
        root.querySelector('[data-admin]')!.innerHTML = t('Vakje beheerder: ') + '<b>' + (over ? t('overschreven!') : t('nee')) + '</b>';
        btn.setAttribute('aria-pressed', String(check));
        root.querySelector('[data-say]')!.textContent = refused ? t('Geweigerd: de naam is langer dan 8 letters. Het vakje beheerder blijft heel.') : over ? t('De naam loopt over in het vakje ernaast.') : name.length ? t('Past: ') + name.length + t(' van de 8 vakjes.') : t('Typ een naam van meer dan 8 letters.');
        if (refused && saw) done();
      };
      input.oninput = show;
      btn.onclick = () => { check = !check; show(); };
      show();
    },
  },
  gijzel: twoWayWidget(BACKUPS.map((x) => ({ what: x.what, yes: x.saved })), ['check', () => t('Gered')], ['x', () => t('Kwijt')], () => t('Alles goed. Alleen een kopie die los staat, redt je.')),
  aituin: twoWayWidget(AGENT_STEPS.map((x) => ({ what: x.what, yes: !x.ask })), ['check', () => t('Zelf doen')], ['x', () => t('Vraag eerst')], () => t('Alles goed. Wat je niet terugdraait, vraagt hij eerst.')),
  website: orderWidget(WEB_STAPPEN, [2, 4, 0, 5, 1, 3], () => t('Goed: zo komt een website van een server ergens anders op je scherm.')),
  download: keuzeRondes(DOWNLOAD_RONDES.length, (i) => w(DOWNLOAD_RONDES[i].wat) + '?', (i) => downloadSec(DOWNLOAD_MBIT, DOWNLOAD_RONDES[i].mbit), DOWNLOAD_KEUZES, (v) => v + t(' seconden'), t('Deel de 8000 megabit door de snelheid.'), (i) => t('Goed: ') + downloadSec(DOWNLOAD_MBIT, DOWNLOAD_RONDES[i].mbit) + t(' seconden.'), t('Glasvezel is twintig keer zo snel als de oude telefoondraad.')),
  zeekabel: keuzeRondes(KABEL_RONDES.length, (i) => w(KABEL_RONDES[i].wat) + '.', (i) => glasMs(KABEL_RONDES[i].km), KABEL_KEUZES, (v) => v + t(' milliseconden'), t('Deel de afstand door 200 kilometer per milliseconde.'), (i) => t('Goed: ') + glasMs(KABEL_RONDES[i].km) + t(' milliseconden.'), t('Heen en terug duurt twee keer zo lang.')),
  celDelen: keuzeRondes(CEL_RONDES.length, (i) => num(CEL_RONDES[i]) + t(' mensen in de cel. Hoeveel megabit per seconde krijgt ieder?'), (i) => CEL_MBIT / CEL_RONDES[i], CEL_KEUZES, (v) => num(v), t('Deel de 1000 megabit door het aantal mensen.'), (i) => t('Goed: ') + num(CEL_MBIT / CEL_RONDES[i]) + t(' megabit per seconde.'), t('Bij duizend mensen krijgt ieder nog maar één megabit: daarom zet een provider dan een extra mast neer.')),
  bellen: orderWidget(BEL_STAPPEN, [3, 0, 5, 2, 4, 1], () => t('Goed: zo is je stem binnen een vijfde seconde bij de ander.')),
  satelliet: keuzeRondes(SAT_RONDES.length, (i) => w(SAT_RONDES[i].wat) + '.', (i) => satMs(SAT_RONDES[i].km), SAT_KEUZES, (v) => v + t(' milliseconden'), t('Reken vier keer de hoogte, gedeeld door 300 kilometer per milliseconde.'), (i) => t('Goed: ') + satMs(SAT_RONDES[i].km) + t(' milliseconden.'), t('Hoe lager de satelliet, hoe sneller het antwoord.')),
  datacenter: twoWayWidget(DC_DINGEN, ['check', () => t('Staat erin')], ['x', () => t('Staat er niet')], () => t('Alles goed. Een datacenter heeft servers zonder scherm, koeling, noodstroom en glasvezel.')),
  dcStroom: keuzeRondes(DC_RONDES.length, (i) => w(DC_RONDES[i].wat), (i) => DC_RONDES[i].goed, DC_KEUZES, (v) => v + t(' megawatt'), t('Tel de stroom op, en bedenk waar die uiteindelijk blijft.'), (i) => t('Goed: ') + DC_RONDES[i].goed + t(' megawatt.'), t('Alle stroom wordt warmte: die kun je beter gebruiken dan wegblazen.')),
  cloud: twoWayWidget(CLOUD_DINGEN, ['check', () => t('Datacenter')], ['x', () => t('Eigen apparaat')], () => t('Alles goed. Wat zonder internet niet werkt, gebeurt meestal ver weg.')),
  raid: {
    html: () => '<div class="net-raid" data-disks></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let ronde = 0, mijn = '0000';
      const namen = [t('Schijf 1'), t('Schijf 2'), t('Controle')];
      const draw = (focus?: number) => {
        const r = RAID_RONDES[Math.min(ronde, RAID_RONDES.length - 1)], disks = [r.a, r.b, pariteit(r.a, r.b)];
        root.querySelector('[data-disks]')!.innerHTML = disks.map((d, n) => {
          const kapot = n === r.kapot && ronde < RAID_RONDES.length;
          const bits = kapot ? [...mijn].map((b, i) => '<button type="button" class="bit' + (b === '1' ? ' on' : '') + '" data-bit="' + i + '" aria-pressed="' + (b === '1') + '" aria-label="' + t('Bit ') + (i + 1) + '">' + b + '</button>').join('') : [...d].map((b) => '<span class="bit' + (b === '1' ? ' on' : '') + '">' + b + '</span>').join('');
          return '<div class="net-disk' + (kapot ? ' kapot' : '') + '"><span class="naam">' + namen[n] + (kapot ? ' · ' + t('kapot') : '') + '</span><div class="bitrow">' + bits + '</div></div>';
        }).join('');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-bit="' + focus + '"]')?.focus();
      };
      root.querySelector<HTMLElement>('[data-disks]')!.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-bit]');
        if (!b || ronde >= RAID_RONDES.length) return;
        const i = +b.dataset.bit!; mijn = mijn.slice(0, i) + (mijn[i] === '1' ? '0' : '1') + mijn.slice(i + 1);
        const r = RAID_RONDES[ronde], goed = [r.a, r.b, pariteit(r.a, r.b)][r.kapot], say = root.querySelector('[data-say]')!;
        if (mijn === goed) {
          ronde++; mijn = '0000';
          say.textContent = ronde >= RAID_RONDES.length ? t('Alle drie hersteld. Met één controleschijf overleef je elke kapotte schijf.') : t('Hersteld. Nu is een andere schijf kapot.');
          if (ronde >= RAID_RONDES.length) done();
          draw(); return;
        }
        say.textContent = t('Op elke plek moet het aantal enen even zijn.');
        draw(i);
      };
      draw();
    },
  },
  uitval: orderWidget(UITVAL_STAPPEN, UITVAL_START, () => t('Goed: zo merkt niemand dat er een server kapotging.')),
  negens: keuzeRondes(NEGEN_RONDES.length, (i) => w(NEGEN_RONDES[i].wat), (i) => uitUren(NEGEN_UREN, NEGEN_RONDES[i].pct, NEGEN_RONDES[i].twee), NEGEN_KEUZES, (v) => num(v) + t(' uur'), t('Reken het deel uit dat hij niet werkt, van 10 000 uur.'), (i) => t('Goed: ') + num(uitUren(NEGEN_UREN, NEGEN_RONDES[i].pct, NEGEN_RONDES[i].twee)) + t(' uur.'), t('Twee servers van twee negens halen samen vier negens.')),
  verdelen: keuzeRondes(VERDEEL_RONDES.length, (i) => w(VERDEEL_RONDES[i].wat), (i) => serversNodig(VERDEEL_RONDES[i].vragen, PER_SERVER, VERDEEL_RONDES[i].reserve), VERDEEL_KEUZES, (v) => num(v), t('Deel het aantal vragen door 300.'), (i) => t('Goed: ') + serversNodig(VERDEEL_RONDES[i].vragen, PER_SERVER, VERDEEL_RONDES[i].reserve) + t(' servers.'), t('Met één extra kan er altijd een uitvallen.')),
  dichtbij: twoWayWidget(DICHTBIJ_DINGEN, ['check', () => t('Kopie dichtbij')], ['x', () => t('Van de bron')], () => t('Alles goed. Wat voor iedereen hetzelfde is, kan dichtbij staan.')),
  zijkanaal: {
    html: () => '<p class="pc-big" data-q role="status"></p><div class="row" data-opts role="group" aria-label="' + t('Keuzes') + '"></div><p data-say role="status"></p>',
    mount: (root, done) => {
      let ronde = 0;
      const n = SLOT_CODE.length, veilig = () => ronde >= n;
      const gok = (d: number): string => SLOT_CODE.slice(0, Math.min(ronde, n)) + d + '0'.repeat(Math.max(0, n - ronde - 1));
      const draw = () => {
        const q = root.querySelector('[data-q]')!, opts = root.querySelector('[data-opts]')!;
        if (ronde > n) { q.textContent = ''; opts.innerHTML = ''; return; }
        q.textContent = veilig() ? t('Nu vergelijkt het slot in constante tijd. Welk eerste cijfer klopt?') : t('Code tot nu toe: ') + (SLOT_CODE.slice(0, ronde) || '–') + '. ' + t('Welk cijfer komt op plek ') + (ronde + 1) + '?';
        opts.innerHTML = Array.from({ length: 10 }, (_, d) => '<button type="button" class="chip" data-v="' + d + '">' + d + ' · ' + slotTijd(SLOT_CODE, veilig() ? String(d) + '00' : gok(d), veilig()) + ' µs</button>').join('') +
          (veilig() ? '<button type="button" class="chip" data-v="-1">' + t('Niet te zien') + '</button>' : '');
      };
      root.querySelector<HTMLElement>('[data-opts]')!.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-v]');
        if (!b) return;
        const v = +b.dataset.v!, say = root.querySelector('[data-say]')!;
        if (veilig()) {
          if (v !== -1) { say.textContent = t('Alle tijden zijn gelijk, dus de tijd zegt niets over het cijfer.'); return; }
          say.textContent = t('Goed: als elke poging even lang duurt, verraadt de tijd niets.'); ronde++; done(); draw(); return;
        }
        if (String(v) !== SLOT_CODE[ronde]) { say.textContent = t('Kijk welk cijfer het langst duurde.'); return; }
        ronde++;
        say.textContent = veilig() ? t('Gevonden: ') + SLOT_CODE + t('. In hooguit 30 pogingen in plaats van 1000.') : t('Goed: dat cijfer duurde langer.');
        draw();
      };
      draw();
    },
  },
  dh: keuzeRondes(4, (i) => [t('Anna stuurt 2³ mod 11. Welk getal?'), t('Bram stuurt 2⁴ mod 11. Welk getal?'), t('Anna krijgt 5 en rekent 5³ mod 11. Welke sleutel?'), t('Bram krijgt 8 en rekent 8⁴ mod 11. Welke sleutel?')][i],
    (i) => [powMod(DH_G, DH_A, DH_P), powMod(DH_G, DH_B, DH_P), powMod(powMod(DH_G, DH_B, DH_P), DH_A, DH_P), powMod(powMod(DH_G, DH_A, DH_P), DH_B, DH_P)][i],
    DH_KEUZES, (v) => String(v), t('Reken de macht uit en neem de rest na delen door 11.'), () => t('Goed.'), t('Allebei 4: dezelfde sleutel, zonder dat hij over de lijn ging.')),
  logboek: twoWayWidget(LOGBOEK, ['check', () => t('Normaal')], ['x', () => t('Verdacht')], () => t('Alles goed. Een patroon zie je pas als je weet wat normaal is.')),
  lagen: orderWidget(LAGEN, LAGEN_START, () => t('Goed: van binnen naar buiten, en aan de andere kant gaat het er in omgekeerde volgorde weer af.')),
  subnet: keuzeRondes(SUBNET_RONDES.length, (i) => (SUBNET_RONDES[i].bruikbaar ? t('Hoeveel apparaten kunnen een adres krijgen in een blok /') : t('Hoeveel adressen zitten er in een blok /')) + SUBNET_RONDES[i].prefix + '?',
    (i) => adressenIn(SUBNET_RONDES[i].prefix, SUBNET_RONDES[i].bruikbaar), SUBNET_KEUZES, (v) => num(v), t('Reken 32 min het getal achter de streep, en neem 2 tot die macht. Voor apparaten gaan er nog 2 af.'),
    (i) => t('Goed: ') + (32 - SUBNET_RONDES[i].prefix) + t(' bits voor de apparaten.'), t('Klaar: hoe groter het getal achter de streep, hoe kleiner het blok.')),
  kortsteweg: {
    html: () => '<div class="net-graaf" aria-hidden="true">' + grafSvg() + '</div>' + WEG.html(),
    mount: (root, done) => WEG.mount(root, done),
  },
  tcp: keuzeRondes(TCP_RONDES.length, (i) => t('Er komt een stukje binnen met volgnummer ') + num(TCP_RONDES[i].seq) + t(' en ') + num(TCP_RONDES[i].len) + t(' bytes. Welk nummer meldt de ontvanger terug?'),
    (i) => TCP_RONDES[i].seq + TCP_RONDES[i].len, TCP_KEUZES, (v) => num(v), t('Tel de lengte op bij het volgnummer: dat is de eerste byte die nog moet komen.'),
    () => t('Goed.'), t('Klaar: de bevestiging is steeds het nummer van de eerstvolgende byte die de ontvanger verwacht.')),
  kanalen: twoWayWidget(KANAAL_PAREN.map(([a, b]) => ({ what: ['Kanaal ' + a + ' en kanaal ' + b, 'Channel ' + a + ' and channel ' + b] as Words, yes: kanalenVrij(a, b) })), ['check', () => t('Stoort niet')], ['x', () => t('Overlapt')], () => t('Alles goed. Minstens 5 nummers uit elkaar, of hetzelfde kanaal delen: nooit ertussenin.')),
  beurt: orderWidget(BEURT_STAPPEN, BEURT_START, () => t('Goed: eerst luisteren, dan dobbelen, dan zenden, en de bevestiging gaat altijd voor.')),
  dbm: keuzeRondes(DBM_RONDES.length, (i) => t('Op 1 meter meet je −20 dBm. Hoe sterk is het op ') + DBM_RONDES[i].m + t(' meter') + (DBM_RONDES[i].muur ? t(', achter een muur van ') + DBM_RONDES[i].muur + ' dB' : '') + '?',
    (i) => dbmOpAfstand(DBM_OP_1M, DBM_RONDES[i].m, DBM_RONDES[i].muur), DBM_KEUZES, (v) => (v < 0 ? '−' : '') + Math.abs(v) + ' dBm', t('Elke keer twee keer zo ver kost 6 dB. Een muur trek je er ook af.'),
    () => t('Goed.'), t('Klaar: drie keer verdubbelen kost 18 dB, en één muur soms nog meer.')),
  snelheid: keuzeRondes(SNELHEID_RONDES.length, (i) => t('Signaal ') + '−' + Math.abs(SNELHEID_RONDES[i].signaal) + t(' dBm, ruis ') + '−' + Math.abs(SNELHEID_RONDES[i].ruis) + t(' dBm. Hoeveel bits per punt?'),
    (i) => bitsBijSnr(SNELHEID_RONDES[i].signaal - SNELHEID_RONDES[i].ruis, QAM_TABEL), SNELHEID_KEUZES, (v) => String(v), t('Trek de ruis van het signaal af en zoek de hoogste drempel die je haalt.'),
    (i) => t('Goed: ') + (SNELHEID_RONDES[i].signaal - SNELHEID_RONDES[i].ruis) + t(' dB boven de ruis.'), t('Klaar: hoe verder boven de ruis, hoe meer bits per punt.')),
  nep: twoWayWidget(MESSAGES.map((m) => ({ what: m.what, yes: !m.fake })), ['check', () => t('Vertrouw ik')], ['x', () => t('Nep')], () => t('Alles goed. Bij twijfel: niet klikken.')),
  zoeken: orderWidget(ZOEK_STAPPEN, ZOEK_START, () => t('Goed: het lezen gebeurde al lang voordat jij zocht.')),
  bron: twoWayWidget(BRON_TEKENS, ['check', () => t('Goed teken')], ['x', () => t('Let op')], () => t('Alles goed. Bij twijfel: eerst nakijken, dan pas delen.')),
  foto: twoWayWidget(FOTO_AANWIJZINGEN, ['check', () => t('Helpt bij nakijken')], ['x', () => t('Bewijst niets')], () => t('Alles goed. Waar en wanneer een foto eerder stond, zegt meer dan hoe echt hij eruitziet.')),
  toestemming: twoWayWidget(APP_VRAGEN, ['check', () => t('Nodig')], ['x', () => t('Niet nodig')], () => t('Alles goed. Wat een app niet nodig heeft, hoeft hij ook niet te krijgen.')),
  meelezen: matchWidget(MEELEZERS, () => MEELEZEN_KEUZES.map(w)),
  passkey: twoWayWidget(PASSKEY_SITUATIES.map((x) => ({ what: x.what, yes: x.veilig })), ['check', () => t('Houdt tegen')], ['x', () => t('Let zelf op')], () => t('Alles goed. Een passkey stopt nepsites en gelekte wachtwoorden, maar jij blijft opletten wat je goedkeurt.')),
  tekenen: twoWayWidget(BEWIJS_CASES.map((x) => ({ what: x.what, yes: x.echt })), ['check', () => t('Echt bewijs')], ['x', () => t('Niet te vertrouwen')], () => t('Alles goed. Zonder kloppende vingerafdruk en sleutel is een digitaal bewijs niets waard.')),
  kluis: twoWayWidget(KLUIS_KEUZES, ['check', () => t('Goed idee')], ['x', () => t('Niet doen')], () => t('Alles goed. De kluis is zo sterk als je hoofdwachtwoord, en vult niets in op een nepsite.')),
  herstel: orderWidget(HERSTEL_STAPPEN, HERSTEL_START, () => t('Goed: eerst zelf terug naar binnen, dan de inbreker eruit, en dan anderen waarschuwen.')),
  pentest: twoWayWidget(PENTEST_KEUZES, ['check', () => t('Mag')], ['x', () => t('Mag niet')], () => t('Alles goed. Toestemming vooraf, binnen de afspraken, en netjes melden.')),
  incident: orderWidget(INCIDENT_STAPPEN, INCIDENT_START, () => t('Goed: zonder voorbereiding geen snelle afhandeling, en zonder terugkijken gebeurt het opnieuw.')),
  zandbak: twoWayWidget(ZANDBAK_KEUZES, ['check', () => t('Veilig')], ['x', () => t('Gevaarlijk')], () => t('Alles goed. Kijk van buiten of in een zandbak, en deel sporen zonder gegevens van anderen.')),
  dnsweg: orderWidget(DNS_STAPPEN, DNS_START, () => t('Goed: zo wordt een naam een nummer, en de volgende keer gaat het meteen.')),
  status: keuzeRondes(STATUS_RONDES.length, (i) => w(STATUS_RONDES[i].wat), (i) => STATUS_RONDES[i].code, STATUS_KEUZES, (v) => String(v), t('Codes met een 2 zijn goed, met een 3 verhuisd, met een 4 jouw kant en met een 5 de kant van de server.'), (i) => t('Goed: ') + STATUS_RONDES[i].code + '.', t('Aan het eerste cijfer zie je al wie er iets mis deed.')),
  cookies: twoWayWidget(COOKIE_RIJEN, ['check', () => t('Nodig')], ['x', () => t('Volgt je')], () => t('Alles goed. Wat de site zelf nodig heeft mag, volgen over sites heen mag je weigeren.')),
  mailweg: orderWidget(MAIL_STAPPEN, MAIL_START, () => t('Goed: zo gaat een e-mail van server naar server tot in de postbus.')),
  vinkjes: twoWayWidget(CHAT_RIJEN, ['check', () => t('Server ziet het')], ['x', () => t('Server ziet het niet')], () => t('Alles goed. De server bezorgt, maar kan de inhoud niet lezen.')),
  push: orderWidget(PUSH_STAPPEN, PUSH_START, () => t('Goed: één open lijntje voor alle apps samen spaart je batterij.')),
  kastje: twoWayWidget(KASTJE_RIJEN, ['check', () => t('Router')], ['x', () => t('Provider')], () => t('Alles goed. De router regelt je huis, de provider de weg erbuiten.')),
  thuisadres: twoWayWidget(THUISADRES_RIJEN, ['check', () => t('Thuisadres')], ['x', () => t('Op internet')], () => t('Alles goed. Adressen met 10, 172.16 tot 172.31 en 192.168 zijn voor binnenshuis.')),
  dekking: twoWayWidget(DEKKING_RIJEN, ['check', () => t('Helpt')], ['x', () => t('Helpt niet')], () => t('Alles goed. Vrij ophangen, en een tweede punt liefst met een kabel.')),
  gasten: twoWayWidget(GASTEN_RIJEN, ['check', () => t('Gastnetwerk')], ['x', () => t('Eigen netwerk')], () => t('Alles goed. Wat je niet kent of vertrouwt, zet je apart.')),
  storing: orderWidget(STORING_STAPPEN, STORING_START, () => t('Goed: bij elke stap sluit je een schakel uit.')),
  ketenverstuur: orderWidget(VERSTUUR_STAPPEN, VERSTUUR_START, () => t('Goed: in een fractie van een seconde door zes lagen techniek, van vinger tot scherm.')),
};

const NET_SET: KijkSet = {
  lessons: NET_LESSONS, chapter: NET_CHAPTER, home: '#pad-netwerk', widgets: WIDGETS,
  cover: () => '',
  end: t('Je weet nu hoe computers met elkaar praten en hoe je dat veilig houdt. Zet vandaag nog een tweede stap aan bij je belangrijkste account.'),
};
export const renderNetLesson = (slug: string): void => renderKijkLesson(NET_SET, slug);
