/**
 * Schermen van Schakel. Een les loopt in vaste fasen:
 * doel, proberen, voorspellen, bouwen, testen, snappen, verder.
 * Het vakwoord komt pas na het snappen; de diepgang staat in de laatste fase.
 */
import './styles.css';
import { allParts, num, type Led, type Leds, type State } from './core';
import { nl as C } from './content/nl';
import type { Lesson } from './content/types';
import type { Stage } from './stage';

type Phase = 'doel' | 'probeer' | 'voorspel' | 'bouw' | 'test' | 'snap' | 'verder';
const PHASE_NAME: Record<Phase, string> = { doel: 'Doel', probeer: 'Probeer', voorspel: 'Voorspel', bouw: 'Bouw', test: 'Test', snap: 'Snap', verder: 'Verder' };

interface TestLog { steps: boolean[]; result?: 'ok' | 'nok'; note?: string }
const store: { done: Record<number, boolean>; have: Record<string, boolean>; test: Record<number, TestLog> } = { done: {}, have: {}, test: {} };
try { Object.assign(store, JSON.parse(localStorage.getItem('schakel.v3') ?? '{}')); } catch { /* zonder opslag werkt alles ook */ }
const save = () => { try { localStorage.setItem('schakel.v3', JSON.stringify(store)); } catch { /* idem */ } };

const $ = <E extends HTMLElement>(sel: string, el: ParentNode = document) => el.querySelector<E>(sel)!;
const view = $('#view');
const euro = (n: number) => '€ ' + n.toFixed(2).replace('.', ',');
const lessonById = (id: number) => C.lessons.find((l) => l.id === id);
const LED_CSS: Record<string, string> = { red: '#e23b3b', green: '#2fb457', yellow: '#e0b000' };

/** [[gewoon woord|begrip]] wordt een knop die de echte naam laat zien. */
const rich = (text: string) => text.replace(/\[\[([^|\]]+)\|([^|\]]+)(?:\|([^\]]+))?\]\]/g, (_, label: string, id: string, plural?: string) => {
  const real = plural ?? C.glossary[id]?.inline;
  return '<button class="word" type="button" data-term="' + id + '">' + label + (real && real.toLowerCase() !== label.toLowerCase() ? ' (' + real + ')' : '') + '</button>';
});

const ICONS: Record<string, string> = {
  lamp: '<path d="M14 26h12M16 31h8M20 5a9 9 0 0 0-6 15.7c1.3 1.2 2 2.4 2 4.3h8c0-1.9.7-3.1 2-4.3A9 9 0 0 0 20 5z"/>',
  lock: '<rect x="9" y="18" width="22" height="16" rx="3"/><path d="M14 18v-5a6 6 0 0 1 12 0v5M20 24v4"/>',
  calc: '<rect x="10" y="5" width="20" height="30" rx="3"/><path d="M14 11h12M15 19h2M23 19h2M15 25h2M23 25h2M15 30h2M23 30h2"/>',
  memory: '<rect x="8" y="12" width="24" height="16" rx="2"/><path d="M14 12V7M20 12V7M26 12V7M14 33v-5M20 33v-5M26 33v-5M15 20h10"/>',
  computer: '<rect x="6" y="8" width="28" height="19" rx="2"/><path d="M14 33h12M20 27v6M12 15l4 3-4 3M19 21h8"/>',
};
const icon = (name: string) => '<svg class="icon" viewBox="0 0 40 40" aria-hidden="true">' + (ICONS[name] ?? '') + '</svg>';

function partRow(id: string, n: number, withCheck = false): string {
  const p = C.parts[id];
  const name = '<span><b>' + (n > 1 ? n + ' × ' : '') + p.name + '</b><small>' + p.spec + '. ' + p.what + (p.note ? ' ' + p.note : '') + '</small></span>';
  return '<li>' + (withCheck ? '<label><input type="checkbox" id="have-' + id + '" data-have="' + id + '"' + (store.have[id] ? ' checked' : '') + '>' + name + '</label>' : name) +
    '<span class="price">' + (p.price === null ? 'zie winkel' : euro(p.price * n)) + '</span>' +
    (p.url ? '<a class="buy" href="' + p.url + '" target="_blank" rel="noopener">Bestel bij ' + p.shop + '</a>' : '') + '</li>';
}

/* ================= Start ================= */
function renderHome(): void {
  const next = C.lessons.find((l) => !store.done[l.id]) ?? C.lessons[0];
  const started = C.lessons.some((l) => store.done[l.id]);
  const current = next.chapter;
  view.innerHTML =
    '<section class="stack"><h1>Bouw je eigen computer</h1><p class="lead">Je begint met één lampje. Daarna maak je een seinlamp, een alarm, een geheim slot en een rekenmachine. Alles probeer je eerst op het scherm. Daarna bouw je het echt.</p>' +
    '<a class="btn primary" href="#les-' + next.id + '">' + (started ? 'Ga verder: ' : 'Begin: ') + next.title + '</a></section>' +
    '<section class="stack">' + C.chapters.map((ch) => {
      const ls = C.lessons.filter((l) => l.chapter === ch.id), done = ls.filter((l) => store.done[l.id]).length;
      const head = icon(ch.icon) + '<span><b>' + ch.title + '</b><small>' + ch.sub + '</small></span>';
      if (ch.soon) return '<div class="chapter soon"><div class="chead">' + head + '<span class="pill">Volgt</span></div><ul class="shadow">' + ch.soon.map((t) => '<li>' + t + '</li>').join('') + '</ul></div>';
      return '<details class="chapter"' + (ch.id === current ? ' open' : '') + '><summary class="chead">' + head + '<span class="pill' + (done === ls.length ? ' ok' : '') + '">' + done + ' van ' + ls.length + '</span></summary><ol class="path">' +
        ls.map((l) => '<li><a href="#les-' + l.id + '" class="' + (store.done[l.id] ? 'done' : '') + '"><span class="n">' + (store.done[l.id] ? '✓' : l.id) + '</span><span><b>' + l.title + '</b><small>' + l.goal + '</small></span></a></li>').join('') +
        '</ol></details>';
    }).join('') + '</section>' +
    '<section class="card stack"><h3>Voor de begeleider</h3><p>Je hoeft zelf niets van elektronica te weten. Elke les zegt wat je kind leert en hoe je helpt zonder voor te zeggen. Reken op twintig tot veertig minuten per les.</p></section>' +
    '<section class="card safe stack"><h3>Veilig bouwen</h3><p>Gebruik alleen batterijen of een USB-voeding van 5 volt. Nooit het stopcontact. Ben je jonger dan 12? Bouw dan samen met een volwassene. Sluit de voeding altijd als laatste aan.</p></section>' +
    '<p class="note"><a href="#bouwtest">Bouwtest voor testers</a></p>';
}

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
  if (!found) return renderHome();
  const L: Lesson = found;
  const built = L.steps.length > 0, last = L.steps.length - 1, next = lessonById(id + 1);
  const phases: Phase[] = built ? ['doel', 'probeer', 'voorspel', 'bouw', 'test', 'snap', 'verder'] : ['doel', 'probeer', 'voorspel', 'snap', 'verder'];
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
        return '<div class="row pills"><span class="pill">Les ' + L.id + '</span>' + (L.own ? '<span class="pill own">Je bouwt hier zelf wat er in een chip zit</span>' : '') + (store.done[L.id] ? '<span class="pill ok">Klaar</span>' : '') + '</div>' +
          '<h1>' + L.title + '</h1><p class="lead">' + L.goal + '</p>' +
          '<div class="card intro"><h3>Wat je maakt</h3><p>' + L.intro.what + '</p><h3>Wat er gaat gebeuren</h3><p>' + L.intro.happens + '</p>' +
          '<h3>' + (built ? 'Zo bouwen we het' : 'Zo doen we het') + '</h3><ol class="plain">' + L.intro.plan.map((x) => '<li>' + x + '</li>').join('') + '</ol><h3>Dit leer je</h3><p>' + L.intro.learn + '</p></div>' +
          '<p class="note">' + (built ? 'Je probeert het eerst op het scherm. Daarna bouw je het in ' + L.steps.length + ' stappen.' : 'Deze les doe je op het scherm. Je hebt geen onderdelen nodig.') + '</p>' + nav('Laat zien', false);
      case 'probeer':
        return '<h2>Probeer het eerst</h2><p>' + rich(L.tryText) + '</p>' + (L.play === 'bits' ? '<div class="card stack" id="bits"></div>' : '<div class="card stack">' + controls(L, st, out) + '</div>') + nav('Verder');
      case 'voorspel': {
        const p = L.predict, answered = predicted !== null;
        return '<h2>Wat denk jij?</h2><p>' + p.q + '</p><div class="opts">' + p.opts.map((o, i) => '<button type="button" data-opt="' + i + '"' + (answered ? ' disabled' : '') + ' class="' + (answered && i === p.a ? 'right' : answered && i === predicted ? 'wrong' : '') + '">' + o + '</button>').join('') + '</div>' +
          (answered ? '<div class="card stack"><p class="say">' + (predicted === p.a ? 'Goed gezien!' : 'Net anders dan je dacht.') + '</p><p>' + p.why + '</p>' + (built && p.set ? controls(L, st, out) : '') + '</div>' + nav(built ? 'Nu zelf bouwen' : 'Verder') : nav('Sla over'));
      }
      case 'bouw':
        return (step === 0 ? '<details class="card plan"><summary>Het bouwplan</summary><ol class="plain">' + L.intro.plan.map((x) => '<li>' + x + '</li>').join('') + '</ol></details>' : '') +
          '<div class="card step"><div class="count"><span>Stap ' + (step + 1) + ' van ' + L.steps.length + '</span><span class="dots">' + L.steps.map((_, i) => '<i class="' + (i <= step ? 'on' : '') + '"></i>').join('') + '</span></div>' +
          '<p>' + rich(L.steps[step].text) + '</p><p class="why"><b>Waarom?</b> ' + L.steps[step].why + '</p>' +
          '<details class="more"><summary>En als je dit weglaat?</summary><p>' + L.steps[step].without + '</p></details><div class="row" style="margin-top:12px"><button class="btn" type="button" data-step="-1">' + (step === 0 ? 'Terug' : 'Vorige') + '</button><button class="btn primary" type="button" data-step="1">' + (step === last ? 'Klaar met bouwen' : 'Volgende stap') + '</button></div></div>' +
          '<p class="note">Nog geen onderdelen? Kijk gerust mee. Wat je nodig hebt staat bij <a href="#onderdelen">Onderdelen</a>.</p>';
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
        return '<h2>Verder, als je wilt</h2><p class="note">Je bent klaar met deze les. Alles hieronder is extra.</p>' +
          '<div class="card stack"><h3>Uitdaging</h3><p>' + L.challenge + '</p></div>' +
          '<div class="card"><h3>Hoe werkt dit echt?</h3>' + lvl(1) + '</div>' +
          (lvl(2) ? '<div class="card"><h3>Voor de echte bouwer</h3>' + lvl(2) + '</div>' : '') +
          (L.parts.length ? '<div class="card"><h3>Dit heb je nodig</h3><ul class="need">' + L.parts.map(([p, n]) => partRow(p, n)).join('') + '</ul><p class="note">Richtprijzen, bekeken op ' + C.checked + '. <a href="#onderdelen">Alle onderdelen</a></p></div>' : '') +
          '<div class="card stack"><h3>Voor de begeleider</h3><p>' + L.coach + '</p></div>' +
          '<div class="row">' + (next ? '<a class="btn primary" href="#les-' + next.id + '">Volgende les: ' + next.title + '</a>' : '<a class="btn primary" href="#leren">Terug naar het overzicht</a>') + '</div>';
      }
    }
  }

  function render(focusIn?: string): void {
    const phase = phases[ph];
    const live = phase !== 'bouw' || step === last;
    const out: Leds = built && live ? leds : {};
    $('#phase-label').textContent = (ph + 1) + ' van ' + phases.length + ' · ' + PHASE_NAME[phase];
    $('#phase-bar').style.width = ((ph + 1) / phases.length) * 100 + '%';
    card.innerHTML = body(phase, out);
    if (phase === 'probeer' && L.play === 'bits') bitsGame($('#bits', card));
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
    if (!b || b.dataset.term || b.dataset.bit) return;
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
    else if ('done' in d) { store.done[L.id] = true; save(); go(1); }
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

/* Tellen met lampjes: les 6 */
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

/* ================= Onderdelen ================= */
function renderParts(): void {
  const total: Record<string, number> = {}, boxes: { title: string; items: [string, number][] }[] = [];
  for (const ch of C.chapters.filter((c) => !c.soon)) {
    const need: Record<string, number> = {};
    for (const l of C.lessons.filter((x) => x.chapter === ch.id)) for (const [id, n] of l.parts) need[id] = Math.max(need[id] ?? 0, n);
    const items: [string, number][] = [];
    for (const [id, n] of Object.entries(need)) { const extra = n - (total[id] ?? 0); if (extra > 0) { items.push([id, extra]); total[id] = n; } }
    boxes.push({ title: ch.title, items });
  }
  const ids = Object.keys(total);
  view.innerHTML = '<section class="stack"><h1>Onderdelen</h1><p class="lead">Per hoofdstuk één doos met alles wat je nodig hebt. Wat je al hebt uit een eerdere doos, zit er niet nog eens in.</p></section>' +
    boxes.map((b) => {
      const sum = b.items.reduce((s, [id, n]) => s + (C.parts[id].price ?? 0) * n, 0), open = b.items.filter(([id]) => C.parts[id].price === null).length;
      return '<section class="card stack box"><h3>Startdoos ' + b.title + '</h3><ul class="plain">' + b.items.map(([id, n]) => '<li>' + (n > 1 ? n + ' × ' : '') + C.parts[id].name + '</li>').join('') + '</ul>' +
        '<p class="total"><span>Ongeveer</span><span>' + euro(sum) + '</span></p>' + (open ? '<p class="note">' + open + (open === 1 ? ' onderdeel heeft' : ' onderdelen hebben') + ' nog geen prijs in deze lijst.</p>' : '') + '</section>';
    }).join('') +
    '<section class="card stack"><h3>Zo bestel je nu</h3><p class="note">Schakel verkoopt nog geen dozen. Tot die tijd bestel je de onderdelen los bij de winkels hieronder. Vink af wat je al hebt.</p><ul class="need">' + ids.map((id) => partRow(id, total[id], true)).join('') + '</ul>' +
    '<p class="total"><span>Nog te bestellen</span><span id="total"></span></p><p class="note" id="total-note"></p></section>';
  const sum = () => {
    let s = 0, open = 0;
    for (const id of ids) { if (store.have[id]) continue; const p = C.parts[id]; if (p.price === null) open++; else s += p.price * total[id]; }
    $('#total').textContent = euro(s);
    $('#total-note').textContent = 'Richtprijzen inclusief btw, bekeken op ' + C.checked + ', zonder verzendkosten.' + (open ? ' ' + open + (open === 1 ? ' onderdeel heeft' : ' onderdelen hebben') + ' nog geen prijs.' : '');
  };
  view.onchange = (e) => { const id = (e.target as HTMLElement).dataset.have; if (!id) return; store.have[id] = (e.target as HTMLInputElement).checked; save(); sum(); };
  sum();
}

/* ================= Bouwtest ================= */
const lampText = (L: Lesson, out: Leds): string => {
  const all = allParts(L).filter((p): p is Led => p.t === 'led'), on = all.filter((p) => out[p.id]);
  return all.length === 1 ? (on.length ? 'lampje aan' : 'lampje uit') : on.length ? 'lampje ' + on.map((p) => p.label).join(', ') + ' aan' : 'alle lampjes uit';
};
/** Wat er hoort te gebeuren, afgeleid uit dezelfde logica als de les zelf. */
function expected(L: Lesson): string[] {
  if (L.expect) return [L.expect];
  const real = L.inputs.filter((i) => i.kind !== 'clock'), set = L.predict.set;
  let runs: State[];
  if (L.sequence) runs = L.sequence;
  else if (real.length <= 2) runs = Array.from({ length: 1 << real.length }, (_, m) => Object.fromEntries(real.map((i, k) => [i.id, !!(m & (1 << k))])));
  else runs = [{}, ...(set ? (Array.isArray(set) ? set.slice(-1) : [set]) : [])];
  let prev: Leds = {}, was: State = {};
  return runs.map((st) => {
    const out = L.logic(st, prev, was);
    prev = out; was = st;
    const ins = real.length > 2 ? L.say(st) : real.map((i) => i.label + ' ' + (st[i.id] ? i.on ?? (i.kind === 'bit' ? '1' : 'ingedrukt') : i.off ?? (i.kind === 'bit' ? '0' : 'los'))).join(', ');
    return (ins ? ins + ': ' : '') + lampText(L, out);
  });
}
function renderBuildTest(): void {
  const lessons = C.lessons.filter((l) => l.steps.length);
  const log = (id: number): TestLog => (store.test[id] ??= { steps: [] });
  const status = (id: number) => { const r = store.test[id]?.result; return r === 'ok' ? '<span class="pill ok">Werkt</span>' : r === 'nok' ? '<span class="pill bad">Werkt niet</span>' : '<span class="pill">Nog niet getest</span>'; };
  view.innerHTML = '<section class="stack"><h1>Bouwtest</h1><p class="lead">Voor testers: bouw elke les echt na en noteer wat er gebeurt. Wat je invult blijft op dit toestel bewaard.</p><p class="total"><span>Getest</span><span id="tcount"></span></p></section>' +
    lessons.map((L) => {
      const t = log(L.id);
      return '<details class="card test" id="t-' + L.id + '"><summary>Les ' + L.id + ' · ' + L.title + ' <span data-status="' + L.id + '">' + status(L.id) + '</span></summary>' +
        '<h3>Leg klaar</h3><ul class="plain">' + L.parts.map(([p, n]) => '<li>' + (n > 1 ? n + ' × ' : '') + C.parts[p].name + '</li>').join('') + '</ul>' +
        '<h3>Bouwstappen</h3><ol class="checks">' + L.steps.map((s, i) => '<li><label><input type="checkbox" id="ts-' + L.id + '-' + i + '" data-ts="' + L.id + ':' + i + '"' + (t.steps[i] ? ' checked' : '') + '><span class="tstep">' + rich(s.text) + '</span></label></li>').join('') + '</ol>' +
        '<h3>Dit hoort er te gebeuren</h3><ol class="plain">' + expected(L).map((x) => '<li>' + x + '</li>').join('') + '</ol>' +
        '<h3>Uitslag</h3><div class="row"><button class="tog press" type="button" data-res="' + L.id + ':ok" aria-pressed="' + (t.result === 'ok') + '">Werkt</button><button class="tog press" type="button" data-res="' + L.id + ':nok" aria-pressed="' + (t.result === 'nok') + '">Werkt niet</button></div>' +
        '<label class="note" for="tn-' + L.id + '">Wat viel op, of wat ging mis?</label><textarea class="search" id="tn-' + L.id + '" data-note="' + L.id + '" rows="3">' + (t.note ?? '').replace(/</g, '&lt;') + '</textarea></details>';
    }).join('') +
    '<section class="card stack"><h3>Verslag</h3><p class="note">Kopieer het verslag en stuur het naar de maker.</p><div class="row"><button class="btn primary" type="button" id="tcopy">Kopieer verslag</button></div><p class="say" id="tmsg" aria-live="polite"></p><textarea class="search" id="treport" rows="8" readonly hidden></textarea></section>';
  const count = () => { $('#tcount').textContent = lessons.filter((l) => store.test[l.id]?.result).length + ' van ' + lessons.length + ' lessen'; };
  const report = () => 'Bouwtest Schakel\n' + lessons.map((L) => { const t = log(L.id); return 'Les ' + L.id + ' ' + L.title + ': ' + (t.result === 'ok' ? 'werkt' : t.result === 'nok' ? 'werkt niet' : 'niet getest') + ', stappen ' + L.steps.filter((_, i) => t.steps[i]).length + '/' + L.steps.length + (t.note ? '. Notitie: ' + t.note : ''); }).join('\n');
  view.onchange = (e) => {
    const el = e.target as HTMLInputElement;
    if (el.dataset.ts) { const [id, i] = el.dataset.ts.split(':').map(Number); log(id).steps[i] = el.checked; save(); }
    if (el.dataset.note) { log(+el.dataset.note).note = el.value; save(); }
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.res) {
      const [id, r] = b.dataset.res.split(':'), t = log(+id);
      t.result = t.result === r ? undefined : (r as 'ok' | 'nok');
      save(); count();
      view.querySelectorAll<HTMLElement>('[data-res^="' + id + ':"]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.res === id + ':' + t.result)));
      $('[data-status="' + id + '"]').innerHTML = status(+id);
    } else if (b.id === 'tcopy') {
      const text = report(), fallback = () => { const ta = $<HTMLTextAreaElement>('#treport'); ta.hidden = false; ta.value = text; ta.select(); $('#tmsg').textContent = 'Kopiëren lukte niet. Selecteer de tekst hieronder en kopieer hem zelf.'; };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { $('#tmsg').textContent = 'Het verslag staat op je klembord.'; }).catch(fallback); else fallback();
    }
  };
  count();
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

function route(): void {
  if (stage) { stage.dispose(); stage = null; }
  clearInterval(ticker);
  view.onclick = null; view.onchange = null;
  const h = (location.hash || '#leren').slice(1), m = /^les-(\d+)$/.exec(h);
  let tab = 'leren';
  if (m) renderLesson(+m[1]); else if (h === 'begrippen') { tab = h; renderGlossary(); } else if (h === 'onderdelen') { tab = h; renderParts(); } else if (h === 'bouwtest') renderBuildTest(); else renderHome();
  document.querySelectorAll<HTMLElement>('.tabs a').forEach((a) => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
