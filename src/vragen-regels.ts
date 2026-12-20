/**
 * Regels voor goede vragen, voor Schakels eigen lessen (tests/vragen-inhoud.test.ts, tests/vragen-weggevers.test.ts)
 * en voor de eigen lessen van een organisatie (src/organisatie/controle.ts). Geen DOM.
 */

/**
 * Vragen gaan over de inhoud: hoe iets werkt, waarom, en voorbeelden (Rene, 14 dec 2026). Nooit over de les of de
 * cursus zelf, zoals "Wat leer je in les 8?" of "Waarmee begin je in dit pad?". Deze patronen vangen zulke vragen.
 */
export const META: RegExp[] = [
  /\b(dit|dat|welk|elk|ieder) pad\b/i, /\bin (deze|dit|de) (les|hoofdstuk|route|module|fase)\b/i,
  /\b(volgende|vorige|laatste|eerste) (les|hoofdstuk)\b/i, /\b(les|hoofdstuk) \d+\b/i,
  /\b(lessen|fasen?|mijlpaal|mijlpalen|eindproject|lesstructuur|lesvolgorde|lesdoel)\b/i, /\bleer je\b/i, /\b(in|van|met) Schakel\b|\bSchakel (rekent|onthoudt|laat|kijkt|toont|checks|remembers|shows)\b/,
  /\b(this|that|which|every|each) path\b/i, /\bin (this|the) (lesson|chapter|route|module|phase)\b/i,
  /\b(next|previous|last|first) (lesson|chapter)\b/i, /\b(lesson|chapter) \d+\b/i,
  /\b(lessons|phases?|milestones?|final project|learning goal)\b/i, /\bdo you learn\b/i,
];
export const overDeLes = (tekst: string): boolean => META.some((re) => re.test(tekst));

/**
 * Een vraag mag het antwoord niet verraden. Als het goede antwoord veel langer is dan elk fout antwoord,
 * haalt wie op het langste antwoord gokt een voldoende zonder iets te snappen.
 * Te lang: minstens 30% en minstens 5 tekens langer dan het langste foute antwoord (zo telt 16 tegen 8 niet).
 */
export function verraadt(opts: readonly string[], a: number): boolean {
  const len = opts.map((o) => o.length);
  const fout = Math.max(...len.filter((_, i) => i !== a));
  return len[a] >= 1.3 * fout && len[a] - fout >= 5;
}
