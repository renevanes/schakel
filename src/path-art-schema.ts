/**
 * De plaatjes van paden en routes in de beeldstijl Schema (Technisch, zie beeld.ts): een tekening zoals een vakman hem
 * maakt, met de onderdelen benoemd. De gewone plaatjes (path-art.ts, route-art.ts) zijn al getekend zoals Helder het
 * vraagt: echte verhoudingen, geen gezichtjes. Die tonen Speels en Helder allebei.
 */
import { t } from './i18n.ts';
import { A, F, L, M, P, arrow, box, down, label, m } from './schema-teken.ts';

/** Een LED als schemasymbool: driehoek met streep en twee pijltjes, liggend op een draad. */
const led = (x: number, y: number): string =>
  `<path d="M${x - 6} ${y - 7}v14l12-7Z" fill="${F}"/><path d="M${x + 6} ${y - 7}v14"/><path d="M${x + 2} ${y - 10}l5-6m-2 0h2v2M${x + 7} ${y - 8}l5-6m-2 0h2v2" stroke="${A}"/>`;
/** Een weerstand als rechthoekje op een draad. */
const res = (x: number, y: number): string => `<rect x="${x - 12}" y="${y - 4.5}" width="24" height="9" fill="${F}"/>`;
const node = (x: number, y: number, hot = false): string => `<circle cx="${x}" cy="${y}" r="6" fill="${hot ? A : F}"${hot ? ' stroke="' + A + '"' : ''}/>`;
const lines = (from: number[][], to: number[][], c = L): string =>
  from.flatMap(([x1, y1]) => to.map(([x2, y2]) => `M${x1 + 6} ${y1}L${x2 - 6} ${y2}`)).join('').replace(/^/, `<path stroke="${c}" d="`) + '"/>';

export const PAD_SCHEMA: Record<string, () => string> = {
  /* Een lampje met stroomrem en schakelaar, met de wet van Ohm erbij. */
  computer: () => `<path d="M30 40V22h60M110 22h30v18M140 72v20H30V72"/>
    <path d="M22 46h16M26 52h8" stroke-width="1.6"/>${m(16, 50, '+', 'end', P, 8, 700)}<path d="M30 52v20"/>
    ${res(100, 22)}${m(100, 14, '220 Ω', 'middle', P, 7.5)}${led(140, 56)}<path d="M140 40v9M140 63v9"/>
    <path d="M70 92l14-7" stroke-width="1.4"/><circle cx="70" cy="92" r="1.8" fill="${P}"/><circle cx="86" cy="92" r="1.8" fill="${P}"/>
    ${m(10, 66, '5 V', 'start', M, 7.5)}${m(152, 58, 'LED', 'start', A, 7.5, 700)}
    ${m(100, 112, 'I = (5 − 2) V / 220 Ω ≈ 14 mA', 'middle', A, 7.5, 700)}`,
  /* Een bordje als blok met pennen, een raster van lampjes en een stukje code. */
  programmeren: () => `${label(10, 30, 60, 40, 'micro:bit', true)}${[0, 1, 2, 3].map((i) => `<path d="M${18 + i * 14} 70v8"/>${m(18 + i * 14, 88, String(i), 'middle', M, 7)}`).join('')}
    ${m(40, 100, 'GPIO', 'middle', M, 7)}${arrow(72, 50, 90)}
    ${Array.from({ length: 25 }, (_, i) => { const r = Math.floor(i / 5), c = i % 5, on = [1, 3, 5, 7, 9, 10, 14, 16, 18, 22].includes(i); return `<rect x="${94 + c * 9}" y="${28 + r * 9}" width="7" height="7" fill="${on ? A : F}" stroke="${on ? A : L}"/>`; }).join('')}
    ${m(116, 84, '5 × 5 LED', 'middle', M, 7)}
    ${box(146, 26, 48, 54)}${['while 1:', ' show(HEART)', ' sleep(5)'].map((s, i) => m(150, 40 + i * 13, s, 'start', P, 7)).join('')}`,
  /* Een klein neuraal netwerk met de formule van één neuron. */
  ai: () => { const ins = [[24, 30], [24, 56], [24, 82]], hid = [[90, 38], [90, 74]], out = [[156, 56]];
    return `${lines(ins, hid)}${lines(hid, out, A)}${ins.map(([x, y], i) => node(x, y) + m(x - 10, y + 2.5, 'x' + (i + 1), 'end', M, 7)).join('')}
    ${hid.map(([x, y]) => node(x, y)).join('')}${node(156, 56, true)}${m(168, 59, 'ŷ', 'start', A, 9, 700)}
    ${m(100, 112, 'y = σ(Σ wᵢ·xᵢ + b)', 'middle', A, 8, 700)}${m(56, 18, t('gewichten w'), 'middle', M, 7)}`; },
  /* Vraag, antwoord en nakijken als lus. */
  'ai-gebruiken': () => `${label(4, 44, 48, 20, t('je vraag'))}${arrow(52, 54, 72)}${label(74, 40, 50, 28, t('model'), true)}${arrow(124, 54, 144)}${label(146, 44, 46, 20, t('antwoord'))}
    <path d="M169 64v26H30V64" stroke="${M}" stroke-dasharray="3 2"/><path d="M27 67l3-3 3 3" stroke="${M}"/>
    ${m(100, 102, t('nakijken: klopt de bron?'), 'middle', A, 7.5, 700)}${m(100, 28, 'prompt → output', 'middle', M, 7)}`,
  /* Een weegschaal: wat AI oplevert tegen wat het kost, met getallen. */
  'ai-wereld': () => `<path d="M100 20v62M80 94h40M44 30h112" stroke-width="1.6"/><path d="M100 20l-3 6h6Z" fill="${P}"/>
    <path d="M44 30l-18 32h36ZM156 30l-18 32h36Z" fill="${F}"/>${m(44, 56, t('nut'), 'middle', A, 7.5, 700)}${m(156, 56, t('kosten'), 'middle', P, 7.5, 700)}
    ${m(44, 76, t('tijd, hulp'), 'middle', M, 7)}${m(156, 76, t('stroom, water'), 'middle', M, 7)}
    ${m(100, 110, t('≈ 0,3 Wh per vraag'), 'middle', A, 7.5, 700)}`,
  /* Een werkstroom: AI maakt een concept, de mens kijkt na en beslist. */
  'ai-werk': () => `${label(4, 40, 46, 24, t('taak'))}${arrow(50, 52, 66)}${label(68, 40, 52, 24, t('AI-concept'), true)}${arrow(120, 52, 136)}${label(138, 40, 58, 24, t('jij kijkt na'))}
    <path d="M167 64v24H95V64" stroke="${M}" stroke-dasharray="3 2"/><path d="M92 67l3-3 3 3" stroke="${M}"/>
    ${m(131, 100, t('niet goed: opnieuw'), 'middle', M, 7)}${m(100, 26, t('mens beslist, AI helpt'), 'middle', A, 7.5, 700)}
    ${m(100, 114, t('tijd gewonnen − tijd nakijken'), 'middle', P, 7.5)}`,
  /* Een aandachtsmatrix: hoe sterk elk woord op elk ander woord let. */
  'ai-binnen': () => { const w = [t('de'), t('kat'), t('zit')]; const a = [[.9, .1, 0], [.3, .7, 0], [.1, .6, .3]];
    return `${w.map((s, i) => m(46, 46 + i * 18, s, 'end', P, 7.5) + m(60 + i * 18 + 8, 30, s, 'middle', P, 7.5)).join('')}
    ${a.flatMap((row, r) => row.map((v, c) => `<rect x="${60 + c * 18}" y="${34 + r * 18}" width="16" height="16" fill="${A}" fill-opacity="${v}" stroke="${L}"/>`)).join('')}
    ${m(148, 52, 'softmax(', 'middle', P, 7.5)}${m(148, 64, 'QKᵀ/√d)', 'middle', P, 7.5)}${m(148, 84, t('aandacht'), 'middle', A, 7.5, 700)}
    ${m(87, 104, t('rij = woord, kolom = waar het op let'), 'middle', M, 7)}`; },
  /* Een agent als lus: plan, gereedschap, resultaat, meten. */
  'ai-bouwen': () => `${label(70, 8, 60, 20, t('doel'))}${down(100, 28, 40)}${label(70, 42, 60, 20, t('plan'), true)}
    ${arrow(130, 52, 146)}${label(148, 42, 46, 20, 'tool')}${down(171, 62, 76)}${label(140, 78, 58, 20, t('resultaat'))}
    <path d="M140 88H30V62"/><path d="M27 65l3-3 3 3"/>${label(4, 42, 52, 20, t('meten'))}${arrow(56, 52, 68)}
    ${m(90, 112, t('lus tot het doel gehaald is'), 'middle', M, 7)}`,
  /* Een moederbord van boven, met de aansluitingen benoemd. */
  samenstellen: () => `<rect x="20" y="8" width="160" height="104" fill="${F}"/>
    ${label(34, 20, 40, 34, 'CPU', true)}${[0, 1, 2, 3].map((i) => `<rect x="${88 + i * 8}" y="16" width="5" height="44" fill="${L}" stroke="none"/>`).join('')}${m(103, 70, 'DDR5', 'middle', M, 7)}
    <rect x="30" y="78" width="110" height="7" fill="${P}" stroke="none"/>${m(30, 96, 'PCIe x16', 'start', M, 7)}
    <rect x="130" y="40" width="34" height="5" fill="${L}" stroke="none"/>${m(147, 54, 'M.2', 'middle', M, 7)}
    <rect x="166" y="70" width="8" height="34" fill="${P}" stroke="none"/>${m(162, 108, 'ATX', 'end', M, 7)}`,
  /* Twee computers met hun lagen, en het pakketje dat erdoorheen gaat. */
  netwerk: () => { const layers = ['HTTP', 'TCP', 'IP', 'Ethernet'];
    return `${[12, 132].map((x) => layers.map((s, i) => label(x, 10 + i * 20, 56, 18, s, i === 2, 7.5)).join('')).join('')}
    <path d="M40 90v14h120V90" stroke="${A}" stroke-width="1.5"/>${m(100, 100, t('kabel of wifi'), 'middle', M, 7)}
    <path d="M76 59h48" stroke="${A}" stroke-dasharray="3 2"/>${m(100, 54, t('router'), 'middle', A, 7)}`; },
  /* Van geluid naar getallen en terug: bemonsteren. */
  apparaten: () => `<path d="M10 60${Array.from({ length: 36 }, (_, i) => `L${10 + (i + 1) * 3} ${60 - 26 * Math.sin((i + 1) / 36 * 2 * Math.PI * 1.5)}`).join('')}" stroke="${M}"/>
    ${Array.from({ length: 10 }, (_, i) => { const x = 10 + i * 12, y = 60 - 26 * Math.sin(i * 12 / 108 * 2 * Math.PI * 1.5); return `<path d="M${x} 60V${y.toFixed(1)}" stroke="${A}"/><circle cx="${x}" cy="${y.toFixed(1)}" r="2" fill="${A}" stroke="none"/>`; }).join('')}
    <path d="M10 60h112" stroke="${L}"/>${arrow(124, 60, 138)}${label(140, 48, 52, 24, 'ADC', true)}
    ${m(66, 104, '44,1 kHz · 16 bit', 'middle', A, 7.5, 700)}${m(166, 88, '0110 1011', 'middle', M, 7)}`,
  /* Vermogen: spanning keer stroom, met een bron en een apparaat. */
  energie: () => `<circle cx="40" cy="56" r="16" fill="${F}"/><path d="M32 56q4-8 8 0t8 0" stroke="${A}"/>${m(40, 86, '230 V ~', 'middle', M, 7.5)}
    <path d="M40 40V20h110v20M40 72v20h110V72"/>${label(126, 40, 48, 32, t('kachel'), true)}
    <path d="M90 16l6 4-6 4" stroke="${A}"/>${m(90, 12, '10 A', 'middle', A, 7.5, 700)}
    ${m(100, 112, 'P = U · I = 230 · 10 = 2,3 kW', 'middle', A, 8, 700)}`,
  /* Versleutelen met een openbare sleutel en ontsleutelen met de geheime. */
  beveiliging: () => `${label(4, 40, 34, 20, 'Alice')}${arrow(38, 50, 48)}${label(50, 36, 56, 28, t('versleutel'), true)}
    ${arrow(106, 50, 116)}${box(118, 42, 38, 16)}${m(137, 53, '7f3a…', 'middle', P, 7.5)}${arrow(156, 50, 164)}${label(166, 40, 30, 20, 'Bob')}
    ${m(78, 82, t('openbare sleutel van Bob'), 'middle', M, 7)}<path d="M78 64v10" stroke="${M}" stroke-dasharray="2 2"/>
    ${m(150, 98, t('alleen Bob ontsleutelt'), 'middle', A, 7.5, 700)}${m(150, 110, t('met zijn geheime sleutel'), 'middle', M, 7)}`,
  /* Een baan om de aarde met hoogte en snelheid. */
  ruimtevaart: () => `<circle cx="80" cy="60" r="26" fill="${F}"/>${m(80, 63, t('aarde'), 'middle', M, 7)}
    <ellipse cx="80" cy="60" rx="52" ry="40" stroke="${A}" stroke-dasharray="3 2"/><rect x="128" y="50" width="10" height="7" fill="${A}" stroke="none"/>
    <path d="M106 66h26" stroke="${M}"/><path d="M106 63v6M132 63v6" stroke="${M}"/>${m(142, 70, '400 km', 'start', M, 7)}
    <path d="M133 49v-14m-2.5 3 2.5-3 2.5 3" stroke="${A}"/>${m(196, 24, 'v ≈ 7,7 km/s', 'end', A, 7.5, 700)}
    ${m(150, 96, t('1 rondje'), 'start', M, 7)}${m(150, 108, '≈ 92 min', 'start', P, 7.5)}`,
  /* Een macht als kromme, met punten en de formule. */
  wiskunde: () => `<path d="M24 10v94h164" stroke="${P}"/>${[0, 1, 2, 3, 4, 5].map((x) => `<path d="M${24 + x * 30} 104v3"/>${m(24 + x * 30, 115, String(x), 'middle', M, 7)}`).join('')}
    ${[1, 8, 16, 32].map((v) => `<path d="M21 ${104 - v * 2.8}h3"/>${m(18, 106.5 - v * 2.8, String(v), 'end', M, 7)}`).join('')}
    <path d="M24 ${104 - 2.8}${[1, 2, 3, 4, 5].map((x) => `L${24 + x * 30} ${104 - 2 ** x * 2.8}`).join('')}" stroke="${A}" stroke-width="1.6"/>
    ${[0, 1, 2, 3, 4, 5].map((x) => `<circle cx="${24 + x * 30}" cy="${104 - 2 ** x * 2.8}" r="2.2" fill="${A}" stroke="none"/>`).join('')}
    ${m(60, 26, 'y = 2ˣ', 'middle', A, 9, 700)}${m(60, 40, t('verdubbelt per stap'), 'middle', M, 7)}`,
};

export const ROUTE_SCHEMA: Record<string, () => string> = {
  'ai-van-chip-tot-chatbot': () => [t('transistor'), t('poort'), t('neuron'), t('model')].map((s, i) => label(2 + i * 50, 44, 46, 22, s, i === 3, 7) + (i < 3 ? arrow(48 + i * 50, 55, 52 + i * 50) : '')).join('') +
    m(100, 30, t('van schakelaar tot chatbot'), 'middle', M, 7) + m(100, 90, t('miljarden keer hetzelfde, in lagen'), 'middle', A, 7.5, 700),
  'ai-op-het-werk': () => `${label(4, 44, 36, 22, t('taak'))}${arrow(40, 55, 48)}${label(50, 40, 56, 30, t('AI-concept'), true)}${arrow(106, 55, 114)}
    ${label(116, 40, 46, 30, t('jij keurt'))}${arrow(162, 55, 170)}${label(172, 44, 24, 22, '✓')}
    <path d="M139 70v20H78V70" stroke="${M}" stroke-dasharray="3 2"/><path d="M75 73l3-3 3 3" stroke="${M}"/>${m(108, 102, t('mens in de lus'), 'middle', A, 7.5, 700)}`,
  beveiliging: () => [[56, t('back-up')], [44, t('updates')], [32, t('twee stappen')], [20, t('wachtwoord')]].map(([r, s], i) =>
    `<circle cx="70" cy="60" r="${r}" fill="${i === 3 ? F : 'none'}" stroke="${i === 3 ? A : P}"/>${m(140, 26 + i * 18, s as string, 'start', i === 3 ? A : P, 7.5, i === 3 ? 700 : 500)}<path d="M${70 + (r as number) * 0.7} ${60 - (r as number) * 0.7}L136 ${23 + i * 18}" stroke="${L}"/>`).join('') +
    m(70, 63, t('jij'), 'middle', P, 7.5, 700),
  'geheimschrift-en-certificaten': () => `${label(70, 6, 60, 22, 'root CA', true)}${down(100, 28, 44)}${label(70, 46, 60, 22, t('tussen-CA'))}${down(100, 68, 84)}${label(64, 86, 72, 22, 'schakel.nl')}
    ${m(140, 40, t('ondertekent'), 'start', M, 7)}${m(140, 80, t('ondertekent'), 'start', M, 7)}${m(8, 20, t('vertrouwd'), 'start', A, 7.5, 700)}${m(8, 32, t('door je browser'), 'start', M, 7)}`,
  'inloggen-op-het-werk': () => `${label(6, 44, 40, 22, t('jij'))}${arrow(46, 55, 60)}${label(62, 38, 52, 34, 'SSO', true)}${m(88, 84, 'MFA', 'middle', A, 7.5, 700)}
    ${arrow(114, 55, 128)}${box(130, 46, 26, 18)}${m(143, 58, 'token', 'middle', P, 7)}${arrow(156, 55, 166)}${label(168, 44, 28, 22, 'app')}
    ${m(100, 106, t('één keer inloggen, veel apps'), 'middle', M, 7)}`,
  'digitaal-veilig': () => `${box(14, 14, 172, 92)}<path d="M14 30h172" stroke="${L}"/>
    ${m(22, 26, t('Van:') + ' service@bank-veilig.xyz', 'start', P, 7.5)}<path d="M108 28h72" stroke="#c0503b" stroke-width="1.4"/>
    ${m(22, 46, t('Onderwerp: rekening geblokkeerd'), 'start', P, 7.5)}${label(22, 60, 64, 18, t('klik hier'))}
    ${m(22, 98, t('domein klopt niet = phishing'), 'start', '#c0503b', 7.5, 700)}`,
  computerwetenschap: () => `${label(70, 4, 60, 18, 'n = 0')}${down(100, 22, 32)}
    <path d="M100 34l26 14-26 14-26-14Z" fill="${F}" stroke="${A}" stroke-width="1.5"/>${m(100, 51, 'n < 10?', 'middle', A, 7.5, 700)}
    ${down(100, 62, 76)}${label(70, 78, 60, 18, 'n = n + 1')}<path d="M70 87H40V48h34"/><path d="M71 45l3 3-3 3"/>
    ${arrow(126, 48, 150)}${label(152, 39, 40, 18, t('klaar'))}${m(104, 72, t('ja'), 'start', M, 7)}${m(136, 42, t('nee'), 'middle', M, 7)}${m(172, 112, 'O(n)', 'end', A, 8, 700)}`,
  datacenters: () => `${[0, 1, 2].map((r) => `<rect x="${60 + r * 30}" y="14" width="24" height="88" fill="${F}"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${64 + r * 30} ${22 + i * 10}h16" stroke="${L}" stroke-width="3"/>`).join('')}`).join('')}
    ${arrow(10, 106, 56, A)}${m(10, 100, t('koud'), 'start', A, 7.5, 700)}${arrow(146, 10, 192, '#c0503b')}${m(192, 22, t('warm'), 'end', '#c0503b', 7.5, 700)}
    ${m(10, 30, '42U rack', 'start', M, 7)}${m(10, 50, 'PUE ≈ 1,2', 'start', P, 7.5)}`,
  'hoe-software-werkt': () => `${box(6, 26, 58, 46)}${['if t > 20:', '  fan(1)'].map((s, i) => m(10, 42 + i * 13, s, 'start', P, 7)).join('')}${m(35, 20, t('broncode'), 'middle', M, 7)}
    ${arrow(64, 49, 76)}${label(78, 36, 46, 26, 'compiler', true, 7)}${arrow(124, 49, 136)}
    ${box(138, 26, 56, 46)}${['1011 0010', '0110 1101', '1100 0001'].map((s, i) => m(166, 40 + i * 12, s, 'middle', P, 7)).join('')}${m(166, 20, t('machinecode'), 'middle', M, 7)}
    ${m(100, 100, t('de processor voert de bits uit'), 'middle', A, 7.5, 700)}`,
  'data-begrijpen': () => `<path d="M20 10v90h170" stroke="${P}"/>${[4, 9, 16, 22, 18, 11, 6, 3].map((h, i) => `<rect x="${26 + i * 19}" y="${100 - h * 3.6}" width="17" height="${h * 3.6}" fill="${i === 3 ? A : L}" stroke="none"/>`).join('')}
    <path d="M100 14v86" stroke="${A}" stroke-dasharray="3 2"/>${m(104, 20, t('gemiddelde'), 'start', A, 7.5, 700)}${m(186, 20, 'n = 89', 'end', M, 7)}${m(105, 113, t('meetwaarde'), 'middle', M, 7)}`,
  'energie-en-slim-wonen': () => `${label(6, 10, 50, 20, t('zon'))}${down(31, 30, 46)}${label(6, 48, 50, 22, t('omvormer'), true)}
    ${arrow(56, 59, 80)}${label(82, 48, 44, 22, t('huis'))}${arrow(126, 59, 148)}${label(150, 48, 44, 22, t('net'))}
    ${down(104, 70, 86)}${label(78, 88, 52, 20, t('batterij'))}${m(31, 92, '3,2 kW', 'middle', A, 7.5, 700)}${m(172, 86, '−1,1 kW', 'middle', M, 7)}`,
  natuurkunde: () => `<path d="M10 60${Array.from({ length: 60 }, (_, i) => `L${10 + (i + 1) * 3} ${(60 - 26 * Math.sin((i + 1) / 60 * 2 * Math.PI * 2.25)).toFixed(1)}`).join('')}" stroke="${A}" stroke-width="1.5"/>
    <path d="M10 60h182" stroke="${L}"/><path d="M30 24h80" stroke="${M}"/><path d="M30 21v6M110 21v6" stroke="${M}"/>${m(70, 18, 'λ', 'middle', P, 9, 700)}
    <path d="M150 60V34" stroke="${M}"/>${m(156, 48, 'A', 'start', P, 9, 700)}${m(100, 108, 'v = f · λ', 'middle', A, 8.5, 700)}`,
};
