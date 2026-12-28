import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import changelog from '../changelog.json' with { type: 'json' };
import { en } from '../src/content/en.ts';
import { ui } from '../src/content/en-ui.ts';
import { nl } from '../src/content/nl.ts';
import { applyExtra, priceChanges, readShareCode, seenKey, shareCode, shippingCost, byShop, cartLink, filterPlan, groupPlan, orderList, partKind, planOrder, quickOrder } from '../src/order.ts';
import { decode, encode } from '../src/transfer.ts';

const slug = (title: string) => nl.lessons.find((l) => l.title === title)!.slug;

describe('het leerpad', () => {
  it('geeft elke les een eigen vaste naam', () => {
    const slugs = nl.lessons.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
  it('begint met de spullen en het prikbord, voordat er gebouwd wordt', () => {
    expect(nl.lessons.slice(0, 2).map((l) => l.title)).toEqual(['Je spullen', 'Het prikbord']);
    expect(nl.lessons.slice(0, 2).every((l) => l.parts.length === 0)).toBe(true);
  });
  it('stelt in de rondleiding de onderdelen van de eerste hoofdstukken voor; de rest komt bij het hoofdstuk dat ze nodig heeft', () => {
    const shown = new Set(nl.lessons[0].steps.flatMap((s) => s.add.map((p) => p.t)));
    for (const t of ['wire', 'led', 'res', 'btn', 'npn', 'chip', 'power', 'cap', 'ldr']) expect(shown, t).toContain(t);
    expect(shown).not.toContain('seg');
  });
  it('hoort elke les bij een bestaand hoofdstuk', () => {
    for (const l of nl.lessons) expect(nl.chapters.some((c) => c.id === l.chapter), l.title).toBe(true);
  });
});

describe('de bestellijst', () => {
  it('telt een onderdeel dat je opnieuw gebruikt maar één keer', () => {
    const a = orderList(nl, [slug('Je eerste lampje')]), both = orderList(nl, [slug('Je eerste lampje'), slug('De seinlamp')]);
    const n = (list: typeof a, id: string) => list.find((l) => l.id === id)?.n ?? 0;
    expect(n(a, 'bb')).toBe(1);
    expect(n(both, 'bb')).toBe(1);
    expect(n(both, 'led')).toBe(Math.max(n(a, 'led'), n(orderList(nl, [slug('De seinlamp')]), 'led')));
  });
  it('is leeg zonder lessen en bevat voor alle lessen elk gebruikt onderdeel', () => {
    expect(orderList(nl, [])).toEqual([]);
    const all = orderList(nl, nl.lessons.map((l) => l.slug)).map((l) => l.id);
    for (const l of nl.lessons) for (const [id] of l.parts) expect(all).toContain(id);
  });
  it('rekent per winkel het bedrag uit en meldt wat nog geen prijs heeft', () => {
    const lines = orderList(nl, nl.lessons.map((l) => l.slug)), groups = byShop(nl, lines);
    expect(groups.reduce((s, g) => s + g.lines.length, 0)).toBe(lines.length);
    const known = lines.reduce((s, l) => s + (nl.parts[l.id].price ?? 0) * l.n, 0);
    expect(groups.reduce((s, g) => s + g.sum, 0)).toBeCloseTo(known, 6);
    expect(groups.reduce((s, g) => s + g.open, 0)).toBe(lines.filter((l) => nl.parts[l.id].price === null).length);
  });
  const everything = () => orderList(nl, nl.lessons.map((l) => l.slug));
  it('geeft elk onderdeel een soort om op te filteren', () => {
    for (const id of Object.keys(nl.parts)) expect(partKind(id), id).not.toBe('overig');
  });
  it('kiest per onderdeel een winkel die het echt verkoopt', () => {
    for (const mode of ['advies', 'goedkoop', 'weinig'] as const) {
      const plan = planOrder(nl, everything(), mode);
      expect(plan.map((l) => l.id)).toEqual(everything().map((l) => l.id));
      for (const l of plan) expect([nl.parts[l.id].shop, ...(nl.parts[l.id].offers ?? []).map((o) => o.shop)], l.id).toContain(l.pick.shop);
    }
    expect(planOrder(nl, everything()).every((l) => l.pick.shop === nl.parts[l.id].shop)).toBe(true);
  });
  it('is bij goedkoopst nooit duurder en bij weinig winkels nooit verspreider dan het advies', () => {
    const sum = (m: 'advies' | 'goedkoop' | 'weinig') => groupPlan(planOrder(nl, everything(), m)).reduce((s, g) => s + g.sum, 0);
    const shops = (m: 'advies' | 'goedkoop' | 'weinig') => groupPlan(planOrder(nl, everything(), m)).length;
    expect(sum('goedkoop')).toBeLessThanOrEqual(sum('advies') + 1e-9);
    expect(shops('weinig')).toBeLessThanOrEqual(shops('advies'));
    expect(shops('weinig')).toBeLessThanOrEqual(shops('goedkoop'));
  });
  it('filtert op soort, winkel, les, prijs en wat je al hebt', () => {
    const plan = planOrder(nl, everything());
    expect(filterPlan(nl, plan, { kind: 'blok' }).every((l) => l.id.startsWith('c') || l.id === 'sram' || l.id === 'eeprom')).toBe(true);
    expect(filterPlan(nl, plan, { shop: 'TinyTronics' }).every((l) => l.pick.shop === 'TinyTronics')).toBe(true);
    const first = nl.lessons.find((l) => l.parts.length)!;
    expect(filterPlan(nl, plan, { lesson: first.slug }).map((l) => l.id).sort()).toEqual([...new Set(first.parts.map(([id]) => id))].sort());
    expect(filterPlan(nl, plan, { max: 1 }).every((l) => l.pick.price !== null && l.pick.price * l.n <= 1)).toBe(true);
    expect(filterPlan(nl, plan, { hideHave: true }, { bb: true }).some((l) => l.id === 'bb')).toBe(false);
    expect(filterPlan(nl, plan, { q: '74hc00' }).map((l) => l.id)).toEqual(['c00']);
    const cheap = filterPlan(nl, plan, { sort: 'prijs' }).filter((l) => l.pick.price !== null).map((l) => l.pick.price! * l.n);
    expect(cheap).toEqual([...cheap].sort((a, b) => a - b));
  });
  it('telt eigen aantallen en losse onderdelen mee', () => {
    const base = [{ id: 'led', n: 1 }, { id: 'bb', n: 1 }];
    expect(applyExtra(base, { led: 2, bb: -1, c00: 1 })).toEqual([{ id: 'led', n: 3 }, { id: 'c00', n: 1 }]);
    expect(applyExtra(base)).toEqual(base);
  });
  it('rekent verzendkosten met de grens voor gratis verzenden', () => {
    expect(shippingCost({ kosten: 3.95, gratisVanaf: 80 }, 20)).toBe(3.95);
    expect(shippingCost({ kosten: 3.95, gratisVanaf: 80 }, 80)).toBe(0);
    expect(shippingCost({ kosten: 2.95 }, 500)).toBe(2.95);
    expect(shippingCost(undefined, 10)).toBeNull();
  });
  it('ziet een prijswijziging per onderdeel en winkel', () => {
    const plan = planOrder(nl, [{ id: 'led', n: 2 }]), key = seenKey(plan[0]), now = plan[0].pick.price!;
    expect(priceChanges(plan, { [key]: now })).toEqual({});
    expect(priceChanges(plan, { [key]: now + 1 })).toEqual({ led: now + 1 });
    expect(priceChanges(plan, { ['led@Andere winkel']: now + 1 })).toEqual({});
  });
  it('deelt een bestellijst als link en leest hem weer terug', () => {
    const slugs = nl.lessons.filter((l) => l.parts.length).slice(0, 3).map((l) => l.slug);
    const list = { order: slugs, extra: { led: 2 }, kit: true, mode: 'weinig' as const };
    expect(readShareCode(shareCode(list), nl)).toEqual(list);
    expect(shareCode(list)).toMatch(/^[A-Za-z0-9_-]+$/);
    expect(readShareCode(shareCode({ order: ['bestaat-niet', slugs[0]], extra: { nep: 3 } }), nl)).toEqual({ order: [slugs[0]] });
    expect(readShareCode('kapot!!', nl)).toBeNull();
  });
  it('maakt een mandjeslink voor DigiKey en een plaklijst voor TME', () => {
    const plan = planOrder(nl, everything());
    const dk = plan.filter((l) => l.pick.shop === 'DigiKey'), tme = plan.filter((l) => l.pick.shop === 'TME');
    expect(cartLink('DigiKey', dk)).toMatch(/^https:\/\/www\.digikey\.nl\/classic\/ordering\/fastadd\.aspx\?part1=296-14537-5-ND&qty1=\d+&/);
    expect(quickOrder('TME', tme)!.text.split('\n')).toEqual(tme.map((l) => l.pick.sku + ' ' + l.n));
    expect(cartLink('TinyTronics', plan.filter((l) => l.pick.shop === 'TinyTronics'))).toBeNull();
    expect(cartLink('DigiKey', [])).toBeNull();
  });
});

describe('de overzetcode', () => {
  const carry = { done: [slug('Je spullen'), slug('De seinlamp')], have: ['bb', 'led'], order: [slug('Het alarm')] };
  it('komt er op een ander toestel precies zo weer uit', () => {
    expect(decode(encode(carry), nl)).toEqual(carry);
  });
  it('werkt ook als er bij het plakken spaties of regeleinden in komen', () => {
    const code = encode(carry);
    expect(decode('  ' + code.slice(0, 20) + '\n' + code.slice(20) + ' ', nl)).toEqual(carry);
  });
  it('weigert onzin en laat onbekende lessen en onderdelen weg', () => {
    expect(decode('hallo', nl)).toBeNull();
    expect(decode('SCHAKEL1.@@@', nl)).toBeNull();
    expect(decode(encode({ done: ['bestaat-niet'], have: ['xx'], order: [] }), nl)).toEqual({ done: [], have: [], order: [] });
  });
});

describe('versies', () => {
  it('staan met de nieuwste bovenaan, elk met een datum en minstens één regel', () => {
    const num = (v: string) => v.split('.').map(Number).reduce((a, b) => a * 1000 + b, 0);
    expect(changelog.length).toBeGreaterThan(0);
    changelog.forEach((v, i) => {
      expect(v.version).toMatch(/^\d+\.\d+$/);
      expect(v.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(v.changes.length).toBeGreaterThan(0);
      if (i) expect(num(changelog[i - 1].version)).toBeGreaterThan(num(v.version));
    });
  });
  it('hebben wijzigingsregels die een gebruiker kan lezen', () => {
    const files = readdirSync('wijzigingen').filter((f) => f.endsWith('.txt'));
    for (const f of files) for (const line of readFileSync('wijzigingen/' + f, 'utf8').split('\n').filter((s) => s.trim())) {
      expect(line.length, f).toBeGreaterThan(20);
      expect(line.trim().endsWith('.'), f + ': eindig met een punt').toBe(true);
    }
  });
});

describe('de Engelse versie', () => {
  const markup = /\[\[[^|\]]+\|([^|\]]+)(?:\|[^\]]+)?\]\]/g;
  it('heeft voor elke les, elk begrip, elk onderdeel en elk hoofdstuk Engelse tekst', () => {
    expect(en.lessons.length).toBe(nl.lessons.length);
    expect(Object.keys(en.glossary)).toEqual(Object.keys(nl.glossary));
    expect(Object.keys(en.parts)).toEqual(Object.keys(nl.parts));
    expect(en.chapters.map((c) => c.id)).toEqual(nl.chapters.map((c) => c.id));
  });
  it('vertaalt alle tekst van een les en laat de schakeling ongemoeid', () => {
    en.lessons.forEach((e, i) => {
      const n = nl.lessons[i];
      expect(e.slug).toBe(n.slug);
      expect(e.title, n.title).not.toBe(n.title);
      for (const k of ['goal', 'snap', 'challenge', 'coach'] as const) expect(e[k], n.slug + ' ' + k).not.toBe(n[k]);
      expect(e.intro.plan.length).toBeGreaterThanOrEqual(3);
      e.steps.forEach((s, j) => {
        expect(s.add).toBe(n.steps[j].add);
        expect(s.text, n.slug + ' stap ' + (j + 1)).not.toBe(n.steps[j].text);
        /* Dezelfde gaatjes en dezelfde begrippen als in de Nederlandse stap. */
        expect((s.text.match(/<b>/g) ?? []).length, n.slug + ' stap ' + (j + 1) + ': gaatjes').toBe((n.steps[j].text.match(/<b>/g) ?? []).length);
        expect([...s.text.matchAll(markup)].map((m) => m[1]), n.slug + ' stap ' + (j + 1) + ': begrippen').toEqual([...n.steps[j].text.matchAll(markup)].map((m) => m[1]));
        expect(s.why.length).toBeGreaterThan(20);
        expect(s.without.length).toBeGreaterThan(20);
      });
      for (const input of e.inputs) expect(typeof input.label).toBe('string');
      expect(typeof e.say({})).toBe('string');
      expect(e.logic).toBe(n.logic);
    });
  });
  it('noemt in elke stap dezelfde gaatjes als de Nederlandse les', () => {
    const holes = (s: string) => [...s.matchAll(/<b>([^<]*)<\/b>/g)].flatMap((m) => m[1].match(/\b[a-j]\d{1,2}\b/g) ?? []);
    en.lessons.forEach((e, i) => e.steps.forEach((s, j) => expect(holes(s.text), e.slug + ' stap ' + (j + 1)).toEqual(holes(nl.lessons[i].steps[j].text))));
  });
  it('heeft een Engelse tekst voor elke schermtekst in de code', () => {
    const keys = new Set<string>();
    /* Ook in de mappen onder src (zoals src/organisatie en src/lessen), niet alleen bovenin. */
    const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(d + '/' + e.name) : e.name.endsWith('.ts') ? [d + '/' + e.name] : []);
    for (const f of walk('src')) for (const m of readFileSync(f, 'utf8').matchAll(/\bt\('((?:[^'\\]|\\.)*)'\)/g)) keys.add(m[1].replace(/\\n/g, '\n'));
    for (const m of readFileSync('index.html', 'utf8').matchAll(/data-t>([^<]+)</g)) keys.add(m[1]);
    expect(keys.size).toBeGreaterThan(200);
    const known = new Set(Object.keys(ui).map((k) => k.replace(/\\n/g, '\n')));
    expect([...keys].filter((k) => !known.has(k))).toEqual([]);
  });
});

describe('de startdozen', () => {
  it('bevatten samen precies alles wat alle lessen nodig hebben, zonder dubbele onderdelen', async () => {
    const { kits } = await import('../src/kits.ts');
    const boxes = kits(nl), total = new Map<string, number>();
    for (const b of boxes) for (const i of b.items) total.set(i.part, (total.get(i.part) ?? 0) + i.n);
    const want = new Map(orderList(nl, nl.lessons.map((l) => l.slug)).map((l) => [l.id, l.n] as const));
    expect(Object.fromEntries(total)).toEqual(Object.fromEntries(want));
    expect(boxes[0].chapter).toBe(1);
    for (const b of boxes) expect(b.items.length).toBeGreaterThan(0);
  });
});

describe('het proefbord', () => {
  it('rekent een zelfgebouwd lampje met knop na, met dezelfde simulatie als de lessen', async () => {
    const { proefbordCircuit } = await import('../src/proefbord-core.ts');
    const { BTN, LED, R, W, settle } = await import('../src/core.ts');
    const c = proefbordCircuit([W('L+:3', 'a3'), BTN(3, 'K1'), R('b5', 'b9', 220), LED('a9', 'L-:9', 'red', 'D1')]);
    expect(settle(c, {}).leds.D1).toBe(0);
    expect(settle(c, { K1: true }).leds.D1).toBe(1);
  });
});
