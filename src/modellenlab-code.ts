/** Het Modellenlab: een getraind model als programma, in Python en voor een Arduino. Alles wat het leerde staat erin als vaste getallen. */
import type { Net } from './ai-nn.ts';
import { uitkomst, type Getal, type Lijn } from './modellenlab-core.ts';
import { kans, type Soort } from './modellenlab-soort-core.ts';
import { t } from './i18n.ts';

export interface Code { taal: string; tekst: string }
const VAST = new Set('and as assert break class continue def del elif else except false finally for from global if import in is lambda none nonlocal not or pass raise return true try while with yield int float double char bool long short void const static struct switch case do goto auto new delete this public private print map abs min max sum exp round loop setup laag bocht voorspel kans invoer uitvoer s i j'.split(' '));
/** Een naam die in beide talen mag: kleine letters, cijfers en lage streepjes. */
export function variabelen(namen: readonly string[]): string[] {
  const gezien = new Set<string>();
  return namen.map((n, i) => {
    let v = n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    if (!v || /^\d/.test(v)) v = 'x' + (i + 1) + (v ? '_' + v : '');
    if (VAST.has(v) || /^a\d$/.test(v) || gezien.has(v)) v += '_' + (i + 1);
    gezien.add(v); return v;
  });
}
const cijfer = (v: number): string => String(Number(v.toPrecision(7)));
/** In C++ krijgt een heel getal een punt, anders rekent hij met hele getallen. */
const komma = (v: number): string => { const s = cijfer(v); return /[.e]/.test(s) ? s : s + '.0'; };
const plus = (b: number, f: (v: number) => string): string => (b < 0 ? ' - ' : ' + ') + f(Math.abs(b));
const opmerking = (s: string): string => s.replace(/[\r\n\\]+/g, ' ');

export function codeGetal(p: Getal, m: Lijn): Code[] {
  const namen = p.aan.map((k) => p.invoer[k]), v = variabelen(namen), x = p.aan.map((k) => p.rijen[0][k]), uit = cijfer(Number(uitkomst(m, x).toPrecision(5))), naam = opmerking(p.uit);
  const som = (f: (v: number) => string): string => v.map((n, i) => (i ? plus(m.w[i], f) : f(m.w[i])) + ' * ' + n).join('') + plus(m.b, f);
  return [
    { taal: 'Python', tekst: '# ' + vulNaam(t('Voorspelt: {naam}'), naam) + '\ndef voorspel(' + v.join(', ') + '):\n    return ' + som(cijfer) + '\n\nprint(voorspel(' + x.map(cijfer).join(', ') + '))  # ' + uit + '\n' },
    { taal: 'Arduino', tekst: '// ' + vulNaam(t('Voorspelt: {naam}'), naam) + '\nfloat voorspel(' + v.map((n) => 'float ' + n).join(', ') + ') {\n  return ' + som(komma) + ';\n}\n\nvoid setup() {\n  Serial.begin(9600);\n  Serial.println(voorspel(' + x.map(komma).join(', ') + '), 4);  // ' + uit + '\n}\n\nvoid loop() {}\n' },
  ];
}
const vulNaam = (s: string, naam: string): string => s.replace('{naam}', () => naam);

export function codeSoort(p: Soort, n: Net): Code[] {
  const v = variabelen(p.assen.map((a) => a.naam)), L = n.w.length, x = p.stippen[0], naam = opmerking(p.soorten[1]), uit = cijfer(Number(kans(n, p, x[0], x[1]).toPrecision(3)));
  const kop = vulNaam(t('Hoe groot is de kans op: {naam}?'), naam), schaal = (f: (v: number) => string): string[] => p.assen.map((a, i) => '(' + v[i] + ' - ' + f(a.van) + ') / ' + f(a.tot - a.van) + ' * 2 - 1');
  const py = '# ' + kop + '\nfrom math import exp\n\n# ' + t('De gewichten en extraatjes (bias) die het leerde') + '\n' + n.w.map((laag, l) => 'W' + (l + 1) + ' = [' + laag.map((r) => '[' + r.map(cijfer).join(', ') + ']').join(',\n      ') + ']\nB' + (l + 1) + ' = [' + n.b[l].map(cijfer).join(', ') + ']').join('\n') +
    '\n\ndef bocht(s):  # ' + t('de sigmoïde') + '\n    return 1 / (1 + exp(-s))\n\ndef laag(invoer, W, B):\n    return [bocht(sum(w * i for w, i in zip(rij, invoer)) + b) for rij, b in zip(W, B)]\n\ndef kans(' + v.join(', ') + '):\n    # ' + t('eerst elke meting op een schaal van -1 tot 1') + '\n    s = [' + schaal(cijfer).join(',\n         ') + ']\n' + n.w.map((_, l) => '    s = laag(s, W' + (l + 1) + ', B' + (l + 1) + ')\n').join('') + '    return s[0]\n\nprint(kans(' + x.slice(0, 2).map(cijfer).join(', ') + '))  # ' + uit + '\n';
  const ino = '// ' + kop + '\n// ' + t('De gewichten en extraatjes (bias) die het leerde') + '\n' + n.w.map((laag, l) => 'const float W' + (l + 1) + '[' + laag.length + '][' + laag[0].length + '] = {\n' + laag.map((r) => '  {' + r.map(komma).join(', ') + '}').join(',\n') + '\n};\nconst float B' + (l + 1) + '[' + laag.length + '] = {' + n.b[l].map(komma).join(', ') + '};').join('\n') +
    '\n\nfloat bocht(float s) { return 1.0 / (1.0 + exp(-s)); }  // ' + t('de sigmoïde') + '\n\nfloat kans(float ' + v.join(', float ') + ') {\n  // ' + t('eerst elke meting op een schaal van -1 tot 1') + '\n  float a0[2];\n' + schaal(komma).map((x, i) => '  a0[' + i + '] = ' + x + ';\n').join('') +
    n.w.map((laag, l) => '  float a' + (l + 1) + '[' + laag.length + '];\n  for (int j = 0; j < ' + laag.length + '; j++) {\n    float s = B' + (l + 1) + '[j];\n    for (int i = 0; i < ' + laag[0].length + '; i++) s += W' + (l + 1) + '[j][i] * a' + l + '[i];\n    a' + (l + 1) + '[j] = bocht(s);\n  }\n').join('') + '  return a' + L + '[0];\n}\n\nvoid setup() {\n  Serial.begin(9600);\n  Serial.println(kans(' + x.slice(0, 2).map(komma).join(', ') + '), 4);  // ' + uit + '\n}\n\nvoid loop() {}\n';
  return [{ taal: 'Python', tekst: py }, { taal: 'Arduino', tekst: ino }];
}
