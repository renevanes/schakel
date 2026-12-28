import { focusTextField, textFocusTarget } from './text-focus.ts';
/** Sam biedt ingebouwde lestips. De AI-chat verschijnt pas met een ingestelde chatserver. */
import config from './buddy-config.json' with { type: 'json' };
import { answerHtml, forServer, leesBeeld, lesRegels, lessonOffer, newSession, pageSummary, type Doel, type LessonSpot, type Turn } from './buddy-core.ts';
import { lang, t } from './i18n.ts';
import { samPortrait, samTip } from './sam.ts';
import { moveSam } from './sam-position.ts';
import { samLookRow } from './sam-kiezen.ts';
import { icon } from './icons.ts';
import { tile } from './bibliotheek.ts';
import { libraryBase } from './bibliotheek-index.ts';
import { startTour } from './rondleiding.ts';
import { C, levelFor, loadBouwLessen, view } from './shared.ts';
import { lessonHref, readLessonAddress } from './lesson-links.ts';
import { loadLessonArt } from './item-art.ts';

const KEY = 'schakel.maatje';
const OK_KEY = 'schakel.maatje.ok';
export const buddyUrl = config.url.replace(/\/$/, '');

let lastLesson: { hash: string; title: string; summary: string } | undefined;

/** Vanuit Meer blijft de hulp over de laatst geopende les gaan, alleen tijdens dit bezoek. */
export function rememberBuddyLesson(hash: string, view: HTMLElement, lessonTitle?: string): void {
  /* Elke les met de vaste balk bovenin telt mee, in welk pad ook. */
  const top = view.querySelector('.lestop .les-title')?.textContent;
  if (!top && !/^#(?:les-\d+(?:\?|$)|cursus-|theorie-|proefbord-|werktafel-|code-(?!deel-))/.test(hash)) return;
  const title = lessonTitle ?? top ?? view.querySelector('h1')?.textContent;
  if (title) lastLesson = { hash, title, summary: buddyUrl ? pageSummary(view.innerText) : '' };
}

/** Meer en het eigen scherm van Sam: daar gaat een vraag over de laatst geopende les. */
const BUITEN_LES = /^#(?:meer|chat)(?:$|[?/])/;
/** Het adres van de les waar de vraag over gaat: de les waar je in zit, of vanuit Meer en Sams scherm je laatste les. */
const lessonHash = (): string | undefined => (BUITEN_LES.test(location.hash) ? lastLesson?.hash : document.querySelector('#view .lestop') || /^#code-/.test(location.hash) ? location.hash : undefined);

/** Waar de vraag over gaat: de pagina waar je nu bent. Vanuit Meer is dat de laatst geopende les. */
function pageContext(): { pagina: string; paginatekst: string } {
  const hash = location.hash || '#start';
  if (lastLesson && BUITEN_LES.test(hash)) return { pagina: lastLesson.hash.slice(1), paginatekst: lastLesson.summary };
  return { pagina: hash.slice(1), paginatekst: pageSummary(document.getElementById('view')?.innerText ?? '') };
}

/**
 * De les waar je Sam opent: de titel bovenin de les en de kop van de kaart die je nu ziet.
 * Op het voorblad is er nog geen stap. Vanuit Meer is het de laatst geopende les, zonder stap.
 */
function lessonSpot(): LessonSpot | undefined {
  const view = document.getElementById('view');
  const top = view?.querySelector('.lestop .les-title')?.textContent?.trim();
  /* Lessen zonder de balk bovenin: de theorie en de programmeerlessen. Het proefbord en de werktafel zijn geen les met een eigen naam. */
  const title = top || (lastLesson?.hash === location.hash && /^#(?:theorie|code)-/.test(location.hash) ? lastLesson.title : undefined);
  if (view && title) {
    /* Een stap is de kop van de kaart die je ziet: in een les met de balk bovenin en in de theorie. Op het proefbord zijn koppen alleen vakken. */
    const head = !top && !/^#theorie-/.test(location.hash) ? undefined : [...view.querySelectorAll<HTMLElement>('h2')].find((h) => !h.closest('.lestop, [hidden]') && h.offsetParent !== null)?.textContent?.trim();
    return { title, ...(head && head !== title ? { step: head } : {}) };
  }
  if (lastLesson && BUITEN_LES.test(location.hash)) return { title: lastLesson.title, earlier: true };
  return undefined;
}

/** taak: Sam stelt oefenvragen, over de les op het adres les (of over wat je zelf noemt), of zoekt lessen voor je uit. */
interface Saved { sessie: string; beurten: Turn[]; taak?: { doel: Doel; les?: string } }
function load(): Saved {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) ?? '') as Saved;
    if (typeof s.sessie === 'string' && Array.isArray(s.beurten)) return s;
  } catch { /* nieuw gesprek */ }
  return { sessie: newSession(), beurten: [] };
}

/** Op een aanraakscherm opent het toetsenbord pas als je zelf in het invulvak tikt: anders is het halve scherm meteen weg. */

const ERRORS = (): Record<string, string> => ({
  'te-snel': t('Je stelt veel vragen achter elkaar. Wacht even en probeer het dan opnieuw.'),
  vol: t('Sam heeft vandaag al heel veel vragen beantwoord. Probeer het morgen weer.'),
  druk: t('Sam is even erg druk. Probeer het over een minuut opnieuw.'),
  'niet-ingesteld': t('Sam is nog niet klaar voor gebruik.'),
});

let openPage: ((home: HTMLElement) => void) | undefined;
/** Het eigen scherm van Sam (#chat): hetzelfde gesprek als in het venster, met de hele pagina als ruimte (keuze Rene, 22 dec 2026). */
export function renderSamPage(): void {
  const back = lastLesson ? '<a class="back" href="' + lastLesson.hash.replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '">' + t('← Terug naar je les') + '</a>' : '<a class="back" href="#meer">' + t('← Meer') + '</a>';
  view.innerHTML = back + '<section class="sam-page"><h1 class="sr">' + t('Vraag het Sam') + '</h1></section>';
  openPage?.(view.querySelector<HTMLElement>('.sam-page')!);
}

export function mountBuddy(): void {
  if (document.getElementById('buddy')) return;
  let state = load();
  let busy = false;
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch { /* alleen voor dit bezoek */ } };

  const panel = document.createElement('section');
  panel.id = 'buddy';
  panel.className = 'buddy';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'sam-buddy-title');
  panel.innerHTML =
    '<header><div class="sam-buddy-name"><button type="button" class="sam-kies" aria-expanded="false" aria-controls="sam-kies-rij">'+samPortrait()+'</button><div><h2 id="sam-buddy-title" tabindex="-1">Sam</h2><small></small></div></div><button type="button" class="buddy-new"></button><a class="buddy-big" href="#chat"></a><button type="button" class="buddy-close"></button></header>' +
    '<div class="sam-kies-rij" id="sam-kies-rij" hidden>'+samLookRow()+'</div>' +
    '<div class="buddy-log" aria-live="polite"></div>' +
    '<div class="buddy-mode" hidden><span></span><button type="button" class="chip"></button></div>' +
    '<form class="buddy-form"><textarea rows="2" maxlength="1000" required></textarea><button class="btn primary" type="submit"></button></form>' +
    '<p class="buddy-note"></p>';
  const q = <E extends HTMLElement>(s: string) => panel.querySelector<E>(s)!;
  q('.sam-buddy-name small').textContent = buddyUrl ? t('AI-assistent') : t('Leshulp');
  q('.buddy-new').innerHTML = icon('plus') + '<span>' + t('Nieuw gesprek') + '</span>';
  q('.buddy-new').title = t('Nieuw gesprek');
  q('.buddy-new').setAttribute('aria-label', t('Nieuw gesprek'));
  q('.buddy-new').hidden = !buddyUrl;
  /* Van het venster naar het eigen scherm van Sam. De stap waar je in de les bent, gaat mee voor de weg terug. */
  const big = q<HTMLAnchorElement>('.buddy-big');
  big.innerHTML = icon('expand') + '<span class="sr">' + t('Groot scherm') + '</span>';
  big.title = t('Groot scherm');
  big.hidden = !buddyUrl;
  big.addEventListener('click', () => { if (lastLesson && readLessonAddress(lastLesson.hash).base === readLessonAddress(location.hash).base) lastLesson.hash = location.hash; });
  const mode = q('.buddy-mode'), stop = q<HTMLButtonElement>('.buddy-mode button');
  stop.innerHTML = icon('stop') + t('Stoppen');
  stop.onclick = () => { delete state.taak; save(); draw(); };
  /* Een tik op Sams portret laat de vier uiterlijken zien; kiezen kan ook op Meer > Sam en voorlezen. */
  const kies = q<HTMLButtonElement>('.sam-kies'), rij = q('.sam-kies-rij');
  kies.setAttribute('aria-label', t('Kies hoe Sam eruitziet'));
  kies.title = t('Kies hoe Sam eruitziet');
  kies.addEventListener('click', () => { rij.hidden = !rij.hidden; kies.setAttribute('aria-expanded', String(!rij.hidden)); });
  q('.buddy-close').innerHTML = icon('x') + t('Sluiten');
  q('.buddy-close').setAttribute('aria-label', t('Hulp van Sam sluiten'));
  const log = q('.buddy-log'), form = q<HTMLFormElement>('form'), input = q<HTMLTextAreaElement>('textarea'), send = q<HTMLButtonElement>('form button');
  input.placeholder = t('Typ je vraag…');
  input.setAttribute('aria-label', t('Je vraag'));
  send.innerHTML = icon('send') + t('Stuur');
  q('.buddy-note').textContent = buddyUrl ?
    t('Sam is een computer (AI) en kan zich vergissen. Kijk het na in de les.') :
    t('Deze tips werken ook zonder internet.');
  document.body.append(panel);

  /* De losse chatknop is verplaatsbaar. De vaste hulpknop in de les blijft staan. */
  const open = document.createElement('button');
  if (buddyUrl) {
    open.type = 'button';
    open.className = 'buddy-open';
    open.dataset.lessonHelp = '';
    open.setAttribute('aria-haspopup', 'dialog');
    open.setAttribute('aria-controls', 'buddy');
    open.setAttribute('aria-label', t('Vraag het Sam'));
    open.title = t('Tik voor de chat of sleep Sam naar een andere plek.');
    open.setAttribute('aria-description', t('Verplaats Sam met de pijltjestoetsen. Met Home zet je Sam terug.'));
    open.innerHTML = samPortrait();
    document.body.append(open);
    document.body.classList.add('has-buddy');
    moveSam(open);
  }

  /* Naar het invulvak, behalve op een aanraakscherm: daar blijft het toetsenbord dicht tot je zelf tikt. */
  const focusInput = () => focusTextField(input);

  /* Opent het toetsenbord wel, dan past het venster zich aan het stuk scherm aan dat overblijft. */
  const vv = window.visualViewport;
  function fit() {
    if (panel.hidden || !vv) return;
    if (panel.classList.contains('buddy-page')) { toEnd(); return; }
    panel.style.setProperty('--buddy-h', Math.round(vv.height) + 'px');
    panel.style.setProperty('--buddy-top', Math.round(vv.offsetTop) + 'px');
    toEnd();
  }
  vv?.addEventListener('resize', fit);
  vv?.addEventListener('scroll', fit);
  /* Een tik op een knop of link haalt de cursor pas na de tik uit het invulvak. Anders verspringt alles op een telefoon tijdens de tik en gebeurt er niets. */
  panel.addEventListener('mousedown', (e) => { if (document.activeElement === input && (e.target as Element).closest('button, a')) e.preventDefault(); });
  log.addEventListener('click', (e) => { if (document.activeElement === input && (e.target as Element).closest('button, a')) input.blur(); });
  input.addEventListener('focus', () => { panel.classList.add('typing'); fit(); });
  input.addEventListener('blur', () => { panel.classList.remove('typing'); fit(); });

  const el = (parent: HTMLElement, tag: string, cls: string, text = '') => {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    parent.append(node);
    return node;
  };

  function verdict(turn: Turn, box: HTMLElement) {
    if (!turn.id || state.taak) return;
    const row = el(box, 'div', 'buddy-verdict');
    if (turn.oordeel !== undefined) { row.textContent = t('Bedankt voor je mening!'); return; }
    el(row, 'span', '', t('Had je hier iets aan?'));
    for (const good of [true, false]) {
      const b = el(row, 'button', 'chip', good ? t('Ja') : t('Nee')) as HTMLButtonElement;
      b.type = 'button';
      b.onclick = () => {
        turn.oordeel = good;
        save();
        row.textContent = t('Bedankt voor je mening!');
        void fetch(buddyUrl + '/oordeel', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: turn.id, sessie: state.sessie, goed: good }) }).catch(() => { /* niet erg */ });
      };
    }
  }

  /* In een les: de rondleiding langs de knoppen. Werkt ook zonder internet en zonder AI. */
  function tourChip(parent: HTMLElement) {
    if (!document.querySelector('#view .lestop')) return;
    const c = el(parent, 'button', 'chip', t('Wat doen de knoppen?')) as HTMLButtonElement;
    c.type = 'button';
    c.onclick = () => { toggle(false, false); startTour(); };
  }

  /** Uitleg met beeld: de tekening uit de les die bij het antwoord past, met de weg naar het proefje. Is er geen tekening, dan blijft het bij de tekst. */
  function picture(turn: Turn, box: HTMLElement) {
    const les = (slug: string) => libraryBase(C).find((i) => i.href === '#' + slug && i.soort === 'kijken');
    const b = leesBeeld(turn.beeld, (slug) => !!les(slug)), item = b && les(b.slug);
    if (!b || !item) return;
    const spot = el(box, 'div', 'buddy-beeld');
    void loadLessonArt().then((a) => {
      /* Het antwoord van de server kiest alleen welke les het is; wat er op het scherm komt, is de inhoud van die les zelf. */
      const art = a.lessonArt(item.slug, b.kaart);
      if (!art || !spot.isConnected) { spot.remove(); return; }
      spot.innerHTML = art;
      const link = el(el(spot, 'p', '', t('Uit de les ')), 'a', '', item.title) as HTMLAnchorElement, go = el(spot, 'a', 'btn') as HTMLAnchorElement;
      link.href = item.href;
      go.innerHTML = icon('play') + t('Open het proefje');
      go.href = lessonHref(item.slug, 'probeer');
      toEnd();
    }).catch(() => spot.remove());
  }

  /** Lesadvies: elke les die Sam noemt wordt een tegel, met Sams reden erbij. Een adres dat niet bestaat blijft gewone tekst. */
  function adviceHtml(text: string): string {
    const items = libraryBase(C), find = (adres: string) => items.find((i) => i.href === '#' + adres);
    let html = '', open = false;
    for (const x of lesRegels(text, (a) => !!find(a))) {
      const row = 'les' in x;
      if (row !== open) { html += row ? '<ol class="lesson-rows">' : '</ol>'; open = row; }
      html += 'les' in x ? tile(find(x.les)!, x.reden) : answerHtml(x.tekst);
    }
    return html + (open ? '</ol>' : '');
  }

  function draw() {
    log.replaceChildren();
    const doel = state.taak?.doel;
    mode.hidden = !doel;
    mode.querySelector('span')!.innerHTML = doel === 'advies' ? icon('route') + t('Sam zoekt lessen uit') : icon('quiz') + t('Sam stelt je oefenvragen');
    input.placeholder = doel ? t('Typ je antwoord…') : t('Typ je vraag…');
    if (!buddyUrl) {
      form.hidden = true;
      const context = lastLesson;
      const tip=samTip(context?.hash ?? ''), box=el(log,'div','buddy-msg buddy-maatje sam-tip');
      el(box,'h3','',context ? t('Tip bij {les}').replace('{les}', () => context.title) : t('Tip om te beginnen'));
      el(box,'p','',tip.text);
      const list=el(box,'ul','');
      const links: readonly [string, string][] = context
        ? [[context.hash, t('Terug naar je les')], ...tip.links.filter(([href]) => href !== context.hash)]
        : tip.links;
      for(const [href,label] of links) {
        const link=el(el(list,'li',''),'a','',label) as HTMLAnchorElement;
        link.href=href;
      }
      tourChip(el(box, 'div', 'buddy-chips'));
      return;
    }
    if (!localStorageOk()) {
      const box = el(log, 'div', 'buddy-msg buddy-maatje');
      el(box, 'p', '', t('Ik ben Sam, de AI-assistent van Schakel. Stel je vraag over de lessen, de onderdelen of de site.'));
      el(box, 'p', '', t('Let op: je vraag gaat via internet naar een AI (Claude). Deel geen persoonsgegevens, zoals je naam of adres. We bewaren de vragen zonder naam, om de lessen beter te maken.'));
      const ok = el(box, 'button', 'btn primary', t('Begrepen')) as HTMLButtonElement;
      ok.type = 'button';
      ok.onclick = () => { try { localStorage.setItem(OK_KEY, '1'); } catch { /* dan vraagt hij het volgende keer weer */ } accepted = true; draw(); focusInput(); };
      tourChip(el(box, 'div', 'buddy-chips'));
      form.hidden = true;
      return;
    }
    form.hidden = false;
    const chipRow = (box: HTMLElement, items: { label: string; question: string }[]) => {
      const chips = el(box, 'div', 'buddy-chips');
      for (const s of items) {
        const c = el(chips, 'button', 'chip', s.label) as HTMLButtonElement;
        c.type = 'button';
        c.onclick = () => { void ask(s.question); };
      }
      return chips;
    };
    /* Oefenvragen: Sam stelt de vragen. In een les gaan ze over die les. */
    const practiceChip = (chips: HTMLElement, question: string, les = lessonHash()) => {
      const c = el(chips, 'button', 'chip', '') as HTMLButtonElement;
      c.type = 'button';
      c.innerHTML = icon('quiz') + t('Stel mij oefenvragen');
      c.onclick = () => { if (busy) return; state.taak = { doel: 'oefenen', ...(les ? { les } : {}) }; void ask(question); };
    };
    /* Lesadvies: Sam vraagt wat je wilt snappen en zet passende lessen op een rij. */
    const adviceChip = (chips: HTMLElement) => {
      const c = el(chips, 'button', 'chip', '') as HTMLButtonElement;
      c.type = 'button';
      c.innerHTML = icon('route') + t('Zoek lessen voor mij');
      c.onclick = () => { if (busy) return; state.taak = { doel: 'advies' }; void ask(t('Help me kiezen welke lessen bij mij passen.')); };
    };
    if (!state.beurten.length && !offer) {
      const box = el(log, 'div', 'buddy-msg buddy-maatje');
      el(box, 'p', '', t('Waar kan ik je mee helpen?'));
      const chips = chipRow(box, [t('Hoe blijft een satelliet in de lucht?'), t('Waarom verzint een chatbot soms iets?'), t('Hoe vindt een bericht zijn weg op internet?'), t('Mijn lampje gaat niet aan')].map((s) => ({ label: s, question: s })));
      practiceChip(chips, t('Stel me oefenvragen.'));
      adviceChip(chips);
    }
    for (const turn of state.beurten) {
      const box = el(log, 'div', 'buddy-msg buddy-' + turn.rol);
      if (turn.rol === 'kind') box.textContent = turn.tekst;
      else { const body = el(box, 'div', ''); body.innerHTML = turn.doel === 'advies' ? adviceHtml(turn.tekst) : answerHtml(turn.tekst); if (body.querySelector('.lesson-row')) box.classList.add('buddy-lessen'); picture(turn, box); verdict(turn, box); }
    }
    /* Onder het laatste antwoord: doorvragen met één tik. */
    if (state.beurten.length && !offer && !busy && state.beurten[state.beurten.length - 1].rol === 'maatje') {
      const box = log.lastElementChild as HTMLElement, one = (s: string) => ({ label: s, question: s });
      if (doel === 'advies') { if (box.classList.contains('buddy-lessen')) chipRow(box, [one(t('Zoek kortere lessen')), one(t('Zoek makkelijkere lessen')), one(t('Zoek iets anders'))]); }
      else if (doel) chipRow(box, [one(t('Geef een hint')), one(t('Vertel het antwoord')), one(t('Een andere vraag'))]);
      else practiceChip(chipRow(box, [one(t('Leg het makkelijker uit')), one(t('Geef een voorbeeld')), one(t('Laat er een plaatje bij zien'))]), t('Stel me oefenvragen over wat je net uitlegde.'));
    }
    /* Geopend in een les: Sam stelt eerst voor die les (of de stap waar je bent) uit te leggen. Ook na een eerder gesprek. */
    if (offer && !busy) {
      const o = lessonOffer(offer), box = el(log, 'div', 'buddy-msg buddy-maatje buddy-offer');
      el(box, 'p', '', o.intro);
      practiceChip(chipRow(box, o.chips), t('Stel me oefenvragen over de les "{les}".').replace('{les}', () => offer!.title));
      tourChip(box.querySelector<HTMLElement>('.buddy-chips') ?? box);
      if (!state.beurten.length) el(box, 'p', 'buddy-or', t('Of vraag iets anders:'));
    }
    if (busy) el(log, 'div', 'buddy-msg buddy-maatje buddy-busy', t('Even denken…'));
    toEnd();
  }

  /* Een gesprek staat onderaan, een nieuw scherm met voorstellen begint bovenaan. Past het laatste antwoord niet in beeld, dan zie je het begin. */
  function toEnd() {
    const last = log.lastElementChild as HTMLElement | null;
    if (!state.beurten.length || !last) { log.scrollTop = 0; return; }
    log.scrollTop = last.offsetHeight > log.clientHeight ? log.scrollTop + last.getBoundingClientRect().top - log.getBoundingClientRect().top - 8 : log.scrollHeight;
  }

  /* De les waarover Sam uitleg aanbiedt. Hij geldt tot je een vraag stelt of het venster sluit. */
  let offer: LessonSpot | undefined;
  let accepted = false;
  const localStorageOk = () => { if (accepted) return true; try { accepted = localStorage.getItem(OK_KEY) === '1'; } catch { /* nog niet */ } return accepted; };

  function say(text: string) {
    const box = el(log, 'div', 'buddy-msg buddy-maatje buddy-error', text);
    box.setAttribute('role', 'status');
    log.scrollTop = log.scrollHeight;
  }

  async function ask(question: string) {
    question = question.trim();
    if (!buddyUrl || !question || busy || !localStorageOk()) return;
    if (!navigator.onLine) { say(t('Sam werkt alleen met internet. De lessen zelf werken ook zonder.')); return; }
    const sessieNu = state.sessie, taak = state.taak, started = taak && !state.beurten.some((b) => b.rol === 'maatje' && b.doel === taak.doel);
    state.beurten.push({ rol: 'kind', tekst: question });
    offer = undefined;
    busy = true;
    send.disabled = true;
    input.value = '';
    save();
    draw();
    try {
      const context = pageContext(), les = taak ? taak.les : lessonHash(), niveau = levelFor(readLessonAddress(les ?? '').base);
      const asked = state.beurten.filter((b) => b.rol === 'kind').slice(taak?.doel === 'advies' ? -5 : -2).map((b) => b.tekst).join(' ');
      /* De passende lessen zoekt de site zelf uit. Lukt dat niet, dan antwoordt Sam zonder. */
      const kennis = await Promise.all([import('./sam-lessen.ts'), loadBouwLessen()]).then(([m]) => m.lesKennis(C, asked, les, niveau, taak?.doel === 'advies' ? 25 : 12)).catch(() => ({ lessen: [], lestekst: '', lesadres: '' }));
      const res = await fetch(buddyUrl + '/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taal: lang, sessie: sessieNu, ...context, ...kennis, doel: taak?.doel ?? 'vraag', niveau, beurten: forServer(state.beurten) }),
      });
      const data = await res.json().catch(() => ({})) as { id?: string; antwoord?: string; beeld?: string; fout?: string };
      if (!res.ok || !data.antwoord) throw Error(data.fout ?? 'fout');
      /* Intussen een nieuw gesprek begonnen: dit antwoord hoort daar niet bij. */
      if (state.sessie !== sessieNu) return;
      state.beurten.push({ rol: 'maatje', tekst: data.antwoord, id: data.id, ...(taak ? { doel: taak.doel } : {}), ...(data.beeld ? { beeld: data.beeld } : {}) });
      save();
      busy = false;
      draw();
    } catch (error) {
      if (state.sessie !== sessieNu) return;
      if (started) delete state.taak;
      /* De vraag gaat terug in het invulvak, zodat je hem opnieuw kunt sturen. */
      const last = state.beurten.pop();
      if (last) input.value = last.tekst;
      save();
      busy = false;
      draw();
      const code = error instanceof Error ? error.message : '';
      say(ERRORS()[code] ?? t('Sam kon nu geen antwoord geven. Controleer je internet en probeer het opnieuw.'));
    } finally {
      if (state.sessie === sessieNu) { busy = false; send.disabled = false; }
    }
  }

  let trigger: HTMLElement | null = null;
  function toggle(to: boolean, returnFocus = true) {
    panel.hidden = !to;
    open.hidden = to;
    open.setAttribute('aria-expanded', String(to));
    if (to) {
      offer = state.taak ? undefined : lessonSpot();
      draw();
      fit();
      if (panel.classList.contains('buddy-page')) return;
      const target = !buddyUrl ? q('h2') : form.hidden ? panel.querySelector<HTMLElement>('.buddy-log .btn') : textFocusTarget(input, q('h2'));
      target?.focus({preventScroll:true});
    } else if (returnFocus) {
      const current = trigger?.isConnected ? trigger : document.querySelector<HTMLElement>('[data-lesson-help]');
      current?.focus({preventScroll:true});
    }
  }
  /* Op #chat staat hetzelfde venster in de pagina. Ga je weg, dan gaat het weer dicht en terug naar zijn vaste plek. */
  openPage = (home) => {
    trigger = null;
    panel.classList.add('buddy-page');
    panel.setAttribute('role', 'region');
    home.append(panel);
    toggle(true);
  };
  function leavePage() {
    panel.classList.remove('buddy-page');
    panel.setAttribute('role', 'dialog');
    document.body.append(panel);
    toggle(false, false);
  }
  document.addEventListener('click',e=>{
    const button=(e.target as Element).closest<HTMLElement>('[data-lesson-help]');
    if (button) { trigger=button; toggle(true); }
  });
  window.addEventListener('hashchange',()=> { if (location.hash === '#chat') return; if (panel.classList.contains('buddy-page')) leavePage(); else if (!panel.hidden) toggle(false, false); });
  q('.buddy-close').onclick = () => toggle(false);
  q('.buddy-new').onclick = () => { state = { sessie: newSession(), beurten: [] }; busy = false; send.disabled = false; offer = lessonSpot(); save(); draw(); focusInput(); };
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.classList.contains('buddy-page')) toggle(false); });
  form.onsubmit = (e) => { e.preventDefault(); void ask(input.value); };
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void ask(input.value); } });
  /* Een link in een antwoord opent de pagina; op een smal scherm gaat het venster dan dicht. */
  log.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (a && !panel.classList.contains('buddy-page') && (!buddyUrl || window.matchMedia('(max-width: 700px)').matches)) toggle(false);
  });
}
