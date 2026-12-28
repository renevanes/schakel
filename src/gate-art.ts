/**
 * Tekeningen van poorten in de vorm die bouwers gebruiken: EN is een D-vorm, OF een puntige boog,
 * NIET een driehoek, en een rondje aan de punt betekent omgekeerd. Draadjes met stroom kleuren geel.
 */
import type { GateName } from './theory-core.ts';
import { lang } from './i18n.ts';

/** De Nederlandse namen naast de echte: EN (AND). */
export const GATE_NL: Record<GateName, string> = { NOT: 'NIET', AND: 'EN', OR: 'OF', NAND: 'NEN', NOR: 'NOF', XOR: 'ANDERS', XNOR: 'XNOR' };
export const gateLabel = (g: GateName): string => (lang === 'en' || GATE_NL[g] === g ? g : GATE_NL[g] + ' (' + g + ')');
export const gateShort = (g: GateName): string => (lang === 'en' ? g : GATE_NL[g]);

const BODY: Record<string, string> = {
  AND: 'M0 -20H25A20 20 0 0 1 25 20H0Z',
  OR: 'M-2 -20Q28 -20 45 0Q28 20 -2 20Q8 0 -2 -20Z',
  NOT: 'M0 -16L36 0L0 16Z',
};
const base = (g: GateName): 'AND' | 'OR' | 'NOT' => (g === 'NOT' ? 'NOT' : g === 'AND' || g === 'NAND' ? 'AND' : 'OR');
const bubble = (g: GateName): boolean => g === 'NOT' || g === 'NAND' || g === 'NOR' || g === 'XNOR';

/** Een poort met zijn ingangen links (y = -10 en +10, of 0 bij NIET) en zijn uitgang rechts op x = 60. */
export function gateShape(g: GateName, x: number, y: number, out: boolean, label = true): string {
  const b = base(g), end = b === 'NOT' ? 36 : 45, bx = end + 5;
  return '<g transform="translate(' + x + ' ' + y + ')" class="gate">' +
    (g === 'XOR' || g === 'XNOR' ? '<path d="M-8 -20Q2 0 -8 20" class="gbody-line"/>' : '') +
    '<path d="' + BODY[b] + '" class="gbody"/>' +
    (bubble(g) ? '<circle cx="' + bx + '" cy="0" r="5" class="gbody"/>' : '') +
    '<path d="M' + (bubble(g) ? bx + 5 : end) + ' 0H60" class="wire' + (out ? ' on' : '') + '"/>' +
    (label ? '<text x="' + (b === 'NOT' ? 4 : b === 'AND' ? 4 : 9) + '" y="4" class="glabel"' + (gateShort(g).length > 4 ? ' textLength="27" lengthAdjust="spacingAndGlyphs"' : '') + '>' + gateShort(g) + '</text>' : '') + '</g>';
}

/** Eén poort met draadjes, voor de proefjes: ingangen links, lampje rechts. */
export function gateFigure(g: GateName, a: boolean, b: boolean, out: boolean): string {
  const two = g !== 'NOT';
  const wire = (y: number, on: boolean, to: number) => '<path d="M8 ' + y + 'H' + to + '" class="wire' + (on ? ' on' : '') + '"/>';
  return '<svg class="gate-svg" viewBox="0 0 200 80" role="img" aria-label="' + gateLabel(g) + '">' +
    (two ? wire(30, a, 72) + wire(50, b, 72) + '<text x="0" y="34" class="pin">A</text><text x="0" y="54" class="pin">B</text>' : wire(40, a, 70) + '<text x="0" y="44" class="pin">A</text>') +
    gateShape(g, 70, 40, out) + '<path d="M130 40H168" class="wire' + (out ? ' on' : '') + '"/>' +
    '<circle cx="180" cy="40" r="12" class="bulb' + (out ? ' on' : '') + '"/></svg>';
}

/** Een poort als vraag: de ingangen staan vast, op de plek van het lampje staat een vraagteken. */
export function gateQuestion(g: GateName, a: boolean, b: boolean): string {
  const two = g !== 'NOT';
  const wire = (y: number, on: boolean, to: number) => '<path d="M8 ' + y + 'H' + to + '" class="wire' + (on ? ' on' : '') + '"/>';
  return '<svg class="gate-svg" viewBox="0 0 200 80" role="img" aria-label="' + gateLabel(g) + '">' +
    (two ? wire(30, a, 72) + wire(50, b, 72) + '<text x="0" y="34" class="pin">A</text><text x="0" y="54" class="pin">B</text>' : wire(40, a, 70) + '<text x="0" y="44" class="pin">A</text>') +
    gateShape(g, 70, 40, false) + '<path d="M130 40H168" class="wire"/><circle cx="180" cy="40" r="12" class="bulb ask"/><text x="180" y="45" class="qmark-t">?</text></svg>';
}

/** Twee poorten achter elkaar als vraag: A en B in de eerste, dat antwoord en C in de tweede. */
export function chainQuestion(g1: GateName, g2: GateName, a: boolean, b: boolean, c: boolean): string {
  const w = (d: string, on: boolean) => '<path d="' + d + '" class="wire' + (on ? ' on' : '') + '"/>';
  return '<svg class="gate-svg" viewBox="0 0 280 100" role="img" aria-label="' + gateLabel(g1) + ', ' + gateLabel(g2) + '">' +
    w('M8 25H52', a) + w('M8 45H52', b) + w('M8 80H130V65H142', c) + '<text x="0" y="29" class="pin">A</text><text x="0" y="49" class="pin">B</text><text x="0" y="84" class="pin">C</text>' +
    gateShape(g1, 50, 35, false) + '<path d="M110 35H125V45H142" class="wire"/>' + gateShape(g2, 140, 55, false) +
    '<path d="M200 55H246" class="wire"/><circle cx="258" cy="55" r="12" class="bulb ask"/><text x="258" y="60" class="qmark-t">?</text></svg>';
}
