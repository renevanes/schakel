import type { Lesson } from './content/types';
import { terminals, type Part } from './core';
import { thumb } from './art';
import { C } from './shared';
import { lang, t } from './i18n';
import { chipShort, chipTag } from './chip-view';
import { chipByType } from './content/chips';
import { icon } from './icons';

const chips: Record<string, string> = {
  '74HC00': 'c00',
  '74HC08': 'c08',
  '74HC86': 'c86',
  '74HC283': 'c283',
  '74HC74': 'c74',
  NE555: 'c555',
  '74HC14': 'c14',
  '74HC4017': 'c4017',
  '74HC161': 'c161',
  '74HC4511': 'c4511',
  '74HC32': 'c32',
  '74HC192': 'c192',
  '74HC193': 'c193',
  '74HC157': 'c157',
  '74HC138': 'c138',
  '74HC245': 'c245',
  AS6C1008: 'sram',
  AT28C256: 'eeprom',
  LM393: 'c393',
  '74HC148': 'c148',
  LCD1602: 'lcd',
};
/** compact: kleine kaartjes naast elkaar (voor het voorblad van een les), anders een lijst met uitleg per onderdeel. */
export function benchList(lesson: Lesson, compact = false): string {
  const rows = new Map<
    string,
    { id: string; label: string; qty: number; uses: Map<number, string>; image: string }
  >();
  function count(id: string, label: string, step: number, why: string, image = thumb(id)) {
    const row = rows.get(label) ?? { id, label, qty: 0, uses: new Map<number, string>(), image };
    row.qty++;
    row.uses.set(step, why);
    rows.set(label, row);
  }
  function add(p: Part, step: number, why: string) {
    if (p.t === 'res') {
      const value =
        p.ohm >= 1000000 ? p.ohm / 1000000 + ' MΩ' : p.ohm >= 1000 ? p.ohm / 1000 + ' kΩ' : p.ohm + ' Ω';
      count('res', t('Weerstand') + ' · ' + value, step, why, thumb('res', p.ohm));
    } else if (p.t === 'led') {
      const color = { red: t('rood'), yellow: t('geel'), green: t('groen') }[p.color];
      count('led', t('Lampje') + ' · ' + color, step, why, thumb('led', undefined, p.color));
    } else if (p.t === 'wire' && p.to && terminals(p)[0].board !== terminals(p)[1].board) {
      count('dupont', C.parts.dupont.name, step, why);
    } else {
      const id =
        p.t === 'chip'
          ? chips[p.type]
          : p.t === 'power'
            ? 'pwr'
            : p.t === 'cap' && p.uf === 0.1
              ? 'cer'
              : p.t;
      const label =
        p.t === 'chip'
          ? p.type
          : p.t === 'wire'
            ? t('Prikdraad')
            : p.t === 'btn'
              ? t('Drukknop')
              : C.parts[id].name;
      count(id, label, step, why);
    }
  }
  /* Wat je uit de vorige les overneemt, staat al op je borden. Je legt alleen nieuwe borden en onderdelen klaar. */
  const had = Math.max(0, ...lesson.steps.filter((s) => s.kept).flatMap((s) => s.add.flatMap((p) => terminals(p).map((h) => h.board))));
  for (let b = had; b < (lesson.boards ?? 1); b++) count('bb', C.parts.bb.name, 0, C.parts.bb.what);
  lesson.steps.forEach((s, i) => { if (!s.kept) s.add.forEach((p) => add(p, i + 1, s.why)); });
  /* Een blokje zegt altijd wat het is, en je tikt het aan voor zijn chipscherm. */
  const chip = (row: { label: string }) => chipByType(row.label);
  if (compact) return '<ul class="bench-chips">' + [...rows.values()].map((row) => '<li title="' + C.parts[row.id].what.replace(/"/g, '&quot;') + '">' + row.image + (chip(row) ? chipTag(row.label, row.qty + ' × ') : '<span>' + row.qty + ' × ' + row.label + '</span>') + '</li>').join('') + '</ul>';
  return (
    '<ul class="bench-list">' +
    [...rows.values()]
      .map(
        (row) =>
          '<li><details><summary>' +
          row.image +
          '<b>' +
          row.qty +
          ' × ' +
          row.label +
          '</b>' +
          (chip(row) ? ' <small class="chip-kid">' + chipShort(row.label) + '</small>' : '') +
          '</summary><figure>' +
          row.image +
          '<figcaption>' +
          row.label +
          '</figcaption></figure><p>' +
          (chip(row) ? chip(row)![lang].s : C.parts[row.id].what) +
          '</p>' +
          (chip(row) ? '<p><button class="btn small" type="button" data-term="' + chip(row)!.id + '">' + icon('book') + t('Alles over de ') + row.label + t(', ook van binnen') + '</button></p>' : '') +
          (C.parts[row.id].url
            ? '<p><a href="' +
              C.parts[row.id].url +
              '" target="_blank" rel="noopener">' +
              t('Open bij ') +
              C.parts[row.id].shop +
              '</a></p>'
            : '') +
          [...row.uses]
            .filter(([n]) => n)
            .map(([n, why]) => '<p><b>' + t('Stap ') + n + '</b> · ' + why + '</p>')
            .join('') +
          '</details></li>',
      )
      .join('') +
    '</ul>'
  );
}
