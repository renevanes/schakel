/* Hulpjes voor de codelessen in deze map: programma's, onderdelen en controles die meer lessen gebruiken. */
import { isGlyph, screen, type ImageName, type Program, type Runner, type Stmt } from '../../../code-core.ts';

export const P = (p: Partial<Program>): Program => ({ start: [], steeds: [], knopA: [], knopB: [], schud: [], ...p });
export const img = (p: ImageName): Stmt => ({ k: 'plaatje', p });
export const seen = (r: Runner, ms: number, every = 20): string[] => { const out: string[] = []; for (let t = 0; t < ms; t += every) { r.advance(every); const s = screen(r.board.leds); if (out[out.length - 1] !== s) out.push(s); } return out; };
export const digitOn = (r: Runner): number | null => { for (let d = 0; d <= 9; d++) if (isGlyph(r.board.leds, String(d))) return d; return null; };
