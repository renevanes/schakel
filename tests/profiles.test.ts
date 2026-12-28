import { afterEach, expect, it, vi } from 'vitest';

function storage() {
  const values = new Map<string,string>();
  return { getItem:(k:string) => values.get(k) ?? null, setItem:(k:string,v:string) => values.set(k,v) };
}
afterEach(() => { vi.unstubAllGlobals(); vi.resetModules(); });
it('houdt de gast, twee lokale bouwers en Google gescheiden na profielwissels', async () => {
  vi.stubGlobal('localStorage',storage());
  vi.stubGlobal('sessionStorage',storage());
  let p = await import('../src/profiles.ts');
  const key = 'schakel.v4';
  localStorage.setItem(key,'gast');
  p.createLocal('Alex');
  vi.resetModules();
  p = await import('../src/profiles.ts');
  const alexKey = p.scoped(key);
  localStorage.setItem(alexKey,'eerste les');
  p.createLocal('Sam');
  vi.resetModules();
  p = await import('../src/profiles.ts');
  expect(p.localProfile()?.name).toBe('Sam');
  expect(localStorage.getItem(p.scoped(key))).toBeNull();
  p.googleNamespace('Sam');
  expect(p.scoped(key)).not.toBe(alexKey);
  p.selectLocal('');
  vi.resetModules();
  p = await import('../src/profiles.ts');
  expect(localStorage.getItem(p.scoped(key))).toBe('gast');
  p.selectLocal(p.profiles()[0].id);
  vi.resetModules();
  p = await import('../src/profiles.ts');
  expect(localStorage.getItem(p.scoped(key))).toBe('eerste les');
  expect(() => p.selectLocal('onbekend')).toThrow();
});
