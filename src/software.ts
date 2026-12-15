/**
 * Hoe software werkt: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten en gegevens staan in content/software-lessen.ts.
 */
import { APP_START, APP_STEPS, BUG_AT, BUG_LINES, DISCOUNT_FROM, LAST_GOOD, PROMPTS, SOFT_CHAPTER, SOFT_LESSONS, SQUARE_SIZES, TEST_AMOUNTS, VAR_LINES, VAR_NAMES, VERSIONS } from './content/software-lessen';
import type { Words } from './content/pc-lessen';
import { icon } from './icons';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { orderWidget, twoWayWidget } from './kijk-widgets';
import './software.css';

const w = (x: Words): string => x[lang === 'en' ? 1 : 0];
const say = (root: HTMLElement, s: string): void => { root.querySelector('[data-say]')!.textContent = s; };
/** Code met de namen van de vakjes in de taal van de lezer. */
const code = (s: string): string => Object.entries(VAR_NAMES).reduce((x, [k, v]) => x.replaceAll(k, w(v)), s);
const euro = (n: number): string => n.toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Wat het programma van de webwinkel rekent: met de fout (meer dan 50), en wat het moet zijn (50 of meer). */
export const priceBuggy = (n: number): number => (n > DISCOUNT_FROM ? n * 0.9 : n);
export const priceRight = (n: number): number => (n >= DISCOUNT_FROM ? n * 0.9 : n);
/** De waarden in de vakjes na de eerste n regels. */
export function runVars(n: number): Record<string, number> {
  const v: Record<string, number> = {};
  for (const l of VAR_LINES.slice(0, n)) v[l.set] = l.to(v);
  return v;
}

const vakjes: Widget = {
  html: () => '<ol class="soft-code" data-code></ol><div class="soft-vars" data-vars></div><p class="pc-big" data-line aria-live="polite"></p>' +
    '<div class="row"><button type="button" class="btn primary" data-step>' + icon('step') + t('Volgende regel') + '</button><button type="button" class="btn" data-reset>' + icon('undo') + t('Opnieuw') + '</button></div><p data-say role="status"></p>',
  mount: (root, done) => {
    let n = 0;
    const draw = () => {
      root.querySelector('[data-code]')!.innerHTML = VAR_LINES.map((l, i) => '<li class="' + (i === n - 1 ? 'now' : i < n ? 'done' : '') + '"><code>' + code(l.code) + '</code></li>').join('');
      const v = runVars(n);
      root.querySelector('[data-vars]')!.innerHTML = Object.keys(VAR_NAMES).map((k) => '<div class="soft-box' + (VAR_LINES[n - 1]?.set === k ? ' hot' : '') + '"><small>' + w(VAR_NAMES[k]) + '</small><b>' + (k in v ? v[k] : '–') + '</b></div>').join('');
      root.querySelector('[data-line]')!.textContent = n ? w(VAR_LINES[n - 1].say) : t('Nog geen regel uitgevoerd.');
      root.querySelector<HTMLButtonElement>('[data-step]')!.disabled = n >= VAR_LINES.length;
      if (n >= VAR_LINES.length) { say(root, t('Klaar. Elke regel pakte een vakje, rekende en zette het antwoord terug.')); done(); } else say(root, '');
    };
    root.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('button');
      if (!b) return;
      if ('step' in b.dataset) n = Math.min(VAR_LINES.length, n + 1); else if ('reset' in b.dataset) n = 0;
      draw(); (n >= VAR_LINES.length ? root.querySelector<HTMLElement>('[data-reset]') : b)?.focus();
    };
    draw();
  },
};

const functie: Widget = {
  html: () => '<pre class="soft-def"><code>' + (lang === 'en' ? 'square(side):\n  repeat 4 times:\n    forward(side)\n    turn(90)' : 'vierkant(zijde):\n  herhaal 4 keer:\n    vooruit(zijde)\n    draai(90)') + '</code></pre>' +
    '<div class="row" data-sizes>' + SQUARE_SIZES.map((s) => '<button type="button" class="btn" data-s="' + s + '"><code>' + (lang === 'en' ? 'square' : 'vierkant') + '(' + s + ')</code></button>').join('') + '</div>' +
    '<div class="soft-canvas" data-canvas aria-hidden="true"></div><p data-say role="status"></p>',
  mount: (root, done) => {
    const called: number[] = [];
    const draw = () => {
      root.querySelector('[data-canvas]')!.innerHTML = '<svg viewBox="0 0 220 110">' + called.map((s, i) => '<rect x="' + (10 + i * 52) + '" y="' + (100 - s * 20) + '" width="' + s * 20 + '" height="' + s * 20 + '" class="sq"/>').join('') + '</svg>';
      const kinds = new Set(called).size;
      say(root, called.length ? t('Aangeroepen: ') + called.length + t(' keer, met ') + kinds + t(' verschillende zijden. Elke keer hetzelfde stukje, met een andere waarde.') : t('Kies een aanroep.'));
      if (kinds >= 3) done();
    };
    root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-s]'); if (!b) return; called.push(+b.dataset.s!); if (called.length > 4) called.shift(); draw(); b.focus(); };
    draw();
  },
};

const debug: Widget = {
  html: () => '<ol class="soft-code pick" data-lines></ol><p class="pc-big" data-out></p><p data-say role="status"></p>',
  mount: (root, done) => {
    let picked = -1;
    const draw = (focus?: number) => {
      root.querySelector('[data-lines]')!.innerHTML = BUG_LINES.map((l, i) => '<li><button type="button" class="soft-line' + (i === picked ? (i === BUG_AT ? ' ok' : ' bad') : '') + '" data-l="' + i + '" aria-pressed="' + (i === picked) + '"><code>' + (lang === 'en' ? l.code.replace('cijfers', 'marks').replace('totaal', 'total').replace(/gemiddelde/g, 'average').replace('toon', 'show') : l.code) + '</code></button></li>').join('');
      root.querySelector('[data-out]')!.textContent = picked === BUG_AT ? t('Uitkomst nu: 21 / 3 = 7') : t('Uitkomst: 21 / 2 = 10,5');
      say(root, picked < 0 ? t('Tik op de regel waar het voor het eerst anders gaat dan je verwacht.') : w(BUG_LINES[picked].why));
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-l="' + focus + '"]')?.focus();
      if (picked === BUG_AT) done();
    };
    root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-l]'); if (!b) return; picked = +b.dataset.l!; draw(picked); };
    draw();
  },
};

const testen: Widget = {
  html: () => '<div class="row" data-amounts>' + TEST_AMOUNTS.map((a) => '<button type="button" class="chip" data-a="' + a + '" aria-pressed="false">€ ' + a + '</button>').join('') + '</div><ul class="soft-tests" data-tests></ul><p data-say role="status"></p>',
  mount: (root, done) => {
    const tried: number[] = [];
    const draw = () => {
      root.querySelectorAll<HTMLElement>('[data-a]').forEach((b) => b.setAttribute('aria-pressed', String(tried.includes(+b.dataset.a!))));
      root.querySelector('[data-tests]')!.innerHTML = tried.map((a) => { const got = priceBuggy(a), want = priceRight(a), ok = got === want; return '<li class="' + (ok ? 'ok' : 'bad') + '">' + icon(ok ? 'check' : 'x') + '<span>€ ' + a + ': ' + t('programma zegt') + ' € ' + euro(got) + ', ' + t('moet zijn') + ' € ' + euro(want) + '</span></li>'; }).join('');
      const found = tried.some((a) => priceBuggy(a) !== priceRight(a));
      say(root, found ? t('Gevonden: precies op de grens van 50 euro gaat het fout. Er staat meer dan 50 in plaats van 50 of meer.') : tried.length ? t('Tot nu toe klopt alles. Welk bedrag ligt precies op de grens?') : t('Kies een bedrag om te testen.'));
      if (found) done();
    };
    root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-a]'); if (!b) return; const a = +b.dataset.a!; if (!tried.includes(a)) tried.push(a); draw(); b.focus(); };
    draw();
  },
};

const versies: Widget = {
  html: () => '<ol class="soft-versions" data-v></ol><p data-say role="status"></p>',
  mount: (root, done) => {
    let picked = -1;
    const draw = (focus?: number) => {
      root.querySelector('[data-v]')!.innerHTML = VERSIONS.map((v, i) => '<li><button type="button" class="soft-line' + (i === picked ? (i === LAST_GOOD ? ' ok' : ' bad') : '') + '" data-i="' + i + '" aria-pressed="' + (i === picked) + '"><b>' + v.name + '</b> <span>' + w(v.what) + '</span></button></li>').join('');
      say(root, picked < 0 ? t('Tik op de versie waar je naar teruggaat.') : picked === LAST_GOOD ? t('Goed: dit is de laatste versie die werkte. De fout zit in wat er daarna veranderde.') : VERSIONS[picked].ok ? t('Die werkte wel, maar dan raak je ook het afvinken kwijt. Er is een nieuwere versie die werkte.') : t('In deze versie werkt afvinken niet. Ga verder terug.'));
      if (focus !== undefined) root.querySelector<HTMLElement>('[data-i="' + focus + '"]')?.focus();
      if (picked === LAST_GOOD) done();
    };
    root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-i]'); if (!b) return; picked = +b.dataset.i!; draw(picked); };
    draw();
  },
};

const WIDGETS: Record<string, Widget> = {
  vakjes, functie, debug, testen, versies,
  appserver: orderWidget(APP_STEPS, APP_START, () => t('Goed. De server stuurt gegevens, de app maakt er een scherm van.')),
  opdracht: twoWayWidget(PROMPTS.map((x) => ({ what: x.what, yes: x.clear })), ['check', () => t('Duidelijk')], ['x', () => t('Te vaag')], () => t('Alles goed. Zeg wat, voor wie, wat niet en wanneer het klaar is.')),
};

const SOFT_SET: KijkSet = {
  lessons: SOFT_LESSONS, chapter: SOFT_CHAPTER, home: '#pad-programmeren', widgets: WIDGETS,
  cover: () => '',
  end: t('Je weet nu hoe software in elkaar zit: vakjes met een naam, stukjes die je hergebruikt, apps die met servers praten, en hoe je met AI software maakt, test en bewaart.'),
};
export const renderSoftwareLesson = (slug: string): void => renderKijkLesson(SOFT_SET, slug);
