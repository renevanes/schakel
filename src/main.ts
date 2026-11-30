/**
 * Schakel: de lessen, het woordenboek en de navigatie. De andere schermen staan in pages.ts.
 * Een les loopt in vaste fasen: doel, proberen, voorspellen, bouwen, testen, snappen, verder.
 * Het vakwoord komt pas na het snappen; de diepgang staat in de laatste fase.
 */
import '@fontsource/atkinson-hyperlegible/latin-400.css';
import '@fontsource/atkinson-hyperlegible/latin-700.css';
import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '@fontsource/jetbrains-mono/latin-600.css';
import './styles.css';
import { allParts, num, type Led, type Leds, type State } from './core';
import type { Lesson } from './content/types';
import type { Stage } from './stage';
import { renderBuildTest } from './bouwtest';
import { boardExplorer, renderAbout, renderHome, renderLearn, renderMore, renderNews, renderOrder, renderProgress } from './pages';
import { $, C, LED_CSS, install, lessonById, partRow, rich, save, store, view } from './shared';

type Phase = 'doel' | 'probeer' | 'voorspel' | 'bouw' | 'test' | 'snap' | 'verder';
const PHASE_NAME: Record<Phase, string> = { doel: 'Doel', probeer: 'Probeer', voorspel: 'Voorspel', bouw: 'Bouw', test: 'Test', snap: 'Snap', verder: 'Verder' };

/* ================= Les ================= */
let stage: Stage | null = null;
let ticker = 0;

function controls(L: Lesson, st: State, out: Leds): string {
  const groups: Record<string, Lesson['inputs']> = {};
  for (const i of L.inputs) { if (i.kind === 'clock') continue; const k = i.kind === 'bit' && i.id.length > 1 ? i.id[0] : '_' + i.id; (groups[k] ??= []).push(i); }
  const press = L.inputs.some((i) => i.kind === 'press');
  const inputs = Object.entries(groups).map(([k, g]) => {
    if (k[0] !== '_') return '<div class="group"><span>' + k + ' = ' + num(st, k) + '</span>' + g.map((i) => '<button class="tog" type="button" aria-pressed="' + !!st[i.id] + '" data-in="' + i.id + '"><span>' + (st[i.id] ? 1 : 0) + '</span><small>' + (1 << (+i.id[1] - 1)) + '</small></button>').join('') + '</div>';
    const i = g[0], on = !!st[i.id];
    return i.kind === 'press'
      ? '<button class="tog press" type="button" aria-pressed="' + on + '" data-in="' + i.id + '">' + i.label + '<small>' + (on ? i.on ?? 'ingedrukt' : i.off ?? 'los') + '</small></button>'
      : '<div class="group"><span>' + i.label + '</span><button class="tog" type="button" aria-pressed="' + on + '" data-in="' + i.id + '"><span>' + (on ? 1 : 0) + '</span><small>draadje</small></button></div>';
  }).join('');
  const leds = allParts(L).filter((p): p is Led => p.t === 'led');
  return (inputs ? '<div class="inputs' + (press ? ' row' : '') + '">' + inputs + '</div>' : '') +
    '<div class="lamps">' + leds.map((p) => '<span class="lamp' + (out[p.id] ? ' on' : '') + '" data-led="' + p.id + '" style="--c:' + LED_CSS[p.color] + '"><i></i>' + (p.label ?? 'lampje') + '</span>').join('') + '</div>' +
    '<p class="say" aria-live="polite">' + L.say(st) + '</p>';
}

function renderLesson(id: number): void {
  const found = lessonById(id);
  if (!found) return renderLearn();
  const L: Lesson = found;
  /* Een rondleiding laat onderdelen zien op het bord, zonder proberen en testen. */
  const tour = !!L.tour, built = L.steps.length > 0, last = L.steps.length - 1, next = lessonById(id + 1);
  const phases: Phase[] = tour ? ['doel', 'bouw', 'voorspel', 'snap', 'verder'] : built ? ['doel', 'probeer', 'voorspel', 'bouw', 'test', 'snap', 'verder'] : ['doel', 'probeer', 'voorspel', 'snap', 'verder'];
  const partNames = '<ul class="plain">' + L.parts.map(([p, n]) => '<li>' + (n > 1 ? n + ' × ' : '') + C.parts[p].name + '</li>').join('') + '</ul>';
  let ph = 0, step = 0, st: State = {}, predicted: number | null = null, helpAt = -1, helpFix = false;
  /* De lampjes volgen uit de stand van nu en, bij schakelingen met geheugen, uit die van vlak daarvoor. */
  let leds: Leds = L.logic(st, {}, st);
  const setState = (to: State) => { leds = L.logic(to, leds, st); st = to; };

  view.innerHTML =
    '<div class="lesbar"><a class="back" href="#leren">← Alle lessen</a><span id="phase-label"></span></div>' +
    '<div class="bar" aria-hidden="true"><i id="phase-bar"></i></div>' +
    (built ? '<div class="stage" id="stage" hidden><div class="views"><button type="button" data-view="top">Van boven</button><button type="button" data-view="all">Hele bord</button></div><span class="hint">Sleep om te draaien</span></div>' : '') +
    '<section id="card" class="stack"></section>';
  const card = $('#card');
  const nav = (primary: string, back = true) => '<div class="row">' + (back && ph > 0 ? '<button class="btn" type="button" data-go="-1">Terug</button>' : '') + '<button class="btn primary" type="button" data-go="1">' + primary + '</button></div>';

  function body(phase: Phase, out: Leds): string {
    switch (phase) {
      case 'doel':
        return '<div class="row pills"><span class="pill">Les ' + L.id + '</span>' + (L.own ? '<span class="pill own">Je bouwt hier zelf wat er in een chip zit</span>' : '') + '<span class="pill">Ongeveer ' + L.minutes + ' minuten</span>' + (store.done[L.slug] ? '<span class="pill ok">Klaar</span>' : '') + '</div>' +
          '<h1>' + L.title + '</h1><p class="lead">' + L.goal + '</p>' +
          '<div class="card intro"><h3>Wat je maakt</h3><p>' + L.intro.what + '</p><h3>Wat er gaat gebeuren</h3><p>' + L.intro.happens + '</p>' +
          '<h3>' + (built ? 'Zo bouwen we het' : 'Zo doen we het') + '</h3><ol class="plain">' + L.intro.plan.map((x) => '<li>' + x + '</li>').join('') + '</ol><h3>Dit leer je</h3><p>' + L.intro.learn + '</p></div>' +
          (L.parts.length ? '<details class="card plan"><summary>Dit heb je nodig</summary>' + partNames + '<div class="row" style="margin-top:10px"><button class="btn" type="button" data-order>Zet op mijn bestellijst</button></div></details>' : '') +
          '<p class="note">' + (tour ? 'Je bekijkt ' + L.steps.length + ' onderdelen op het bord. Je hoeft nog niets te kopen.' : built ? 'Je probeert het eerst op het scherm. Daarna bouw je het in ' + L.steps.length + ' stappen.' : 'Deze les doe je op het scherm. Je hebt geen onderdelen nodig.') + '</p>' + nav(tour ? 'Begin' : 'Laat zien', false);
      case 'probeer':
        return '<h2>Probeer het eerst</h2><p>' + rich(L.tryText) + '</p>' + (L.play === 'bits' ? '<div class="card stack" id="bits"></div>' : L.play === 'board' ? '<div class="card stack" id="board"></div>' : '<div class="card stack">' + controls(L, st, out) + '</div>') + nav('Verder');
      case 'voorspel': {
        const p = L.predict, answered = predicted !== null;
        return '<h2>Wat denk jij?</h2><p>' + p.q + '</p><div class="opts">' + p.opts.map((o, i) => '<button type="button" data-opt="' + i + '"' + (answered ? ' disabled' : '') + ' class="' + (answered && i === p.a ? 'right' : answered && i === predicted ? 'wrong' : '') + '">' + o + '</button>').join('') + '</div>' +
          (answered ? '<div class="card stack"><p class="say">' + (predicted === p.a ? 'Goed gezien!' : 'Net anders dan je dacht.') + '</p><p>' + p.why + '</p>' + (built && p.set ? controls(L, st, out) : '') + '</div>' + nav(built && !tour ? 'Nu zelf bouwen' : 'Verder') : nav('Sla over'));
      }
      case 'bouw': {
        const s = L.steps[step];
        return (step === 0 && !tour ? '<details class="card plan"><summary>Het bouwplan</summary><ol class="plain">' + L.intro.plan.map((x) => '<li>' + x + '</li>').join('') + '</ol></details><details class="card plan"><summary>Leg dit klaar</summary>' + partNames + '</details>' : '') +
          '<div class="card step"><div class="count"><span>' + (tour ? 'Onderdeel ' : 'Stap ') + (step + 1) + ' van ' + L.steps.length + '</span><span class="dots">' + L.steps.map((_, i) => '<i class="' + (i <= step ? 'on' : '') + '"></i>').join('') + '</span></div>' +
          '<p>' + rich(s.text) + '</p>' +
          (tour ? '<p class="why"><b>Waar is het voor?</b> ' + s.why + '</p><p class="why"><b>Goed om te weten:</b> ' + s.without + '</p>'
            : '<p class="why"><b>Waarom?</b> ' + s.why + '</p><details class="more"><summary>En als je dit weglaat?</summary><p>' + s.without + '</p></details>') +
          '<div class="row" style="margin-top:12px"><button class="btn" type="button" data-step="-1">' + (step === 0 ? 'Terug' : 'Vorige') + '</button><button class="btn primary" type="button" data-step="1">' + (step === last ? (tour ? 'Verder' : 'Klaar met bouwen') : tour ? 'Volgende' : 'Volgende stap') + '</button></div></div>' +
          (tour ? '' : '<p class="note">Nog geen onderdelen? Kijk gerust mee. Bij <a href="#bestellen">Bestellen</a> stel je je lijst samen.</p>');
      }
      case 'test':
        if (helpAt < 0) return '<h2>Werkt het bij jou?</h2><p>Probeer het op je eigen bord. Hier zie je wat er hoort te gebeuren.</p><div class="card stack">' + controls(L, st, out) + '</div>' +
          '<div class="row"><button class="btn" type="button" data-test="no">Nee, nog niet</button><button class="btn primary" type="button" data-test="yes">Ja, het werkt</button></div><p class="note"><button class="link" type="button" data-go="1">Ik kijk alleen mee</button></p>';
        if (helpAt >= L.help.length) return '<h2>We zoeken het uit</h2><p>Dan zit de fout ergens anders. Loop de bouwstappen nog één keer na en vergelijk elk gaatje met het plaatje. Vaak zit één pootje een rij te hoog of te laag.</p>' +
          '<div class="row"><button class="btn" type="button" data-go="1">Verder zonder werkend bord</button><button class="btn primary" type="button" data-rebuild>Terug naar stap 1</button></div>';
        return '<h2>We zoeken het uit</h2><p class="note">Vraag ' + (helpAt + 1) + ' van ' + L.help.length + '. Elke vraag sluit één oorzaak uit.</p><div class="card stack help"><p><b>' + L.help[helpAt].q + '</b></p>' +
          (helpFix ? '<p>' + L.help[helpAt].fix + '</p><div class="row"><button class="btn primary" type="button" data-help="retry">Opnieuw testen</button></div>'
            : '<div class="row"><button class="btn" type="button" data-help="no">Nee</button><button class="btn primary" type="button" data-help="yes">Ja, dat zit goed</button></div>') + '</div>';
      case 'snap':
        return '<h2>Zo zit het</h2><p>' + L.snap + '</p><div class="card stack"><h3>Zo heet het echt</h3><p class="note">Je snapt het idee. Dit zijn de woorden die bouwers ervoor gebruiken.</p><ul class="names">' +
          L.names.map((n) => { const g = C.glossary[n]; return '<li><button class="term" type="button" data-term="' + n + '">' + g.t + '</button><span>' + (g.kid ? 'Wij noemden het: ' + g.kid + '. ' : '') + g.s + '</span></li>'; }).join('') +
          '</ul><p class="note">Deze les heet in vaktaal: ' + L.tech + '.</p></div><div class="row"><button class="btn" type="button" data-go="-1">Terug</button><button class="btn primary" type="button" data-done>Les klaar</button></div>';
      case 'verder': {
        const lvl = (n: 1 | 2) => L.deeper.filter((d) => d.level === n).map((d) => '<details><summary>' + d.h + '</summary><p>' + d.p + '</p></details>').join('');
        const chapter = C.chapters.find((c) => c.id === L.chapter)!, inChapter = C.lessons.filter((l) => l.chapter === L.chapter);
        return '<h2>Verder, als je wilt</h2><p class="note">Je bent klaar met deze les. Alles hieronder is extra.</p>' +
          (inChapter.every((l) => store.done[l.slug]) ? '<div class="card stack safe"><h3>Hoofdstuk ' + chapter.title + ' is klaar</h3><p>Je hebt alle ' + inChapter.length + ' lessen van dit hoofdstuk gedaan. Bij <a href="#voortgang">Mijn voortgang</a> zie je wat je al kunt.</p></div>' : '') +
          '<div class="card stack"><h3>Uitdaging</h3><p>' + L.challenge + '</p></div>' +
          '<div class="card"><h3>Hoe werkt dit echt?</h3>' + lvl(1) + '</div>' +
          (lvl(2) ? '<div class="card"><h3>Voor de echte bouwer</h3>' + lvl(2) + '</div>' : '') +
          (L.parts.length ? '<div class="card"><h3>Dit heb je nodig</h3><ul class="need">' + L.parts.map(([p, n]) => partRow(p, n)).join('') + '</ul><p class="note">Richtprijzen, bekeken op ' + C.checked + '.</p><div class="row" style="margin-top:10px"><button class="btn" type="button" data-order>Zet op mijn bestellijst</button></div></div>' : '') +
          '<div class="card stack"><h3>Voor de begeleider</h3><p>' + L.coach + '</p></div>' +
          '<div class="row">' + (next ? '<a class="btn primary" href="#les-' + next.id + '">Volgende les: ' + next.title + '</a>' : '<a class="btn primary" href="#leren">Terug naar het leerpad</a>') + '</div>';
      }
    }
  }

  function render(focusIn?: string): void {
    const phase = phases[ph];
    const live = phase !== 'bouw' || step === last;
    const out: Leds = built && live ? leds : {};
    $('#phase-label').textContent = (ph + 1) + ' van ' + phases.length + ' · ' + (tour && phase === 'bouw' ? 'Bekijk' : PHASE_NAME[phase]);
    $('#phase-bar').style.width = ((ph + 1) / phases.length) * 100 + '%';
    card.innerHTML = body(phase, out);
    if (phase === 'probeer' && L.play === 'bits') bitsGame($('#bits', card));
    if (phase === 'probeer' && L.play === 'board') boardExplorer($('#board', card));
    if (focusIn) card.querySelector<HTMLElement>('[data-in="' + focusIn + '"]')?.focus();
    if (!built) return;
    const el = $('#stage');
    el.hidden = !(phase === 'probeer' || phase === 'voorspel' || phase === 'bouw' || phase === 'test');
    if (stage && !el.hidden) { if (phase === 'bouw') stage.setStep(step); else if (lastMode !== phase) stage.showAll(); stage.apply(st, out); }
    lastMode = phase;
  }
  let lastMode: Phase | null = null;
  const go = (d: number) => { ph = Math.max(0, Math.min(phases.length - 1, ph + d)); helpAt = -1; helpFix = false; if (phases[ph] === 'bouw' && d > 0) step = 0; render(); window.scrollTo(0, 0); };

  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.dataset.term || b.dataset.bit || b.dataset.c) return;
    const d = b.dataset;
    if (d.go) go(+d.go);
    else if (d.view && stage) { if (d.view === 'top') stage.viewTop(); else stage.viewAll(); }
    else if (d.in) { setState({ ...st, [d.in]: !st[d.in] }); render(d.in); }
    else if (d.opt) { predicted = +d.opt; const set = L.predict.set; for (const x of set ? (Array.isArray(set) ? set : [set]) : []) setState({ ...x }); render(); }
    else if (d.step) { const n = step + +d.step; if (n < 0) go(-1); else if (n > last) go(1); else { step = n; render(); } }
    else if (d.test === 'yes') go(1);
    else if (d.test === 'no') { helpAt = 0; render(); }
    else if (d.help === 'yes') { helpAt++; helpFix = false; render(); }
    else if (d.help === 'no') { helpFix = true; render(); }
    else if (d.help === 'retry') { helpAt = -1; helpFix = false; render(); }
    else if ('rebuild' in d) { ph = phases.indexOf('bouw'); step = 0; helpAt = -1; render(); window.scrollTo(0, 0); }
    else if ('done' in d) { store.done[L.slug] = true; save(); go(1); }
    else if ('order' in d) { if (!store.order.includes(L.slug)) store.order.push(L.slug); save(); location.hash = '#bestellen'; }
  };

  render();
  /* De tikker loopt vanzelf. Alleen de lampjes worden bijgewerkt, zodat knoppen onder je vinger blijven staan. */
  if (L.inputs.some((i) => i.kind === 'clock')) ticker = window.setInterval(() => {
    setState({ ...st, tick: !st.tick });
    const out: Leds = phases[ph] !== 'bouw' || step === last ? leds : {};
    card.querySelectorAll<HTMLElement>('[data-led]').forEach((el) => el.classList.toggle('on', !!out[el.dataset.led!]));
    const el = document.getElementById('stage');
    if (stage && el && !el.hidden) stage.apply(st, out);
  }, 730);
  if (built) {
    import('./stage').then(({ Stage }) => {
      const el = document.getElementById('stage');
      if (!el || location.hash !== '#les-' + id) return;
      try {
        const wasHidden = el.hidden;
        el.hidden = false;
        stage = new Stage(el);
        stage.load(L);
        el.hidden = wasHidden;
        lastMode = null;
        render();
      } catch {
        stage = null;
        el.insertAdjacentHTML('beforeend', '<p class="fallback">De 3D-weergave werkt niet op dit toestel. De stappen kun je gewoon volgen: elk gaatje heeft een letter en een rijnummer.</p>');
      }
    }).catch(() => { /* zonder 3D blijven de teksten bruikbaar */ });
  }
}

/* Tellen met lampjes */
function bitsGame(el: HTMLElement): void {
  const w = [16, 8, 4, 2, 1], on = [0, 0, 0, 0, 0];
  let target = 13;
  el.innerHTML = '<div class="bits">' + w.map((v, i) => '<button type="button" aria-pressed="false" data-bit="' + i + '"><i></i>' + v + '</button>').join('') +
    '</div><div class="bignum" id="bnum">0</div><p class="note" id="bsum"></p><p class="say" id="bgoal" aria-live="polite"></p>';
  const draw = () => {
    const val = w.reduce((s, v, i) => s + (on[i] ? v : 0), 0), terms = w.filter((_, i) => on[i]);
    el.querySelectorAll('[data-bit]').forEach((b, i) => b.setAttribute('aria-pressed', String(!!on[i])));
    $('#bnum', el).textContent = String(val);
    $('#bsum', el).textContent = 'In lampjes: ' + on.join('') + (terms.length ? ' = ' + terms.join(' + ') : '');
    if (val === target) { $('#bgoal', el).textContent = 'Goed! ' + target + ' gemaakt. Tik op een lampje voor een nieuwe opdracht.'; target = 1 + ((target * 7 + 3) % 31); }
    else $('#bgoal', el).textContent = 'Opdracht: maak het getal ' + target + '.';
  };
  el.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-bit]'); if (!b) return; on[+b.dataset.bit!] ^= 1; draw(); };
  draw();
}

/* ================= Begrippen ================= */
function renderGlossary(): void {
  view.innerHTML = '<section class="stack"><h1>Begrippen</h1><p class="lead">Elk woord in gewone taal. Wil je meer weten, klap dan de uitleg voor bouwers open.</p>' +
    '<label for="q" class="note">Zoek een woord</label><input class="search" id="q" type="search" placeholder="Bijvoorbeeld stroomrem" autocomplete="off"></section><section class="card" id="glist"></section>';
  const draw = (q: string) => {
    const ids = Object.keys(C.glossary).filter((id) => { const g = C.glossary[id]; return !q || (g.t + ' ' + (g.kid ?? '') + ' ' + g.s).toLowerCase().includes(q); }).sort((a, b) => C.glossary[a].t.localeCompare(C.glossary[b].t, 'nl'));
    $('#glist').innerHTML = ids.length ? ids.map((id) => { const g = C.glossary[id]; return '<details><summary>' + g.t + (g.kid ? ' <small>(' + g.kid + ')</small>' : '') + '</summary><p class="plain">' + g.s + '</p><p>' + g.x + '</p></details>'; }).join('') : '<p class="note">Dit woord staat er nog niet in. Probeer een ander woord.</p>';
  };
  $<HTMLInputElement>('#q').oninput = (e) => draw((e.target as HTMLInputElement).value.trim().toLowerCase());
  draw('');
}

/* ================= Uitlegvel en navigatie ================= */
const sheet = $('#sheet');
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement, t = target.closest<HTMLElement>('[data-term]');
  if (t) {
    const g = C.glossary[t.dataset.term!];
    $('#sheet-title').textContent = g.t;
    $('#sheet-kid').textContent = g.kid ? 'In de lessen noemen we dit: ' + g.kid + '.' : '';
    $('#sheet-s').textContent = g.s;
    $('#sheet-x').textContent = g.x;
    sheet.classList.add('open');
    $('#sheet-close').focus();
  } else if (target === sheet || target.id === 'sheet-close') sheet.classList.remove('open');
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') sheet.classList.remove('open'); });

const PAGES: Record<string, { tab: string; render: () => void; sub?: boolean }> = {
  start: { tab: 'start', render: renderHome },
  leren: { tab: 'leren', render: renderLearn },
  bestellen: { tab: 'bestellen', render: renderOrder },
  onderdelen: { tab: 'bestellen', render: renderOrder },
  begrippen: { tab: 'begrippen', render: renderGlossary },
  meer: { tab: 'meer', render: renderMore },
  voortgang: { tab: 'meer', render: renderProgress, sub: true },
  nieuw: { tab: 'meer', render: renderNews, sub: true },
  over: { tab: 'meer', render: renderAbout, sub: true },
  bouwtest: { tab: 'meer', render: renderBuildTest, sub: true },
};

function route(): void {
  if (stage) { stage.dispose(); stage = null; }
  clearInterval(ticker);
  view.onclick = null; view.onchange = null;
  const h = (location.hash || '#start').slice(1), m = /^les-(\d+)$/.exec(h), page = PAGES[h] ?? PAGES.start;
  if (m) renderLesson(+m[1]); else page.render();
  if (!m && page.sub) view.insertAdjacentHTML('afterbegin', '<a class="back" href="#meer">← Meer</a>');
  const tab = m ? 'leren' : page.tab;
  document.querySelectorAll<HTMLElement>('.tabs a').forEach((a) => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.title = (view.querySelector('h1')?.textContent ?? 'Leer een computer bouwen') + ' · Schakel';
  window.scrollTo(0, 0);
}

/* Offline: de service worker bewaart de site op het toestel. Zonder werkt alles ook, alleen niet zonder internet. */
if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('./sw.js').catch(() => { /* geen melding nodig */ });
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); install.event = e as unknown as { prompt(): Promise<unknown> }; if (location.hash === '#meer') route(); });
window.addEventListener('hashchange', route);
route();
