/**
 * De startvragen in de beeldstijl Helder (Met vakwoorden, en de stijl voor wie nog geen niveau koos).
 * Echte verhoudingen, geen gezichtjes, inkt met één rustig accent, hooguit twee korte labels. Zie beeld.ts.
 */
import { t } from './i18n.ts';

const I = '#183347', T = '#1f7f8c', S = '#dfeaee', S2 = '#c4d6de', G = '#e9a93c', W = '#fff', Q = '#5f7886';
/** Een kort label in gewone letters. Minstens 7 eenheden hoog, zodat het op een telefoon leesbaar blijft. */
const lab = (x: number, y: number, s: string, anchor = 'start', fill = I, size = 8, weight = 600): string =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" stroke="none" text-anchor="${anchor}">${s}</text>`;
const wheel = (x: number, y: number): string =>
  `<circle cx="${x}" cy="${y}" r="10" fill="${I}" stroke="none"/><circle cx="${x}" cy="${y}" r="3.5" fill="${S2}" stroke="none"/>`;
/** Een telefoon van voren, met een scherm waar iets op staat. */
const phone = (x: number, y: number, screen: string): string =>
  `<g transform="translate(${x} ${y})"><rect width="34" height="62" rx="6" fill="${W}"/><rect x="3" y="7" width="28" height="46" rx="2" fill="${S}" stroke="none"/>
  <path d="M13 3.5h8" stroke="${S2}"/>${screen}</g>`;

export const HELDER = {
  chat: () => `<rect x="24" y="8" width="152" height="84" rx="8" fill="${W}"/><path d="M24 21h152" stroke="${S2}"/>
    <circle cx="33" cy="14.5" r="2" fill="${S2}" stroke="none"/><circle cx="40" cy="14.5" r="2" fill="${S2}" stroke="none"/>
    <rect x="86" y="28" width="82" height="16" rx="8" fill="${T}" stroke="none"/>${lab(127, 39, t('Waar zit de kat?'), 'middle', W)}
    <rect x="32" y="50" width="86" height="16" rx="8" fill="${S}" stroke="none"/>${lab(40, 61, t('De kat zit op de …'))}
    <rect x="32" y="72" width="30" height="14" rx="4" fill="${W}" stroke="${T}" stroke-width="1.6"/>${lab(47, 82, t('mat'), 'middle', T, 8, 700)}
    <rect class="sq-dot" x="66" y="72" width="30" height="14" rx="4" fill="${W}" stroke="${S2}"/>${lab(81, 82, t('bank'), 'middle', Q)}
    <rect x="100" y="72" width="30" height="14" rx="4" fill="${W}" stroke="${S2}"/>${lab(115, 82, t('stoel'), 'middle', Q)}`,
  robot: () => `<path d="M12 84h176" stroke="${S2}"/><rect x="170" y="12" width="10" height="72" fill="${S}" stroke="${S2}"/>
    <path d="M90 52l76-22v44z" fill="${T}" opacity=".12" stroke="none"/><path d="M90 52l76-22M90 52l76 22" stroke="${T}" stroke-dasharray="3 3" stroke-width="1.3"/>
    <rect x="30" y="44" width="56" height="24" rx="4" fill="${W}"/><rect x="84" y="46" width="6" height="12" rx="1.5" fill="${I}" stroke="none"/>
    <rect x="40" y="38" width="22" height="6" rx="1" fill="${S}"/>${wheel(42, 72)}${wheel(76, 72)}
    ${lab(128, 22, t('afstandssensor'), 'middle', Q, 7.5, 500)}<rect x="111" y="45" width="34" height="14" rx="7" fill="${W}" stroke="none"/>${lab(128, 55, '42 cm', 'middle', T, 8.5, 700)}`,
  geluid: () => `<rect x="44" y="8" width="62" height="84" rx="5" fill="${W}"/>
    <circle cx="75" cy="30" r="9" fill="${S}"/><circle cx="75" cy="30" r="3" fill="${I}" stroke="none"/>
    <circle cx="75" cy="64" r="21" fill="${S}"/><circle cx="75" cy="64" r="13" fill="${W}"/><circle class="sq-beat" cx="75" cy="64" r="5" fill="${T}" stroke="none"/>
    <g class="sq-waves" stroke="${T}" stroke-width="1.6"><path d="M118 50q8 14 0 28"/><path d="M130 42q14 22 0 44"/><path d="M142 34q20 30 0 60"/></g>
    ${lab(140, 20, t('trilling'), 'middle', Q, 7.5, 500)}`,
  bericht: () => `${phone(10, 19, `<rect x="6" y="14" width="22" height="10" rx="3" fill="${T}" stroke="none"/>`)}
    ${phone(156, 19, `<rect x="6" y="26" width="22" height="10" rx="3" fill="${W}" stroke="${S2}"/>`)}
    <path d="M44 50h24M86 50l20-22h0M86 50l20 22M124 28l12 22M124 72l12-22M136 50h20" stroke="${S2}" stroke-width="2"/>
    ${[[77, 50], [115, 28], [115, 72], [146, 50]].map(([x, y]) => `<rect x="${x - 9}" y="${y - 6}" width="18" height="12" rx="3" fill="${W}"/><path d="M${x - 4} ${y}h8" stroke="${T}"/>`).join('')}
    <g class="sq-send"><rect x="91" y="41" width="12" height="8" rx="1.5" fill="${G}" stroke="none"/></g>
    ${lab(100, 94, t('pakketjes via routers'), 'middle', Q, 7.5, 500)}`,
  plant: () => `<path d="M64 58V30m0 12-12-10m12 4 12-12" stroke="#3d8a5a" stroke-width="2"/>
    <path d="M52 32q-14-2-14-14 14 0 14 14Zm24-8q0-14 14-14 0 12-14 14Z" fill="#8cc79d" stroke="#3d8a5a"/>
    <path d="M38 58h52l-7 32H45Z" fill="${S}"/><rect x="34" y="54" width="60" height="7" rx="2" fill="${W}"/>
    <path d="M84 50v30" stroke="${I}" stroke-width="2.4"/><rect x="80" y="42" width="8" height="10" rx="2" fill="${T}" stroke="none"/>
    <rect x="118" y="30" width="58" height="34" rx="5" fill="${W}"/>${lab(147, 44, t('vocht'), 'middle', Q, 7.5, 500)}${lab(147, 58, '28%', 'middle', T, 11, 700)}
    <path d="M88 47h30" stroke="${S2}" stroke-dasharray="3 3"/>
    <path class="sq-drip" d="M150 72s-6 8-6 11a6 6 0 0 0 12 0c0-3-6-11-6-11Z" fill="${T}" stroke="none"/>`,
  slot: () => `${lab(22, 22, t('Wachtwoord'), 'start', Q)}<rect x="22" y="28" width="156" height="26" rx="6" fill="${W}"/>
    <path d="M33 38v-3a5 5 0 0 1 10 0v3"/><rect x="31" y="38" width="14" height="10" rx="2" fill="${T}" stroke="none"/>
    ${Array.from({ length: 14 }, (_, i) => `<circle cx="${56 + i * 8}" cy="41" r="2.4" fill="${I}" stroke="none"/>`).join('')}
    <rect x="22" y="64" width="156" height="6" rx="3" fill="${S}" stroke="none"/><rect x="22" y="64" width="128" height="6" rx="3" fill="${T}" stroke="none"/>
    ${lab(22, 84, t('14 tekens: sterk'))}${lab(178, 84, t('lengte telt het meest'), 'end', Q, 7.5, 500)}`,
  bits: () => `${[16, 8, 4, 2, 1].map((v, i) => {
    const on = [0, 1, 1, 0, 1][i], x = 18 + i * 28;
    return `<circle cx="${x + 10}" cy="24" r="8" fill="${on ? G : S}" stroke="${on ? '#b97d12' : S2}"/>
      <rect x="${x + 3}" y="38" width="14" height="24" rx="3" fill="${W}"/><rect x="${x + 5}" y="${on ? 40 : 50}" width="10" height="10" rx="2" fill="${on ? T : S2}" stroke="none"/>
      ${lab(x + 10, 77, on ? '1' : '0', 'middle', on ? T : '#8aa1ad', 10, 700)}${lab(x + 10, 90, String(v), 'middle', Q, 7.5, 500)}`;
  }).join('')}${lab(186, 56, '= 13', 'end', I, 13, 700)}`,
  stem: () => `${phone(16, 19, `<rect x="11" y="12" width="12" height="20" rx="6" fill="${W}" stroke="${I}" stroke-width="1.4"/><path d="M8 26a9 9 0 0 0 18 0M17 35v5" stroke-width="1.4"/>`)}
    ${[6, 14, 22, 10, 18, 8, 4].map((h, i) => `<path class="sq-wave" style="animation-delay:${i * 90}ms" d="M${62 + i * 7} ${50 - h}v${2 * h}" stroke="${T}" stroke-width="3"/>`).join('')}
    <path d="M114 50h10m-3-3 3 3-3 3" stroke="${Q}"/>
    <rect x="128" y="36" width="60" height="28" rx="8" fill="${W}"/>${lab(158, 54, t('wekker 7:00'), 'middle', I, 8.5)}`,
  telraam: () => `<rect x="30" y="12" width="140" height="76" rx="3" fill="#c9a27a" stroke="#8a6440"/><rect x="38" y="20" width="124" height="60" fill="#f5ece0" stroke="#8a6440"/>
    ${[0, 1, 2, 3].map((r) => `<path d="M38 ${29 + r * 14}h124" stroke="#8a6440" stroke-width="1.2"/>`).join('')}
    ${[[2, 3], [0, 5], [5, 0], [3, 2]].map(([left, right], r) => Array.from({ length: left }, (_, i) => `<rect x="${41 + i * 9}" y="${24 + r * 14}" width="8" height="10" rx="3" fill="${T}" stroke="none"/>`).join('') +
      Array.from({ length: right }, (_, i) => `<rect x="${151 - i * 9}" y="${24 + r * 14}" width="8" height="10" rx="3" fill="${S2}" stroke="none"/>`).join('')).join('')}`,
  video: () => `${[0, 1, 2].map((c) => [0, 1].map((r) => {
    const x = 18 + c * 56, y = 12 + r * 40, hot = c === 1 && r === 0;
    return `<rect x="${x}" y="${y}" width="50" height="28" rx="3" fill="${hot ? I : S}" stroke="${hot ? T : S2}" stroke-width="${hot ? 2.2 : 1.4}"/>
      <path d="M${x + 21} ${y + 9}l9 5-9 5Z" fill="${hot ? W : W}" stroke="none"/><path d="M${x} ${y + 33}h34" stroke="${S2}" stroke-width="2"/>`;
  }).join('')).join('')}
    <rect x="90" y="4" width="34" height="13" rx="6.5" fill="${T}" stroke="none"/>${lab(107, 13.5, '92%', 'middle', W, 8, 700)}`,
  pc: () => `<rect x="40" y="8" width="120" height="84" rx="4" fill="${W}"/><rect x="48" y="14" width="84" height="54" rx="2" fill="${S}" stroke="${S2}"/>
    <rect x="60" y="22" width="24" height="24" rx="2" fill="${W}"/><circle cx="72" cy="34" r="8" fill="${S}"/><path d="M72 26v16M64 34h16" stroke="${S2}"/>
    <path d="M94 20v28M100 20v28" stroke="${T}" stroke-width="3.4"/>
    <rect x="56" y="52" width="68" height="10" rx="1.5" fill="${I}" stroke="none"/><path d="M62 57h40" stroke="${G}" stroke-width="2"/>
    <rect x="48" y="74" width="40" height="12" rx="2" fill="${S}"/><circle cx="58" cy="80" r="3.5" fill="${W}"/>
    <path d="M140 20v60" stroke="${S2}"/>${lab(150, 36, 'CPU', 'middle', Q, 7, 600)}${lab(150, 48, 'RAM', 'middle', T, 7, 600)}${lab(150, 60, 'GPU', 'middle', Q, 7, 600)}`,
  stroom: () => `<path d="M30 90l3-46h2l3 46Z" fill="${W}"/><g class="sq-fan"><circle cx="34" cy="40" r="2.5" fill="${I}" stroke="none"/>
    ${[0, 120, 240].map((a) => `<path transform="rotate(${a} 34 40)" d="M34 40q4-11 0-26q-3 14 0 26Z" fill="${W}"/>`).join('')}</g>
    <path d="M86 90l8-50 8 50M88 60h12M84 48h20" stroke="${Q}"/><path d="M38 52q24 6 48-4M104 48q20 8 38 6" stroke="${T}" stroke-width="1.4"/>
    <path d="M142 90V58l18-14 18 14v32Z" fill="${W}"/><rect x="152" y="68" width="16" height="16" rx="3" fill="${S}"/>
    <circle cx="157" cy="76" r="1.6" fill="${I}" stroke="none"/><circle cx="163" cy="76" r="1.6" fill="${I}" stroke="none"/><path d="M10 90h180" stroke="${S2}"/>`,
  grafiek: () => `${[[14, [56, 60, 64, 72], true], [108, [56, 60, 64, 72], false]].map(([x0, hs, zero]) => {
    const x = x0 as number;
    return `<rect x="${x}" y="8" width="80" height="78" rx="4" fill="${W}"/><path d="M${x + 12} 16v58h60" stroke="${Q}"/>
      ${(hs as number[]).map((h, i) => `<rect x="${x + 18 + i * 13}" y="${74 - (zero ? h * 0.75 : 4 + (h - 54) * 2.8)}" width="9" height="${zero ? h * 0.75 : 4 + (h - 54) * 2.8}" rx="1" fill="${zero ? S2 : T}" stroke="none"/>`).join('')}
      ${lab(x + 8, 78, zero ? '0' : '90', 'end', Q, 7, 500)}`;
  }).join('')}${lab(100, 97, t('zelfde getallen'), 'middle', Q, 7.5, 500)}`,
  volgorde: () => `${[[t('sok aan'), t('schoen aan'), true], [t('schoen aan'), t('sok aan'), false]].map(([a, b, ok], c) => {
    const x = 14 + c * 92;
    return `<rect x="${x}" y="10" width="80" height="78" rx="5" fill="${W}"/>
      ${[a, b].map((s, i) => `<rect x="${x + 8}" y="${20 + i * 24}" width="64" height="18" rx="3" fill="${S}" stroke="none"/>${lab(x + 14, 32 + i * 24, (i + 1) + '  ' + s, 'start', I, 8, 600)}`).join('')}
      ${ok ? `<path d="M${x + 32} 76l6 6 12-12" stroke="${T}" stroke-width="2.6"/>` : `<path d="M${x + 34} 70l12 12m0-12-12 12" stroke="#c0503b" stroke-width="2.6"/>`}`;
  }).join('')}`,
};
