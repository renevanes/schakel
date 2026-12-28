import { describe, expect, it } from 'vitest';
import { mayFocusTextField } from '../src/text-focus.ts';

describe('automatische invoerfocus zonder ongewenst mobiel toetsenbord', () => {
  it('weigert autofocus op telefoons, ook als de WebView geen grove aanwijzer meldt', () => {
    expect(mayFocusTextField(5, true)).toBe(false);
    expect(mayFocusTextField(5, false)).toBe(false);
  });

  it('herkent een grove aanwijzer en behoudt vertrouwde toetsenbordfocus op desktop', () => {
    expect(mayFocusTextField(0, true)).toBe(false);
    expect(mayFocusTextField(0, false)).toBe(true);
  });
});
