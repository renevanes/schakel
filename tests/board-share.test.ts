import { describe, expect, it } from 'vitest';
import { decodeBoard, encodeBoard } from '../src/board-share.ts';
import { LED, R, W } from '../src/core.ts';

describe('schakeling delen met een link', () => {
  it('pakt een schakeling in en weer uit', async () => {
    const parts = [W('L+:3', 'a3'), R('b3', 'b8', 1000), LED('a8', 'L-', 'red', 'L1')];
    const code = await encodeBoard(parts);
    expect(code[0]).toBe('z');
    expect(await decodeBoard(code)).toEqual(parts);
  });
  it('geeft null bij een kapotte link', async () => {
    expect(await decodeBoard('zzzz')).toBeNull();
    expect(await decodeBoard('q123')).toBeNull();
  });
});
