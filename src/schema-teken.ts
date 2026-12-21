/**
 * Hulpjes voor tekeningen in de beeldstijl Schema (beeld.ts): dunne lijn op ruitjespapier, één accentkleur, monoletter.
 * Gebruikt door de startvragen (start-art-schema.ts) en de paden en routes (path-art-schema.ts).
 */
export const P = '#2a3946', A = '#0f7f8e', M = '#5e7180', F = '#fff', L = '#c9d5dc';
/** Monoletter, minstens 7 eenheden hoog zodat hij op een telefoon leesbaar blijft. */
export const m = (x: number, y: number, s: string, anchor = 'start', fill = P, size = 7.5, weight = 500): string =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" stroke="none" text-anchor="${anchor}">${s}</text>`;
export const arrow = (x1: number, y: number, x2: number, c = P): string => `<path d="M${x1} ${y}H${x2}m-3-2.5 3 2.5-3 2.5" stroke="${c}"/>`;
/** Een pijl naar beneden. */
export const down = (x: number, y1: number, y2: number, c = P): string => `<path d="M${x} ${y1}V${y2}m-2.5-3 2.5 3 2.5-3" stroke="${c}"/>`;
export const box = (x: number, y: number, w: number, h: number, hot = false): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${F}"${hot ? ` stroke="${A}" stroke-width="1.5"` : ''}/>`;
/** Een vakje met tekst in het midden. */
export const label = (x: number, y: number, w: number, h: number, s: string, hot = false, size = 7.5): string =>
  box(x, y, w, h, hot) + m(x + w / 2, y + h / 2 + size * 0.35, s, 'middle', hot ? A : P, size, hot ? 700 : 500);
/** Het tekenvel: licht papier met ruitjes, ook in het donkere thema, zodat de dunne lijnen altijd goed te zien zijn. */
export const papier = (w: number, h: number): string => `<rect width="${w}" height="${h}" rx="4" fill="#f7fafb" stroke="none"/><path d="${
  Array.from({ length: w / 10 - 1 }, (_, i) => `M${(i + 1) * 10} 0v${h}`).join('') + Array.from({ length: h / 10 - 1 }, (_, i) => `M0 ${(i + 1) * 10}h${w}`).join('')
}" stroke="#dde6ec" stroke-width=".5"/>`;
