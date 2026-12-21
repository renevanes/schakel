/**
 * De startvragen in de beeldstijl Schema (Technisch). Een tekening zoals een vakman hem maakt: dunne lijn op ruitjespapier,
 * één accentkleur, onderdelen benoemd en waar het past een getal of formule. Zie beeld.ts.
 */
import { t } from './i18n';

const P = '#2a3946', A = '#0f7f8e', M = '#5e7180', F = '#fff', L = '#c9d5dc';
/** Monoletter, minstens 7 eenheden hoog zodat hij op een telefoon leesbaar blijft. */
const m = (x: number, y: number, s: string, anchor = 'start', fill = P, size = 7.5, weight = 500): string =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" stroke="none" text-anchor="${anchor}">${s}</text>`;
const arrow = (x1: number, y: number, x2: number, c = P): string => `<path d="M${x1} ${y}H${x2}m-3-2.5 3 2.5-3 2.5" stroke="${c}"/>`;
const box = (x: number, y: number, w: number, h: number, hot = false): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${F}"${hot ? ` stroke="${A}" stroke-width="1.5"` : ''}/>`;
/** Het tekenvel: licht papier met ruitjes, ook in het donkere thema, zodat de dunne lijnen altijd goed te zien zijn. */
export const PAPIER = `<rect width="200" height="100" rx="4" fill="#f7fafb" stroke="none"/><path d="${
  Array.from({ length: 19 }, (_, i) => `M${(i + 1) * 10} 0v100`).join('') + Array.from({ length: 9 }, (_, i) => `M0 ${(i + 1) * 10}h200`).join('')
}" stroke="#dde6ec" stroke-width=".5"/>`;

export const SCHEMA = {
  chat: () => `${[t('kat'), t('zit'), t('op de')].map((w, i) => `${box(8, 30 + i * 16, 30, 12)}${m(23, 39 + i * 16, w, 'middle')}`).join('')}
    ${m(8, 22, 'tokens', 'start', M, 7)}${arrow(42, 52, 56)}
    ${box(60, 30, 34, 44)}<path d="M68 30v44M76 30v44M84 30v44" stroke="${L}"/>${m(77, 22, t('model'), 'middle', M, 7)}${arrow(98, 52, 112)}
    ${([[t('mat'), 62], [t('bank'), 21], [t('stoel'), 9]] as const).map(([w, p], i) => `${m(116, 39 + i * 16, w, 'start', i ? P : A, 7.5, i ? 500 : 700)}<rect x="142" y="${32 + i * 16}" width="${p * 0.55}" height="8" fill="${i ? L : A}" stroke="none"/>${m(144 + p * 0.55, 39 + i * 16, p + '%', 'start', i ? M : A, 7)}`).join('')}
    ${m(116, 22, t('kans per woord'), 'start', M, 7)}`,
  robot: () => `${box(18, 36, 36, 28)}${[[14, 31], [14, 62], [46, 31], [46, 62]].map(([x, y]) => `<rect x="${x}" y="${y}" width="11" height="7" fill="${P}" stroke="none"/>`).join('')}
    <rect x="54" y="44" width="5" height="12" fill="${A}" stroke="none"/>${m(36, 53, 'x,y,θ', 'middle', M, 7)}
    <path d="M59 50l104-22v44z" fill="${A}" fill-opacity=".08" stroke="${A}" stroke-dasharray="2 2"/>
    <path d="M168 10v80" stroke-width="2.4"/><path d="M168 14l6 6m-6 6 6 6m-6 6 6 6m-6 6 6 6m-6 6 6 6m-6 6 6 6m-6 6 6 6" stroke-width=".6"/>
    <path d="M59 82H166M59 79v6M166 79v6"/>${m(112, 93, 'd = v·t / 2', 'middle', A, 8, 700)}
    ${m(112, 20, t('ultrasoon 40 kHz'), 'middle', M, 7)}`,
  geluid: () => `<path d="M8 50q5-14 10 0t10 0 10 0 10 0" stroke="${A}" stroke-width="1.5"/>${m(8, 70, t('signaal'), 'start', M, 7)}${arrow(50, 50, 60)}
    <rect x="62" y="34" width="16" height="32" fill="${P}" stroke="none"/>${m(70, 80, t('magneet'), 'middle', M, 7)}
    <path d="M80 40h6v20h-6" stroke="${A}" stroke-width="2"/>${m(83, 26, t('spoel'), 'middle', A, 7, 700)}
    <path d="M86 42l40-28v72l-40-28Z" fill="${F}"/><path d="M126 14q4 0 4 4v64q0 4-4 4" stroke="${M}"/>${m(112, 95, t('conus'), 'middle', M, 7)}
    <path d="M142 38q6 12 0 24M152 30q10 20 0 40M162 22q14 28 0 56" stroke="${M}" stroke-dasharray="2 2"/>${m(166, 95, t('luchtdruk'), 'middle', M, 7)}`,
  bericht: () => `${box(6, 42, 22, 16)}${m(17, 53, 'A', 'middle', P, 8, 700)}${box(172, 42, 22, 16)}${m(183, 53, 'B', 'middle', P, 8, 700)}
    <path d="M28 50h22M66 50h48M130 50h42M58 58v18h64v-18" stroke="${P}"/><path d="M58 58v18h64v-18" stroke="${M}" stroke-dasharray="2 2"/>
    ${[[58, 'R1'], [122, 'R2']].map(([x, n]) => `<circle cx="${x}" cy="50" r="8" fill="${F}"/>${m(x as number, 53, n as string, 'middle', P, 7, 600)}`).join('')}
    ${[[38, '1/3'], [82, '2/3'], [146, '3/3']].map(([x, n]) => `<rect x="${(x as number) - 8}" y="34" width="16" height="9" fill="${A}" stroke="none"/>${m(x as number, 41, n as string, 'middle', F, 7, 600)}`).join('')}
    ${m(90, 88, t('andere route'), 'middle', M, 7)}${m(100, 20, t('pakketjes · IP-adres'), 'middle', M, 7)}`,
  plant: () => `${box(8, 38, 38, 22)}${m(27, 52, t('sensor'), 'middle', P, 7)}${arrow(46, 49, 60)}
    ${box(62, 32, 64, 34, true)}${m(94, 45, t('regelaar'), 'middle', A, 7, 700)}${m(94, 58, t('vocht') + ' < 30%?', 'middle', P, 7)}${arrow(126, 49, 140)}
    ${box(142, 38, 50, 22)}${m(167, 52, t('pomp'), 'middle', P, 7)}
    <path d="M167 60v22H27V60" stroke="${M}"/><path d="M24 63l3-3 3 3" stroke="${M}"/>${m(97, 92, t('aarde wordt natter: terugkoppeling'), 'middle', M, 7)}
    ${m(27, 30, '28%', 'middle', A, 8, 700)}`,
  slot: () => `${m(8, 30, t('invoer'), 'start', M, 7)}${box(8, 36, 52, 16)}${m(34, 47, 'wachtw0rd', 'middle', P, 7)}
    ${arrow(62, 44, 74)}${box(76, 32, 48, 24, true)}${m(100, 43, 'SHA-256', 'middle', A, 7.5, 700)}${m(100, 52, '+ salt', 'middle', M, 7)}
    ${arrow(126, 44, 138)}${m(140, 30, t('opgeslagen'), 'start', M, 7)}${box(140, 36, 52, 16)}${m(166, 47, '9f2c…e41a', 'middle', P, 7)}
    ${m(100, 74, t('terugrekenen kan niet'), 'middle', M, 7)}${m(100, 90, t('14 tekens ≈ 91 bit'), 'middle', P, 8, 700)}`,
  bits: () => `${m(10, 25, 'A', 'start', P, 9, 700)}${m(10, 75, 'B', 'start', P, 9, 700)}
    <path d="M20 22H82M20 72H82M36 22v36h46M50 72V36h32"/><circle cx="36" cy="22" r="1.8" fill="${P}"/><circle cx="50" cy="72" r="1.8" fill="${P}"/>
    <path d="M78 14q5 15 0 30M82 14h12q14 0 22 15q-8 15-22 15H82q5-15 0-30Z" fill="${F}"/>${m(98, 32, 'XOR', 'middle', M, 7)}
    <path d="M82 52h14a13 13 0 0 1 0 26H82Z" fill="${F}"/>${m(95, 68, 'AND', 'middle', M, 7)}
    <path d="M116 29H136M109 65H136"/>${m(140, 32, 'S = A⊕B', 'start', A, 8, 700)}${m(140, 68, 'C = A·B', 'start', A, 8, 700)}
    ${m(140, 92, '1+1 = 10₂', 'start', M, 7)}`,
  stem: () => `<path d="M6 50${Array.from({ length: 12 }, (_, i) => `l2.5 ${[-14, 22, -30, 26, -16, 10, -20, 28, -12, 8, -4, 2][i]}`).join('')}" stroke="${A}" stroke-width="1.2"/>
    ${m(8, 22, t('geluidsgolf'), 'start', M, 7)}${arrow(42, 50, 54)}
    ${Array.from({ length: 8 }, (_, c) => Array.from({ length: 5 }, (_, r) => `<rect x="${58 + c * 7}" y="${32 + r * 8}" width="7" height="8" fill="${A}" fill-opacity="${[[.1, .5, .8, .3, .1], [.2, .7, .4, .1, .1], [.6, .3, .2, .5, .2], [.1, .2, .7, .6, .1], [.3, .8, .2, .1, .2], [.1, .4, .6, .2, .1], [.5, .2, .1, .3, .6], [.1, .1, .2, .1, .1]][c][r]}" stroke="none"/>`).join('')).join('')}
    <rect x="58" y="32" width="56" height="40" stroke="${P}"/>${m(86, 22, t('spectrogram'), 'middle', M, 7)}${arrow(118, 50, 130)}
    ${box(132, 42, 62, 16)}${m(163, 53, t('wekker 7:00'), 'middle', P, 7)}${m(163, 32, t('tekst'), 'middle', M, 7)}`,
  telraam: () => `${[[1000, 2], [100, 0], [10, 5], [1, 3]].map(([v, n], r) => `${m(34, 23 + r * 18, String(v), 'end', M, 7)}<path d="M40 ${20 + r * 18}h104" stroke="${P}"/>
    ${Array.from({ length: n }, (_, i) => `<rect x="${44 + i * 10}" y="${14 + r * 18}" width="8" height="12" rx="3" fill="${A}" stroke="none"/>`).join('')}${m(152, 23 + r * 18, '× ' + n, 'start', P, 7)}`).join('')}
    <path d="M150 84h40" stroke="${P}"/>${m(190, 94, '= 2053', 'end', A, 8, 700)}`,
  video: () => `<path d="M20 10v76h168" stroke="${P}"/>${m(104, 97, t('kenmerk 1'), 'middle', M, 7)}
    <text x="14" y="48" font-size="7" font-weight="500" fill="${M}" stroke="none" text-anchor="middle" transform="rotate(-90 14 48)">${t('kenmerk 2')}</text>
    ${[[40, 70], [58, 62], [150, 24], [166, 34], [84, 22], [76, 30], [138, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${F}"/>`).join('')}
    <path d="M110 40L150 24M110 40L138 58" stroke="${A}" stroke-dasharray="2 2"/><circle cx="150" cy="24" r="3" fill="${A}" stroke="none"/><circle cx="138" cy="58" r="3" fill="${A}" stroke="none"/>
    <circle cx="110" cy="40" r="4.5" fill="${P}" stroke="none"/>${m(104, 52, t('jij'), 'end', P, 7.5, 700)}${m(186, 74, t('dichtbij = aanbevolen'), 'end', A, 7)}`,
  pc: () => `${box(80, 36, 40, 28, true)}${m(100, 53, 'CPU', 'middle', A, 8, 700)}
    ${box(148, 38, 44, 24)}${m(170, 53, 'RAM', 'middle', P, 7.5, 600)}<path d="M120 50h28"/>${m(134, 46, 'DDR5', 'middle', M, 7)}
    ${box(8, 38, 44, 24)}${m(30, 53, 'SSD', 'middle', P, 7.5, 600)}<path d="M52 50h28"/>${m(66, 46, 'NVMe', 'middle', M, 7)}
    ${box(80, 76, 40, 18)}${m(100, 88, 'GPU', 'middle', P, 7.5, 600)}<path d="M100 64v12"/>${m(104, 72, 'PCIe', 'start', M, 7)}
    ${box(80, 6, 40, 18)}${m(100, 18, t('voeding'), 'middle', P, 7)}<path d="M100 24v12" stroke-dasharray="2 2"/>${m(104, 32, '12 V', 'start', M, 7)}`,
  stroom: () => `<circle cx="20" cy="46" r="10" fill="${F}"/>${m(20, 49, 'G', 'middle', P, 8, 700)}<path d="M30 46h16"/>
    ${[[56, '690 V → 150 kV'], [130, '10 kV → 230 V']].map(([x, s]) => `<circle cx="${x}" cy="46" r="7" fill="${F}"/><circle cx="${(x as number) + 8}" cy="46" r="7" fill="none"/>${m((x as number) + 4, 66, s as string, 'middle', M, 7)}`).join('')}
    <path d="M71 46h52" stroke="${A}" stroke-width="2"/>${m(97, 40, t('hoogspanning'), 'middle', A, 7, 700)}
    <path d="M145 46h22"/>${box(168, 36, 22, 20)}<circle cx="175" cy="46" r="1.6" fill="${P}"/><circle cx="183" cy="46" r="1.6" fill="${P}"/>${m(179, 30, '230 V', 'middle', P, 7)}
    ${m(100, 88, t('hoge spanning: minder verlies'), 'middle', M, 7)}`,
  grafiek: () => `<path d="M36 10v76h150" stroke="${P}"/><path d="M32 74l8-3m-8 7 8-3" stroke="${P}"/>
    ${[['100', 14], ['95', 44], ['90', 70]].map(([v, y]) => `${m(30, (y as number) + 2.5, v as string, 'end', M, 7)}<path d="M36 ${y}h-3" />`).join('')}
    ${[[50, 64], [80, 56], [110, 42], [140, 18]].map(([x, y]) => `<rect x="${x}" y="${y}" width="18" height="${86 - y}" fill="${x === 140 ? A : L}" stroke="none"/>`).join('')}
    ${m(116, 8, t('as begint bij 90'), 'middle', A, 7, 700)}${m(186, 97, t('lijkt 3×, is 1,1×'), 'end', M, 7)}`,
  volgorde: () => `${[['x = x * 3', 'x = x + 1', '7'], ['x = x + 1', 'x = x * 3', '9']].map(([a, b, r], c) => {
    const x = 12 + c * 94;
    return `${box(x, 10, 82, 62)}${['x = 2', a, b].map((s, i) => `${m(x + 6, 26 + i * 16, (i + 1) + '  ' + s, 'start', P, 7.5)}`).join('')}
      ${m(x + 41, 88, 'x = ' + r, 'middle', c ? M : A, 8.5, 700)}`;
  }).join('')}`,
};
