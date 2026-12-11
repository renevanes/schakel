import { it } from 'vitest';
it('x', async () => {
  const out: string[] = [];
  for (const [f, name] of [['diep-lessen', 'DIEP_LESSONS']] as const) {
    const m: any = await import('../../src/content/' + f);
    const arr = m[name];
    for (const L of arr) { out.push('## ' + L.slug); L.cards.forEach((x: any, i: number) => out.push(i + ' ' + x.h[0] + ': ' + x.p[0])); if (L.make) L.make.steps.forEach((s: any, i: number) => out.push('M' + i + ' ' + s[0])); }
  }
  process.stdout.write(out.join('\n') + '\n');
});
