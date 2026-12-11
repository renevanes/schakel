/**
 * Netwerk en veiligheid: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten en gegevens staan in content/netwerk-lessen.ts, de rekenregels in netwerk-core.ts.
 */
import { DEVICES, MESSAGES, NET_CHAPTER, NET_LESSONS, PACKETS, PACKET_START, ROUTE_PACKETS, SECRET, SECRET_SHIFT } from './content/netwerk-lessen';
import type { Words } from './content/pc-lessen';
import { WIRE_WORD, YEAR, bitsOf, charset, guessSeconds, numberOf, shift } from './netwerk-core';
import { icon } from './icons';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { matchWidget, orderWidget, twoWayWidget } from './kijk-widgets';
import './netwerk.css';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const num = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { maximumFractionDigits: 0 });

/** Hoe lang iets duurt, in gewone woorden. */
function duration(sec: number): string {
  if (sec < 1) return t('minder dan een seconde');
  if (sec < 3600) return num(Math.ceil(sec / 60)) + t(' minuten');
  if (sec < 86400) return num(sec / 3600) + t(' uur');
  if (sec < YEAR) return num(sec / 86400) + t(' dagen');
  const y = sec / YEAR;
  return y < 1e9 ? num(y) + t(' jaar') : t('meer dan een miljard jaar');
}

const WIDGETS: Record<string, Widget> = {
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
  nep: twoWayWidget(MESSAGES.map((m) => ({ what: m.what, yes: !m.fake })), ['check', () => t('Vertrouw ik')], ['x', () => t('Nep')], () => t('Alles goed. Bij twijfel: niet klikken.')),
};

const NET_SET: KijkSet = {
  lessons: NET_LESSONS, chapter: NET_CHAPTER, home: '#pad-netwerk', widgets: WIDGETS,
  cover: () => '',
  end: t('Je weet nu hoe computers met elkaar praten en hoe je dat veilig houdt. Zet vandaag nog een tweede stap aan bij je belangrijkste account.'),
};
export const renderNetLesson = (slug: string): void => renderKijkLesson(NET_SET, slug);
