import { reducedMotion } from './display-settings';
import { selectTextField } from './text-focus';
import { canResetLocalProgress, progressReset } from './progress-reset';
import { goalsSection } from './bouwopdrachten-view';
import { machineTeaser, prepareMachineTeaser } from './course';
import { conceptImage, enableConceptZoom } from './concepts';
import { projects } from './project-routes';
import { pathArt } from './path-art';
import { BoardPlan } from './board-plan';
import { scoped } from './profiles';
import { rewardPanel } from './rewards';
import { dailyGoal, reviewCard } from './practice';
/** De schermen rond de lessen: start, leerpad, voortgang, bestellen, meer en over. */
import { thumb } from './art';
import { badgeLegend, lessonThumb, metaBadges, screenBadges } from './visuals';
import { buildThumb, codeThumb, kijkThumb } from './item-art';
import { icon as btnIcon } from './icons';
import { REKEN_CHAPTER_ID } from './content/kijk-index.gen';
import { cpu8Sim } from './cpu8';
import { city, cityLegend, district, districtSvg } from './stad';
import { pathStamps, STAMP_ICONS, STAMP_NAMES } from './stempels';
import { allItems, decodeShowcase, encodeShowcase, photo, setPhoto, showcase, shrink, stampRow, type Showcase } from './werkplaats';
import { linkTo, sharePanel, wireShare } from './share';
import { scoped as scopedKey } from './profiles';
import { solvedToday } from './puzzle';
import { puzzleBlock } from './denkpuzzel-blok';
import { monthCard } from './samen';
import { chapterKits, kits, mergedKit } from './kits';
import { dateText, shops } from './content/catalogus';
import { PAD_PROGRAMMA } from './content/pad-programma';
import { applyExtra, priceChanges, readShareCode, seenKey, shareCode, shippingCost, cartLink, choicesOf, filterPlan, groupPlan, orderList, partKind, planOrder, quickOrder, type Kind, type OrderFilter, type PlanLine, type ShopMode } from './order';
import { setLevel, lessonGuide, $, C, LOG, VERSION, doneCount, euro, exportCode, icon, importCode, uiIcon, install, nextLesson, save, store, view, type Store } from './shared';
import { lang, setLang, t } from './i18n';
import { startQuestions, wireQuestions } from './start-questions';
import { recentQuestion } from './lesson-links';
import { questionArt, signalLamp } from './start-art';
import { START_QUESTIONS } from './content/startvragen';
import { questionByKey, questionSeries, seriesProgress } from './question-series';
import { routeSection } from './route-page';
import { enterRoute } from './paths';
import { LEVELS, levelName, levelOf } from './levels';
import { lookedOpen } from './lesson-progress';
import { KIJK, PATHS, type PathDef, STATUS_ORDER, isExtra, kijkEstimate, kijkLesson, codeSet, currentPath, lessonStatus, pathItems, pathOf, pathProgress, statusName, type LessonStatus, type PathItem, type PathProgress } from './paths';
import { highlightMotion, motionMark, motionSnapshot } from './learning-motion';
import { accountsOn } from './schakel-account';
import { reactionsTile } from './reacties';
import { countMe, setCountMe, statsOn } from './statistiek';
import { weekLine } from './admin-bezoek';

const chapterLessons = (id: number) => C.lessons.filter((l) => l.chapter === id);
const copy = (text: string, msg: HTMLElement, box: HTMLTextAreaElement, ok: string): void => {
  const fallback = () => { box.hidden = false; box.value = text; selectTextField(box); msg.textContent = t('Kopiëren lukte niet. Selecteer de tekst hieronder en kopieer hem zelf.'); };
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { msg.textContent = ok; }).catch(fallback); else fallback();
};

/* ================= Start ================= */
/** Wat je hierna doet staat als gewone tekst boven de knop; de knop zelf zegt alleen Begin of Ga verder (Rene, 13 dec 2026: geen lange zinnen in knoppen). */
export const nextUp = (title: string, extra = '', thumb = ''): string => '<p class="next-up">' + thumb + '<span><small>' + t('Volgende les') + '</small><b>' + title + '</b>' + extra + '</span></p>';
export const goOn = (href: string, label: string): string => '<a class="btn primary" href="' + href + '">' + btnIcon('play') + label + '</a>';

export function renderHome(): void {
  const lamp = C.lessons.find(l => l.slug === 'de-seinlamp')!;
  const busy = Object.keys(store.started ?? {}).length > 0 || doneCount() > 0;
  const now = currentPath(C, store), next = pathProgress(C, store, now).next ?? pathItems(C, now)[0];
  const last = recentQuestion();
  const question = last && store.started?.[last.base] ? questionByKey(last.question) : undefined;
  const resumeAt = question ? questionSeries(C, question).href : next.href;
  const resume = busy ? '<a href="' + resumeAt + '">' + btnIcon('play') + t('Ga verder') + '</a>' : '';
  view.innerHTML =
    `<section class="hero2">
      <div class="hero2-text">
        <h1>${t('Snap hoe techniek werkt')}</h1>
        <p class="hero2-lead">${t('Ontdek hoe een robot zijn weg vindt, een chatbot schrijft of een liedje uit je telefoon klinkt.')}</p>
      </div>
      <div class="row hero2-cta">
        <a class="btn primary" href="#vragen">${btnIcon('grid')}${t('Alle vragen')} (${START_QUESTIONS.length})</a>
        <button type="button" class="btn" data-scroll="paden">${btnIcon('map')}${t('Alle paden')}</button>
        ${resume}
      </div>
      ${startQuestions(C)}
      <ul class="facts">${[t('Gratis'), t('Zonder account'), t('Ook offline')].map((x) => '<li>' + btnIcon('check') + x + '</li>').join('')}</ul>
    </section>` +
    '<section class="stack" id="paden" tabindex="-1"><h2 class="sec-title">' + t('Kies je pad') + '</h2><p class="sec-lead">' + t('Volg één onderwerp vanaf het begin. Elke les bouwt voort op wat je al weet.') + '</p>' +
      pathGroups('h3', 'start') + '</section>' +
    routeSection('h2', 'start') +
    '<section class="stack how2"><h2 class="sec-title">' + t('Zo werkt het') + '</h2><div class="how2-demo"><ol class="how2-steps">' +
      ([['question', t('Kies je startpunt'), t('Begin met één vraag of volg een heel pad. Bij elke les zie je hoeveel tijd je nodig hebt.')],
        ['screen', t('Probeer het op je scherm'), t('Verander iets en kijk wat er gebeurt. Vraag gerust om uitleg in gewone woorden of met vakwoorden.')],
        ['wrench', t('Bouw het echt'), t('Zin om zelf te bouwen? Bij de bouwlessen vind je de onderdelen en een tekening voor elke stap.')]] as [string, string, string][]).map(([ic, h, p], i) =>
        '<li><span class="how2-n">' + (i + 1) + '</span>' + btnIcon(ic) + '<b>' + h + '</b><span>' + p + '</span></li>').join('') + '</ol>' +
    `<figure class="landing-bench">
        <div class="signal-top"><a href="#les-${lamp.id}">${lamp.title}${btnIcon('next')}</a>
          <button type="button" id="lamp-view" aria-controls="lamp-preview">${btnIcon('grid')}${t('Bouwtekening')}</button></div>
        <div id="lamp-preview"><label class="signal-label" for="lamp-switch" aria-hidden="true">${signalLamp()}</label><div id="lamp-plan" hidden></div></div>
        <figcaption><button type="button" class="btn" id="lamp-switch" aria-pressed="false">${btnIcon('power')}${t('Druk op de knop')}</button>
          <span id="lamp-result" aria-live="polite"></span></figcaption>
      </figure></div></section>` +
    monthCard('start') +
    '<section class="grid2">' +
      '<div class="card stack"><h2>' + btnIcon('user') + t('Voor ouders en leraren') + '</h2><ul class="plain ticks"><li>' + t('Je kind kan als gast beginnen. Voortgang blijft op dit toestel.') + '</li><li>' + t('Met een groep volg je samen de voortgang, zonder accounts.') + '</li><li>' + t('Per kerndoel digitale geletterdheid zie je welk pad erbij past.') + '</li></ul>' +
        '<div class="row"><a class="btn" href="#groep">' + btnIcon('user') + t('Start een groep') + '</a><a class="btn" href="#lesdoelen">' + btnIcon('check') + t('Lesdoelen') + '</a><a class="btn" href="#over">' + btnIcon('info') + t('Over Schakel') + '</a></div></div>' +
      '<div class="card stack"><h2>' + btnIcon('cart') + t('Wat heb je nodig?') + '</h2><p>' + t('Je kunt meteen beginnen op je scherm. Bij Bestellen zie je per bouwles wat je nodig hebt en wat het kost.') + '</p><p class="note">' + t('Gebruik alleen batterijen of een USB-voeding van 5 volt. Nooit het stopcontact. Ben je jonger dan 12? Bouw dan samen met een volwassene.') + '</p>' +
        '<div class="row"><a class="btn" href="#bestellen">' + btnIcon('cart') + t('Bekijk de spullen') + '</a></div></div></section>';
  enableConceptZoom(view);
  wireQuestions(view);
  for (const button of view.querySelectorAll<HTMLElement>('[data-scroll]')) {
    button.onclick = () => {
      const section = $('#' + button.dataset.scroll);
      section.focus({ preventScroll: true });
      section.scrollIntoView({ behavior: reducedMotion() ? 'instant' : 'smooth', block: 'start' });
    };
  }
  const planEl = $('#lamp-plan'), preview = $('#lamp-preview'), toggle = $('#lamp-switch'), switchView = $('#lamp-view');
  let plan: BoardPlan | undefined;
  function show(pressed: boolean) {
    const st = { S: pressed }, leds = lamp.logic(st, {}, {});
    plan?.apply(st, leds);
    toggle.setAttribute('aria-pressed', String(pressed));
    preview.classList.toggle('is-lit', !!leds.D1);
    $('#lamp-result').textContent = leds.D1 ? t('1 · Lampje aan') : t('0 · Lampje uit');
  }
  switchView.onclick = () => {
    planEl.hidden = !planEl.hidden;
    $('.signal-label', preview).hidden = !planEl.hidden;
    if (!planEl.hidden) {
      plan ??= new BoardPlan(planEl, { ...lamp, rows: 11 });
      plan.showAll();
      show(toggle.getAttribute('aria-pressed') === 'true');
    }
    switchView.innerHTML = planEl.hidden ? btnIcon('grid') + t('Bouwtekening') : btnIcon('bulb') + t('Seinlamp');
  };
  toggle.onclick = () => show(toggle.getAttribute('aria-pressed') !== 'true');
  show(false);
}

/** Een vaste plek voor wie alle vragen naast elkaar wil zien. */
export function renderQuestions(): void {
  view.innerHTML = `<section class="stack">
    <a class="back" href="#start">${t('← Start')}</a>
    <h1>${t('Alle vragen')}</h1>
    <p class="lead">${t('Kies een vraag om alle lessen erbij te zien. Je kunt zelf kiezen met welke les je begint.')}</p>
    ${startQuestions(C, true)}
    <div class="row"><a class="btn" href="#leren">${btnIcon('map')}${t('Alle paden')}</a></div>
  </section>`;
}

/** Alle lessen zijn meteen zichtbaar en afzonderlijk te openen. */
export function renderQuestion(key: string): void {
  const question = questionByKey(key);
  if (!question) { location.replace('#vragen'); return; }
  const series = questionSeries(C, question);
  const { items, path, min, max } = series, { done, next } = seriesProgress(series, store);
  const label = done + t(' van ') + items.length + t(' lessen klaar');
  const language = lang === 'en' ? 1 : 0;
  const rows = items.map((item, index) => {
    const current = item === next, complete = store.done[item.slug];
    return `<li><a href="${item.href}" class="lesson-row has-thumb${complete ? ' done' : ''}${current ? ' is-next' : ''}">
      ${itemThumb(item.path, item)}
      <span class="n">${index + 1}</span>
      <span class="lr-t"><b>${item.title}</b><small>${item.goal}</small>
        <span class="series-time">${btnIcon('clock')}${item.min}–${item.max}${t(' min')}</span>${statusChip(item.slug)}
      </span>${btnIcon('next', 'ic series-arrow')}
    </a></li>`;
  }).join('');
  view.innerHTML = `<div class="series-page pad-${path.key}">
    <a class="back" href="#vragen">${btnIcon('back')}${t('Alle vragen')}</a>
    <div class="series-layout">
      <section class="series-intro stack">
        <span class="sq-picture sq-visible">${questionArt(question.art)}</span>
        <h1>${question.q[language]}</h1>
        <div class="series-summary">${ring(done / items.length, label, path.key)}
          <div><b>${label}</b><span class="series-time">${btnIcon('clock')}${min}–${max}${t(' min in totaal')}</span></div>
        </div>
        ${next && (done || store.started?.[next.slug]) ? goOn(next.href, t('Ga verder')) : ''}
      </section>
      <section class="stack series-list">
        <h2>${t('Lesoverzicht')}</h2>
        <p class="note">${t('Begin bij de eerste les of kies er zelf een.')}</p>
        <ol class="lesson-rows">${rows}</ol>
        <a class="series-path" href="#pad-${path.key}">${btnIcon('map')}<span>${t('Hele leerpad')} · ${path.title}</span>${btnIcon('next')}</a>
      </section>
    </div>
  </div>`;
}

/** De twee hoofdroutes (keuze Rene, 13 dec 2026): Computer bouwen en het AI-pad staan groot bovenaan, de andere paden eronder. */
export const MAIN_ROUTES: string[] = ['computer', 'ai'];
function pathGroups(h: 'h2' | 'h3', page: 'start' | 'leren'): string {
  return '<ul class="path-cards main-routes">' + PATHS.filter((p) => MAIN_ROUTES.includes(p.key)).map((p) => pathCard(p, page)).join('') + '</ul>' +
    '<' + h + ' class="more-title">' + t('Meer paden') + '</' + h + '>' +
    '<ul class="path-cards more-paths">' + PATHS.filter((p) => !MAIN_ROUTES.includes(p.key)).map((p) => pathCard(p, page)).join('') + '</ul>';
}

/** Op Start zie je de inhoud van het pad. Bij Lessen zie je ook je eigen voortgang. */
export function pathCard(p: PathDef, page: 'start' | 'leren'): string {
  const pr = pathProgress(C, store, p), started = page === 'leren' && pr.done + pr.started > 0;
  return '<li><a href="#pad-' + p.key + '" class="path-card pad-' + p.key + '"><span class="path-card-art">' + pathArt(p.key) + (MAIN_ROUTES.includes(p.key) ? '<span class="pill tip">' + t('Hoofdroute') + '</span>' : '') + '</span>' +
    '<span class="path-card-body"><b>' + p.title + '</b><small>' + p.sub + '</small>' +
    '<span class="path-card-meta">' + (started ? ring(pr.share, progressLine(pr), p.key) + '<span>' + progressLine(pr) + '</span>' : '<span>' + pr.total + t(' lessen') + ' · ' + (p.code ? t('met blokken en Python') : p.key === 'computer' ? t('met prikbord en lampjes') : t('met proefjes op het scherm')) + '</span>') + '</span></span>' +
    '<span class="path-card-go" aria-hidden="true">' + btnIcon('next') + '</span></a></li>';
}

/* ================= Lessen: de paden ================= */
/** Een ring die laat zien hoe ver je bent: het deel klaar is gevuld in de kleur van het pad. */
export function ring(share: number, label: string, key = 'computer'): string {
  const r = 21, len = 2 * Math.PI * r, fill = Math.max(0, Math.min(1, share)) * len;
  return '<svg class="ring pad-' + key + '" viewBox="0 0 52 52" role="img" aria-label="' + label + '"><circle cx="26" cy="26" r="' + r + '" class="ring-bg"/><circle cx="26" cy="26" r="' + r + '" class="ring-fg" stroke-dasharray="' + fill.toFixed(1) + ' ' + len.toFixed(1) + '" transform="rotate(-90 26 26)"/><text x="26" y="31" text-anchor="middle">' + Math.round(share * 100) + '%</text></svg>';
}
const STATUS_ICON: Record<LessonStatus, string> = { nieuw: '', bezig: 'play', bekeken: 'eye', klaar: 'check', gebouwd: 'wrench' };
/** Een klein label met de status van een les. Nieuw krijgt geen label, zodat de lijst rustig blijft. */
export function statusChip(slug: string): string {
  const s = lessonStatus(store, slug), at = store.at?.[slug];
  /* Bij een les waar je mee bezig bent: hoeveel stapjes je al hebt gedaan, met een balkje. */
  if (s === 'bezig' && at && at.of > 0) return '<span class="st st-bezig">' + btnIcon(STATUS_ICON[s]) + statusName(s) + ' · ' + at.n + t(' van ') + at.of + '<i class="st-bar" aria-hidden="true"><i style="width:' + Math.round(at.n / at.of * 100) + '%"></i></i></span>';
  if (s === 'bekeken') return '<span class="st st-bekeken">' + btnIcon(STATUS_ICON[s]) + statusName(s) + ' · ' + lookedOpen(store.looked?.[slug] ?? 1) + '</span>';
  return s === 'nieuw' ? '' : '<span class="st st-' + s + '">' + btnIcon(STATUS_ICON[s]) + statusName(s) + '</span>';
}
const progressLine = (p: PathProgress): string => p.done + t(' van ') + p.total + t(' lessen klaar') + (p.built ? ' · ' + p.built + ' ' + t('echt gebouwd') : '');

export function renderLearn(): void {
  const now = currentPath(C, store), np = pathProgress(C, store, now), next = np.next ?? { href: '#les-' + nextLesson().id, title: nextLesson().title };
  view.innerHTML =
    '<section class="stack"><h1>' + t('Lessen') + '</h1><p class="lead">' + t('Kies een pad. Elk pad is een rij lessen die op elkaar voortbouwen. Bij elke les zie je hoe ver je bent: bezig, klaar of echt gebouwd.') + '</p><a class="series-all" href="#vragen">' + btnIcon('question') + t('Alle vragen') + btnIcon('next') + '</a></section>' +
    '<a class="level-row" href="#niveau">' + btnIcon(LEVELS.find((x) => x.key === levelOf(store.level))!.icon) + '<span>' + t('Uitleg: ') + '<b>' + levelName(levelOf(store.level)) + '</b> · ' + t('wissel in elke les') + '</span><span class="level-change">' + t('Wijzig') + '</span></a>' +
    '<section class="card stack path-now pad-' + now.key + '"><p class="kicker">' + t('Je pad nu') + '</p><div class="path-head">' + ring(np.share, progressLine(np), now.key) + '<span><b>' + now.title + '</b><small>' + progressLine(np) + '</small></span></div>' +
    nextUp(next.title) + '<div class="row">' + goOn(next.href, np.done || np.started ? t('Ga verder') : t('Begin')) + '<a class="btn" href="#pad-' + now.key + '">' + btnIcon('list') + t('Alle lessen') + '</a></div></section>' +
    reviewCard() + routeSection('h2', 'leren') + '<section class="stack"><h2>' + t('Alle paden') + '</h2>' + pathGroups('h3', 'leren') + '</section>' +
    monthCard('leren') +
    '<section class="stack"><h2>' + t('Oefenen en proberen') + '</h2><ul class="tiles">' +
    '<li><a href="#herhalen">' + uiIcon('leren') + '<span><b>' + t('Herhalen') + '</b><small>' + t('Elke dag vijf vragen uit lessen die je deed') + ' · ' + dailyGoal() + '</small></span></a></li>' +
    '<li><a href="#puzzel">' + uiIcon('begrippen') + '<span><b>' + t('Puzzel van de dag') + '</b><small>' + (solvedToday() ? t('Vandaag opgelost. Morgen staat er een nieuwe klaar.') : t('Een korte denkpuzzel met poortwachters, elke dag een nieuwe')) + '</small></span></a></li>' +
    '<li><a href="#proefbord">' + uiIcon('bouwen') + '<span><b>' + t('Proefbord') + '</b><small>' + t('Bouw zelf een schakeling op je scherm, met opdrachten. Schakel rekent meteen na of het werkt.') + '</small></span></a></li>' +
    '<li><a href="#samen">' + uiIcon('profiel') + '<span><b>' + t('Samen maken') + '</b><small>' + t('Uitdagingen, een galerij en je eigen programma delen met een link of QR-code') + '</small></span></a></li></ul></section>' +
    rewardPanel();
}

/** Je stempels in een pad, met wat je nog moet doen voor de volgende. */
function stampLine(p: PathDef): string {
  const r = pathStamps(C, store, p);
  return '<small class="stamp-line"><a href="#voortgang">' + (STAMP_ICONS[r.stamps] ? btnIcon(STAMP_ICONS[r.stamps]) + ' ' : '') + t('Stempel: ') + STAMP_NAMES()[r.stamps] + '</a>' + (r.todo ? ' · ' + r.todo : '') +
    ' · <a href="#geleerd-' + p.key + '">' + t('Wat je geleerd hebt') + '</a></small>';
}

/**
 * Wat je geleerd hebt in een pad: per hoofdstuk wat je nu kunt. Een gewone pagina (keuze Rene, 12 dec 2026):
 * geen naamveld, geen officieel ogend papier en niets om te printen. Een oude bewaarde naam gaat weg.
 */
export function renderLearned(key: string): void {
  const p = pathOf(key);
  if (!p || !pathItems(C, p).length) { location.replace('#leren'); return; }
  try { localStorage.removeItem(scopedKey('schakel.diplomanaam')); } catch { /* niets bewaard */ }
  const pr = pathProgress(C, store, p), items = pathItems(C, p);
  const chapters = [...new Map(items.map((i) => [i.chapter.key, i.chapter])).values()].map((ch) => {
    const mine = items.filter((i) => i.chapter.key === ch.key);
    return { ch, total: mine.length, done: mine.filter((i) => store.done[i.slug]).length };
  });
  const row = (x: typeof chapters[number]): string => '<li class="' + (x.done === x.total ? 'on' : '') + '"><span class="learned-mark" aria-hidden="true">' + (x.done === x.total ? '✓' : '') + '</span><span><b>' + x.ch.title + '</b><small>' +
    (x.done === x.total ? x.ch.sub : x.done + t(' van ') + x.total + t(' lessen klaar')) + '</small></span></li>';
  view.innerHTML = '<a class="back" href="#pad-' + p.key + '">' + t('← ') + p.title + '</a>' +
    '<section class="stack"><h1>' + t('Wat je geleerd hebt') + '</h1><p class="lead">' + p.title + ': ' + pr.done + t(' van ') + pr.total + t(' lessen klaar') +
    (pr.built ? ', ' + pr.built + ' ' + t('echt gebouwd') : '') + '.</p></section>' +
    '<section class="card stack pad-' + p.key + '"><h2>' + t('Per hoofdstuk') + '</h2><ul class="learned">' + chapters.map(row).join('') + '</ul>' +
    '<p class="note">' + t('Een vinkje staat bij een hoofdstuk als je alle lessen ervan klaar hebt. Daaronder staat wat je dan kunt.') + '</p></section>' +
    '<div class="row"><a class="btn" href="#werkplaats">' + btnIcon('bouwen') + t('Mijn werkplaats') + '</a></div>';
}

/** Mijn werkplaats, of met een code erachter de werkplaats die iemand anders deelde. */
export function renderWorkshop(): void {
  const code = /^#werkplaats-(.+)$/.exec(location.hash)?.[1], items = allItems(C);
  const shared = code ? decodeShowcase(code, C) : null;
  if (code && !shared) { view.innerHTML = '<section class="stack"><h1>' + t('Mijn werkplaats') + '</h1><p>' + t('Deze link klopt niet. Vraag of iemand hem opnieuw stuurt.') + '</p></section>'; return; }
  const x: Showcase = shared ?? showcase(C, store), own = !shared;
  const inApp = !!(window as unknown as { SchakelApp?: unknown }).SchakelApp;
  const card = (slug: string): string => {
    const it = items.get(slug)!, L = C.lessons.find((l) => l.slug === slug);
    return '<li class="card shelf-item pad-' + it.path + '"><figure data-photo="' + slug + '">' + (L ? lessonThumb(L) : '<span class="lthumb" aria-hidden="true">' + icon('board') + '</span>') + '</figure>' +
      '<div class="stack"><a href="' + it.item.href + '"><b>' + it.item.title + '</b></a><small>' + it.item.chapter.title + '</small>' +
      (own ? (inApp ? '' : '<div class="row"><label class="btn small">' + btnIcon('plus') + '<span data-photo-label="' + slug + '">' + t('Foto') + '</span><input type="file" accept="image/*" capture="environment" data-photo-file="' + slug + '" hidden></label><button type="button" class="btn small" data-photo-off="' + slug + '" hidden>' + btnIcon('trash') + t('Weg') + '</button></div>') : '') + '</div></li>';
  };
  const boards = own ? (() => { try { const v = JSON.parse(localStorage.getItem(scopedKey('schakel.proefbord') + '.mijn') ?? '[]') as { name: string; at: string }[]; return Array.isArray(v) ? v : []; } catch { return []; } })() : [];
  view.innerHTML = '<section class="stack"><h1>' + (own ? t('Mijn werkplaats') : t('De werkplaats van een bouwer')) + '</h1><p class="lead">' +
    (own ? t('Wat je echt gebouwd hebt, met onderdelen op je tafel of op je eigen bordje. Zet er een foto bij; die blijft op dit toestel.') : t('Iemand deelde een werkplaats met je. Dit is wat deze bouwer echt gebouwd heeft.')) + '</p>' +
    '<p><b>' + x.built.length + ' ' + t('echt gebouwd') + '</b> · ' + x.done + t(' lessen klaar') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Stempels') + '</h2>' + stampRow(x.stamps, C) + '</section>' +
    '<section class="stack"><h2>' + t('Echt gebouwd') + '</h2>' + (x.built.length ? '<ul class="shelf">' + x.built.map(card).join('') + '</ul>' :
      '<p class="note">' + (own ? t('Nog niets. Bouw je een les echt na en werkt hij bij de test, dan komt hij hier te staan.') : t('Nog niets echt gebouwd.')) + '</p>') +
    (own && inApp && x.built.length ? '<p class="note">' + t('Een foto toevoegen kan in de browser, niet in de app.') + '</p>' : '') + '</section>' +
    (boards.length ? '<section class="card stack"><h2>' + t('Je eigen schakelingen') + '</h2><ul class="plain">' + boards.map((b) => '<li><b>' + b.name.replace(/[<&]/g, '') + '</b> <small>' + b.at + '</small></li>').join('') + '</ul><a class="btn" href="#proefbord">' + btnIcon('folder') + t('Open het proefbord') + '</a></section>' : '') +
    (own ? '<section class="card stack"><h2>' + t('Deel je werkplaats') + '</h2><p class="note">' + t('In de link zit alleen welke lessen je echt bouwde en je stempels. Je naam en je foto’s gaan niet mee.') + '</p><div class="row"><button type="button" class="btn" data-ws-share>' + btnIcon('share') + t('Maak een link') + '</button></div><div id="ws-share"></div></section>' :
      '<div class="row"><a class="btn primary" href="#start">' + btnIcon('play') + t('Begin zelf met Schakel') + '</a></div>');
  if (!own) return;
  const urls: string[] = [];
  const show = async (slug: string): Promise<void> => {
    const blob = await photo(scopedKey('foto.' + slug)), fig = view.querySelector<HTMLElement>('[data-photo="' + slug + '"]');
    if (!fig) return;
    const off = view.querySelector<HTMLElement>('[data-photo-off="' + slug + '"]'), label = view.querySelector<HTMLElement>('[data-photo-label="' + slug + '"]');
    if (off) off.hidden = !blob;
    if (label) label.textContent = blob ? t('Andere foto') : t('Foto');
    const old = fig.querySelector('img'); if (old) old.remove();
    if (blob) { const u = URL.createObjectURL(blob); urls.push(u); fig.insertAdjacentHTML('afterbegin', '<img alt="' + t('Foto van je gebouwde schakeling') + '" src="' + u + '">'); }
    fig.classList.toggle('has-photo', !!blob);
  };
  x.built.forEach((slug) => void show(slug));
  view.onchange = async (e) => {
    const input = (e.target as HTMLElement).closest<HTMLInputElement>('[data-photo-file]'), file = input?.files?.[0];
    if (!input || !file) return;
    try { await setPhoto(scopedKey('foto.' + input.dataset.photoFile), await shrink(file)); } catch { /* geen foto */ }
    await show(input.dataset.photoFile!);
  };
  view.onclick = async (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if (b.dataset.photoOff) { await setPhoto(scopedKey('foto.' + b.dataset.photoOff), null); await show(b.dataset.photoOff); }
    else if ('wsShare' in b.dataset) { const box = $('#ws-share'); box.innerHTML = sharePanel(linkTo('werkplaats-' + encodeShowcase(x)), t('Mijn werkplaats in Schakel')); wireShare(box); }
  };
}

/** Schakelstad: alle paden als wijken van één stad. */
export function renderCity(): void {
  const ds = city(C, store), done = ds.reduce((n, d) => n + d.done, 0), built = ds.reduce((n, d) => n + d.built, 0), total = ds.reduce((n, d) => n + d.total, 0);
  view.innerHTML = '<a class="back" href="#leren">' + t('← Lessen') + '</a>' +
    '<section class="stack"><h1>' + t('Schakelstad') + '</h1><p class="lead">' + t('Je voortgang als kaart. Elk pad is een wijk en elke les een gebouw. Rond je een les af, dan krijgt het gebouw kleur. Bouw je hem echt, met onderdelen op je tafel, dan brandt er een lamp op het dak.') + '</p>' +
    '<p><b>' + done + t(' van ') + total + t(' lessen klaar') + '</b>' + (built ? ' · ' + built + ' ' + t('echt gebouwd') : '') + '</p>' + cityLegend() + '</section>' +
    '<ul class="city">' + ds.map((d) => '<li class="card stack pad-' + d.key + '"><div class="city-head"><span><b>' + d.name + '</b><small>' + d.title + '</small>' + stampLine(pathOf(d.key)!) + '</span><span class="pill' + (d.done === d.total ? ' ok' : '') + '">' + d.done + t(' van ') + d.total + '</span></div>' +
      districtSvg(d) + '<a class="btn" href="#pad-' + d.key + '">' + btnIcon('list') + t('Naar het pad') + '</a></li>').join('') + '</ul>';
}

/** Eén pad: de hoofdstukken met hun lessen, of bij een pad dat nog komt wat je gaat leren en wat je nodig hebt. */
/** Wat je voor een programmeerpad koopt, met prijs en winkel, en een knop die alles op je bestellijst zet. */
function pathParts(parts: [string, number][], needs: string): string {
  const sum = parts.reduce((x, [id, n]) => x + (C.parts[id].price ?? 0) * n, 0);
  return '<section class="card stack"><h2>' + t('Wat heb je nodig?') + '</h2><p>' + needs + '</p><ul class="plain path-parts">' +
    parts.map(([id, n]) => { const part = C.parts[id]; return '<li><span><b>' + (n > 1 ? n + ' × ' : '') + part.name + '</b><small>' + part.what + '</small></span><span class="price">' + (part.price === null ? t('zie winkel') : euro(part.price * n)) + '<small>' + part.shop + '</small></span></li>'; }).join('') +
    '</ul><p><b>' + t('Samen ongeveer ') + euro(sum) + '</b> · ' + t('zonder verzendkosten. Op het scherm kun je alles gratis proberen.') + '</p><div class="row"><button type="button" class="btn" data-path-order>' + btnIcon('cart') + t('Zet op mijn bestellijst') + '</button></div></section>';
}
/** Bij Rekenen met lampjes: de Rekenspeelplaats. */
const speelTeaser = (): string => '<div class="card stack"><h3>' + t('Rekenspeelplaats') + '</h3><p>' + t('Zet twee getallen met lampjes en kies plus, min, keer of delen. Je ziet meteen het antwoord en hoe het tot stand komt.') + '</p><div class="row"><a class="btn" href="#reken-speelplaats">' + btnIcon('play') + t('Open de rekenspeelplaats') + '</a></div></div>';

/** Het plaatje van een les in een padoverzicht: bouwles, kijkles of programmeerles. */
export function itemThumb(p: PathDef, item: PathItem): string {
  if (item.lesson) return buildThumb(item.lesson);
  if (p.code) { const L = codeSet(p.key).lessons.find((x) => x.slug === item.slug); if (L) return codeThumb(L, icon(item.chapter.icon)); }
  return kijkThumb(item.slug, icon(item.chapter.icon));
}

/** Duur, niveau en soort les in een rij van het leerpad: bouwlessen uit de les zelf, kijklessen uit kijkEstimate. */
export function rowBadges(l: PathItem): string {
  if (l.lesson) return metaBadges(l.lesson);
  const k = kijkLesson(l.slug);
  return k ? screenBadges(...kijkEstimate(k)) : '';
}
/** Gemiddelde duur van een les in minuten, voor "ongeveer N uur" bovenaan het pad. */
export function itemMinutes(l: PathItem): number {
  const k = kijkLesson(l.slug), [min, max] = l.lesson ? l.lesson.estimate : k ? kijkEstimate(k) : [10, 10];
  return (min + max) / 2;
}
/**
 * Eén pad (keuze Rene, 14 dec 2026). #pad-<pad> is het overzicht: kop met leerdoel en Begin of Ga verder, knoppen naar Over dit pad en Alle spullen,
 * tabs Hoofdroute, Extra routes en Oefenen, en de hoofdstukken als route. Elk hoofdstuk van de hoofdroute eindigt met een mijlpaal (PAD_PROGRAMMA.reis).
 * #pad-<pad>/<hoofdstuk> is het scherm van één hoofdstuk met zijn vraag, mijlpaal, nieuwe spullen en lessen. #hoofdstuk-<id> doet hetzelfde voor Computer bouwen.
 */
export function renderPath(arg: string, selected?: number): void {
  const [key, sub0] = arg.split('/');
  /* Rekenen met lampjes was eerst een eigen pad; het is nu een extra route in Computer bouwen. */
  if (key === 'rekenen') { location.replace('#hoofdstuk-' + REKEN_CHAPTER_ID); return; }
  const p = pathOf(key);
  if (!p) { location.replace('#leren'); return; }
  enterRoute(undefined);
  const pr = pathProgress(C, store, p), back = '<a class="back" href="#leren">' + t('← Alle paden') + '</a>';
  if (!pr.total) {
    const after = p.after.map((slug) => C.lessons.find((l) => l.slug === slug)).filter((l): l is NonNullable<typeof l> => !!l);
    view.innerHTML = back + '<section class="stack path-hero pad-' + p.key + '">' + icon(p.icon) + '<h1>' + p.title + '</h1><span class="pill">' + t('Komt eraan') + '</span><p class="lead">' + p.learn + '</p></section>' +
      '<section class="card stack"><h2>' + t('Wat je gaat bouwen') + '</h2><p>' + t('Dit pad wordt nu gemaakt. De lessen komen er hoofdstuk voor hoofdstuk bij; onder Wat is er nieuw zie je wanneer.') + '</p><ol class="path planned">' +
      p.planned.map((x, i) => '<li class="later"><span class="n">' + (i + 1) + '</span><span><b>' + x + '</b><small>' + t('Komt eraan') + '</small></span></li>').join('') + '</ol></section>' +
      (PAD_PROGRAMMA[p.key] ? programmeCard(p) : '<section class="card stack"><h2>' + t('Wat heb je nodig?') + '</h2><p>' + p.needs + '</p></section>') +
      (after.length ? '<section class="card stack"><h2>' + t('Alvast beginnen') + '</h2><p>' + t('Deze lessen uit Computer bouwen helpen bij dit pad. Je kunt ze nu al doen.') + '</p><ol class="path">' +
        after.map((l) => '<li><a href="#les-' + l.id + '" class="' + (store.done[l.slug] ? 'done' : '') + '">' + buildThumb(l) + '<span class="n">' + (store.done[l.slug] ? '✓' : '→') + '</span><span><b>' + l.title + '</b><small>' + l.goal + '</small>' + statusChip(l.slug) + '</span></a></li>').join('') + '</ol></section>' : '');
    return;
  }
  const items = pathItems(C, p), next = pr.next ?? items[0];
  /* Het nummer van een les: Les x van y in de hoofdroute, of binnen zijn extra route. Hetzelfde als op het voorblad (lessonNumber). */
  const mainItems = items.filter((x) => !isExtra(p, x));
  const numOf = (slug: string): number => { const it = items.find((x) => x.slug === slug); if (!it) return 0; const list = isExtra(p, it) ? items.filter((x) => x.chapter.key === it.chapter.key) : mainItems; return list.indexOf(it) + 1; };
  const g = PAD_PROGRAMMA[p.key], wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
  /* De hoofdstukken: Hoofdroute, Extra routes en Oefenen. Een hoofdstuk met delen (zoals Hoe AI werkt) wordt een hoofdstuk per deel. */
  type Tab = { id: string; icon: string; title: string; sub: string; list: PathItem[]; soon?: string[]; group?: 'extra' | 'oefen' };
  const tabs: Tab[] = p.code ? [...new Map(items.map((i) => [i.chapter.key, i.chapter])).values()].map((ch) => ({ id: ch.key, icon: ch.icon, title: ch.title, sub: ch.sub, list: items.filter((i) => i.chapter.key === ch.key) }))
    : p.chapters.map((id) => C.chapters.find((c) => c.id === id)!).flatMap((ch): Tab[] => {
      const ls = items.filter((l) => l.chapter.key === String(ch.id)), group = p.extra?.includes(ch.id) ? 'extra' as const : undefined, sub = ch.sub.replace(/^Extra route: /i, '');
      const kijk = KIJK.find((k) => k.id === ch.id);
      if (!kijk?.parts) return [{ id: String(ch.id), icon: ch.icon, title: ch.title, sub, list: ls, soon: ch.soon, group }];
      const groups = kijk.parts.map(() => [] as PathItem[]);
      let cur = 0;
      ls.forEach((l) => { const f = kijk.parts!.findIndex((x) => x.first === l.slug); if (f >= 0) cur = f; groups[cur].push(l); });
      return kijk.parts.map((x, n) => ({ id: ch.id + '-' + (n + 1), icon: ch.icon, title: wd(x.title), sub: wd(x.sub), list: groups[n], group }));
    });
  if (p.key === 'computer') tabs.push({ id: 'opdrachten', icon: 'grid', title: t('Bouwopdrachten'), sub: t('Zonder stappenplan, op het proefbord'), list: [], group: 'oefen' });
  const main = tabs.filter((x) => !x.group), number = (tab: Tab) => main.indexOf(tab) + 1;
  const doneOf = (tab: Tab) => tab.list.filter((l) => store.done[l.slug]).length;
  const stopOf = (tab: Tab) => tab.group ? undefined : g?.reis?.find((r) => r.hoofdstuk === tab.id);
  const pKits = p.code ? [] : chapterKits(C, p.chapters), spend = p.parts ? p.parts.reduce((x, [id, n]) => x + (C.parts[id].price ?? 0) * n, 0) : pKits.filter((k) => !p.extra?.includes(k.chapter)).reduce((x, k) => x + k.cost, 0);
  const sub = selected !== undefined ? String(selected) : sub0, chosen = sub ? tabs.find((x) => x.id === sub) : undefined;
  /* Een les als rij: hetzelfde op de padpagina (uitgeklapt hoofdstuk) en op het scherm van een hoofdstuk. */
  const lessonRow = (l: PathItem) => '<li><a href="' + l.href + '" class="lesson-row has-thumb' + (store.done[l.slug] ? ' done' : '') + (l.slug === next.slug ? ' is-next' : '') + '">' + itemThumb(p, l) + '<span class="n">' + (store.done[l.slug] ? '✓' : numOf(l.slug)) + '</span>' +
    '<span class="lr-t"><b>' + l.title + '</b><small>' + l.goal + '</small>' + rowBadges(l) + statusChip(l.slug) + '</span>' + '</a></li>';
  /* Wat je aan het eind van een hoofdstuk kunt (PAD_PROGRAMMA.reis). Bewust rustig: geen doel op zich (Rene, 14 dec 2026). */
  const endLine = (tab: Tab, extra = '') => { const stop = stopOf(tab); return stop ? '<p class="chapter-end"><small>' + t('Aan het eind') + '</small><span>' + wd(stop.titel) + '</span>' + extra + '</p>' : ''; };
  if (chosen) { renderChapterScreen(chosen); return; }

  /* ---------- Het overzicht ---------- */
  const section: 'main' | 'extra' | 'oefen' = sub === 'extra' ? 'extra' : sub === 'oefenen' ? 'oefen' : 'main';
  const goal = g?.doel ? wd(g.doel) : p.learn;
  const minutes = mainItems.reduce((sum, x) => sum + itemMinutes(x), 0), hours = Math.max(1, Math.round(minutes / 60));
  const fact = (ic: string, text: string) => '<li>' + btnIcon(ic) + '<span>' + text + '</span></li>';
  const resume = !!store.at?.[next.slug] && !store.done[next.slug];
  const nextTab = tabs.find((x) => x.list.some((l) => l.slug === next.slug));
  const hero = '<section class="path-hero2 pad-' + p.key + '"><span class="path-card-art">' + pathArt(p.key) + '</span>' +
    '<div class="ph-main"><h1>' + p.title + '</h1><p class="lead">' + goal + '</p><ul class="ph-facts">' +
    fact('book', (main.length > 1 ? main.length + t(' hoofdstukken') + ' · ' : '') + pr.total + t(' lessen')) + fact('clock', t('ongeveer ') + hours + t(' uur')) + fact('screen', t('Alles kan eerst op je scherm')) + '</ul>' +
    '<div class="path-links">' + (g ? '<a class="btn" href="#over-' + p.key + '">' + btnIcon('book') + t('Over dit pad') + '</a>' : '') + (spend || p.parts ? '<a class="btn" href="#spullen-' + p.key + '">' + btnIcon('cart') + t('Alle spullen') + '</a>' : '') + '</div></div>' +
    '<div class="ph-go"><div class="path-head">' + ring(pr.share, progressLine(pr), p.key) + '<span><b>' + progressLine(pr) + '</b>' +
    (pr.extra.total ? '<small>' + t('Extra routes: ') + pr.extra.done + t(' van ') + pr.extra.total + t(' klaar') + '</small>' : '') + '</span></div>' +
    nextUp(next.title, '<small>' + (nextTab && !nextTab.group && main.length > 1 ? t('Hoofdstuk ') + number(nextTab) + ' · ' + nextTab.title : next.chapter.title) + (resume ? ' · ' + t('Stap ') + store.at![next.slug].n + t(' van ') + store.at![next.slug].of : '') + '</small>', itemThumb(p, next)) +
    goOn(next.href, resume || pr.done || pr.started ? t('Ga verder') : t('Begin')) + '</div></section>';
  const extraTabs = tabs.filter((x) => x.group === 'extra'), oefenTabs = tabs.filter((x) => x.group === 'oefen');
  /*
   * Keuze Rene (14 dec 2026, variant A): links (op een telefoon als veegstrook) alle hoofdstukken van Hoofdroute, Extra routes en Oefenen, elk met zijn mijlpaal
   * en voortgang. Ernaast (op een telefoon eronder) het gekozen hoofdstuk met leerdoelvraag, mijlpaal en al zijn lessen met plaatje. Begin: het hoofdstuk waar je nu bent.
   */
  const groups = ([[t('Hoofdroute'), main], [t('Extra routes'), extraTabs], [t('Oefenen'), oefenTabs]] as [string, Tab[]][]).filter((x) => x[1].length);
  const dotOf = (tab: Tab) => { const total = tab.list.length; return total > 0 && doneOf(tab) === total ? btnIcon('check') : tab.group ? btnIcon(tab.group === 'oefen' ? 'grid' : 'chip') : String(number(tab)); };
  const vraagOf = (tab: Tab) => g?.vragen?.[tab.id] ?? (tab.id.includes('-') ? g?.vragen?.[tab.id.split('-')[0]] : undefined);
  const remembered = (() => { try { return sessionStorage.getItem('pad-hoofdstuk-' + p.key) ?? ''; } catch { return ''; } })();
  const first = (section === 'extra' ? extraTabs[0] : section === 'oefen' ? oefenTabs[0] : undefined) ?? tabs.find((x) => x.id === remembered) ?? nextTab ?? main[0];
  const navRow = (tab: Tab) => {
    const done = doneOf(tab), total = tab.list.length, full = total > 0 && done === total;
    return '<li><button type="button" class="route-row' + (full ? ' is-done' : '') + (tab === nextTab ? ' is-now' : '') + (tab === first ? ' is-on' : '') + '" data-chapter="' + tab.id + '" aria-pressed="' + (tab === first) + '">' +
      '<span class="route-dot">' + dotOf(tab) + '</span><span class="route-t"><span class="route-top"><b>' + tab.title + '</b>' + (total ? '<small>' + done + '/' + total + '</small>' : '') + '</span>' +
      '<span class="route-sub">' + tab.sub + '</span>' +
      (total ? '<span class="route-bar" aria-hidden="true"><i style="width:' + Math.round(done / total * 100) + '%"></i></span>' : '') + '</span></button></li>';
  };
  const panel = (tab: Tab) => {
    const vraag = vraagOf(tab), href = '#pad-' + p.key + '/' + tab.id;
    const kicker = tab.group === 'extra' ? t('Extra route') : tab.group ? t('Oefenen') : t('Hoofdstuk ') + number(tab) + t(' van ') + main.length;
    const ms = endLine(tab);
    return '<p class="cs-kicker">' + kicker + '</p><h2 class="chapter-h">' + tab.title + '</h2>' +
      (vraag ? '<p class="chapter-goal">' + btnIcon('question') + '<span>' + wd(vraag) + '</span></p>' : '') + ms + puzzleBlock(p.key, tab.id) +
      (tab.list.length ? '<ol class="lesson-rows">' + tab.list.map(lessonRow).join('') + '</ol>' : '') +
      '<a class="link route-open" href="' + href + '">' + t('Open dit hoofdstuk') + ' →</a>';
  };
  const route = '<p class="route-swipe">' + btnIcon('next') + t('Veeg voor alle hoofdstukken') + '</p><div class="route-nav">' + groups.map(([h, list]) => '<h2 class="reis-h">' + h + '</h2><ol class="pad-route">' + list.map(navRow).join('') + '</ol>').join('') +
    '</div>' +
    '<div class="route-panel stack" id="route-panel" aria-live="polite">' + panel(first) + '</div>';
  const extraLink = (href: string, ic: string, text: string) => '<a class="pill" href="' + href + '">' + btnIcon(ic) + text + '</a>';
  const extras = '<nav class="path-extras" aria-label="' + t('Meer bij dit pad') + '">' + stampLine(p) +
    (p.key === 'computer' ? extraLink('#stad', 'grid', t('Schakelstad')) : p.key === 'ai' ? extraLink('#hoofdstuk-16', 'computer', t('Van computer tot software')) : '') +
    (p.key === 'robots' ? extraLink('#robotlab', 'pencil', t('Robotlab')) : p.code && p.key !== 'pico' && p.key !== 'esp32' ? extraLink('#code', 'pencil', t('Programmeerlab')) : '') + '</nav>';
  view.innerHTML = back + hero + '<section class="path-route pad-' + p.key + '" id="hoofdstukken">' + route + '</section>' + extras;
  const box = view.querySelector<HTMLElement>('#route-panel')!, buttons = [...view.querySelectorAll<HTMLButtonElement>('[data-chapter]')];
  const wide = window.matchMedia('(min-width: 900px)');
  const showOn = (b: HTMLButtonElement) => { const nav = b.closest<HTMLElement>('.route-nav')!; if (!wide.matches) nav.scrollLeft += b.getBoundingClientRect().left - nav.getBoundingClientRect().left - 16; };
  buttons.forEach((b) => (b.onclick = () => {
    const tab = tabs.find((x) => x.id === b.dataset.chapter)!;
    buttons.forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    box.innerHTML = panel(tab);
    try { sessionStorage.setItem('pad-hoofdstuk-' + p.key, tab.id); } catch { /* geen opslag */ }
    showOn(b);
    if (box.getBoundingClientRect().top < 0 || box.getBoundingClientRect().top > innerHeight * 0.6) box.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }));
  const on = buttons.find((x) => x.classList.contains('is-on'));
  if (on) showOn(on);

  /* ---------- Het scherm van één hoofdstuk ---------- */
  function renderChapterScreen(tab: Tab): void {
    const i = tabs.indexOf(tab), prev = tabs[i - 1], after = tabs[i + 1], home = '#pad-' + p!.key + (tab.group === 'extra' ? '/extra' : tab.group === 'oefen' ? '/oefenen' : '');
    const top = '<a class="back" href="' + home + '">← ' + p!.title + '</a>';
    const step = (to: Tab | undefined, label: string, cls: string, end = '') => to ? '<a class="link ' + cls + '" href="#pad-' + p!.key + '/' + to.id + '">' + label + to.title + end + '</a>' : '<span></span>';
    const steps = '<nav class="chapter-steps" aria-label="' + t('Hoofdstukken') + '">' + step(prev, '← ', 'prev') + step(after, '', 'next', ' →') + '</nav>';
    if (tab.id === 'opdrachten') { view.innerHTML = top + goalsSection() + steps; return; }
    const done = doneOf(tab);
    const kicker = tab.group === 'extra' ? t('Extra route') : t('Hoofdstuk ') + number(tab) + t(' van ') + main.length;
    const vraag = g?.vragen?.[tab.id] ?? (tab.id.includes('-') ? g?.vragen?.[tab.id.split('-')[0]] : undefined);
    const project = projects.find((pj) => tab.list.some((x) => x.slug === pj.lessons[pj.lessons.length - 1]));
    const ms = endLine(tab, project ? ' <a href="#project-' + project.key + '">' + t('Test je eigen bord') + '</a>' : '');
    const k = pKits.find((x) => String(x.chapter) === tab.id);
    const parts = k ? '<a class="chapter-kit" href="#spullen-' + p!.key + '">' + btnIcon('cart') + '<span><b>' + k.items.length + (k.items.length === 1 ? t(' nieuw onderdeel') : t(' nieuwe onderdelen')) + '</b> · ' + t('ongeveer ') + euro(k.cost) + '</span><span class="go">' + t('Bekijk') + '</span></a>' : '';
    const soon = (tab.soon ?? []).map((x) => '<li class="later"><span class="n">…</span><span><b>' + x + '</b><small>' + t('Volgt') + '</small></span></li>').join('');
    view.innerHTML = top + '<section class="chapter-screen pad-' + p!.key + '"><div class="cs-side stack"><p class="cs-kicker">' + kicker + '</p><h1>' + tab.title + '</h1>' +
      (vraag ? '<p class="chapter-goal">' + btnIcon('question') + '<span>' + wd(vraag) + '</span></p>' : '') + '<p class="chapter-sub">' + tab.sub + (tab.list.length ? ' · ' + done + t(' van ') + tab.list.length + t(' klaar') : '') + '</p>' + ms + parts + puzzleBlock(p!.key, tab.id) + '</div>' +
      '<div class="cs-main stack">' + (p!.key === 'computer' && tab.id === '5' ? machineTeaser() : '') + (tab.id === String(REKEN_CHAPTER_ID) ? speelTeaser() : '') +
      '<h2>' + tab.list.length + (tab.list.length === 1 ? t(' les') : t(' lessen')) + '</h2><ol class="lesson-rows">' + tab.list.map(lessonRow).join('') + soon + '</ol>' + steps + '</div></section>';
    prepareMachineTeaser();
  }
}

/** Het opleidingsprogramma van een pad: wat je leert, wat je daarna kunt, hoe je leert, voorkennis en waar je daarna heen kunt. Alles open, zonder openklapblokken. */
function programmeCard(p: PathDef): string {
  const g = PAD_PROGRAMMA[p.key];
  if (!g) return '';
  return '<section class="card stack programme pad-' + p.key + '"><h2>' + t('Wat je leert') + '</h2>' + programmeBody(p) + '</section>';
}
/** De inhoud van het programma: de lange intro, Na dit pad kun je en de feitjes. Op de padpagina staat dit achter Lees meer over dit pad. */
function programmeBody(p: PathDef): string {
  const g = PAD_PROGRAMMA[p.key];
  if (!g) return '';
  const w = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
  const verder = g.verder.map((k) => pathOf(k)).filter((x): x is PathDef => !!x);
  const fact = (h: string, body: string) => '<div><h3>' + h + '</h3>' + body + '</div>';
  return '<div class="programme-body stack"><p>' + w(g.intro) + '</p>' +
    '<h3>' + t('Na dit pad kun je') + '</h3><ul class="programme-can">' + g.kun.map((x) => '<li>' + btnIcon('check') + '<span>' + w(x) + '</span></li>').join('') + '</ul>' +
    '<div class="programme-facts">' + fact(t('Zo leer je'), '<p>' + w(g.zo) + '</p>') + fact(t('Voorkennis'), '<p>' + w(g.voorkennis) + '</p>') +
    (p.parts ? '' : fact(t('Wat heb je nodig?'), '<p>' + p.needs + (!p.code && chapterKits(C, p.chapters).length ? ' <a href="#spullen-' + p.key + '">' + t('Alle spullen voor dit pad') + '</a>' : '') + '</p>')) +
    (verder.length ? fact(t('Daarna verder'), '<p class="programme-next">' + verder.map((x) => '<a class="pill pad-' + x.key + '" href="#pad-' + x.key + '">' + x.title + '</a>').join(' ') + '</p>') : '') + '</div></div>';
}

/**
 * Over dit pad (#over-<pad>) en Alle spullen (#spullen-<pad>): twee eigen schermen, elk met één taak (keuze Rene, 14 dec 2026).
 * Over dit pad zegt kort wat je daarna kunt, hoe het gaat en vier feitjes. Alle spullen zet alles opgeteld per soort op één lijst, zodat iemand met ervaring
 * alles in één keer ziet en bestelt; met Per hoofdstuk zie je wat er per hoofdstuk bijkomt.
 */
export function renderPathInfo(key: string, tab: 'leer' | 'spullen'): void {
  const p = pathOf(key);
  if (!p) { location.replace('#leren'); return; }
  const g = PAD_PROGRAMMA[p.key], wd = (x: readonly [string, string]): string => x[lang === 'en' ? 1 : 0];
  const all = p.code ? [] : chapterKits(C, p.chapters), mainKits = all.filter((k) => !p.extra?.includes(k.chapter)), more = all.filter((k) => p.extra?.includes(k.chapter));
  const sum = (ks: typeof all) => ks.reduce((x, k) => x + k.cost, 0);
  const spend = p.parts ? p.parts.reduce((x, [id, n]) => x + (C.parts[id].price ?? 0) * n, 0) : sum(mainKits);
  const head = (title: string, lead: string) => '<a class="back" href="#pad-' + p.key + '">← ' + p.title + '</a><section class="stack path-info pad-' + p.key + '"><h1>' + title + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : '');
  const toOrder = (target: HTMLElement) => target.insertAdjacentHTML('afterend', '<p class="say" role="status">' + t('Staat op je bestellijst. ') + '<a href="#bestellen">' + t('Naar Bestellen') + '</a></p>');
  if (tab === 'leer') {
    const items = pathItems(C, p).filter((x) => !isExtra(p, x)), hours = Math.max(1, Math.round(items.reduce((x, i) => x + itemMinutes(i), 0) / 60));
    const chapters = new Set(items.map((i) => i.chapter.key)).size, verder = (g?.verder ?? []).map((k) => pathOf(k)).filter((x): x is PathDef => !!x);
    const step = (n: number, h: string, body: string) => '<li><span class="step-n">' + n + '</span><span><b>' + h + '</b><small>' + body + '</small></span></li>';
    const fact = (h: string, body: string) => '<div class="info-fact"><small>' + h + '</small><b>' + body + '</b></div>';
    view.innerHTML = head(t('Over dit pad'), g?.kort ? wd(g.kort) : p.learn) + '<div class="info-grid">' +
      (g ? '<section class="card stack"><h2>' + t('Na dit pad kun je') + '</h2><ul class="programme-can">' + g.kun.map((x) => '<li>' + btnIcon('check') + '<span>' + wd(x) + '</span></li>').join('') + '</ul></section>' : '') +
      '<section class="card stack"><h2>' + t('Zo gaat het') + '</h2><ol class="info-steps">' +
      step(1, t('Eerst begrijpen'), t('Elk hoofdstuk begint met een vraag. Elke les legt eerst uit wat je maakt en waarom.')) +
      step(2, t('Dan op je scherm'), t('Je bouwt het stap voor stap in Schakel. Dat is gratis, en Schakel kijkt na of het klopt.')) +
      step(3, t('Daarna echt, als je wilt'), t('Met echte onderdelen op je eigen tafel. Na elk hoofdstuk werkt er iets.')) + '</ol></section>' +
      '<div class="stack"><div class="info-facts">' + fact(t('Voorkennis'), g ? wd(g.voorkennis) : p.needs) + fact(t('Tijd'), t('ongeveer ') + hours + t(' uur')) +
      fact(t('Lessen'), items.length + (chapters > 1 ? t(', in ') + chapters + t(' hoofdstukken') : '')) + fact(t('Spullen'), spend ? t('ongeveer ') + euro(Math.round(spend)) : t('Niets nodig')) + '</div>' +
      (spend || p.parts ? '<a class="btn" href="#spullen-' + p.key + '">' + btnIcon('cart') + t('Alle spullen') + '</a>' : '') +
      (verder.length ? '<h2 class="info-h">' + t('Daarna verder') + '</h2><p class="programme-next">' + verder.map((x) => '<a class="pill pad-' + x.key + '" href="#pad-' + x.key + '">' + x.title + '</a>').join(' ') + '</p>' : '') + '</div></div></section>';
    return;
  }
  if (p.parts) {
    view.innerHTML = head(t('Alle spullen'), '') + pathParts(p.parts, p.needs) + '</section>';
    view.querySelector<HTMLButtonElement>('[data-path-order]')!.onclick = (e) => {
      const extra = (store.extra ??= {});
      for (const [id, n] of p.parts!) extra[id] = Math.max(extra[id] ?? 0, n);
      save();
      toOrder(e.currentTarget as HTMLElement);
    };
    return;
  }
  if (!all.length) { view.innerHTML = head(t('Alle spullen'), '') + '<div class="card stack"><p>' + t('Voor dit pad heb je geen onderdelen nodig: alles kan op je scherm.') + '</p><p>' + p.needs + '</p></div></section>'; return; }
  const open = mainKits.some((k) => k.open), merged = mergedKit(mainKits), kinds = merged.reduce((x, m) => x + m.items.length, 0);
  const groupName: Record<string, string> = { bord: t('Bord en stroom'), licht: t('Lampjes en schermpjes'), klein: t('Kleine onderdelen'), chip: t('Blokjes (chips)') };
  const line = (i: { part: string; n: number }) => '<li><b>' + i.n + ' ×</b><span>' + C.parts[i.part].name + '</span></li>';
  const together = '<div class="kit-groups" data-view="samen">' + merged.map((m) => '<section class="card stack kit-box"><h2>' + groupName[m.group] + '</h2><ul class="kit-items">' + m.items.map(line).join('') + '</ul></section>').join('') + '</div>';
  const chapterBox = (k: (typeof all)[number]) => '<section class="card stack kit-box"><div class="kit-head"><h2>' + k.title + '</h2><span class="price">' + euro(k.cost) + '</span></div><ul class="kit-items">' + k.items.map(line).join('') + '</ul></section>';
  const perChapter = '<div class="kit-groups" data-view="hoofdstuk" hidden>' + mainKits.map(chapterBox).join('') + '</div>';
  view.innerHTML = head(t('Alle spullen'), '') + '<div class="kit-layout"><div class="kit-side stack"><div class="card stack kit-sum"><p class="kit-total"><span>' + t('Hoofdroute, alles samen') + '</span><b>' + euro(sum(mainKits)) + '</b></p>' +
    '<p class="note">' + kinds + t(' soorten onderdelen') + ' · ' + t('zonder verzendkosten') + (open ? ' · ' + t('sommige prijzen staan bij de winkel') : '') + ' · ' + t('alles kan ook gratis op je scherm') + '</p>' +
    '<button type="button" class="btn primary" data-kit-order>' + btnIcon('cart') + t('Alles op mijn lijst') + '</button><a class="btn" href="#bestellen">' + btnIcon('next') + t('Naar Bestellen') + '</a></div>' +
    '<div class="seg" role="group" aria-label="' + t('Weergave') + '"><button type="button" data-kit-view="samen" aria-pressed="true">' + t('Alles samen') + '</button><button type="button" data-kit-view="hoofdstuk" aria-pressed="false">' + t('Per hoofdstuk') + '</button></div>' +
    '<p class="note">' + (more.length ? t('Extra routes: ongeveer ') + euro(sum(more)) + t(' erbij, alleen als je die ook bouwt. ') : '') + t('Wat elk onderdeel doet, lees je bij Bestellen.') + '</p></div>' +
    '<div class="kit-main">' + together + perChapter + '</div></div></section>';
  view.querySelector<HTMLButtonElement>('[data-kit-order]')!.onclick = (e) => {
    store.order = [...new Set([...store.order, ...mainKits.flatMap((k) => k.lessons)])];
    store.orderTouched = true;
    save();
    toOrder(e.currentTarget as HTMLElement);
  };
  view.querySelector<HTMLElement>('.seg')!.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-kit-view]');
    if (!b) return;
    view.querySelectorAll<HTMLElement>('[data-kit-view]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    view.querySelectorAll<HTMLElement>('.kit-groups').forEach((x) => { x.hidden = x.dataset.view !== b.dataset.kitView; });
  };
}

/* ================= Niveau ================= */
/** Kies hoe de uitleg klinkt in alle lessen. Je ziet meteen hoe dezelfde les dan klinkt. In een les wissel je met het knopje Uitleg. */
export function renderLevel(): void {
  const now = levelOf(store.level), sample = C.lessons.find((l) => l.slug === 'je-eerste-lampje')!;
  view.innerHTML = '<a class="back" href="#leren">' + t('← Lessen') + '</a><section class="stack"><h1>' + t('Hoe klinkt de uitleg?') + '</h1><p class="lead">' + t('Kies hoe Schakel tegen je praat. De lessen, het bouwen en het nakijken blijven hetzelfde; alleen de uitleg verandert. Er is geen goed of fout: kies wat prettig leest.') + '</p>' +
    '<p>' + t('In elke les wissel je bovenaan met het knopje Uitleg, zo vaak als je wilt. Is iets lastig? Tik op Zeg het makkelijker. Wat je hier kiest geldt voor alle lessen.') + '</p>' +
    '<div class="levels" role="radiogroup" aria-label="' + t('Hoe klinkt de uitleg?') + '">' + LEVELS.map((l) => '<button type="button" role="radio" class="level-card" data-level="' + l.key + '" aria-checked="' + (l.key === now) + '">' + btnIcon(l.icon) + '<span><b>' + l.name + '</b><small>' + l.sub + '</small></span></button>').join('') + '</div></section>' +
    '<section class="card stack"><h2>' + t('Zo klinkt het') + '</h2><p class="note">' + t('Uit de les ') + sample.title + ':</p><blockquote class="level-sample">' + sample.snap + '</blockquote></section>';
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-level]');
    if (b) { setLevel(levelOf(b.dataset.level)); renderLevel(); }
  };
}

/* ================= Mijn voortgang ================= */
/** Lessen die je hebt bekeken maar nog niet af zijn: de vragen (of het nakijken) kun je hier later alsnog doen. */
function lookedSection(): string {
  const seen = new Set<string>();
  const items = PATHS.flatMap((p) => pathItems(C, p)).filter((it) => !seen.has(it.slug) && seen.add(it.slug) && lessonStatus(store, it.slug) === 'bekeken');
  if (!items.length) return '';
  return '<section class="card stack looked-section"><h2>' + btnIcon('eye') + t('Nog af te maken') + '</h2><p class="note">' + t('Deze lessen heb je bekeken, maar er staat nog iets open. Op het voorblad van de les zie je wat.') + '</p>' +
    '<ul class="plain looked-list">' + items.map((it) => '<li><a href="' + it.href + '">' + it.title + '</a> <small>' + lookedOpen(store.looked?.[it.slug] ?? 1) + '</small></li>').join('') + '</ul></section>';
}
export function renderProgress(reset = false): void {
  const done = C.lessons.filter((l) => store.done[l.slug]);
  const words = [...new Set(done.flatMap((l) => l.names))];
  view.innerHTML =
    '<section class="stack"><h1>' + t('Mijn voortgang') + '</h1><p class="lead">' + t('Hier zie je wat je met dit profiel hebt gebouwd en geoefend.') + '</p><a href="#account">' + t('Mijn bouwprofiel') + '</a></section>' +
    rewardPanel(true) +
    '<section class="stack"><h2>' + t('Mijn paden') + '</h2><ul class="paths">' + PATHS.map((p) => {
      const pr = pathProgress(C, store, p);
      return '<li><a href="#pad-' + p.key + '" class="pad-' + p.key + (pr.total ? '' : ' soon') + '">' + icon(p.icon) + '<span><b>' + p.title + '</b>' + (pr.total ? '<small class="path-count">' + progressLine(pr) + '</small>' : '<span class="pill">' + t('Komt eraan') + '</span>') + '</span>' + (pr.total ? ring(pr.share, progressLine(pr), p.key) : '') + '</a></li>';
    }).join('') + '</ul></section>' + lookedSection() +
    '<section class="card stack"><p class="total"><span>' + done.length + t(' van ') + C.lessons.length + t(' lessen klaar') + '</span></p><div class="bar"><i style="width:' + (done.length / C.lessons.length) * 100 + '%"></i></div>' +
    '<ul class="plain">' + C.chapters.filter((c) => chapterLessons(c.id).length).map((ch) => { const ls = chapterLessons(ch.id); return '<li>' + ch.title + ': ' + ls.filter((l) => store.done[l.slug]).length + t(' van ') + ls.length + '</li>'; }).join('') + '</ul>' +
    nextUp(nextLesson().title) + '<div class="row">' + goOn('#les-' + nextLesson().id, done.length ? t('Ga verder') : t('Begin')) + '</div></section>' +
    '<section class="card stack"><h2>' + t('Dit heb je gedaan') + '</h2>' + (done.length ? '<ul class="plain">' + done.map((l) => '<li><a href="#les-' + l.id + '">' + l.title + '</a></li>').join('') + '</ul>' : '<p class="note">' + t('Nog niets. Na je eerste les staat hier wat je gemaakt hebt.') + '</p>') + '</section>' +
    '<section class="card stack"><h2>' + t('Woorden die je kent') + '</h2>' + (words.length ? '<div class="row">' + words.map((w) => '<button class="term" type="button" data-term="' + w + '">' + C.glossary[w].t + '</button>').join('') + '</div>' : '<p class="note">' + t('Na elke les komen hier de woorden bij die je geleerd hebt.') + '</p>') + '</section>' +
    '<section class="card stack"><h2>' + t('Meenemen naar een ander toestel') + '</h2><p class="note">' + t('Maak hier een code en vul die in op je andere toestel. Je voortgang, je bestellijst en wat je al in huis hebt gaan mee.') + '</p>' +
    '<div class="row"><button class="btn" type="button" id="pmake">' + t('Maak een code') + '</button></div><textarea class="search" id="pcode" rows="4" readonly hidden></textarea>' +
    '<label class="note" for="ppaste">' + t('Heb je een code van een ander toestel? Plak hem hier.') + '</label><textarea class="search" id="ppaste" rows="3"></textarea>' +
    '<div class="row"><button class="btn" type="button" id="puse">' + t('Zet over') + '</button></div><p class="say" id="pmsg" aria-live="polite"></p></section>';
  const intro = view.firstElementChild!;
  if (reset) intro.insertAdjacentHTML('beforeend', '<p role="status" tabindex="-1" data-progress-reset-result>' + t('De gekozen gegevens zijn gewist.') + '</p>');
  if (canResetLocalProgress()) intro.append(progressReset(() => renderProgress(true)));
  view.onclick = (e) => {
    const id = (e.target as HTMLElement).closest('button')?.id;
    if (id === 'pmake') { const code = exportCode(); copy(code, $('#pmsg'), $<HTMLTextAreaElement>('#pcode'), t('De code staat op je klembord.')); const box = $<HTMLTextAreaElement>('#pcode'); box.hidden = false; box.value = code; }
    else if (id === 'puse') { if (importCode($<HTMLTextAreaElement>('#ppaste').value)) renderProgress(); else $('#pmsg').textContent = t('Deze code klopt niet. Kopieer hem opnieuw, helemaal van begin tot eind.'); }

  };
}

/* ================= Bestellen ================= */
/** Printen werkt niet in de WebView van de Android-app; daar laten we de knop weg. */
const HAS_PRINT = typeof window.print === 'function' && !(window as unknown as { SchakelApp?: unknown }).SchakelApp;
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const kindName = (k: Kind): string => ({
  basis: t('Prikbord, draad en voeding'), licht: t('Lampjes en schermpjes (LED)'), rem: t('Stroomremmen en sensoren (weerstand)'),
  knop: t('Knoppen (schakelaar)'), deurtje: t('Stroomdeurtjes (transistor)'), emmer: t('Emmertjes (condensator)'), blok: t('Blokjes (chip)'), bordje: t('Computerbordjes en robots (microcontroller)'), module: t('Sensoren, motoren en modules'), overig: t('Overig'),
})[k];

export function renderOrder(): void {
  const chapters = C.chapters.filter((c) => chapterLessons(c.id).some((l) => l.parts.length));
  /* Een nieuwe bezoeker krijgt hoofdstuk 1 als voorbeeld. Wie zelf iets kiest of alles wist, houdt zijn eigen keuze, ook als die leeg is. */
  if (!store.order.length && !store.orderTouched) store.order = chapterLessons(chapters[0].id).filter((l) => l.parts.length).map((l) => l.slug);
  type Saved = Pick<Store, 'order' | 'have' | 'kit' | 'shopMode' | 'extra' | 'orders' | 'seen'>;
  let undo: Saved | null = null;
  const snapshot = (): Saved => JSON.parse(JSON.stringify({ order: store.order, have: store.have, kit: store.kit, shopMode: store.shopMode, extra: store.extra, orders: store.orders, seen: store.seen })) as Saved;
  const restore = (s: Saved): void => { for (const k of ['kit', 'shopMode', 'extra', 'orders', 'seen'] as const) delete store[k]; Object.assign(store, s); };
  /* Een gedeelde bestellijst komt binnen als #bestellen-lijst-<code>. Je kiest zelf of je hem overneemt. */
  const shared = location.hash.startsWith('#bestellen-lijst-') ? readShareCode(location.hash.slice('#bestellen-lijst-'.length), C) : null;
  let incoming = shared;
  const today = (): string => new Date().toISOString().slice(0, 10);
  const noShop = t('Nog geen winkel');
  const f: OrderFilter = {};
  type Tab = 'lessen' | 'lijst' | 'winkels';
  let tab: Tab = 'lijst', drawer = false;
  const shoppingLines = () => {
    const lines = orderList(C, store.order);
    return applyExtra(store.kit && lines.some(l => l.id === 'pwr') ? lines.filter(l => l.id !== 'bb' && l.id !== 'wire') : lines, store.extra);
  };
  const baseN = (id: string): number => (store.kit && (id === 'bb' || id === 'wire') && orderList(C, store.order).some((l) => l.id === 'pwr') ? 0 : orderList(C, store.order).find((l) => l.id === id)?.n ?? 0);
  const plan = () => planOrder(C, shoppingLines(), store.shopMode ?? 'advies');
  const groups = () => groupPlan(plan().filter((l) => !store.have[l.id]), noShop);
  const lineText = (l: PlanLine) => '- ' + l.n + ' × ' + C.parts[l.id].name + (l.pick.url ? ': ' + l.pick.url : '');
  const shopText = (g: ReturnType<typeof groups>[number]) => g.shop + '\n' + g.lines.map(lineText).join('\n');

  const option = (value: string, label: string, on: boolean) => '<option value="' + esc(value) + '"' + (on ? ' selected' : '') + '>' + esc(label) + '</option>';
  const active = () => [f.kind, f.shop, f.lesson, f.max, f.sort && f.sort !== 'lijst' ? f.sort : undefined, f.hideHave || undefined].filter((v) => v !== undefined && v !== '').length;
  const filters = (lines: PlanLine[]): string => {
    const kinds = [...new Set(lines.map((l) => partKind(l.id)))], shops = [...new Set(lines.map((l) => l.pick.shop ?? noShop))];
    const lessons = C.lessons.filter((l) => store.order.includes(l.slug)), n = active();
    return '<div class="obar"><input class="search" type="search" id="oq" aria-label="' + esc(t('Zoek een onderdeel')) + '" value="' + esc(f.q ?? '') + '" placeholder="' + esc(t('Zoek, bijvoorbeeld lampje of 74HC')) + '">' +
      '<button class="chip" type="button" id="ofilter" aria-expanded="' + drawer + '">' + btnIcon('filter') + t('Filters') + (n ? ' (' + n + ')' : '') + '</button></div>' +
      '<div class="card ofields" id="odrawer"' + (drawer ? '' : ' hidden') + '>' +
      '<label>' + t('Soort') + '<select class="search" id="okind">' + option('', t('Alle soorten'), !f.kind) + kinds.map((k) => option(k, kindName(k), f.kind === k)).join('') + '</select></label>' +
      '<label>' + t('Winkel') + '<select class="search" id="oshop">' + option('', t('Alle winkels'), !f.shop) + shops.map((s) => option(s, s, f.shop === s)).join('') + '</select></label>' +
      '<label>' + t('Voor les') + '<select class="search" id="olesson">' + option('', t('Alle gekozen lessen'), !f.lesson) + lessons.map((l) => option(l.slug, (C.lessons.indexOf(l) + 1) + ' · ' + l.title, f.lesson === l.slug)).join('') + '</select></label>' +
      '<label>' + t('Prijs') + '<select class="search" id="omax">' + option('', t('Alle prijzen'), f.max === undefined) + [1, 2, 5].map((m) => option(String(m), t('tot ') + euro(m), f.max === m)).join('') + '</select></label>' +
      '<label>' + t('Volgorde') + '<select class="search" id="osort">' + option('lijst', t('Zoals in de lessen'), !f.sort || f.sort === 'lijst') + option('prijs', t('Goedkoopste eerst'), f.sort === 'prijs') + option('duur', t('Duurste eerst'), f.sort === 'duur') + option('naam', t('Op naam'), f.sort === 'naam') + '</select></label>' +
      '<label class="check"><input type="checkbox" id="ohide"' + (f.hideHave ? ' checked' : '') + '> ' + t('Verberg wat ik al in huis heb') + '</label>' +
      '<button class="btn" type="button" id="oclear">' + btnIcon('x') + t('Wis filters') + '</button></div>';
  };
  const list = (all: PlanLine[]): string => {
    const lines = filterPlan(C, all, f, store.have, noShop), changed = priceChanges(all, store.seen);
    const missing = Object.keys(C.parts).filter((id) => !all.some((l) => l.id === id)).sort((a, b) => C.parts[a].name.localeCompare(C.parts[b].name));
    return (lines.length < all.length ? '<p class="note">' + lines.length + t(' van de ') + all.length + t(' onderdelen te zien.') + '</p>' : '') +
      (lines.length ? '<ul class="card need orows">' + lines.map((l) => {
        const p = C.parts[l.id], other = choicesOf(C, l.id).filter((c) => c.shop && c.url && c.shop !== l.pick.shop);
        return '<li><label><input type="checkbox" id="have-' + l.id + '" data-have="' + l.id + '" aria-label="' + esc(t('Heb ik al')) + '"' + (store.have[l.id] ? ' checked' : '') + '>' + thumb(l.id) + '<span><b>' + p.name + '</b><small>' + p.spec + (l.pick.shop ? ' · ' + (l.pick.url ? '<a href="' + l.pick.url + '" target="_blank" rel="noopener">' + l.pick.shop + ' ↗</a>' : l.pick.shop) : '') + (l.pick.checked && l.pick.price !== null ? ' · ' + t('prijs van ') + dateText(l.pick.checked, lang, true) : '') + (l.pick.soldOut ? ' · <b class="owarn">' + t('niet op voorraad') + '</b>' : '') + (changed[l.id] !== undefined ? ' · <b class="owarn">' + t('was ') + euro(changed[l.id] * l.n) + '</b>' : '') + ((store.extra?.[l.id] ?? 0) > 0 ? ' · ' + (baseN(l.id) ? '+' + store.extra![l.id] + t(' extra') : t('los toegevoegd')) : (store.extra?.[l.id] ?? 0) < 0 ? ' · ' + store.extra![l.id] + t(' minder') : '') + ' · </small><details class="what"><summary>' + t('meer') + '</summary><small>' + p.what + (p.note ? ' ' + p.note : '') + '</small>' +
          (p.mpn ? '<small>' + t('Typenummer: ') + (p.maker ? p.maker + ' ' : '') + p.mpn + '</small>' : '') +
          (other.length ? '<small class="also">' + t('Ook te koop bij: ') + other.map((o) => '<a href="' + o.url + '" target="_blank" rel="noopener">' + o.shop + (o.price === null ? '' : ' ' + euro(o.price * l.n)) + '</a>').join(', ') + '</small>' : '') + '</details></span></label>' +
          '<span class="oright"><span class="price">' + (l.pick.price === null ? t('zie winkel') : euro(l.pick.price * l.n)) + '</span><span class="ostep"><button type="button" data-step="-1" data-id="' + l.id + '" aria-label="' + esc(t('Eén minder')) + '">' + btnIcon('minus') + '</button><b>' + l.n + '</b><button type="button" data-step="1" data-id="' + l.id + '" aria-label="' + esc(t('Eén extra')) + '">' + btnIcon('plus') + '</button></span></span></li>';
      }).join('') + '</ul>' : '<p class="note">' + t('Niets gevonden met deze filters.') + '</p>') +
      (missing.length ? '<label class="oadd">' + t('Los onderdeel toevoegen') + '<select class="search" id="oadd">' + option('', t('Kies een onderdeel'), true) + missing.map((id) => option(id, C.parts[id].name, false)).join('') + '</select></label>' : '') +
      (store.extra && Object.keys(store.extra).length ? '<button class="chip" type="button" id="oextra-reset">' + btnIcon('again') + t('Aantallen terugzetten zoals de lessen') + '</button>' : '');
  };
  const shopsHtml = (): string => {
    const gs = groups();
    if (!gs.length) return '<p class="note">' + t('Je hebt alles al in huis, of je hebt nog geen les gekozen.') + '</p>' + (arrived().length ? '<p class="note">' + t('Binnen: ') + arrived().map(([s, o]) => s + ' (' + dateText(o.at, lang, true) + ')').join(', ') + '.</p>' : '');
    const open = gs.reduce((s, g) => s + g.open, 0);
    return '<p class="note">' + (gs.length === 1 ? t('Alles komt uit één winkel.') : t('Je bestelt bij ') + gs.length + t(' winkels. Elke winkel rekent zijn eigen verzendkosten.')) + '</p>' +
      gs.map((g, i) => {
        const cart = cartLink(g.shop, g.lines), quick = quickOrder(g.shop, g.lines), st = store.orders?.[g.shop], ship = shops[g.shop]?.verzending, cost = shippingCost(ship, g.sum);
        return '<details class="card oshop' + (st ? ' done' : '') + '" data-open="' + esc(g.shop) + '"><summary><span><b>' + g.shop + (st ? ' <span class="pill">' + t('besteld') + '</span>' : '') + '</b><small>' + g.lines.length + (g.lines.length === 1 ? t(' onderdeel') : t(' onderdelen')) + (st ? ' · ' + t('besteld op ') + dateText(st.at, lang, true) : cart ? ' · ' + t('mandje met één tik') : quick ? ' · ' + t('snel bestellen') : '') + '</small></span><span class="price">' + (g.open && !g.sum ? t('zie winkel') : euro(g.sum) + (g.open ? ' +' : '')) + '</span></summary>' +
          '<p class="note">' + (cost === null ? t('Verzendkosten: zie de winkel.') : (cost === 0 ? t('Verzending gratis') : t('Verzending ') + euro(cost)) + (ship?.gratisVanaf !== undefined && cost ? t(', gratis vanaf ') + euro(ship.gratisVanaf) + t(' (nog ') + euro(ship.gratisVanaf - g.sum) + ')' : '') + '. ' + t('Nagekeken op ') + dateText(ship!.nagekeken, lang, true) + '.') + '</p>' +
          '<ol class="olines">' + g.lines.map((l) => '<li>' + (l.pick.url ? '<a href="' + l.pick.url + '" target="_blank" rel="noopener">' : '') + l.n + ' × ' + C.parts[l.id].name + (l.pick.url ? '</a>' : '') + (l.pick.sku ? ' <small>' + l.pick.sku + '</small>' : '') + '</li>').join('') + '</ol>' +
          (cart ? '<p class="note">' + t('Met één tik staat alles in je mandje. Je rekent zelf af bij de winkel.') + '</p><div class="row"><a class="btn primary" href="' + esc(cart) + '" target="_blank" rel="noopener">' + t('Zet alles in je mandje bij ') + g.shop + ' ↗</a></div>'
            : quick ? '<p class="note">' + t('Kopieer de bestelnummers en plak ze bij Snel bestellen. Dan komt alles in één keer in je mandje.') + '</p><div class="row"><button class="btn primary" type="button" data-quick="' + i + '">' + btnIcon('copy') + t('Kopieer bestelnummers') + '</button><a class="btn" href="' + quick.url + '" target="_blank" rel="noopener">' + t('Open Snel bestellen ↗') + '</a></div>'
            : g.shop === noShop ? '' : '<p class="note">' + t('Deze winkel heeft geen link voor een heel mandje. Tik de onderdelen hierboven één voor één aan; ze blijven in je mandje staan tot je afrekent.') + '</p>') +
          '<div class="row"><button class="btn" type="button" data-copyshop="' + i + '">' + btnIcon('copy') + t('Kopieer lijst voor ') + g.shop + '</button></div>' +
          '<div class="row ostatus">' + (st ? '<button class="btn primary" type="button" data-arrived="' + i + '">' + btnIcon('inbox') + t('Alles is binnen') + '</button><button class="btn" type="button" data-unorder="' + esc(g.shop) + '">' + btnIcon('x') + t('Toch niet besteld') + '</button>'
            : g.shop === noShop ? '' : '<button class="btn" type="button" data-ordered="' + esc(g.shop) + '">' + btnIcon('check') + t('Ik heb hier besteld') + '</button>') + '</div></details>';
      }).join('') +
      (arrived().length ? '<p class="note">' + t('Binnen: ') + arrived().map(([s, o]) => s + ' (' + dateText(o.at, lang, true) + ')').join(', ') + '.</p>' : '') +
      '<p class="note">' + t('Richtprijzen inclusief btw. Bij elk onderdeel staat wanneer de prijs is nagekeken. Verzendkosten zijn de goedkoopste manier naar een adres in Nederland.') + (open ? ' ' + open + (open === 1 ? t(' onderdeel heeft') : t(' onderdelen hebben')) + t(' nog geen prijs.') : '') + '</p><div class="row"><button class="btn" type="button" id="ocopy">' + btnIcon('copy') + t('Kopieer de lijst') + '</button></div><p class="say" id="omsg" aria-live="polite"></p><textarea class="search" id="otext" rows="8" readonly hidden></textarea>';
  };
  const arrived = () => Object.entries(store.orders ?? {}).filter(([, o]) => o.status === 'binnen');
  const summary = (): string => {
    const gs = groups(), n = gs.reduce((s, g) => s + g.lines.length, 0), total = gs.reduce((s, g) => s + g.sum, 0);
    const costs = gs.filter((g) => g.shop !== noShop).map((g) => shippingCost(shops[g.shop]?.verzending, g.sum)), ship = costs.reduce<number>((s, c) => s + (c ?? 0), 0), unknown = costs.filter((c) => c === null).length;
    const ordered = gs.filter((g) => store.orders?.[g.shop]?.status === 'besteld').length;
    const busy = store.order.length || Object.values(store.have).some(Boolean) || Object.keys(store.extra ?? {}).length || Object.keys(store.orders ?? {}).length;
    return '<div class="card osum"><span><b>' + (n ? n + (n === 1 ? t(' onderdeel') : t(' onderdelen')) + ' · ' + gs.length + (gs.length === 1 ? t(' winkel') : t(' winkels')) : t('Nog niets te bestellen')) + '</b><small>' + store.order.length + (store.order.length === 1 ? t(' les') : t(' lessen')) + t(' gekozen') + (ordered ? ' · ' + t('besteld bij ') + ordered + t(' van ') + gs.length : '') + '</small></span>' +
      '<span class="price">' + euro(total + ship) + '<small>' + (n ? t('waarvan ') + euro(ship) + t(' verzending') + (unknown ? ' + ' + unknown + t(' onbekend') : '') : '') + '</small></span>' +
      (incoming ? '<div class="say oshared" role="status">' + t('Je hebt een gedeelde bestellijst geopend met ') + incoming.order.length + (incoming.order.length === 1 ? t(' les') : t(' lessen')) + '. <div class="row"><button class="chip" type="button" id="otake">' + btnIcon('check') + t('Neem deze lijst over') + '</button><button class="chip" type="button" id="oskip">' + btnIcon('x') + t('Houd mijn eigen lijst') + '</button></div></div>' : '') +
      (incoming ? '' : undo ? '<p class="say" role="status">' + t('Je bestelling is gewist.') + ' <button class="chip" type="button" id="oundo">' + btnIcon('undo') + t('Ongedaan maken') + '</button></p>'
        : '<div class="row oacts">' + (n ? '<button class="chip" type="button" id="oshare">' + btnIcon('share') + t('Delen') + '</button>' + (HAS_PRINT ? '<button class="chip" type="button" id="oprintbtn">' + btnIcon('print') + t('Printen') + '</button>' : '') : '') + (busy ? '<button class="chip" type="button" id="oreset">' + btnIcon('again') + t('Begin opnieuw') + '</button>' : '') + '</div><p class="say" id="osay" aria-live="polite"></p><textarea class="search" id="osharetext" rows="3" readonly hidden></textarea>') + '</div>';
  };
  /** Een nette lijst per winkel, alleen zichtbaar op papier. */
  const printHtml = (): string => '<div id="oprint"><h1>' + t('Bestellijst Schakel') + '</h1><p>' + t('Lessen: ') + C.lessons.filter((l) => store.order.includes(l.slug)).map((l) => l.title).join(', ') + '</p>' +
    groups().map((g) => '<h2>' + g.shop + '</h2><table><tbody>' + g.lines.map((l) => '<tr><td>☐</td><td>' + l.n + ' ×</td><td>' + C.parts[l.id].name + (l.pick.sku ? ' (' + l.pick.sku + ')' : '') + '</td><td>' + (l.pick.price === null ? '' : euro(l.pick.price * l.n)) + '</td></tr>').join('') + '</tbody></table>').join('') + '</div>';
  const drawList = (): void => { $('#olist').innerHTML = list(plan()); const b = document.getElementById('ofilter'); if (b) b.innerHTML = btnIcon('filter') + t('Filters') + (active() ? ' (' + active() + ')' : ''); };
  const drawShops = (): void => { const el = document.getElementById('oshops'); if (el) { const openNow = new Set([...el.querySelectorAll<HTMLElement>('details[open]')].map((d) => d.dataset.open)); el.innerHTML = shopsHtml(); el.querySelectorAll<HTMLDetailsElement>('details[data-open]').forEach((d) => { if (openNow.has(d.dataset.open)) d.open = true; }); } const sum = document.getElementById('osum'); if (sum) sum.innerHTML = summary(); };
  const panel = (): string => {
    const all = plan(), mode = store.shopMode ?? 'advies';
    if (tab === 'lessen') return '<p class="note">' + t('Kies een startdoos per hoofdstuk, of tik losse lessen aan. Onderdelen gebruik je opnieuw, dus je koopt ze maar één keer.') + '</p>' +
      '<b>' + t('Startdozen') + '</b><div class="row">' + kits(C).map((k) => '<button class="chip" type="button" data-kit="' + k.chapter + '" title="' + esc(k.items.map((i) => (i.n > 1 ? i.n + ' × ' : '') + C.parts[i.part].name).join(', ')) + '">' + btnIcon('box') + t('Doos ') + k.title + ' · ' + euro(k.cost) + '</button>').join('') + '</div>' +
      '<b>' + t('Of kies losse lessen') + '</b><div class="row"><button class="chip" type="button" data-pick="all">' + btnIcon('check') + t('Alle lessen') + '</button><button class="chip" type="button" data-pick="none">' + btnIcon('x') + t('Geen') + '</button></div>' +
      chapters.map((ch) => {
        const ls = chapterLessons(ch.id).filter((l) => l.parts.length), on = ls.filter((l) => store.order.includes(l.slug)).length;
        return '<details class="card fold opick" data-open="ch' + ch.id + '"><summary>' + t('Hoofdstuk ') + ch.title + ' <small>' + on + '/' + ls.length + '</small></summary><div class="row"><button class="chip head" type="button" aria-pressed="' + (on === ls.length) + '" data-chapter="' + ch.id + '">' + t('Hele hoofdstuk') + '</button>' +
          ls.map((l) => '<button class="chip" type="button" aria-pressed="' + store.order.includes(l.slug) + '" data-lesson="' + l.slug + '">' + (C.lessons.indexOf(l) + 1) + ' · ' + l.title + '</button>').join('') + '</div></details>';
      }).join('') + '<p class="note">' + t('Schakel verkoopt de dozen nog niet zelf. Je bestelt de onderdelen los bij de winkels.') + '</p>';
    if (tab === 'lijst') return !all.length ? '<p class="note">' + t('Kies eerst minstens één les.') + '</p>' :
      (all.some(l => l.id === 'pwr') ? '<label class="check"><input type="checkbox" id="choose-kit"' + (store.kit ? ' checked' : '') + '> ' + t('Ik heb de E23-kit al (met prikbord en draadjes)') + '</label>' : '') +
      filters(all) + '<div id="olist"></div><p class="note">' + t('Vink af wat je al in huis hebt.') + '</p>';
    return (all.length ? '<div class="row omode" role="group" aria-label="' + esc(t('Waar koop je het?')) + '">' + ([['advies', t('Advies')], ['goedkoop', t('Goedkoopst')], ['weinig', t('Minste winkels')]] as const).map(([m, label]) => '<button class="chip" type="button" aria-pressed="' + (mode === m) + '" data-mode="' + m + '">' + label + '</button>').join('') + '</div>' : '') + '<div id="oshops"></div>';
  };
  const draw = (): void => {
    const openNow = new Set([...view.querySelectorAll<HTMLElement>('details[data-open][open]')].map((d) => d.dataset.open));
    if (f.lesson && !store.order.includes(f.lesson)) delete f.lesson;
    let fresh = false;
    for (const l of plan()) if (l.pick.price !== null && store.seen?.[seenKey(l)] === undefined) { (store.seen ??= {})[seenKey(l)] = l.pick.price; fresh = true; }
    if (fresh) save();
    const tabs: [Tab, string][] = [['lessen', btnIcon('book') + t('1. Lessen')], ['lijst', btnIcon('list') + t('2. Lijst')], ['winkels', btnIcon('cart') + t('3. Bestellen')]];
    view.innerHTML =
      '<section class="stack"><h1>' + t('Bestellen') + '</h1><p class="order-all">' + btnIcon('cart') + '<span>' + t('Alles voor een pad in één keer?') + ' ' + PATHS.filter((x) => x.parts || chapterKits(C, x.chapters).length).map((x) => '<a href="#spullen-' + x.key + '">' + x.title + '</a>').join(' · ') + '</span></p><div id="osum"></div>' +
      '<div class="otabs" role="tablist">' + tabs.map(([id, label]) => '<button type="button" role="tab" aria-selected="' + (tab === id) + '" data-tab="' + id + '">' + label + '</button>').join('') + '</div>' +
      '<div class="stack" role="tabpanel">' + panel() + '</div></section>';
    if (tab === 'lijst' && document.getElementById('olist')) drawList();
    drawShops();
    view.querySelectorAll<HTMLDetailsElement>('details[data-open]').forEach((d) => { if (openNow.has(d.dataset.open)) d.open = true; });
  };
  const text = (): string => t('Bestellijst Schakel\nLessen: ') + C.lessons.filter((l) => store.order.includes(l.slug)).map((l) => l.title).join(', ') + '\n\n' +
    groups().map(shopText).join('\n\n') + t('\n\nSubtotaal met bekende prijzen: ') + euro(groups().reduce((s, g) => s + g.sum, 0)) + t(', zonder verzendkosten.');
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const all = C.lessons.filter((l) => l.parts.length).map((l) => l.slug), d = b.dataset;
    if (b.id === 'ocopy') return copy(text(), $('#omsg'), $<HTMLTextAreaElement>('#otext'), t('De bestellijst staat op je klembord.'));
    if (d.copyshop) return copy(shopText(groups()[+d.copyshop]), $('#omsg'), $<HTMLTextAreaElement>('#otext'), t('De lijst voor deze winkel staat op je klembord.'));
    if (d.quick) { const g = groups()[+d.quick]; return copy(quickOrder(g.shop, g.lines)!.text, $('#omsg'), $<HTMLTextAreaElement>('#otext'), t('De bestelnummers staan op je klembord. Plak ze bij Snel bestellen.')); }
    if (b.id === 'oreset') {
      undo = snapshot();
      store.order = []; store.have = {}; store.kit = false; for (const k of ['shopMode', 'extra', 'orders', 'seen'] as const) delete store[k]; store.orderTouched = true;
      for (const k of Object.keys(f)) delete f[k as keyof OrderFilter];
      save(); tab = 'lessen'; draw(); return;
    }
    if (b.id === 'oundo' && undo) { restore(undo); undo = null; save(); tab = 'lijst'; draw(); return; }
    if (d.step && d.id) {
      const id = d.id, now = plan().find((l) => l.id === id)?.n ?? 0, next = Math.max(0, now + +d.step);
      const extra = { ...(store.extra ?? {}) }, diff = next - baseN(id);
      if (diff) extra[id] = diff; else delete extra[id];
      store.extra = extra; save(); drawList(); drawShops(); return;
    }
    if (b.id === 'oextra-reset') { delete store.extra; save(); drawList(); drawShops(); return; }
    if (d.ordered) { (store.orders ??= {})[d.ordered] = { status: 'besteld', at: today() }; save(); drawShops(); return; }
    if (d.unorder && store.orders) { delete store.orders[d.unorder]; save(); drawShops(); return; }
    if (d.arrived) { const g = groups()[+d.arrived]; for (const l of g.lines) store.have[l.id] = true; (store.orders ??= {})[g.shop] = { status: 'binnen', at: today() }; save(); drawShops(); return; }
    if (b.id === 'oshare') {
      const url = location.href.split('#')[0] + '#bestellen-lijst-' + shareCode({ order: store.order, extra: store.extra, kit: store.kit, mode: store.shopMode });
      const nav = navigator as Navigator & { share?: (d: { title: string; url: string }) => Promise<void> };
      if (nav.share) { nav.share({ title: t('Bestellijst Schakel'), url }).catch(() => undefined); return; }
      return copy(url, $('#osay'), $<HTMLTextAreaElement>('#osharetext'), t('De link naar je bestellijst staat op je klembord. Wie hem opent, kan de lijst overnemen.'));
    }
    if (b.id === 'oprintbtn') { document.getElementById('oprint')?.remove(); view.insertAdjacentHTML('beforeend', printHtml()); window.print(); return; }
    if (b.id === 'otake' && incoming) { undo = snapshot(); store.order = incoming.order; store.kit = !!incoming.kit; if (incoming.extra) store.extra = incoming.extra; else delete store.extra; if (incoming.mode) store.shopMode = incoming.mode; else delete store.shopMode; store.orderTouched = true; incoming = null; save(); history.replaceState(null, '', '#bestellen'); tab = 'lijst'; draw(); return; }
    if (b.id === 'oskip') { incoming = null; history.replaceState(null, '', '#bestellen'); drawShops(); return; }
    if (d.tab) { tab = d.tab as Tab; draw(); return; }
    if (b.id === 'ofilter') { drawer = !drawer; $('#odrawer').hidden = !drawer; b.setAttribute('aria-expanded', String(drawer)); return; }
    if (b.id === 'oclear') { for (const k of Object.keys(f)) delete f[k as keyof OrderFilter]; draw(); return; }
    if (d.mode) { store.shopMode = d.mode as ShopMode; delete f.shop; save(); draw(); return; }
    if (d.kit) { store.order = chapterLessons(+d.kit).filter((l) => l.parts.length).map((l) => l.slug); store.orderTouched = true; undo = null; save(); tab = 'lijst'; draw(); return; }
    if (d.pick) store.order = d.pick === 'all' ? all : [];
    else if (d.lesson) store.order = store.order.includes(d.lesson) ? store.order.filter((s) => s !== d.lesson) : [...store.order, d.lesson];
    else if (d.chapter) { const ls = chapterLessons(+d.chapter).filter((l) => l.parts.length).map((l) => l.slug), on = ls.every((s) => store.order.includes(s)); store.order = on ? store.order.filter((s) => !ls.includes(s)) : [...new Set([...store.order, ...ls])]; }
    else return;
    store.orderTouched = true; undo = null;
    save(); draw();
  };
  view.oninput = (e) => { const el = e.target as HTMLInputElement; if (el.id === 'oq') { f.q = el.value; drawList(); } };
  view.onchange = (e) => {
    const el = e.target as HTMLInputElement;
    if (el.id === 'choose-kit') { store.kit = el.checked; save(); drawList(); drawShops(); return; }
    if (el.id === 'oadd') { if (el.value) { store.extra = { ...(store.extra ?? {}), [el.value]: (store.extra?.[el.value] ?? 0) + 1 }; save(); drawList(); drawShops(); } return; }
    if (el.id === 'okind') f.kind = el.value as Kind | '';
    else if (el.id === 'oshop') f.shop = el.value;
    else if (el.id === 'olesson') f.lesson = el.value;
    else if (el.id === 'omax') f.max = el.value ? +el.value : undefined;
    else if (el.id === 'osort') f.sort = el.value as OrderFilter['sort'];
    else if (el.id === 'ohide') f.hideHave = el.checked;
    else if (el.dataset.have) { store.have[el.dataset.have] = el.checked; save(); drawList(); drawShops(); return; }
    else return;
    drawList();
  };
  draw();
}

/* ================= Meer, Over en Wat is er nieuw ================= */
/** De Android-app geeft de site een klein venster op de app: versie en zoeken naar updates. Op het web is dit er niet. */
const inApp = (window as unknown as { SchakelApp?: { version(): string; checkUpdates(): void } }).SchakelApp;
const APK_URL = 'https://github.com/renevanes/schakel/raw/main/app/Schakel.apk';
declare const __HAS_APP__: boolean;
const HAS_APP = typeof __HAS_APP__ !== 'undefined' && __HAS_APP__;

export function renderMore(): void {
  const item = (href: string, title: string, sub: string, ico: string) => '<li><a href="' + href + '">' + uiIcon(ico) + '<span><b>' + title + '</b><small>' + sub + '</small></span></a></li>';
  /* Ingedeeld in groepjes, zodat je snel ziet waar iets staat. Beheer en de bouwtest staan ingeklapt: die zijn niet voor iedereen. */
  view.innerHTML = '<section class="stack"><h1>' + t('Meer') + '</h1>' +
    '<h2 class="more-head">' + t('Jij') + '</h2><ul class="tiles">' +
    item('#account', t('Mijn bouwprofiel'), t('Wissel van bouwer of open je account'), 'profiel') +
    item('#weergave', t('Weergave en leesbaarheid'), t('Licht of donker, meer contrast, grotere tekst en minder beweging'), 'over') +
    item('#sam', t('Sam en voorlezen'), t('Hoe Sam eruitziet, en tempo en stem bij voorlezen'), 'profiel') +
    item('#voortgang', t('Mijn voortgang'), t('Wat je gedaan hebt, en meenemen naar een ander toestel'), 'voortgang') +
    item('#werkplaats', t('Mijn werkplaats'), t('Wat je echt gebouwd hebt, met foto, en je stempels. Te delen met een link.'), 'bouwen') +
    item('#stad', t('Schakelstad'), t('Je voortgang als kaart: elk pad een wijk, elke les een gebouw'), 'leren') +
    '</ul><h2 class="more-head">' + t('Zelf maken en samen doen') + '</h2><ul class="tiles">' +
    item('#proefbord', t('Proefbord'), t('Bouw zelf een schakeling op je scherm, met opdrachten'), 'bouwen') +
    item('#samen', t('Samen maken'), t('Uitdagingen, een galerij en je eigen programma delen met een link of QR-code'), 'profiel') +
    item('#groep', t('Groepen'), t('Voor een klas of club: volg samen de voortgang, zonder accounts'), 'voortgang') +
    reactionsTile(item) +
    '</ul><h2 class="more-head">' + t('Hulp en informatie') + '</h2><ul class="tiles">' +
    '<li><button type="button" class="help-tile" data-lesson-help aria-haspopup="dialog" aria-controls="buddy">' + uiIcon('begrippen') +
    '<span><b>' + t('Leshulp') + '</b><small>' + t('Tips als je vastloopt bij een les') + '</small></span></button></li>' +
    item('#nieuw', t('Wat is er nieuw'), t('Versie ') + VERSION + t(' en alle eerdere wijzigingen'), 'nieuw') +
    item('#lesdoelen', t('Lesdoelen'), t('Welke kerndoelen digitale geletterdheid je met Schakel oefent'), 'leren') +
    item('#over', t('Over Schakel'), t('Voor wie het is, hoe lessen gecontroleerd worden en wat er met je gegevens gebeurt'), 'over') +
    '</ul><details class="card fold"><summary>' + t('Voor beheerders en testers') + '</summary><ul class="tiles">' +
    item('#admin', t('Beheer'), t('Publicaties, lescontrole en chatanalyse'), 'beheer') +
    item('#bouwtest', t('Bouwtest voor testers'), t('Bouw een les echt na en noteer wat er gebeurt'), 'test') +
    '</ul></details></section>' +
    '<section class="card stack"><h2>' + t('Schakel op je telefoon') + '</h2><p>' + t('Zet Schakel op je beginscherm. Dan opent het als een app en werken de lessen ook zonder internet.') + '</p>' +
    (install.event ? '<div class="row"><button class="btn primary" type="button" id="minstall">' + t('Installeer Schakel') + '</button></div>' : '') +
    '<ul class="plain"><li><b>' + t('iPhone of iPad:') + '</b>' + t(' open Schakel in Safari, tik op Deel en kies Zet op beginscherm.') + '</li><li><b>' + t('Android:') + '</b>' + t(' open het menu van Chrome en kies App installeren of Toevoegen aan startscherm.') + '</li></ul>' +
    '<p class="note" id="mstate">' + t('Heb je Schakel één keer met internet geopend, dan staan de lessen op je toestel.') + '</p></section>' +
    (inApp ? '<section class="card stack"><h2>' + t('De app') + '</h2><p>' + t('Versie ') + inApp.version() + '</p><p class="note">' + t('De app werkt zichzelf bij als er een nieuwe versie is.') + '</p><div class="row"><button class="btn" type="button" id="mupdate">' + t('Zoek naar updates') + '</button></div></section>'
      : !HAS_APP ? '' : '<section class="card stack"><h2>' + t('Android-app') + '</h2><p>' + t('Op een Android-telefoon kun je Schakel ook als app installeren. Alles werkt dan zonder internet, en de app werkt zichzelf bij.') + '</p><div class="row"><a class="btn" href="' + APK_URL + '">' + t('Download de app') + '</a></div><p class="note">' + t('Je telefoon vraagt of je apps van buiten de Play Store wilt toestaan. Kies Toestaan voor je browser.') + '</p></section>') +
    '<section class="card stack"><h2>Taal · Language</h2><div class="row"><button class="tog press" type="button" data-lang="nl" aria-pressed="' + (lang === 'nl') + '">Nederlands</button><button class="tog press" type="button" data-lang="en" aria-pressed="' + (lang === 'en') + '">English</button></div>' +
    (lang === 'en' ? '<p class="note">The lessons are translated from Dutch. The shops in the order list are Dutch shops.</p>' : '') + '</section>';
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (b?.dataset.lang === 'nl' || b?.dataset.lang === 'en') { if (b.dataset.lang !== lang) setLang(b.dataset.lang); }
    else if (b?.id === 'mupdate') inApp?.checkUpdates();
    else if (b?.id === 'minstall' && install.event) { void install.event.prompt(); install.event = null; renderMore(); }
  };
  navigator.serviceWorker?.getRegistration().then((r) => { const el = document.getElementById('mstate'); if (r?.active && el) el.textContent = t('De lessen staan op dit toestel. Je kunt ze ook zonder internet doen.'); }).catch(() => { /* geen melding nodig */ });
}

export function renderAbout(): void {
  const first = orderList(C, chapterLessons(1).map((l) => l.slug)).reduce((s, l) => s + (C.parts[l.id].price ?? 0) * l.n, 0);
  view.innerHTML = '<section class="stack"><h1>' + t('Over Schakel') + '</h1><p class="lead">' + t('Schakel is een leerplatform waarmee je snapt hoe techniek werkt: hoe een computer rekent, hoe AI leert, hoe een netwerk werkt en hoe je zelf iets maakt.') + '</p><p class="note" id="visits-week" hidden></p></section>' +
    '<section class="card stack"><h2>' + t('Voor wie') + '</h2><p>' + t('Voor iedereen die wil weten wat er in een computer gebeurt en hoe AI leert. Je kiest zelf hoeveel uitleg je wilt, van gewone woorden tot formules. De eerste hoofdstukken lukken met een beetje hulp; voor de complete computer is geduld nodig.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Hoe lessen gecontroleerd worden') + '</h2><p>' + t('Elke schakeling wordt automatisch nagerekend: of alles goed verbonden is, of er geen kortsluiting in zit en of de lampjes doen wat de les belooft. De lessen zijn nog niet allemaal met echte onderdelen nagebouwd. Daarom heet deze versie bèta. Versie 1.0 komt als elke les echt gebouwd en getest is.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Je gegevens') + '</h2><p>' + t('Gastprofielen en bouwprofielen op dit toestel bewaren je werk in deze browser. Kies je Google-login, dan verzorgt Google de aanmelding. Met een reservekopie bewaar je zelf geselecteerde voortgang bij je account.') + '</p><p>' + t('Reageren gaat via GitHub Discussions. Het reactievak van giscus laadt pas als je op Toon reacties tikt; daarna gelden de regels van GitHub en giscus.') + '</p>' + (accountsOn ? '<p>' + t('Met een Schakel-account bewaart de server van Schakel alleen een gebruikersnaam, de bijnamen van de bouwers en hun voortgang. Geen e-mail en geen echte namen. Wachtwoorden en codes staan er alleen onleesbaar gemaakt in (als hash). Je kunt alles downloaden en het account zelf verwijderen. Een account dat twee jaar niet gebruikt is, gaat vanzelf weg.') + '</p>' : '') +
      (statsOn() ? '<p>' + t('Schakel telt bezoeken met Cloudflare Web Analytics. Dat werkt zonder cookies en zonder iets op je toestel te bewaren. Het telt alleen hoeveel mensen een pagina openen, uit welk land en met wat voor toestel. Niet wie je bent.') + '</p>' +
        '<label class="check"><input type="checkbox" id="stats-off"' + (countMe() ? '' : ' checked') + '> ' + t('Tel mijn bezoeken op dit toestel niet mee') + '</label>' : '') + '</section>' +
    '<section class="card stack"><h2>' + t('Bestellen') + '</h2><p>' + t('Schakel verkoopt zelf geen onderdelen en verdient niets aan de links. De prijzen zijn richtprijzen van de dag waarop ze bekeken zijn.') + '</p></section>' +
    '<section class="card"><h2>' + t('Veelgestelde vragen') + '</h2>' + ([
      [t('Moet ik kunnen solderen?'), t('Nee. Alles steek je in een prikbord. Er komt geen soldeerbout, lijm of gereedschap aan te pas.')],
      [t('Is het gevaarlijk?'), t('Nee, zolang je batterijen of een USB-voeding van 5 volt gebruikt. Daar voel je niets van. Gebruik nooit het stopcontact. Kleine onderdelen zijn niet geschikt voor heel jonge kinderen.')],
      [t('Wat kost het?'), t('De lessen zijn gratis. De bekende prijzen voor Licht tellen op tot ') + euro(first) + t(', plus de drukknoppen, voeding en verzendkosten. Bij Bestellen zie je per les wat je nodig hebt en wat het kost.')],
      [t('Kan er iets stukgaan?'), t('Een lampje of blokje kan stukgaan als het verkeerd om zit of geen stroomrem heeft. Dat is niet erg en hoort bij leren: ze kosten een paar cent. Elke les waarschuwt op het moment dat het ertoe doet.')],
      [t('Mijn prikbord ziet er anders uit'), t('Er bestaan korte en lange prikborden. De lessen gaan uit van een bord met 30 rijen. Op een langer bord werkt alles hetzelfde: tel de rijen vanaf 1.')],
      [t('Het werkt niet. Wat nu?'), t('Elke bouwles heeft een hulp die vraag voor vraag de oorzaak zoekt. Tik bij Test op Nee, nog niet.')],
    ] as const).map(([q, a]) => '<details><summary>' + q + '</summary><p>' + a + '</p></details>').join('') + '</section>' +
    '<section class="card stack"><h2>' + t('Open broncode') + '</h2><p>' + t('De code en alle lessen zijn openbaar onder de MIT-licentie, copyright ESAPE Holding BV. Zie je een fout of heb je een idee? Meld het op ') + '<a href="https://github.com/renevanes/schakel/issues" target="_blank" rel="noopener">' + t('GitHub') + '</a>.</p><p class="note">' + t('Versie ') + VERSION + ' · <a href="#nieuw">' + t('Wat is er nieuw') + '</a></p></section>';
  view.onchange = (e) => { const el = e.target as HTMLInputElement; if (el.id === 'stats-off') setCountMe(!el.checked); };
  void weekLine(document.getElementById('visits-week')!);
}

export function renderNews(): void {
  view.innerHTML = '<section class="stack"><h1>' + t('Wat is er nieuw') + '</h1><p class="lead">' + t('Elke versie van Schakel, met de nieuwste bovenaan.') + '</p>' + (lang === 'en' ? '<p class="note">The release notes are written in Dutch.</p>' : '') + '</section>' +
    LOG.map((v) => '<section class="card stack"><h2>' + t('Versie ') + v.version + '</h2><p class="note">' + new Date(v.date + 'T12:00:00').toLocaleDateString(t('nl-NL'), { day: 'numeric', month: 'long', year: 'numeric' }) + '</p><ul class="plain">' + v.changes.map((c) => '<li>' + c + '</li>').join('') + '</ul></section>').join('');
}

/* ================= Het prikbord ontdekken ================= */
export function boardExplorer(el: HTMLElement): void {
  const cols = ['L+', 'L-', 'a', 'b', 'c', 'd', 'e', '', 'f', 'g', 'h', 'i', 'j', 'R+', 'R-'], rows = 10, found = new Set<string>();
  el.innerHTML = '<div class="board" role="group" aria-label="' + t('Prikbord') + '">' + cols.map((c) => '<span class="bh">' + (c.length === 2 ? (c[1] === '+' ? '+' : '−') : c) + '</span>').join('') +
    Array.from({ length: rows }, (_, r) => cols.map((c) => (c ? '<button type="button" class="hole' + (c.length === 2 ? (c[1] === '+' ? ' plus' : ' min') : '') + '" data-c="' + c + '" data-r="' + (r + 1) + '" aria-label="' + (c.length === 2 ? (c[1] === '+' ? t('plus-rij') : t('min-rij')) : c + (r + 1)) + '"></button>' : '<span class="gap">' + (r + 1) + '</span>')).join('')).join('') +
    '</div><p class="say" id="bmsg" aria-live="polite">' + t('Tik op een gaatje.') + '</p><p class="note" id="bfound"></p>';
  el.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.hole');
    if (!b) return;
    const c = b.dataset.c!, r = b.dataset.r!, rail = c.length === 2, left = 'abcde'.includes(c);
    const animated = !reducedMotion();
    el.querySelectorAll<HTMLElement>('.hole').forEach((h) => {
      const hc = h.dataset.c!, same = rail ? hc === c : hc.length === 1 && h.dataset.r === r && 'abcde'.includes(hc) === left;
      h.classList.toggle('on', same);
      if (animated && same) {
        const distance = rail ? Math.abs(Number(h.dataset.r) - Number(r)) : Math.abs(hc.charCodeAt(0) - c.charCodeAt(0));
        h.getAnimations().forEach(animation => animation.cancel());
        h.animate([{opacity:.42,transform:'scale(.72)'},{opacity:1,transform:'none'}],
          {duration:260,delay:distance*38,fill:'backwards',easing:'ease-out'});
      }
    });
    found.add(rail ? 'rand' : left ? 'links' : 'rechts');
    $('#bmsg', el).textContent = rail ? t('De hele ') + (c[1] === '+' ? t('plus-rij') : t('min-rij')) + t(' zit aan elkaar vast, van boven tot onder.')
      : t('Gat ') + c + r + t(' zit vast aan de andere vier gaatjes van rij ') + r + t(' aan deze kant van de gleuf. De overkant hoort er niet bij.');
    $('#bfound', el).textContent = found.size === 3 ? t('Je hebt alle drie de soorten strips gevonden: de rand, links van de gleuf en rechts ervan.') : found.size + t(' van de 3 soorten strips gevonden.');
  };
}

/* ================= De computer voor Jouw eerste programma ================= */
type Op = 'add' | 'sub' | 'jump' | 'stopz' | 'stop' | 'none';
interface Instr { op: Op; n: number }
const PROG_KEY = 'schakel.programma';

const MODE_KEY = 'schakel.computer-soort';

/** Kies tussen de kleine computer (4-bit) en de computer van Schakel (8-bit), die je ook echt bouwt. */
export function computerSim(el: HTMLElement): void {
  let big = false;
  try { big = localStorage.getItem(scoped(MODE_KEY)) === '8'; } catch { /* klein */ }
  const show = (): void => {
    el.innerHTML = '<div class="row cpu-size" role="group" aria-label="' + t('Welke computer?') + '">' +
      '<button class="chip" type="button" aria-pressed="' + !big + '" data-size="4">' + btnIcon('parts') + t('Klein (4-bit)') + '</button>' +
      '<button class="chip" type="button" aria-pressed="' + big + '" data-size="8">' + btnIcon('chip') + t('Computer van Schakel (8-bit)') + '</button></div>' +
      '<p class="note">' + (big ? t('Dit is de computer die je bouwt in het hoofdstuk De computer van Schakel: 8-bit, 16 plekken geheugen en dezelfde acht opdrachten.') : t('Een kleine computer met vier vakjes en makkelijke opdrachten. Klaar? Probeer dan de computer van Schakel.')) + '</p><div></div>';
    const inner = el.lastElementChild as HTMLElement;
    el.querySelectorAll<HTMLElement>('[data-size]').forEach((b) => b.addEventListener('click', () => {
      big = b.dataset.size === '8';
      try { localStorage.setItem(scoped(MODE_KEY), big ? '8' : '4'); } catch { /* alleen nu */ }
      show();
    }));
    (big ? cpu8Sim : smallComputer)(inner);
  };
  show();
}

function smallComputer(el: HTMLElement): void {
  const OPS: Op[] = ['add', 'sub', 'jump', 'stopz', 'stop', 'none'];
  const name = (o: Op): string => ({ add: t('Tel op'), sub: t('Trek af'), jump: t('Ga naar stap'), stopz: t('Stop als het 0 is'), stop: t('Stop'), none: t('Niets') })[o];
  const empty = (): Instr[] => Array.from({ length: 8 }, () => ({ op: 'none' as Op, n: 1 }));
  const EXAMPLES: [string, Instr[]][] = [
    [t('Tel steeds 1 op'), [{ op: 'add', n: 1 }, { op: 'jump', n: 1 }]],
    [t('Tafel van 3'), [{ op: 'add', n: 3 }, { op: 'jump', n: 1 }]],
    [t('Aftellen vanaf 9'), [{ op: 'add', n: 9 }, { op: 'sub', n: 1 }, { op: 'stopz', n: 1 }, { op: 'jump', n: 2 }]],
  ];
  const GOALS: [string, (h: number[], reg: number, halted: boolean) => boolean][] = [
    [t('Laat de computer stoppen op 10.'), (_, reg, halted) => halted && reg === 10],
    [t('Tel af van 9 naar 0 en stop dan.'), (h, reg, halted) => halted && reg === 0 && h.join(',').includes('9,8,7,6,5,4,3,2,1,0')],
    [t('Laat hem eindeloos tellen in stappen van 2.'), (h) => h.join(',').includes('2,4,6,8,10')],
  ];
  let prog: Instr[] = empty();
  try { const saved = JSON.parse(localStorage.getItem(scoped(PROG_KEY)) ?? 'null') as Instr[] | null; if (Array.isArray(saved) && saved.length === 8) prog = saved; } catch { /* dan een leeg programma */ }
  let pc = 0, reg = 0, halted = false, timer = 0, history: number[] = [], ticks = 0;
  const done = new Set<number>();
  const keep = (): void => { try { localStorage.setItem(scoped(PROG_KEY), JSON.stringify(prog)); } catch { /* alleen voor dit bezoek */ } };
  const reset = (): void => { pc = 0; reg = 0; halted = false; history = []; ticks = 0; };
  const stopRun = (): void => { clearInterval(timer); timer = 0; };

  const step = (): void => {
    if (halted) return;
    const ins = prog[pc];
    ticks++;
    switch (ins.op) {
      case 'add': reg = (reg + ins.n) & 15; history.push(reg); pc = (pc + 1) % 8; break;
      case 'sub': reg = (reg - ins.n) & 15; history.push(reg); pc = (pc + 1) % 8; break;
      case 'jump': pc = ins.n - 1; break;
      case 'stopz': if (reg === 0) halted = true; else pc = (pc + 1) % 8; break;
      case 'stop': halted = true; break;
      default: pc = (pc + 1) % 8;
    }
    if (history.length > 40) history = history.slice(-40);
    GOALS.forEach(([, ok], i) => { if (ok(history, reg, halted)) done.add(i); });
    if (halted) stopRun();
  };

  const draw = (): void => {
    const bits = [8, 4, 2, 1];
    const before = motionSnapshot(el);
    el.innerHTML =
      '<div class="cpu">' +
      '<div class="cpu-parts"><span class="' + (timer ? 'on' : '') + '">' + t('Tikker') + '</span><span>' + t('Teller') + ': ' + t('stap') + ' ' + (pc + 1) + '</span><span>' + t('Rekenblok') + '</span><span>' + t('Register') + ': ' + reg + '</span></div>' +
      '<div class="cpu-out"><span class="bignum lab-motion-value"'+motionMark('cpu-register',reg)+'>' + reg + '</span><span class="lamps">' + bits.map((b) => '<span class="lamp' + (reg & b ? ' on' : '') + '" style="--c:#2fb457"><i></i>' + b + '</span>').join('') + '</span></div>' +
      '<p class="say" aria-live="polite">' + (halted ? t('De computer is gestopt na ') + ticks + t(' tikken.') : ticks ? t('Tik ') + ticks + '. ' + t('Nu aan de beurt: stap ') + (pc + 1) + '.' : t('Zet opdrachten in het geheugen en druk op Start.')) + '</p>' +
      '<div class="row"><button class="btn primary" type="button" data-run>' + (timer ? btnIcon('pause') + t('Pauze') : btnIcon('play') + t('Starten')) + '</button><button class="btn" type="button" data-step>' + btnIcon('step') + t('Eén stap') + '</button><button class="btn" type="button" data-reset>' + btnIcon('again') + t('Opnieuw') + '</button></div>' +
      '<h3>' + t('Het geheugen: jouw programma') + '</h3><ol class="prog">' + prog.map((ins, i) => {
        const num = ins.op === 'add' || ins.op === 'sub' || ins.op === 'jump';
        return '<li class="' + (i === pc && !halted ? 'cur' : '') + '"' + motionMark('instruction-'+i, i === pc && !halted) + '><span class="n">' + (i + 1) + '</span><button class="chip" type="button" data-op="' + i + '">' + name(ins.op) + '</button>' +
          (num ? '<span class="stepper"><button type="button" data-dn="' + i + '" aria-label="' + t('Minder') + '">' + btnIcon('minus') + '</button><b>' + ins.n + '</b><button type="button" data-up="' + i + '" aria-label="' + t('Meer') + '">' + btnIcon('plus') + '</button></span>' : '') + '</li>';
      }).join('') + '</ol>' +
      '<p class="note">' + t('Tik op een opdracht om een andere te kiezen. Met − en + kies je het getal.') + '</p>' +
      '<h3>' + t('Voorbeelden') + '</h3><div class="row">' + EXAMPLES.map(([label], i) => '<button class="chip" type="button" data-ex="' + i + '">' + label + '</button>').join('') + '<button class="chip" type="button" data-clear>' + btnIcon('trash') + t('Leeg geheugen') + '</button></div>' +
      '<h3>' + t('Opdrachten') + '</h3><ul class="goals">' + GOALS.map(([g], i) => '<li class="' + (done.has(i) ? 'ok' : '') + '">' + (done.has(i) ? '✓ ' : '') + g + '</li>').join('') + '</ul></div>';
    highlightMotion(el,before);
  };

  el.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const d = b.dataset, i = Number(d.op ?? d.up ?? d.dn ?? -1);
    if ('run' in d) {
      if (timer) stopRun();
      else { if (halted) reset(); timer = window.setInterval(() => { if (!el.isConnected) return stopRun(); step(); draw(); }, 650); }
    } else if ('step' in d) { stopRun(); if (halted) reset(); step(); }
    else if ('reset' in d) { stopRun(); reset(); }
    else if (d.op) { prog[i] = { op: OPS[(OPS.indexOf(prog[i].op) + 1) % OPS.length], n: prog[i].op === 'jump' ? 1 : prog[i].n }; keep(); }
    else if (d.up) { prog[i].n = Math.min(prog[i].op === 'jump' ? 8 : 15, prog[i].n + 1); keep(); }
    else if (d.dn) { prog[i].n = Math.max(prog[i].op === 'jump' ? 1 : 0, prog[i].n - 1); keep(); }
    else if (d.ex) { stopRun(); reset(); prog = empty(); EXAMPLES[+d.ex][1].forEach((ins, k) => { prog[k] = { ...ins }; }); keep(); }
    else if ('clear' in d) { stopRun(); reset(); prog = empty(); keep(); }
    draw();
  };
  draw();
}
