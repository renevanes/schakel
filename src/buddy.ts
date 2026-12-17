import { focusTextField, textFocusTarget } from './text-focus';
/** Sam biedt ingebouwde lestips. De AI-chat verschijnt pas met een ingestelde chatserver. */
import config from './buddy-config.json';
import { answerHtml, forServer, lessonOffer, newSession, pageSummary, type LessonSpot, type Turn } from './buddy-core';
import { lang, t } from './i18n';
import { samPortrait, samTip } from './sam';
import { moveSam } from './sam-position';
import { samLookRow } from './sam-kiezen';
import { icon } from './icons';
import { startTour } from './rondleiding';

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

/** Waar de vraag over gaat: de pagina waar je nu bent. Vanuit Meer is dat de laatst geopende les. */
function pageContext(): { pagina: string; paginatekst: string } {
  const hash = location.hash || '#start';
  if (lastLesson && /^#meer/.test(hash)) return { pagina: lastLesson.hash.slice(1), paginatekst: lastLesson.summary };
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
  if (lastLesson && /^#meer/.test(location.hash)) return { title: lastLesson.title, earlier: true };
  return undefined;
}

interface Saved { sessie: string; beurten: Turn[] }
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
    '<header><div class="sam-buddy-name"><button type="button" class="sam-kies" aria-expanded="false" aria-controls="sam-kies-rij">'+samPortrait()+'</button><div><h2 id="sam-buddy-title" tabindex="-1">Sam</h2><small></small></div></div><button type="button" class="buddy-new"></button><button type="button" class="buddy-close"></button></header>' +
    '<div class="sam-kies-rij" id="sam-kies-rij" hidden>'+samLookRow()+'</div>' +
    '<div class="buddy-log" aria-live="polite"></div>' +
    '<form class="buddy-form"><textarea rows="2" maxlength="1000" required></textarea><button class="btn primary" type="submit"></button></form>' +
    '<p class="buddy-note"></p>';
  const q = <E extends HTMLElement>(s: string) => panel.querySelector<E>(s)!;
  q('.sam-buddy-name small').textContent = buddyUrl ? t('AI-assistent') : t('Leshulp');
  q('.buddy-new').innerHTML = icon('plus') + t('Nieuw gesprek');
  q('.buddy-new').hidden = !buddyUrl;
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
    panel.style.setProperty('--buddy-h', Math.round(vv.height) + 'px');
    panel.style.setProperty('--buddy-top', Math.round(vv.offsetTop) + 'px');
    log.scrollTop = log.scrollHeight;
  }
  vv?.addEventListener('resize', fit);
  vv?.addEventListener('scroll', fit);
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
    if (!turn.id) return;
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

  function draw() {
    log.replaceChildren();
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
    };
    if (!state.beurten.length && !offer) {
      const box = el(log, 'div', 'buddy-msg buddy-maatje');
      el(box, 'p', '', t('Waar kan ik je mee helpen?'));
      chipRow(box, [t('Mijn lampje gaat niet aan'), t('Wat is een stroomrem?'), t('Welke spullen heb ik nodig?'), t('Hoe werkt een poortwachter?')].map((s) => ({ label: s, question: s })));
    }
    for (const turn of state.beurten) {
      const box = el(log, 'div', 'buddy-msg buddy-' + turn.rol);
      if (turn.rol === 'kind') box.textContent = turn.tekst;
      else { const body = el(box, 'div', ''); body.innerHTML = answerHtml(turn.tekst); verdict(turn, box); }
    }
    /* Geopend in een les: Sam stelt eerst voor die les (of de stap waar je bent) uit te leggen. Ook na een eerder gesprek. */
    if (offer && !busy) {
      const o = lessonOffer(offer), box = el(log, 'div', 'buddy-msg buddy-maatje buddy-offer');
      el(box, 'p', '', o.intro);
      chipRow(box, o.chips);
      tourChip(box.querySelector<HTMLElement>('.buddy-chips') ?? box);
      if (!state.beurten.length) el(box, 'p', 'buddy-or', t('Of vraag iets anders:'));
    }
    if (busy) el(log, 'div', 'buddy-msg buddy-maatje buddy-busy', t('Even denken…'));
    log.scrollTop = log.scrollHeight;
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
    state.beurten.push({ rol: 'kind', tekst: question });
    offer = undefined;
    busy = true;
    send.disabled = true;
    input.value = '';
    save();
    draw();
    try {
      const res = await fetch(buddyUrl + '/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taal: lang, sessie: state.sessie, ...pageContext(), beurten: forServer(state.beurten) }),
      });
      const data = await res.json().catch(() => ({})) as { id?: string; antwoord?: string; fout?: string };
      if (!res.ok || !data.antwoord) throw Error(data.fout ?? 'fout');
      state.beurten.push({ rol: 'maatje', tekst: data.antwoord, id: data.id });
      save();
      busy = false;
      draw();
    } catch (error) {
      /* De vraag gaat terug in het invulvak, zodat je hem opnieuw kunt sturen. */
      const last = state.beurten.pop();
      if (last) input.value = last.tekst;
      save();
      busy = false;
      draw();
      const code = error instanceof Error ? error.message : '';
      say(ERRORS()[code] ?? t('Sam kon nu geen antwoord geven. Controleer je internet en probeer het opnieuw.'));
    } finally {
      busy = false;
      send.disabled = false;
    }
  }

  let trigger: HTMLElement | null = null;
  function toggle(to: boolean, returnFocus = true) {
    panel.hidden = !to;
    open.hidden = to;
    open.setAttribute('aria-expanded', String(to));
    if (to) {
      offer = lessonSpot();
      draw();
      fit();
      const target = !buddyUrl ? q('h2') : form.hidden ? panel.querySelector<HTMLElement>('.buddy-log .btn') : textFocusTarget(input, q('h2'));
      target?.focus({preventScroll:true});
    } else if (returnFocus) {
      const current = trigger?.isConnected ? trigger : document.querySelector<HTMLElement>('[data-lesson-help]');
      current?.focus({preventScroll:true});
    }
  }
  document.addEventListener('click',e=>{
    const button=(e.target as Element).closest<HTMLElement>('[data-lesson-help]');
    if (button) { trigger=button; toggle(true); }
  });
  window.addEventListener('hashchange',()=> { if (!panel.hidden) toggle(false, false); });
  q('.buddy-close').onclick = () => toggle(false);
  q('.buddy-new').onclick = () => { state = { sessie: newSession(), beurten: [] }; save(); draw(); focusInput(); };
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });
  form.onsubmit = (e) => { e.preventDefault(); void ask(input.value); };
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void ask(input.value); } });
  /* Een link in een antwoord opent de pagina; op een smal scherm gaat het venster dan dicht. */
  log.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (a && (!buddyUrl || window.matchMedia('(max-width: 700px)').matches)) toggle(false);
  });
}
