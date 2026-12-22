/**
 * Hoe software werkt: de proefjes op het scherm. Het lesscherm zelf is renderKijkLesson uit pc.ts.
 * De teksten en gegevens staan in content/software-lessen.ts.
 */
import { APP_START, APP_STEPS, BUG_AT, BUG_LINES, DISCOUNT_FROM, LAST_GOOD, PROMPTS, SOFT_CHAPTER, SOFT_LESSONS, SQUARE_SIZES, TEST_AMOUNTS, VAR_LINES, VAR_NAMES, VERSIONS } from './content/software-lessen';
import { AGENT_KEUZES, AGENT_LOG, AIP_CHAPTER, AIP_LESSONS, CONTEXT, RISICO, UITLEG, VERZINT, VOORSPEL, type AipRegel, type AipRonde } from './content/ai-programmeren-lessen';
import { STRENG, TAAL_CHAPTER, TAAL_LESSONS, TAAL_PROEVEN, TOOLS_CHAPTER, TOOLS_LESSONS, TOOLS_PROEVEN, ZELFDE } from './content/programmeertalen-lessen';
import { KETEN_STAPPEN } from './content/vertrouwen-lessen';
import type { Words } from './content/pc-lessen';
import { icon } from './icons';
import { lang, t } from './i18n';
import { renderKijkLesson, type KijkSet, type Widget } from './pc';
import { orderWidget, twoWayWidget } from './kijk-widgets';
import { proefSpel } from './proef-spel';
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


/* ---------- AI laat programmeren: de AI is nagespeeld, zodat alles zonder internet werkt ---------- */
const esc = (x: string): string => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Rondes waarin je bij een stukje code steeds één keuze maakt. Met kansen: na je keuze zie je hoe waarschijnlijk elk stukje was. */
function rondes(rows: AipRonde[], fout: () => string, klaar: () => string): Widget {
  return {
    html: () => '<p class="aip-count" data-n></p><pre class="soft-def"><code data-code></code></pre><div class="aip-opts" data-opts role="group" aria-label="' + t('Keuzes') + '"></div>' +
      '<p data-say role="status"></p><div class="row"><button type="button" class="btn primary" data-next hidden>' + icon('next') + t('Volgende') + '</button></div>',
    mount: (root, done) => {
      let r = 0, picked = -1, solved = false;
      const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
      const draw = (focus?: number) => {
        const row = rows[r], shown = picked >= 0 && row.kans;
        root.querySelector('[data-n]')!.textContent = t('Ronde') + ' ' + (r + 1) + ' ' + t('van') + ' ' + rows.length;
        root.querySelector('[data-code]')!.innerHTML = esc(w(row.code)) + (solved ? '<mark>' + esc(w(row.opts[row.a])) + '</mark>' : '<span class="aip-cursor"></span>');
        root.querySelector('[data-opts]')!.innerHTML = row.opts.map((o, i) => '<button type="button" class="soft-line' + (i === picked ? (i === row.a ? ' ok' : ' bad') : '') + '" data-o="' + i + '" aria-pressed="' + (i === picked) + '"' + (solved ? ' disabled' : '') + '><code>' + esc(w(o)) + '</code>' +
          (shown ? '<span class="aip-bar"><i style="width:' + row.kans![i] + '%"></i><b>' + row.kans![i] + '%</b></span>' : '') + '</button>').join('');
        next.hidden = !solved || r >= rows.length - 1;
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-o="' + focus + '"]')?.focus();
      };
      root.querySelector<HTMLElement>('[data-opts]')!.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-o]');
        if (!b || solved) return;
        picked = +b.dataset.o!; solved = picked === rows[r].a;
        say(root, solved ? w(rows[r].why) + (r >= rows.length - 1 ? ' ' + klaar() : '') : fout());
        draw(solved ? undefined : picked);
        if (solved && r >= rows.length - 1) done(); else if (solved) next.focus();
      };
      next.onclick = () => { r++; picked = -1; solved = false; say(root, ''); draw(0); };
      draw();
    },
  };
}

/** Regels aantikken: vind de regels met een probleem. Een regel zonder probleem legt uit waarom hij in orde is. */
function regels(rows: AipRegel[], start: () => string, klaar: () => string): Widget {
  const total = rows.filter((x) => x.bad).length;
  return {
    html: () => '<ol class="soft-code pick" data-lines></ol><p data-say role="status"></p>',
    mount: (root, done) => {
      const found = new Set<number>();
      let last = -1;
      const draw = (focus?: number) => {
        root.querySelector('[data-lines]')!.innerHTML = rows.map((l, i) => '<li><button type="button" class="soft-line' + (found.has(i) ? ' bad' : i === last ? ' ok' : '') + '" data-l="' + i + '" aria-pressed="' + (found.has(i) || i === last) + '"><code>' + esc(w(l.code)) + '</code></button></li>').join('');
        if (focus !== undefined) root.querySelector<HTMLElement>('[data-l="' + focus + '"]')?.focus();
      };
      root.onclick = (e) => {
        const b = (e.target as HTMLElement).closest<HTMLElement>('[data-l]');
        if (!b) return;
        const i = +b.dataset.l!;
        if (rows[i].bad) found.add(i);
        last = i;
        const all = found.size >= total;
        say(root, w(rows[i].why) + (total > 1 && rows[i].bad ? ' (' + found.size + ' ' + t('van') + ' ' + total + ')' : '') + (all ? ' ' + klaar() : ''));
        draw(i);
        if (all) done();
      };
      draw(); say(root, start());
    },
  };
}

/** De nagespeelde AI schrijft de melding opnieuw, met wat je hem erbij vertelt. */
export function contextCode(on: boolean[]): string {
  const en = lang === 'en', [fn, rule, ex] = on;
  return (ex ? (en ? 'if name.strip() == "":' : 'if naam.strip() == "":') : (en ? 'if name == "":' : 'if naam == "":')) + '\n    ' +
    (fn ? (en ? 'showMessage(' : 'toonMelding(') : 'popup(') + (rule ? (en ? '"Fill in a name first"' : '"Vul eerst een naam in"') : (en ? '"Name is empty"' : '"Naam is leeg"')) + ')';
}
const context: Widget = {
  html: () => '<div class="aip-opts" data-ctx>' + CONTEXT.map((c, i) => '<button type="button" class="soft-line" data-c="' + i + '" aria-pressed="false">' + icon('plus') + '<span>' + w(c.what) + '</span></button>').join('') + '</div>' +
    '<p class="aip-count">' + t('De AI schrijft:') + '</p><pre class="soft-def"><code data-out></code></pre><p data-say role="status"></p>',
  mount: (root, done) => {
    const on = CONTEXT.map(() => false);
    const draw = () => {
      root.querySelectorAll<HTMLElement>('[data-c]').forEach((b, i) => { b.setAttribute('aria-pressed', String(on[i])); b.classList.toggle('ok', on[i]); b.innerHTML = icon(on[i] ? 'check' : 'plus') + '<span>' + w(CONTEXT[i].what) + '</span>'; });
      root.querySelector('[data-out]')!.textContent = contextCode(on);
    };
    root.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-c]');
      if (!b) return;
      const i = +b.dataset.c!;
      on[i] = !on[i];
      const all = on.every(Boolean);
      say(root, on[i] ? w(CONTEXT[i].fixes) + (all ? ' ' + t('Nu past de code in jouw programma.') : '') : t('Zonder die uitleg vult de AI het weer zelf in.'));
      draw();
      if (all) done();
    };
    draw(); say(root, t('Zonder uitleg kiest de AI wat gebruikelijk is: een eigen venstertje en een eigen tekst.'));
  },
};

const agent: Widget = {
  html: () => '<ol class="aip-log" data-log></ol><div class="aip-opts" role="group" aria-label="' + t('Keuzes') + '">' + AGENT_KEUZES.map((k, i) => '<button type="button" class="soft-line" data-k="' + i + '" aria-pressed="false">' + w(k.what) + '</button>').join('') + '</div><p data-say role="status"></p>',
  mount: (root, done) => {
    let picked = -1;
    const draw = () => {
      const extra = picked < 0 ? '' : AGENT_KEUZES[picked].good ? '<li class="ok">' + icon('check') + '<span>' + t('Alle tests slagen. Bij 50 euro wordt het 45 euro.') + '</span></li>'
        : '<li class="bad">' + icon('x') + '<span>' + t('Alle tests slagen, maar bij 50 euro krijg je nog steeds geen korting.') + '</span></li>';
      root.querySelector('[data-log]')!.innerHTML = AGENT_LOG.map((x, i) => '<li' + (i === 2 ? ' class="bad"' : '') + '>' + icon(i === 2 ? 'x' : 'step') + '<span>' + w(x) + '</span></li>').join('') + extra;
      root.querySelectorAll<HTMLElement>('[data-k]').forEach((b, i) => { b.setAttribute('aria-pressed', String(i === picked)); b.classList.toggle('ok', i === picked && AGENT_KEUZES[i].good); b.classList.toggle('bad', i === picked && !AGENT_KEUZES[i].good); });
    };
    root.onclick = (e) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>('[data-k]');
      if (!b) return;
      picked = +b.dataset.k!;
      say(root, w(AGENT_KEUZES[picked].why));
      draw(); b.focus();
      if (AGENT_KEUZES[picked].good) done();
    };
    draw();
  },
};

/** Hetzelfde programma in vijf talen: tik een taal aan, het stukje dat herhaalt is gemarkeerd. */
const zelfde: Widget = {
  html: () => '<div class="row" role="group" aria-label="' + t('Kies een taal') + '">' + ZELFDE.map((x, i) => '<button type="button" class="chip" data-taal="' + i + '" aria-pressed="' + (i === 0) + '">' + x.naam + '</button>').join('') + '</div>' +
    '<pre class="soft-def"><code data-code></code></pre><p data-uitleg aria-live="polite"></p><p class="aip-count" data-say role="status"></p>',
  mount: (root, done) => {
    const gezien = new Set<number>();
    const kies = (i: number) => {
      const x = ZELFDE[i];
      gezien.add(i);
      root.querySelectorAll<HTMLElement>('[data-taal]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.taal! === i)));
      root.querySelector('[data-code]')!.innerHTML = esc(w(x.code)).replace(esc(w(x.lus)), (m) => '<mark>' + m + '</mark>');
      root.querySelector('[data-uitleg]')!.textContent = w(x.zegt);
      const klaar = gezien.size === ZELFDE.length;
      say(root, klaar ? t('Alle vijf bekeken. De herhaling zit in elke taal, alleen steeds anders opgeschreven.') : gezien.size + t(' van ') + ZELFDE.length + t(' talen bekeken'));
      if (klaar) done();
    };
    root.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-taal]'); if (b) kies(+b.dataset.taal!); };
    kies(0);
  },
};

const WIDGETS: Record<string, Widget> = {
  'taal-zelfde': zelfde,
  'taal-streng': rondes(STRENG, () => t('Nog niet. Let op welke taal het is.'), () => t('Drie talen, drie manieren om met dezelfde vergissing om te gaan.')),
  ...Object.fromEntries(Object.entries({ ...TAAL_PROEVEN, ...TOOLS_PROEVEN }).map(([naam, p]) => [naam, proefSpel(p)])),
  vakjes, functie, debug, testen, versies,
  appserver: orderWidget(APP_STEPS, APP_START, () => t('Goed. De server stuurt gegevens, de app maakt er een scherm van.')),
  voorspel: rondes(VOORSPEL, () => t('Er is een waarschijnlijker stukje. Kijk naar de kansen.'), () => t('Waarschijnlijk is niet altijd goed.')),
  uitleg: rondes(UITLEG, () => t('Nog niet. Lees de regel nog eens.'), () => t('Je kunt code lezen die je niet zelf schreef.')),
  verzint: regels(VERZINT, () => t('Tik op de regel die iets gebruikt dat niet bestaat.'), () => t('Kijk bij twijfel in de handleiding.')),
  risico: regels(RISICO, () => t('Tik op de regels die riskant zijn.'), () => t('Alle drie gevonden. Het programma werkte, maar was niet veilig.')),
  context, agent,
  opdracht: twoWayWidget(PROMPTS.map((x) => ({ what: x.what, yes: x.clear })), ['check', () => t('Duidelijk')], ['x', () => t('Te vaag')], () => t('Alles goed. Zeg wat, voor wie, wat niet en wanneer het klaar is.')),
  keten: twoWayWidget(KETEN_STAPPEN.map((x) => ({ what: x.what, yes: x.helpt })), ['check', () => t('Helpt veilig blijven')], ['x', () => t('Risico')], () => t('Alles goed. Overzicht houden en snel bijwerken maken gedeelde bouwstenen sterk.')),
};

const SOFT_SET: KijkSet = {
  lessons: SOFT_LESSONS, chapter: SOFT_CHAPTER, home: '#pad-maken', widgets: WIDGETS,
  cover: () => '',
  end: t('Je weet nu hoe software in elkaar zit: vakjes met een naam, stukjes die je hergebruikt, apps die met servers praten, en hoe je met AI software maakt, test en bewaart.'),
};
const AIP_SET: KijkSet = {
  lessons: AIP_LESSONS, chapter: AIP_CHAPTER, home: '#pad-maken', widgets: WIDGETS,
  cover: () => '',
  end: t('Je weet nu hoe een AI code schrijft, wat hij van je project moet weten, hoe je zijn code leest, test en controleert op verzonnen en onveilige stukken.'),
};
const TAAL_SET: KijkSet = {
  lessons: TAAL_LESSONS, chapter: TAAL_CHAPTER, home: '#pad-maken', widgets: WIDGETS,
  cover: () => '',
  end: t('Je weet nu waarom er zoveel programmeertalen zijn, waar je de bekende talen tegenkomt, waarin ze verschillen en hoe je er een kiest bij een klus.'),
};
const TOOLS_SET: KijkSet = {
  lessons: TOOLS_LESSONS, chapter: TOOLS_CHAPTER, home: '#pad-maken', widgets: WIDGETS,
  cover: () => '',
  end: t('Je kent nu het gereedschap waarmee software gemaakt wordt, weet hoe je met een AI-agent werkt en ziet het verschil tussen wat gemeten is en wat mensen verwachten.'),
};
const setVan = (slug: string): KijkSet => slug.startsWith('prog-ai-') ? AIP_SET : slug.startsWith('prog-taal-') ? TAAL_SET : slug.startsWith('prog-tool-') ? TOOLS_SET : SOFT_SET;
export const renderSoftwareLesson = (slug: string): void => renderKijkLesson(setVan(slug), slug);
