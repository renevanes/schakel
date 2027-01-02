import { buildThumb, loadLessonArt } from './item-art.ts';
import { klaarScreen } from './klaar.ts';
import { renderOntdekken, renderPlek } from './ontdekken.ts';
import { verderKijken } from './verder-kijken.ts';
import { mountVenster, vensterBalk } from './venster.ts';
import { isPinned, loadNotes, saveNotes, togglePin } from './notities.ts';
import { coverDescription } from './computer-cover.ts';
import { handleStepCopy, leaveLessonLinks, openInsideLesson, readLessonAddress, stepIndex, stepKey, useLessonLinks, type LessonAddress } from './lesson-links.ts';
import { artTeaser, circuitTeaserFrames, mountArtTeaser, mountCircuitTeaser } from './lesson-teaser.ts';
import { reducedMotion } from './display-settings.ts';
import { autoTour } from './rondleiding.ts';
import { renderDisplay, renderSamSettings } from './display-view.ts';
import { renderVoiceHelp } from './speech-view.ts';
import { displaySwitch } from './display-menu.ts';
import { kindTag, lessonCover, lessonTop, phaseBar, workModes, type LessonKind, type PhaseGroup, paceChoice } from './lesson-kind.ts';
import { parseCourseHash, parseLessonHash } from './course-route.ts';
import { renderReactions } from './reacties.ts';
import { pace, setPace } from './pace.ts';
import { skipped } from './lesson-kind.ts';
import { les } from './les-laden.ts';
import { renderField } from './field.ts';
import { projects } from './project-routes.ts';
import { renderPcLesson } from './pc.ts';
import { REKEN_LINKS } from './content/reken-links.ts';
import { renderProjects } from './projects.ts';
import { renderAdmin } from './admin.ts';
import { renderAccount } from './account.ts';
import { restoreGoogle } from './google-account.ts';
import { startSync } from './schakel-account.ts';
import { headAccount, renderAuth } from './auth.ts';
import { earn } from './rewards.ts';
import { renderPractice, reviewToday } from './practice.ts';
import { BoardPlan } from './board-plan.ts';
import { benchList } from './bench.ts';
import { mountBuddy, rememberBuddyLesson, renderSamPage } from './buddy.ts';
import { levelClick } from './level-switch.ts';
/**
 * Schakel: de lessen, het woordenboek en de navigatie. De andere schermen staan in pages.ts.
 * Een les loopt in vaste fasen: doel, proberen, voorspellen, bouwen, testen, snappen, verder.
 * Het vakwoord komt pas na het snappen; de diepgang staat in de laatste fase.
 */
import './fonts.css';
import './styles.css';
import './overzicht.css';
import { allParts, buzzerTones, hidden, num, type Buzzer, type Led, type Leds, type Seg, type State } from './core.ts';
import { speel } from './geluid.ts';
import type { Lesson } from './content/types.ts';
import type { Stage } from './stage.ts';
import { figure } from './art.ts';
import { renderBuildTest } from './bouwtest.ts';
import { realWorldCard } from './real-world.ts';
import { lessonScene, samStairAction, sceneKind } from './lesson-scenes.ts';
import { highlightMotion, motionSnapshot } from './learning-motion.ts';
import { videos } from './content/videos.ts';
import { SELF_BUILD, twinOf } from './content/zelf-bouwen.ts';
import { GAMES, gameIcon } from './games.ts';
import { renderGame } from './games.ts';
import { leaveProefbord, onProefbord, renderProefbord, VARIANTS, type BoardSession } from './proefbord.ts';
import { kijkLesson, kijkOf, pathOfLesson } from './paths.ts';
import { herkomstVoor, lesPlek, onthoudHerkomst, plekKop } from './les-plek.ts';
import { renderRoute } from './route-page.ts';
import { alsoInNote } from './komt-ook-voor.ts';
import { markViewed, plekEinde, questionCounts, viewSummary } from './lesson-progress.ts';
import { renderSamen } from './samen.ts';
import { renderGroups } from './groep.ts';
import { easierButton, levelPill, levelSwitch, snapExtra, type Level } from './levels.ts';
import { renderPuzzle } from './puzzle.ts';
import { renderOnderwerp, renderRoutes } from './onderwerp-page.ts';
import { renderLearn } from './bibliotheek.ts';
import { boardExplorer, computerSim, renderAbout, renderCity, renderLearned, renderHome, renderQuestions, renderQuestion, renderPath, renderPathInfo, renderLevel, renderMore, renderNews, renderOrder, renderProgress } from './pages.ts';
import { stepArts } from './step-art.ts';
import { termArt } from './term-art.ts';
import { wireTips } from './tips.ts';
import { stopSpeaking } from './speech.ts';
import { digitSvg, metaBadges, ioFigure, loopFigure, partStrip, predictFigure, readAloud, screenHero, storyFigure } from './visuals.ts';
import { proefCard } from './proberen.ts';
import { diagramDelen, diagramDoos, diagramFor, diagramLegend, diagramSvg, groupLegend } from './poorten.ts';
import { lampOrder, proefDone, proefHints, proevenFor, stepState } from './proberen-core.ts';
import { bouwKlaar } from './bouw-laden.ts';
import { headNiveaus, levelOf } from './levels.ts';
import { loadBouwLessen, setLevel, levelFor, algemeenBeeld, lesBeeld, $, C, LED_CSS, VERSION, install, uiIcon, lessonById, linkTerms, partRow, rich, save, store, view } from './shared.ts';
import { REPLACED_LESSONS } from './progress-core.ts';
import { lessonTermsSheet, newChipNote, noteBox, notesBar, priorKnowledge, routeTermsNote, renderGlossary, renderSearch, renderTerm, showTermHits, termSheet } from './begrippen.ts';
import { lang, setLang, t } from './i18n.ts';
import { icon, nameLinks, watchIcons } from './icons.ts';
import { ookIn } from './uitstapjes.ts';
import { lesVoet, loadLesVersies } from './les-versies-link.ts';
import { indexedQuestion, readAttempt } from './question-core.ts';
import { attemptFor, extraQuestions, mountQuestion, mountReview, questionSlot, reviewSlot, skipAllRow } from './question-view.ts';
import { annotateChips } from './chip-view.ts';
import { startStats } from './statistiek.ts';
import { PAKKET, ZONDER_DIENSTEN } from './pakket.ts';
import { rebuilt } from './content/nagebouwd.ts';
import { VERPLAATST } from './content/verplaatst.ts';

/* De theorie en de uitleg per les laden pas met de bouwlessen (les-laden.ts). */
type LT = typeof import('./lesson-theory.ts');
const courseCheck: LT['courseCheck'] = (...a) => les().lessonTheory.courseCheck(...a);
const recordCourseCheck: LT['recordCourseCheck'] = (...a) => les().lessonTheory.recordCourseCheck(...a);
const chapterDeeper: LT['chapterDeeper'] = (...a) => les().lessonTheory.chapterDeeper(...a);
const lessonTheory: LT['lessonTheory'] = (...a) => les().lessonTheory.lessonTheory(...a);
const theoryScreens: LT['theoryScreens'] = (...a) => les().lessonTheory.theoryScreens(...a);
const lessonModules: typeof import('./theory.ts')['lessonModules'] = (...a) => les().theory.lessonModules(...a);
const renderModule: typeof import('./theory.ts')['renderModule'] = (...a) => les().theory.renderModule(...a);
const renderExercises: typeof import('./exercises.ts')['renderExercises'] = (...a) => les().exercises.renderExercises(...a);

/** Eerlijk over de les: echt nagebouwd, of alleen op het scherm nagerekend. */
function rebuiltNote(slug: string): string {
  const r = rebuilt(slug);
  if (r) return '<p class="note rebuilt ok">' + t('Deze les is echt nagebouwd op ') + r.date + t(' door ') + r.by + t('. Het werkte.') + '</p>';
  return '<p class="note rebuilt">' + t('Deze les is op het scherm nagerekend, maar nog niet met echte onderdelen nagebouwd. Werkt iets niet? Help mee met de ') + '<a href="#bouwtest">' + t('bouwtest') + '</a>.</p>';
}

/** De namen van de proefbord-opdrachten, voor de knoppen bij de varianten. */
const PROEF_TITLES = (): Record<number, string> => ({ 4: t('Slot met drie knoppen'), 5: t('Deurbel met twee knoppen'), 6: t('Alarm met drie ramen'), 7: t('Traplamp met drie knoppen'), 8: t('Twee lampjes, één knop'), 9: t('Alleen A, niet B') });

type Phase = 'doel' | 'theorie' | 'probeer' | 'voorspel' | 'bouw' | 'test' | 'snap' | 'verder';
const PHASE_KIND: Record<Phase, LessonKind> = { doel: 'doel', theorie: 'uitleg', probeer: 'probeer', voorspel: 'vraag', bouw: 'bouw', test: 'test', snap: 'uitleg', verder: 'extra' };
/** In welke fase van de fasenbalk elke stap valt. Het voorblad (doel) staat er niet in. */
const PHASE_GROUP: Record<Phase, '' | 'uitleg' | 'proberen' | 'bouwen' | 'testen' | 'klaar'> = { doel: '', theorie: 'uitleg', probeer: 'proberen', voorspel: 'proberen', bouw: 'bouwen', test: 'testen', snap: 'klaar', verder: 'klaar' };
const PHASE_GROUP_NAME = (): Record<string, string> => ({ uitleg: t('Uitleg'), proberen: t('Proberen'), bouwen: t('Bouwen'), testen: t('Testen'), klaar: t('Klaar') });

/* ================= Les ================= */
let stage: Stage | BoardPlan | null = null;
let ticker = 0, fastTicker = 0, tapTimer = 0;
/** De snelle tikker tikt ongeveer 700 keer per seconde. Het scherm rekent per 40 milliseconden een pakketje tikken door. */
const FAST_BATCH = 28, FAST_MS = 40;

/** De uitleg in losse zinnen: de eerste groot, de rest als genummerde stapjes. Eén idee per regel leest makkelijker. */
function snapSteps(all: string, level: Level): string {
  const [text, extra] = all.split('\n'), onder = extra ? snapExtra(extra, level) : '';
  const parts = text.match(/[^.!?]+[.!?]+(\s|$)/g)?.map((x) => x.trim()) ?? [text];
  if (parts.length < 3) return '<p class="key">' + text + '</p>' + onder;
  return '<p class="key">' + parts[0] + '</p><ol class="idea">' + parts.slice(1).map((x) => '<li>' + x + '</li>').join('') + '</ol>' + onder;
}

/** Een bouwstap als afvinklijstje: één handeling per regel. Afvinken helpt je bij te houden waar je bent. */
function todo(text: string): string {
  if (text.includes('<ul')) return '<p>' + rich(text) + '</p>';
  const parts = text.split(/(?<=[.!?])\s+(?=[A-Z<\[])/).filter(Boolean);
  /* Een korte eerste zin zonder gaatjes is een kopje, geen handeling. */
  const head = parts.length > 2 && !parts[0].includes('<b>') && parts[0].split(' ').length <= 5 ? '<p class="todo-h">' + rich(parts.shift()!) + '</p>' : '';
  if (parts.length < 2) return head + '<p>' + rich(parts.join(' ')) + '</p>';
  return head + '<ul class="todo">' + parts.map((p) => '<li><label><input type="checkbox"><span>' + rich(p) + '</span></label></li>').join('') + '</ul>';
}

function controls(L: Lesson, st: State, out: Leds): string {
  const groups: Record<string, Lesson['inputs']> = {};
  for (const i of L.inputs) { if (i.kind === 'clock' || i.kind === 'fast') continue; const k = i.kind === 'bit' && i.id.length > 1 ? i.id[0] : '_' + i.id; (groups[k] ??= []).push(i); }
  const press = L.inputs.some((i) => i.kind === 'press'), single = Object.keys(groups).every((k) => k[0] === '_');
  const inputs = Object.entries(groups).map(([k, g]) => {
    if (k[0] !== '_') return '<div class="group"><span>' + (L.numbers?.[k] ?? k) + ' = ' + num(st, k) + '</span>' + g.map((i) => '<button class="tog" type="button" aria-pressed="' + !!st[i.id] + '" data-in="' + i.id + '"><span>' + (st[i.id] ? 1 : 0) + '</span><small>' + (1 << (+i.id[1] - 1)) + '</small></button>').join('') + '</div>';
    const i = g[0], on = !!st[i.id];
    return i.kind === 'press'
      ? '<button class="tog press" type="button" aria-pressed="' + on + '" data-in="' + i.id + '">' + i.label + '<small>' + (on ? i.on ?? t('ingedrukt') : i.off ?? t('los')) + '</small></button>'
      : '<div class="group"><span>' + i.label + '</span><button class="tog" type="button" aria-pressed="' + on + '" data-in="' + i.id + '"><span>' + (on ? 1 : 0) + '</span><small>' + t('draadje') + '</small></button></div>';
  }).join('');
  const leds = allParts(L).filter((p): p is Led => p.t === 'led'), segs = allParts(L).filter((p): p is Seg => p.t === 'seg');
  const lamp = (p: Led) => '<span class="lamp' + (out[p.id] ? ' on' : '') + '" data-led="' + p.id + '" style="--c:' + LED_CSS[p.color] + '"><i></i>' + (p.label ?? t('lampje')) + '</span>';
  const sets = Object.entries(L.numbers ?? {}).map(([k, name]) => {
    const g = leds.filter((p) => numberOf(L, p.id) === k).sort((a, b) => +b.id.slice(1) - +a.id.slice(1));
    return g.length ? '<div class="lampset"><span>' + name + ' = <b data-sum="' + k + '">' + lampSum(L, k, out) + '</b></span><div class="lamps">' + g.map(lamp).join('') + '</div></div>' : '';
  }).join('');
  return (inputs ? '<div class="inputs' + (press || single ? ' row' : '') + (single ? ' bits' : '') + '">' + inputs + '</div>' : '') + sets +
    '<div class="lamps">' + segs.map((p) => digitSvg(p.id, out)).join('') + lampOrder(leds.filter((p) => !numberOf(L, p.id))).map(lamp).join('') + '</div>' +
    buzzers(L, st) + '<p class="say" aria-live="polite">' + L.say(st, out) + '</p>';
}

/** Elke zoemer met zijn toon, en een knop om die toon te horen. De toon rekent buzzerTones uit de schakeling zelf uit. */
function buzzers(L: Lesson, st: State): string {
  const list = allParts(L).filter((p): p is Buzzer => p.t === 'buzzer');
  if (!list.length) return '';
  const tones = buzzerTones(L, st);
  return list.map((p) => '<div class="buzz"><span class="lamp' + (tones[p.id] ? ' on' : '') + '" style="--c:#8a4fd3"><i></i>' + t('zoemer') + ' ' + p.id + '</span><b>' +
    (tones[p.id] ? Math.round(tones[p.id]).toLocaleString(lang === 'en' ? 'en-GB' : 'nl-NL') + ' Hz' : t('stil')) + '</b><button class="btn ghost" type="button" data-hear="' + p.id + '"' + (tones[p.id] ? '' : ' disabled') + '>' + icon('play') + t('Speel de toon') + '</button></div>').join('');
}

/** De letter van het getal waar dit lampje bij hoort, of niets. R3 hoort bij R en is 4 waard. */
function numberOf(L: Lesson, id: string): string {
  const m = /^([A-Z])(\d)$/.exec(id);
  return m && L.numbers?.[m[1]] ? m[1] : '';
}
function lampSum(L: Lesson, k: string, out: Leds): number {
  return allParts(L).reduce((s, p) => s + (p.t === 'led' && numberOf(L, p.id) === k && out[p.id] ? 1 << (+p.id.slice(1) - 1) : 0), 0);
}

/** Oefenen en spelen bij een les: de opdrachten van de theoriekaarten en het spelletje dat erbij hoort. */
function practiceCard(L: Lesson): string {
  const mods = lessonModules(L.slug), games = GAMES().filter(g => mods.some(m => m.game === g.key));
  if (!mods.length) return '';
  return '<div class="card stack"><h3>' + t('Oefen en speel') + '</h3>' + nameLinks([
    ...mods.map(m => ({ href: '#theorie-' + m.slug, ic: icon('book'), title: t('Kaarten en vragen: ') + m.title })),
    ...mods.map(m => ({ href: '#meer-oefenen-' + m.slug, ic: icon('again'), title: t('Oefen meer: ') + m.title })),
    ...games.map(g => ({ href: '#spel-' + g.key, ic: gameIcon(g.key), title: t('Speel: ') + g.title }))]) + '</div>';
}

function renderLesson(id: number, work?: 'real' | 'digital'): void {
  const found = lessonById(id);
  if (!found) return renderLearn();
  const L: Lesson = found;
  const path = pathOfLesson(L);
  let level = levelFor(L.slug);
  lesBeeld(L.slug);
  /* Een les staat pas op Bezig als je echt begint (na het voorblad), niet als je hem alleen bekijkt. Zie remember() in render. */
  /* Een rondleiding laat onderdelen zien op het bord, zonder proberen en testen. */
  const tour = !!L.tour, built = L.steps.length > 0, last = L.steps.length - 1;
  const theoryItems = theoryScreens(lessonTheory(L));
  const phases: Phase[] = tour ? ['doel', 'bouw', 'voorspel', 'snap', 'verder'] : built ? ['doel', 'probeer', 'voorspel', 'bouw', 'test', 'snap', 'verder'] : ['doel', 'probeer', 'voorspel', 'snap', 'verder'];
  if (theoryItems.length) phases.splice(1, 0, 'theorie');
  /* De stappenstrook: elke theoriekaart is een eigen stop, de andere fasen één stop. */
  const stops = phases.flatMap((phase, i) => phase === 'theorie' ? theoryItems.map((item, n) => ({ ph: i, th: n, kind: item.kind, label: item.label, mini: true })) :
    [{ ph: i, th: 0, mini: false, kind: PHASE_KIND[phase], label: tour && phase === 'bouw' ? t('Bekijk') : phase === 'voorspel' ? t('Voorspel') : '' }]);
  /* Sla alle vragen over: de rest van deze les komen er geen vragen meer. Aan het eind kun je ze alsnog maken. */
  let noQuestions = false;
  const isSkipped = (stop: typeof stops[number]) => noQuestions && stop.kind === 'vraag' || phases[stop.ph] === 'theorie' && skipped(theoryItems[stop.th], pace());
  /** Waar je nu bent in de strook. */
  const here = () => stops.findIndex(stop => stop.ph === ph && stop.th === (phases[ph] === 'theorie' ? th : 0));
  /* De fasenbalk: de stops samen in vijf benoemde fasen. Een bouwles telt elke bouwstap als een eigen stapje. */
  const units = (n: number) => phases[stops[n].ph] === 'bouw' ? Math.max(1, L.steps.length) : 1;
  const unitStart = (n: number) => stops.slice(0, n).reduce((sum, _, i) => sum + units(i), 0);
  const groups: PhaseGroup[] = [];
  stops.forEach((stop, n) => {
    const phase = phases[stop.ph], name = PHASE_GROUP[phase];
    if (!name) return;
    const kind: LessonKind = name === 'uitleg' ? 'uitleg' : name === 'proberen' ? 'probeer' : name === 'bouwen' ? 'bouw' : name === 'testen' ? 'test' : 'klaar';
    const label = name === 'bouwen' && tour ? t('Bekijken') : PHASE_GROUP_NAME()[name];
    const last = groups.at(-1);
    if (last && last.label === label) { last.units += units(n); last.skip = last.skip && isSkipped(stop); }
    else groups.push({ kind, label, target: n, units: units(n), start: unitStart(n), skip: isSkipped(stop) });
  });
  const position = () => phases[ph] === 'doel' ? -1 : unitStart(here()) + (phases[ph] === 'bouw' ? step : 0);
  const totalUnits = unitStart(stops.length);
  /* Waar je de vorige keer was. Op het voorblad kun je daar verder gaan. */
  const saved = store.at?.[L.slug];
  const savedStop = saved ? stops.findIndex(stop => phases[stop.ph] === saved.p && stop.th === (saved.p === 'theorie' ? saved.th : 0)) : -1;
  const canResume = savedStop > 0 && !(store.done[L.slug] && PHASE_GROUP[phases[stops[savedStop].ph]] === 'klaar');
  const resumeLabel = () => {
    if (!saved || savedStop < 0) return '';
    const at = unitStart(savedStop) + (saved.p === 'bouw' ? Math.min(saved.step, last) : 0), g = groups.find(x => at >= x.start && at < x.start + x.units);
    return g ? g.label + (g.units > 1 ? t(', stap ') + (at - g.start + 1) + t(' van ') + g.units : '') : '';
  };
  /** Onthoud waar je bent, zodat de les op Bezig staat en je later verder kunt gaan. */
  const remember = () => {
    if (phases[ph] === 'doel') return;
    const now = { p: phases[ph], th, step, n: position() + 1, of: totalUnits }, old = store.at?.[L.slug];
    if (old && old.p === now.p && old.th === now.th && old.step === now.step) return;
    (store.started ??= {})[L.slug] = Date.now(); (store.at ??= {})[L.slug] = now; save();
  };
  /** Bij Klaar is de les af, ook als je niet meer op Les klaar tikt. */
  const finish = () => { if (store.done[L.slug]) return; const tw = twinOf(L.slug); if (tw) store.done[tw.slug] = true; lessonReward = earn('lesson', L.slug); };
  /* De volgende les volgt de ingang (vraag, route), anders het pad: na de laatste les van een hoofdstuk komt de eerste van het volgende. */
  const plek = lesPlek(C, L.slug, readLessonAddress(location.hash).via, '#pad-' + path.key, herkomstVoor(location.hash)), after = plek.volgende;
  /** Zo ver ben je: per fase welke schermen je al hebt gezien, en hoeveel vragen je hebt beantwoord. */
  const progressCard = () => {
    const parts = new Map<string, string[]>();
    stops.forEach(stop => {
      const phase = phases[stop.ph], name = PHASE_GROUP[phase];
      if (!name || name === 'klaar') return;
      const label = name === 'bouwen' && tour ? t('Bekijken') : PHASE_GROUP_NAME()[name], keys = parts.get(label) ?? [];
      if (phase === 'bouw') L.steps.forEach((_, i) => keys.push(keyOf('bouw', i)!)); else keys.push(keyOf(phase, stop.th)!);
      parts.set(label, keys);
    });
    const counts = questionCounts(L.slug, lessonQuestions);
    if (store.done[L.slug] && counts.answered === counts.total) return '';
    return viewSummary(L.slug, [...parts].map(([label, keys]) => ({ label, keys })), counts, hrefFor(stops.findIndex(stop => phases[stop.ph] === 'verder')));
  };
  const buildAt = phases.indexOf(built && !tour ? 'bouw' : 'probeer');
  const partNames = L.parts.length ? benchList(L) : "";
  const scene = sceneKind(L.slug);
  let sceneBoard = false;
  /* De proeven in de fase Proberen: één tegelijk, met Doe, Wat je ziet en Waarom. */
  const proeven = proevenFor(L.slug), proefOpen = new Set<number>();
  let proefAt = 0, proefTimer: ReturnType<typeof setTimeout> | undefined, proefJust = false, proefSheet = false, proefRest: State[] = [];
  /** Stop met afspelen. De standen die nog kwamen, gaan meteen: zo blijft er geen knop half ingedrukt staan. */
  const stopProef = () => {
    clearTimeout(proefTimer); proefTimer = undefined;
    for (const step of proefRest.splice(0)) setState(stepState(L, step, st));
  };
  /** Is de proef van nu gelukt? Dan komen Wat je ziet en Waarom erbij. */
  const checkProef = (): boolean => {
    if (phases[ph] !== 'probeer' || !proeven.length || proefOpen.has(proefAt) || !proefDone(L, proeven[proefAt], st, leds)) return false;
    proefOpen.add(proefAt); proefJust = true; proefSheet = false; return true;
  };
  /** Laat het zien: de standen van de proef om de beurt, zodat je ziet wat er verandert. */
  const playProef = () => {
    stopProef();
    proefRest = [...proeven[proefAt]?.zet ?? []];
    const wait = Math.max(60, Math.min(650, 4000 / Math.max(1, proefRest.length)));
    /* Speel de proef helemaal af, ook als hij halverwege al gelukt is: een knop die even ingedrukt wordt, moet ook weer los. */
    const next = () => {
      const step = proefRest.shift();
      if (!step || !card.isConnected || phases[ph] !== 'probeer') { proefTimer = undefined; proefRest = []; return; }
      setState(stepState(L, step, st)); render('[data-proef-show]');
      proefTimer = proefRest.length ? setTimeout(next, reducedMotion() ? 0 : wait) : undefined;
    };
    next();
  };
  /* Bij Proberen open je de schakeling in lagen (wens Rene, 15 dec 2026: "een doosje dat je verder kunt openen").
   * Plaatje (als de les er een heeft), Doos (per lampje zijn vraag), Delen (per vraag een deeldoosje) en Poorten (Van binnen, in de kleur van de vraag).
   * Een proef kan een laag kiezen (Proef.laag); daarna kies je zelf. */
  type DiaView = 'plaatje' | 'doos' | 'delen' | 'poorten';
  const diagram = diagramFor(L.slug);
  const diaViews = (): DiaView[] => diagram ? [...(scene && !diagram.geenPlaatje ? ['plaatje' as const] : []), 'doos', ...(diagram.lamps.length > 1 ? ['delen' as const] : []), 'poorten'] : [];
  let chosenView: DiaView | undefined;
  const diaView = (): DiaView => {
    const want = chosenView ?? proeven[proefAt]?.laag ?? (scene && !diagram?.geenPlaatje ? 'plaatje' : 'doos');
    return diaViews().includes(want) ? want : 'poorten';
  };
  const showDiagram = () => !!diagram && phases[ph] === 'probeer';
  const inside = () => showDiagram() && diaView() !== 'plaatje';
  const inputLabels = () => Object.fromEntries(L.inputs.map(i => [i.id, i.label]));
  const VIEW_TAB: Record<DiaView, [string, string]> = { plaatje: ['eye', 'Plaatje'], doos: ['box', 'Doos'], delen: ['grid', 'Delen'], poorten: ['chip', 'Poorten'] };
  const diagramFigure = (out: Leds = {}) => {
    if (!diagram) return '';
    const view = diaView(), views = diaViews();
    const tab = (v: DiaView) => '<button type="button" class="dia-tab" data-dia-view="' + v + '" aria-pressed="' + (v === view) + '">' + icon(VIEW_TAB[v][0]) + t(VIEW_TAB[v][1]) + '</button>';
    const deeper = views[views.indexOf(view) + 1];
    const open = deeper && view !== 'plaatje' ? '<button type="button" class="link dia-open" data-dia-view="' + deeper + '">' + icon('zoomin') + t('Open verder') + '</button>' : '';
    const body = view === 'plaatje' ? lessonScene(L,st,out,sam.floor,sam.walk,true,sam.gesture,sam.arrived) :
      view === 'doos' ? '<div class="card dia">' + diagramDoos(diagram, st, L.slug, inputLabels()) + open + '</div>' :
      view === 'delen' ? '<figure class="card dia">' + diagramDelen(diagram, st, L.slug, inputLabels()) + open + '</figure>' :
      '<figure class="card dia">' + diagramSvg(diagram, st, proeven[proefAt]?.kijk ?? [], inputLabels(), L.slug) + '<figcaption>' + groupLegend(diagram, L.slug) + diagramLegend(diagram) + '</figcaption></figure>';
    return '<div class="dia-wrap" data-dia><div class="dia-tabs" role="group" aria-label="' + t('Kies hoe ver je de schakeling openmaakt') + '">' + views.map(tab).join('') + '</div>' + body + '</div>';
  };
  const scenePanel = (out: Leds) => showDiagram() ? diagramFigure(out) : lessonScene(L,st,out,sam.floor,sam.walk,true,sam.gesture,sam.arrived);
  const sceneControls = (out: Leds) => scene === 'stairs' && !inside() ?
    scenePanel(out) :
    scenePanel(out) + '<div class="card stack' + (inside() ? ' no-lamps' : '') + '">' + controls(L,st,out) + '</div>';
  let buildReward = "", lessonReward = "";
  const prediction = indexedQuestion('predict', L.predict.q, L.predict.opts, L.predict.a, L.predict.why);
  const checkQuestion = courseCheck(L);
  const checkOpen = () => !!checkQuestion && !readAttempt(checkQuestion, attemptFor(L.slug, checkQuestion)).first;
  const lessonQuestions = [...(checkQuestion ? [checkQuestion] : []), prediction, ...extraQuestions(L.slug)];
  const savedPrediction = readAttempt(prediction, attemptFor(L.slug, prediction)).first;
  let predictionShown = false;
  let ph = 0, th = 0, step = 0, st: State = {}, predicted: number | null = savedPrediction ? Number(savedPrediction[0]) : null, helpAt = -1, helpFix = false;
  const editable = onProefbord(L), checks = new Map<number, Set<number>>(), testSeen = new Set<string>();
  let workPref = work, digital = work === 'digital' || (!work && !built), onlineMode: 'bouw' | 'speel' = 'bouw', editExtra = false, moreExtra = false, pbHost: HTMLElement | null = null, pbOn = '', session: BoardSession | undefined;
  const keyOf = (p: Phase, i = 0) => p === 'doel' ? undefined : stepKey(p, p === 'bouw' || p === 'theorie' ? i : undefined);
  const links = useLessonLinks('les-' + id, address => {
    stopProef(); sam.cancel(); stopSpeaking();
    applyAddress(address); render(undefined, true); window.scrollTo(0, 0);
    const heading = card.querySelector<HTMLElement>('h1, h2, .count');
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
  }, plek.via?.waarde);
  const hrefFor = (target: number) => links.href(keyOf(phases[stops[target].ph], stops[target].th), workPref);
  const currentKey = () => phases[ph] === 'test' && helpAt >= 0 ?
    stepKey('test-hulp', helpAt) + (helpFix ? '-oplossing' : '') : keyOf(phases[ph], phases[ph] === 'theorie' ? th : step);
  function applyAddress({step: key, work: mode}: LessonAddress): void {
    workPref = mode;
    digital = mode === 'digital' || (!mode && !built);
    th = 0; step = 0; helpAt = -1; helpFix = false;
    const theory = stepIndex(key, 'theorie', theoryItems.length), build = stepIndex(key, 'bouw', L.steps.length);
    const help = stepIndex(key?.replace(/-oplossing$/, ''), 'test-hulp', L.help.length + 1);
    const simple = key ? phases.find(p => p !== 'bouw' && p !== 'theorie' && keyOf(p) === key) : undefined;
    const to = theory >= 0 ? 'theorie' : build >= 0 ? 'bouw' : help >= 0 ? 'test' : simple ??
      (!key && mode ? (built ? 'bouw' : 'probeer') : 'doel');
    ph = Math.max(0, phases.indexOf(to));
    if (theory >= 0) th = theory;
    if (build >= 0) step = build;
    if (phases[ph] === 'test' && !(digital && editable)) { helpAt = help; helpFix = !!key?.endsWith('-oplossing') && help >= 0; }
  }
  let conceptualDemo: HTMLElement | null = null;
  const working = () => built ? phases[ph] === 'bouw' || phases[ph] === 'test' : phases[ph] === 'probeer';
  /* De lampjes volgen uit de stand van nu en, bij schakelingen met geheugen, uit die van vlak daarvoor. */
  let leds: Leds = L.logic(st, {}, st);
  const setState = (to: State) => { leds = L.logic(to, leds, st); st = to; };

  document.body.classList.add('lesmodus');
  view.innerHTML =
    lessonTop(plek.sluit, L.title, '', levelSwitch(level)) +
    '<div id="lesson-modes" class="stack"></div>' +
    '<div class="les-body">' + (built ? '<div class="stage" id="stage" hidden><div class="views"><button type="button" data-view="top">' + icon('grid') + t('Van boven') + '</button><button type="button" data-view="all">' + icon('cube') + t('Hele bord') + '</button></div><span class="hint">' + t('Sleep om te draaien') + '</span></div>' : '') +
    '<section id="card" class="stack"></section></div>';
  view.classList.add('les');
  const card = $('#card');
  const sam = samStairAction(card, render, key => setState({ ...st, [key]: !st[key] }));
  const nav = (primary: string, back = true) => '<div class="row">' + (back && ph > 0 ? '<button class="btn" type="button" data-go="-1">' + t('Terug') + '</button>' : '') + '<button class="btn primary" type="button" data-go="1">' + primary + '</button></div>';

  /* Een extra bouwles in een ander pad: eerst kennismaken met de spullen en het prikbord (keuze Rene, 2 jan 2027). */
  const eerstPrikbord = (): string => {
    const eerst = ['je-spullen', 'het-prikbord'].map((slug) => C.lessons.find((l) => l.slug === slug)!);
    return '<div class="prior"><b>' + icon('wrench') + t('Een extra bouwles') + '</b><p class="note">' + (eerst.every((l) => store.done[l.slug]) ? t('Je kent het prikbord al, dus je kunt meteen beginnen.') : t('Nog nooit iets op een prikbord gebouwd? Doe dan eerst deze twee korte lessen uit Computer bouwen.')) + ' ' + t('Deze les telt niet mee voor Kern.') + '</p>' +
      (eerst.every((l) => store.done[l.slug]) ? '' : nameLinks(eerst.map((l) => ({ href: '#les-' + l.id, title: l.title })))) + '</div>';
  };
  function body(phase: Phase, out: Leds): string {
    switch (phase) {
      case 'doel': {
        const computer = path.key === 'computer';
        const playable = scene === 'stairs' || !!(scene && circuitTeaserFrames(L).length > 1);
        const staticArt = () => lessonScene(L, {}, L.logic({}, {}, {}), 'down', false, false) || ioFigure(L) || storyFigure(L) || screenHero(L) || loopFigure(L) || (computer ? buildThumb(L) : '');
        const hero = playable ? '<div data-circuit-teaser data-teaser-auto></div>' : artTeaser(staticArt());
        return lessonCover({
          title: L.title, goal: L.goal, learn: L.intro.learn,
          description: computer ? L.intro.cover ?? coverDescription(L.goal, L.intro.learn, L.intro.what, L.intro.happens) : L.intro.cover,
          facts: computer ? metaBadges(L, true, 'essentials') : undefined, showSteps: computer,
          plek: plekKop(plek), pills: (L.own ? '<span class="pill own">' + t('Je bouwt hier zelf wat er in een chip zit') + '</span>' : '') + (store.done[L.slug] ? '<span class="pill ok">' + t('Klaar') + '</span>' : '') + levelPill(level),
          technical: level === 'ontdekker' ? '' : '<p class="tech-name">' + L.tech + '</p>',
          media: hero,
          options: (computer ? '' : metaBadges(L, true) + eerstPrikbord()) + newChipNote(L) + routeTermsNote(L.slug) + alsoInNote(L.slug) + priorKnowledge(L) + buildChoice(L) +
            (tour ? '<p class="cover-all-parts">' + icon('cart') + '<span>' + t('Heb je al ervaring en wil je alles in één keer zien of bestellen?') + ' <a href="#spullen-' + path.key + '">' + t('Alle spullen voor dit pad') + '</a></span></p>' : '') +
            (L.parts.length && built && !tour ? '<details class="cover-parts cover-fold"><summary>' + icon('parts') + '<span><b>' + t('Dit heb je nodig') + '</b><small>' + partsLine(L) + '</small></span></summary>' + benchList(L, true) + '<button class="link" type="button" data-order>' + icon('cart') + t('Zet op mijn bestellijst') + '</button></details>' : ''),
          pace: theoryItems.length && !canResume ? paceChoice(pace(), built && !tour ? t('Meteen bouwen') : t('Meteen proberen')) : '',
          start: canResume ? '<p class="resume-at">' + t('Je was bij: ') + '<b>' + resumeLabel() + '</b></p><button class="btn primary" type="button" data-resume>' + icon('play') + t('Ga verder') + '</button><button class="link restart" type="button" data-go="1">' + icon('again') + t('Begin de les opnieuw') + '</button>' :
            '<button class="btn primary" type="button" data-go="1">' + icon('play') + (store.done[L.slug] ? t('Doe de les opnieuw') : t('Start de les')) + '</button>',
          groups, href: hrefFor, extra: progressCard() + realWorldCard(L) + ookIn(L.slug) + lesVoet(L.slug) +
            (videos[L.slug] && lang === 'nl' ? '<details class="card fold vid"><summary>' + t('Bekijk de video') + ' · ' + videos[L.slug].seconds + ' s</summary><video controls playsinline preload="none" poster="' + videos[L.slug].poster + '" src="' + videos[L.slug].src + '"></video></details>' : ''),
        });
      }
      case 'theorie': {
        const item = theoryItems[th];
        return item.html + '<div class="row"><button class="btn" type="button" data-go="-1">' + icon('back') + t('Terug') + '</button><button class="btn primary" type="button" data-go="1">' + (item.kind === 'vraag' && checkOpen() ? t('Sla over') : icon('next') + t('Verder')) + '</button></div>' +
          (item.kind === 'vraag' && predicted === null ? skipAllRow(!checkOpen()) : '<p class="note"><button class="link" type="button" data-jump>' + icon('wrench') + (built && !tour ? t('Sla de theorie over en ga bouwen') : t('Sla de theorie over en ga proberen')) + '</button></p>');
      }
      case 'probeer':
        if (!built && !digital) {
          const physical: Record<string, string> = {
            board: t('Pak je losse prikbord zonder voeding. Zoek rij 5 en wijs a5, c5 en f5 aan. Voorspel welke twee gaatjes verbonden zijn. Wissel naar Op het scherm en tik op a5 om te controleren.'),
            bits: t('Leg vijf muntjes of lampkaarten naast elkaar: 16, 8, 4, 2 en 1. Kop is aan, munt is uit. Maak 13, draai één munt om en lees het nieuwe getal. Controleer het daarna op het scherm.'),
            computer: t('Deze simulatie heeft geen identiek bouwbord. In Eerste programma kun je wél met echte onderdelen vier opdrachten laten uitvoeren. Doorloop ze en vergelijk het werkgetal met de toonrij.'),
          };
          const real = C.lessons.find(l => l.slug === 'eerste-programma');
          return '<h2>' + t('Doe het naast je scherm') + '</h2><p>' + (physical[L.play ?? ''] ?? L.tryText) +
            '</p>' + (L.play === 'computer' && real ? nameLinks([{ href: '#les-' + real.id + '?werk=real', ic: icon('wrench'), title: real.title }]) : '') + nav(t('Verder'));
        }
        {
          const boardLink = '<button class="link scene-board-link" type="button" aria-expanded="' + sceneBoard +
            '" aria-controls="stage" data-scene-board>' + (sceneBoard ? t('Verberg het prikbord') : t('Bekijk ook het prikbord')) + '</button>';
          const work = scene ?
            sceneControls(out) + (proeven.length ? '' : '<p>' + rich(L.tryText) + '</p>') + boardLink :
            (proeven.length ? '' : '<p>' + rich(L.tryText) + '</p>') + (L.play === 'bits' ? '<div class="card stack" id="bits"></div>' : L.play === 'board' ? '<div class="card stack" id="board"></div>' : L.play === 'computer' ? '<div class="card stack" id="computer"></div>' : diagramFigure() + '<div class="card stack' + (inside() ? ' no-lamps' : '') + '">' + controls(L, st, out) + '</div>') + (diagram && built ? boardLink : '');
          /* Proef en opdracht samen in één scherm (keuze Rene, 15 dec 2026): de opdracht staat vast bovenin, de tekening en de knoppen eronder.
           * Na het lukken schuift de uitleg van onder omhoog. Op een breed scherm staan opdracht en tekening naast elkaar. */
          if (!proeven.length) return '<h2>' + t('Probeer het eerst') + '</h2>' + work + nav(t('Verder'));
          return '<h2 class="sr-only">' + t('Probeer het eerst') + '</h2><div class="probeer-a"><div class="pa-proef">' + proefCard(L, proeven, proefAt, proefOpen, rich, proefSheet) + '</div>' +
            '<div class="pa-work">' + work + '</div></div>' + nav(t('Verder'));
        }
      case 'voorspel': {
        const p = L.predict, answered = predicted !== null;
        return '<h2>' + t('Wat denk jij?') + '</h2>' + predictFigure(L, answered) + questionSlot() +
          (answered && built && p.set ? '<div class="card stack">' + (scene ? lessonScene(L,st,out,sam.floor,false,false) : '') + controls(L, st, out) + '</div>' : '') +
          nav(answered ? (built && !tour ? t('Nu zelf bouwen') : t('Verder')) : t('Sla over'));
      }
      case 'bouw': {
        const s = L.steps[step];
        const onScreen = digital && editable;
        return '<div class="build-step-content stack">' +
          (step === 0 && !tour && !onScreen ? '<details class="card plan"><summary>' + t('Leg dit klaar') + '</summary>' + partNames + '</details>' : '') +
          '<div class="card step"><div class="count"><span>' + (tour ? t('Onderdeel ') : t('Stap ')) + (step + 1) + t(' van ') + L.steps.length + '</span><span class="dots">' + L.steps.map((_, i) => '<i class="' + (i <= step ? 'on' : '') + '"></i>').join('') + '</span></div>' +
          (tour || s.kept || onScreen ? '' : partStrip(s.add)) + (tour || onScreen ? '<p>' + rich(s.text) + '</p>' : todo(s.text)) +
          (tour ? (digital ? '' : '<p class="note">' + t('Pak dit onderdeel en vergelijk het met de afbeelding.') + '</p>') + figure(s.add[0]?.t, s.add[0]?.t === 'chip' ? s.add[0].type : undefined) + '<p class="why"><b>' + t('Waar is het voor?') + '</b> ' + s.why + '</p><p class="why"><b>' + t('Goed om te weten:') + '</b> ' + s.without + '</p>'
            : '<p class="why"><b>' + t('Waarom?') + '</b> ' + s.why + '</p>' + (onScreen ? '' : termArt(stepArts(L.steps)[step] ?? '', true)) + '<details class="more"><summary>' + t('En als je dit weglaat?') + '</summary><p>' + s.without + '</p></details>') +
          '</div></div><div class="row"><button class="btn" type="button" data-step="-1">' + (step === 0 ? t('Terug') : t('Vorige')) + '</button><button class="btn primary" type="button" data-step="1">' + (step === last ? (tour ? t('Verder') : t('Klaar met bouwen')) : tour ? t('Volgende') : t('Volgende stap')) + '</button></div>' +
          (onScreen ? '<div id="pb-slot"></div>' : '') + (tour || onScreen ? '' : '<p class="note">' + t('Nog geen onderdelen? Kijk gerust mee. Bij ') + '<a href="#bestellen">' + t('Bestellen') + '</a>' + t(' stel je je lijst samen.') + '</p>') + (tour || step !== 0 ? '' : rebuiltNote(L.slug));
      }
      case 'test':
        if (digital && editable) return '<h2>' + t('Werkt het?') + '</h2><p>' + t('Bedien je proefbord en kijk wat er gebeurt. Onder het bord zie je welke controle Schakel uitvoert.') + '</p><div id="pb-slot"></div>' +
          '<div class="row"><button class="btn" type="button" data-go="-1">' + t('Terug naar het bouwen') + '</button><button class="btn primary" type="button" data-test="yes" id="pb-ready" disabled>' + t('Ja, het werkt') + '</button></div><p class="note"><button class="link" type="button" data-go="1">' + t('Sla de test over') + '</button></p>';
        if (helpAt < 0) return '<h2>' + t('Werkt het bij jou?') + '</h2><p>' + t('Probeer het op je eigen bord. Hier zie je wat er hoort te gebeuren.') + '</p>' + (scene ? sceneControls(out) : '<div class="card stack">' + controls(L, st, out) + '</div>') +
          '<div class="row"><button class="btn" type="button" data-test="no">' + t('Nee, nog niet') + '</button><button class="btn primary" type="button" data-test="yes">' + t('Ja, het werkt') + '</button></div><p class="note"><button class="link" type="button" data-go="1">' + t('Ik kijk alleen mee') + '</button></p>';
        if (helpAt >= L.help.length) return '<h2>' + t('We zoeken het uit') + '</h2><p>' + t('Dan zit de fout ergens anders. Loop de bouwstappen nog één keer na en vergelijk elk gaatje met het plaatje. Vaak zit één pootje een rij te hoog of te laag. Heb je een meetapparaat? Meet dan langs het rondje waar de spanning ophoudt, zoals in de les Meten en fouten zoeken.') + '</p>' +
          '<div class="row"><button class="btn" type="button" data-go="1">' + t('Toch verder') + '</button><button class="btn primary" type="button" data-rebuild>' + t('Terug naar stap 1') + '</button></div>';
        return '<h2>' + t('We zoeken het uit') + '</h2><p class="note">' + t('Vraag ') + (helpAt + 1) + t(' van ') + L.help.length + t('. Elke vraag sluit één oorzaak uit.') + '</p><div class="card stack help"><p><b>' + L.help[helpAt].q + '</b></p>' +
          (helpFix ? '<p>' + L.help[helpAt].fix + '</p><div class="row"><button class="btn primary" type="button" data-help="retry">' + t('Opnieuw testen') + '</button></div>'
            : '<div class="row"><button class="btn" type="button" data-help="no">' + t('Nee') + '</button><button class="btn primary" type="button" data-help="yes">' + t('Ja, dat zit goed') + '</button></div>') + '</div>';
      case 'snap': {
        const extra = (scene ? storyFigure(L) || ioFigure(L) : '') || loopFigure(L);
        return buildReward + '<h2>' + t('Zo zit het') + '</h2>' + extra + snapSteps(L.snap, level) + easierButton(level) +
          '<h3>' + t('Zo heet het echt') + '</h3><p class="note">' + t('Tik op een kaartje om het echte woord te zien.') + '</p><div class="flips">' +
          L.names.map((n) => { const g = C.glossary[n]; return '<details class="flip"><summary><span>' + (g.kid ?? g.t) + '</span><b aria-hidden="true">?</b></summary><strong>' + g.t + '</strong><span>' + g.s + '</span><button class="link" type="button" data-term="' + n + '">' + icon('info') + t('Meer weten') + '</button></details>'; }).join('') +
          '</div><p class="note">' + t('Deze les heet in vaktaal: ') + L.tech + '.</p><div class="row"><button class="btn" type="button" data-go="-1">' + t('Terug') + '</button><button class="btn primary" type="button" data-done>' + icon('next') + t('Verder') + '</button></div>';
      }
      case 'verder': {
        const lvl = (n: 1 | 2) => L.deeper.filter((d) => d.level === n).map((d) => '<details><summary>' + d.h + '</summary><p>' + d.p + '</p></details>').join('');
        const chapter = C.chapters.find((c) => c.id === L.chapter)!, inChapter = C.lessons.filter((l) => l.chapter === L.chapter);
        const nextRow = '<div class="row"><button class="btn" type="button" ' + (moreExtra ? 'data-screen="klaar"' : 'data-go="-1"') + '>' + icon('back') + t('Terug') + '</button><button class="btn primary" type="button" data-go="next">' + (after ? icon('next') + t('Volgende les') : icon('back') + plek.eindKnop) + '</button></div>';
        /* Klaar is een eigen afsluitscherm met Dit weet je nu; de extra's staan op een eigen scherm Meer bij deze les (keuzes Rene, 15 dec 2026). */
        if (!moreExtra) return lessonReward + klaarScreen(L.slug, L.title, L.intro.learn, 0, true, plekKop(plek, false)) + plekEinde(plek) + verderKijken(L.slug) +
          (inChapter.every((l) => store.done[l.slug]) ? '<div class="card stack safe"><h3>' + t('Hoofdstuk ') + chapter.title + t(' is klaar') + '</h3><p>' + t('Je hebt alle ') + inChapter.length + t(' lessen van dit hoofdstuk gedaan. Bij ') + '<a href="#voortgang">' + t('Mijn voortgang') + '</a>' + t(' zie je wat je al kunt.') + '</p></div>' : '') +
          reviewSlot() +
          '<div class="card stack klaar-more"><p class="note">' + t('Een uitdaging, oefenvragen, het proefbord en hoe het echt werkt.') + '</p><div class="row"><button class="btn" type="button" data-screen="meer">' + icon('star') + t('Meer bij deze les') + '</button></div></div>' + nextRow;
        return '<h2 tabindex="-1">' + t('Meer bij deze les') + '</h2><p class="note">' + t('Je bent klaar met deze les. Alles hier is extra.') + '</p>' +
          '<a class="btn" href="#oefenen-' + L.id + '">' + icon('chat') + t('Oefen 3 vragen') + '</a>' + practiceCard(L) + selfBuildCard(L) + rekenCard(L) +
          (onProefbord(L) ? '<div class="card stack"><h3>' + t('Wat als je iets verandert?') + '</h3><p class="note">' + t('Open deze schakeling op het proefbord. Verschuif een draadje, draai een lampje om of haal een stroomrem weg. Schakel laat zien wat er dan gebeurt en waarom.') + '</p>' +
            (editExtra ? '<div id="pb-slot"></div><div class="row"><button class="btn" type="button" data-screen="">' + icon('x') + t('Sluit het proefbord') + '</button></div>' : '<div class="row"><button class="btn primary" type="button" data-screen="bewerk">' + icon('pencil') + t('Probeer het hier') + '</button></div>') + '</div>' : '') +
          (VARIANTS[L.slug] ? '<div class="card stack"><h3>' + t('Nog een keer, maar anders') + '</h3><p class="note">' + t('Bouw een variant op het proefbord. Schakel kijkt na of hij werkt.') + '</p>' + nameLinks(VARIANTS[L.slug].map((n) => ({ href: '#proefbord-' + n, title: PROEF_TITLES()[n] }))) + '</div>' : '') +
          '<div class="card stack"><h3>' + t('Uitdaging') + '</h3><p>' + L.challenge + '</p>' + (L.slug === 'de-rekenmachine' ? '<details><summary>' + t('Controleer je antwoord') + '</summary><p>' + t('15 + 15 = 30. De lampjes 16, 8, 4 en 2 branden. Het lampje van 1 is uit. Met alle vijf aan zou je 31 lezen.') + '</p></details>' : '') + '</div>' +
          '<details class="card fold"' + (level !== 'ontdekker' ? ' open' : '') + '><summary>' + t('Hoe werkt dit echt?') + '</summary>' + lvl(1) + '</details>' + chapterDeeper(L) +
          (lvl(2) ? '<details class="card fold"' + (level === 'maker' ? ' open' : '') + '><summary>' + t('Voor de echte bouwer') + '</summary>' + lvl(2) + '</details>' : '') +
          (L.parts.length ? '<details class="card fold"><summary>' + t('Dit heb je nodig') + '</summary><ul class="need">' + L.parts.map(([p, n]) => partRow(p, n)).join('') + '</ul><p class="note">' + t('Richtprijzen. De oudste prijs is nagekeken op ') + C.checked + '.</p><div class="row" style="margin-top:10px"><button class="btn" type="button" data-order>' + t('Zet op mijn bestellijst') + '</button></div></details>' : '') +
          (projects.some(p => p.lessons.at(-1) === L.slug) ? '<a class="btn" href="#werktafel-' + projects.find(p => p.lessons.at(-1) === L.slug)!.key + '-1">' + t('Test je bouwwerk met vier proeven') + '</a>' : '') +
          '<details class="card fold"><summary>' + t('Voor wie meekijkt') + '</summary><p>' + L.coach + '</p></details>' +
          /* Meteen door naar de volgende les, met Terug ernaast, in de vaste balk onderin (wens Rene, 14 dec 2026). */
          nextRow;
      }
    }
  }

  function render(focusIn?: string, replace = false): void {
    const phase = phases[ph];
    if (phase !== 'verder') moreExtra = false;
    /* Tik je op een knop, dan blijft die knop op dezelfde plek staan, ook als er boven hem iets verandert. */
    const active = document.activeElement instanceof HTMLElement && card.contains(document.activeElement) ? document.activeElement : null;
    const anchorEl = focusIn && !focusIn.startsWith('[') ? card.querySelector<HTMLElement>('[data-in="' + focusIn + '"]') : !focusIn && active?.dataset.in ? active : null;
    const anchorSel = anchorEl ? (anchorEl.hasAttribute('data-stair-switch') ? '[data-stair-switch]' : '') + '[data-in="' + anchorEl.dataset.in + '"]' : '';
    const anchor = anchorEl?.getBoundingClientRect().top;
    if (phase === 'voorspel' && predicted !== null && !predictionShown) {
      predictionShown = true;
      const set = L.predict.set;
      for (const x of set ? (Array.isArray(set) ? set : [set]) : []) setState({ ...x });
    }
    checkProef();
    const live = phase !== 'bouw' || step === last;
    const out: Leds = built && live ? leds : {};
    groups.forEach(g => { g.skip = stops.every((stop, n) => n < g.target || unitStart(n) >= g.start + g.units || isSkipped(stop)); });
    links.update(currentKey() ?? (phase === 'doel' && workPref ? 'voorblad' : undefined), workPref, replace);
    remember();
    { const key = keyOf(phase, phase === 'theorie' ? th : step); if (key) markViewed(L.slug, key); }
    $('#phase-slot').innerHTML = phase === 'doel' ? '' : phaseBar(groups, position(), t('In deze les'), hrefFor);
    const modesRoot = $('#lesson-modes');
    if (working() && !modesRoot.children.length) {
      modesRoot.innerHTML = workModes(digital) + '<p class="note">' + (editable ? t('Je blijft bij dezelfde stap. Schakel neemt je echte bedrading niet over.') : t('Wissel wanneer je wilt. Je blijft bij dezelfde stap.')) + '</p>';
    } else if (!working() && modesRoot.children.length) modesRoot.innerHTML = '';
    modesRoot.querySelectorAll<HTMLButtonElement>('[data-work]').forEach(button => button.setAttribute('aria-pressed', String((button.dataset.work === 'digital') === digital)));
    const detached = pbHost && card.contains(pbHost);
    if (detached) pbHost!.remove();
    const before = motionSnapshot(card);
    const oldTeaser = card.querySelector('[data-circuit-teaser]');
    const oldArt = card.querySelector('[data-art-teaser]');
    card.innerHTML = (phase === 'theorie' && theoryItems[th].kind !== 'uitleg' && theoryItems[th].kind !== 'vraag' ? kindTag(theoryItems[th].kind) : '') + linkTerms(body(phase, out));
    const teaser = card.querySelector<HTMLElement>('[data-circuit-teaser]');
    if (teaser) { if (oldTeaser) teaser.replaceWith(oldTeaser); else mountCircuitTeaser(teaser, L); }
    const art = card.querySelector('[data-art-teaser]');
    if (art) { if (oldArt) art.replaceWith(oldArt); else mountArtTeaser(card); }
    if (phase === 'theorie') theoryItems[th].mount?.(card, () => {
      const next = card.querySelector('[data-go="1"]'); if (next) next.innerHTML = icon('next') + t('Verder');
      const skip = card.querySelector('[data-skip-row]'); if (skip) skip.outerHTML = skipAllRow(true);
    });
    if (phase === 'voorspel') mountQuestion(card.querySelector<HTMLElement>('[data-lesson-question]')!, L.slug, prediction, {
      onAnswer: (_, answer) => {
        predicted = Number(answer[0]);
        render();
        const feedback = card.querySelector<HTMLElement>('[data-q-feedback]');
        feedback?.focus({ preventScroll: true });
        feedback?.scrollIntoView({ block: 'nearest' });
      },
    });
    if (phase === 'verder' && !moreExtra) mountReview(card.querySelector<HTMLElement>('[data-lesson-review]')!, L.slug, lessonQuestions, {
      offerFirst: true, autoRetry: !noQuestions,
      beforeQuestion: q => q.id === prediction.id ? predictFigure(L, false) : '',
      onAnswer: (q, correct, answer) => {
        if (q.id === checkQuestion?.id) recordCourseCheck(L, correct);
        if (q.id === prediction.id && predicted === null) predicted = Number(answer[0]);
      },
    });
    highlightMotion(card, before);
    if (phase === 'probeer' && proeven.length && !proefOpen.has(proefAt)) for (const id of proefHints(L, proeven[proefAt], st)) card.querySelectorAll('[data-in="' + id + '"]').forEach(el => el.classList.add('proef-hint'));
    /* De opdracht staat vast bovenin en de uitleg komt onderin: het scherm hoeft niet te verspringen. */
    if (proefJust) proefJust = false;
    const bar = [...card.querySelectorAll<HTMLElement>('.row')].find(r => getComputedStyle(r).position === 'fixed');
    if (bar) document.documentElement.style.setProperty('--lesbar-h', bar.offsetHeight + 'px');
    const sheetEl = card.querySelector<HTMLElement>('.probeer-a .proef-result');
    document.documentElement.style.setProperty('--sheet-h', (sheetEl && getComputedStyle(sheetEl).position === 'fixed' ? sheetEl.offsetHeight : 0) + 'px');
    if (phase === 'bouw' && !digital) {
      card.querySelectorAll<HTMLInputElement>('.todo input').forEach((input, n) => {
        input.checked = !!checks.get(step)?.has(n);
        input.onchange = () => {
          const selected = checks.get(step) ?? new Set<number>();
          if (input.checked) selected.add(n); else selected.delete(n);
          checks.set(step, selected);
        };
      });
    }
    const slot = card.querySelector('#pb-slot');
    const boardMode = phase === 'verder' && editExtra ? 'bewerk' : working() && editable && digital ? (phase === 'test' ? 'bouw' : onlineMode) : undefined;
    if (slot && boardMode) {
      if (!pbHost) { pbHost = document.createElement('div'); pbHost.className = 'pb-host'; }
      slot.replaceWith(pbHost);
      const want = boardMode + (phase === 'test' ? '-test' : '');
      const ready = (done: boolean) => { const b = card.querySelector<HTMLButtonElement>('#pb-ready'); if (b) { b.classList.toggle('glow', done); b.disabled = !done; } };
      if (pbOn !== want) {
        pbOn = want;
        renderProefbord({ lesson: L, mode: boardMode }, pbHost, boardMode !== 'bewerk' ? {
          test: phase === 'test', step, ready, seen: testSeen, after: board => { session = board; },
          onMode: mode => { if (phase === 'bouw') { onlineMode = mode; pbOn = mode; } },
          onStep: n => { step = n; render(); },
        } : {});
      } else if (phase === 'bouw') session?.setStep(step);
      else if (phase === 'test') session?.redraw();
    } else if (pbOn) { leaveProefbord(); pbOn = ''; pbHost = null; session = undefined; }
    if (!built && phase === 'probeer' && digital && L.play) {
      const current = card.querySelector<HTMLElement>('#bits, #board, #computer');
      if (current && conceptualDemo) current.replaceWith(conceptualDemo);
      else if (current) {
        conceptualDemo = current;
        if (L.play === 'bits') bitsGame(current);
        if (L.play === 'board') boardExplorer(current);
        if (L.play === 'computer') computerSim(current);
      }
    }
    if (focusIn) card.querySelector<HTMLElement>(focusIn.startsWith('[') ? focusIn : '[data-in="' + focusIn + '"]')?.focus({ preventScroll:true });
    if (anchor !== undefined) { const now = card.querySelector<HTMLElement>(anchorSel)?.getBoundingClientRect().top; if (now !== undefined && Math.abs(now - anchor) > 1) window.scrollBy(0, now - anchor); }
    if (!built) return;
    const el = $('#stage');
    /* Bij de voorspelvraag staat het plaatje van de vraag bovenaan, zonder bord ertussen: eerst denken, dan kijken. */
    el.hidden = !(phase === 'probeer' && (!scene && !diagram || sceneBoard) || phase === 'bouw' || phase === 'test') || ((phase === 'bouw' || phase === 'test') && digital && editable);
    if (stage && !el.hidden) { if (phase === 'bouw') stage.setStep(step); else if (lastMode !== phase) stage.showAll(); stage.apply(st, out); }
    lastMode = phase;
  }
  let lastMode: Phase | null = null;
  /** Ga d stops verder in de strook. Bij Snel sla je overgeslagen uitleg over, tenzij je zelf in de strook tikt. */
  const go = (d: number, exact = false) => {
    stopProef(); sam.cancel(); stopSpeaking();
    let i = here() + d;
    if (!exact) while (d && i > 0 && i < stops.length - 1 && isSkipped(stops[i])) i += Math.sign(d);
    i = Math.max(0, Math.min(stops.length - 1, i));
    const previousPhase = phases[ph];
    ph = stops[i].ph; th = stops[i].th; helpAt = -1; helpFix = false;
    if (d > 0 && !exact && PHASE_GROUP[phases[ph]] === 'klaar' && previousPhase !== 'doel') finish();
    render(); window.scrollTo(0, 0);
  };

  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b || b.dataset.term || b.dataset.bit || b.dataset.c || b.closest('#computer') || b.closest('.widget, [data-course-demo], [data-theory-stairs], .lesson-question') || b.closest('#pb-ed') || !b.isConnected) return;
    const d = b.dataset;
    if (levelClick(b, L.slug, (to) => { level = to; render(); })) return;
    if (d.work) { workPref = d.work === 'digital' ? 'digital' : 'real'; digital = workPref === 'digital'; helpAt = -1; helpFix = false; render(); return; }
    if ('screen' in d) { if (d.screen === 'meer') moreExtra = true; else if (d.screen === 'klaar') moreExtra = editExtra = false; else editExtra = !!d.screen; render(); if (d.screen === 'meer' || d.screen === 'klaar') window.scrollTo(0, 0); return; }
    if ('speak' in d) { b.setAttribute('aria-pressed', String(readAloud(card, lang, b))); return; }
    if ('skipQuestions' in d) { noQuestions = true; go(1); }
    else if (d.strip) go(+d.strip - here(), true);
    else if (d.pace) { setPace(d.pace === 'snel' ? 'snel' : 'rustig'); render(); }
    else if ('jump' in d) { go(stops.findIndex(stop => stop.ph === buildAt) - here(), true); }
    else if (d.go === 'next') location.hash = after ? after.href : plek.sluit;
    else if (d.go) go(+d.go);
    else if (d.diaView) { const to = d.diaView as DiaView; if (diaViews().includes(to)) chosenView = to; render('[data-dia-view="' + to + '"]'); }
    else if (d.view && stage) { if (d.view === 'top') stage.viewTop(); else stage.viewAll(); }
    else if ('proefShow' in d) playProef();
    else if ('proefRead' in d) { proefSheet = true; render('[data-proef-hide]'); }
    else if ('proefSeen' in d) { proefOpen.add(proefAt); proefJust = true; proefSheet = false; render('[data-proef-read]'); }
    else if ('proefHide' in d) { proefSheet = false; render('[data-proef-read]'); }
    else if ('proefNext' in d || d.proefGo) {
      stopProef(); proefAt = d.proefGo ? +d.proefGo : Math.min(proeven.length - 1, proefAt + 1); if (proeven[proefAt]?.laag) chosenView = undefined; render();
      card.querySelector<HTMLElement>('[data-proef]')?.scrollIntoView({ block: 'nearest' });
      card.querySelector<HTMLElement>('.proef-kop')?.setAttribute('tabindex', '-1'); card.querySelector<HTMLElement>('.proef-kop')?.focus({ preventScroll: true });
    }
    else if ('stairSwitch' in d && (d.in === 'A' || d.in === 'B')) {
      sam.start(d.in);
    }
    else if (d.hear) { const f = buzzerTones(L, st)[d.hear]; if (f) speel(f, { vorm: 'square', tijd: 1.2, volume: 0.06 }); }
    else if ('sceneBoard' in d) {
      sceneBoard = !sceneBoard; render();
      card.querySelector<HTMLButtonElement>('[data-scene-board]')?.focus({ preventScroll:true });
    }
    else if (d.in && L.inputs.find((i) => i.id === d.in)?.tap) {
      const k = d.in;
      if (st[k]) return;
      setState({ ...st, [k]: true }); render(k);
      tapTimer = window.setTimeout(() => { setState({ ...st, [k]: false }); render(k); }, 300);
    }
    else if (d.in) { stopProef(); setState({ ...st, [d.in]: !st[d.in] }); render(d.in); }
    else if (d.step) { const n = step + +d.step; if (n < 0) go(-1); else if (n > last) go(1); else { step = n; render(); card.querySelector<HTMLElement>('.count')?.scrollIntoView({block:'nearest'}); card.querySelector<HTMLButtonElement>('[data-step="1"]')?.focus({preventScroll:true}); } }
    else if (d.test === 'yes') { buildReward=earn('build',L.slug); go(1); }
    else if (d.test === 'no') { helpAt = 0; render(); }
    else if (d.help === 'yes') { helpAt++; helpFix = false; render(); }
    else if (d.help === 'no') { helpFix = true; render(); }
    else if (d.help === 'retry') { helpAt = -1; helpFix = false; render(); }
    else if ('rebuild' in d) { ph = phases.indexOf('bouw'); step = 0; helpAt = -1; render(); window.scrollTo(0, 0); }
    else if ('done' in d) { finish(); go(1); }
    else if ('resume' in d && saved && savedStop > 0) { ph = stops[savedStop].ph; th = stops[savedStop].th; step = saved.p === 'bouw' ? Math.min(saved.step, last) : 0; render(); window.scrollTo(0, 0); }
    else if ('order' in d) { if (!store.order.includes(L.slug)) store.order.push(L.slug); save(); location.hash = '#bestellen'; }
  };

  applyAddress(readLessonAddress(location.hash)); render(undefined, true);
  /* De tikker loopt vanzelf. Alleen de lampjes en de zin eronder worden bijgewerkt, zodat knoppen onder je vinger blijven staan. */
  let shown = '';
  const refresh = () => {
    const out: Leds = phases[ph] !== 'bouw' || step === last ? leds : {};
    const lit = Object.keys(out).filter((k) => out[k] && !hidden(k)).sort().join(','), say = [...card.querySelectorAll<HTMLElement>('.say')].find((x) => !x.closest('#pb-ed, .lesson-question')), text = L.say(st, out);
    if (say && say.dataset.text !== text) { say.dataset.text = text; say.innerHTML = text; }
    if ((scene === 'bike' || scene === 'score' || scene === 'multiply') && (phases[ph] === 'probeer' || phases[ph] === 'test')) {
      const current = card.querySelector<HTMLElement>('[data-lesson-scene]');
      if (current) {
        const before = motionSnapshot(current);
        current.outerHTML = scenePanel(out);
        const after = card.querySelector('[data-lesson-scene]');
        if (after) highlightMotion(after, before);
      }
    }
    if (checkProef()) { render(); return; }
    if (lit === shown) return;
    shown = lit;
    card.querySelectorAll<HTMLElement>('[data-led]:not(#pb-ed [data-led])').forEach((el) => el.classList.toggle('on', !!out[el.dataset.led!]));
    card.querySelectorAll<HTMLElement>('[data-sum]').forEach((el) => { el.textContent = String(lampSum(L, el.dataset.sum!, out)); });
    const el = document.getElementById('stage');
    if (stage && el && !el.hidden) stage.apply(st, out);
  };
  if (L.inputs.some((i) => i.kind === 'clock')) ticker = window.setInterval(() => { setState({ ...st, tick: !st.tick }); shown = ''; refresh(); }, 730);
  if (L.inputs.some((i) => i.kind === 'fast')) fastTicker = window.setInterval(() => {
    for (let i = 0; i < 2 * FAST_BATCH; i++) setState({ ...st, fast: !st.fast });
    refresh();
  }, FAST_MS);
  if (built) {
    const el = $('#stage');
    const active = () => el === document.getElementById('stage') && parseLessonHash(location.hash.slice(1))?.id === id;
    const usePlan = () => {
      if (!active()) return;
      el.querySelector('canvas')?.remove();
      stage = new BoardPlan(el, L);
      lastMode = null;
      if (!el.hidden) render();
    };
    import('./stage.ts').then(({ Stage }) => {
      if (!active()) return;
      const model = new Stage(el, L.rows, L.boards);
      model.load(L);
      stage = model;
      lastMode = null;
      if (!el.hidden) render();
    }).catch(usePlan);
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
    const number = $('#bnum', el);
    const changed = number.textContent !== String(val);
    number.textContent = String(val);
    if (changed && !reducedMotion()) number.animate([{opacity:.55},{opacity:1}], {duration:280,easing:'ease-out'});
    $('#bsum', el).textContent = t('In lampjes: ') + on.join('') + (terms.length ? ' = ' + terms.join(' + ') : '');
    if (val === target) { $('#bgoal', el).textContent = t('Goed! ') + target + t(' gemaakt. Tik op een lampje voor een nieuwe opdracht.'); target = 1 + ((target * 7 + 3) % 31); }
    else $('#bgoal', el).textContent = t('Opdracht: maak het getal ') + target + '.';
  };
  el.onclick = (e) => { const b = (e.target as HTMLElement).closest<HTMLElement>('[data-bit]'); if (!b) return; on[+b.dataset.bit!] ^= 1; draw(); };
  draw();
}

/* ================= Uitlegvel en navigatie ================= */
const sheet = $('#sheet'), sheetWin = sheet.firstElementChild as HTMLElement;
sheetWin.innerHTML = vensterBalk() + '<div class="sheet-body"></div><span class="win-resize" data-win-resize aria-hidden="true"></span>';
const sheetBox = $('.sheet-body', sheetWin);
mountVenster(sheet);
/* Mijn notities: een vastgepind begrip houdt het venster open, ook als je verder gaat of herlaadt. */
let notes = loadNotes((id) => !!C.glossary[id]), current: string | undefined;
const pinBtn = $<HTMLButtonElement>('[data-win-pin]', sheetWin);
const notesTab = document.createElement('button');
notesTab.type = 'button'; notesTab.className = 'notes-tab'; notesTab.hidden = true;
notesTab.setAttribute('aria-label', t('Open je notities'));
document.body.append(notesTab);
const pinned = (): boolean => isPinned(notes, current);
function syncNotes(): void {
  const on = pinned(), open = sheet.classList.contains('open');
  pinBtn.hidden = !current;
  pinBtn.setAttribute('aria-pressed', String(on));
  pinBtn.setAttribute('aria-label', on ? t('Losmaken') : t('Vastpinnen'));
  pinBtn.title = on ? t('Losmaken') : t('Vastpinnen');
  sheet.classList.toggle('pinned', open && on);
  notesTab.hidden = open || !notes.ids.length;
  notesTab.innerHTML = icon('pin') + t('Notities') + ' <span class="pill">' + notes.ids.length + '</span>';
  notes = { ...notes, open: open && on, cur: on ? current : notes.cur };
  saveNotes(notes);
}
function showTerm(id: string): void {
  /* Waar een begrip staat, rekent Schakel uit de lessen zelf uit: die moeten er dan zijn (laden per pad). */
  if (!bouwKlaar()) { void loadBouwLessen().then(() => showTerm(id)); return; }
  current = id;
  sheetBox.innerHTML = (notes.ids.length ? notesBar(notes.ids, id) : '') + termSheet(id) + (isPinned(notes, id) ? noteBox(id, notes.text[id] ?? '') : '');
  sheet.classList.add('open');
  sheetBox.scrollTop = 0;
  syncNotes();
}
function closeSheet(): void { sheet.classList.remove('open'); syncNotes(); }
notesTab.onclick = () => { if (notes.cur) { showTerm(notes.cur); } };
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement, hit = target.closest<HTMLElement>('[data-term]');
  const show = target.closest<HTMLElement>('[data-note-show]');
  if (show) { showTerm(show.dataset.noteShow!); return; }
  if (target.closest('[data-win-pin]')) {
    if (!current) return;
    notes = togglePin(notes, current);
    showTerm(current);
    return;
  }
  if (target.closest('[data-lesson-terms]') && !bouwKlaar()) { void loadBouwLessen().then(() => target.click()); return; }
  if (target.closest('[data-lesson-terms]')) {
    current = undefined;
    sheetBox.innerHTML = lessonTermsSheet();
    sheet.classList.add('open');
    sheetBox.scrollTop = 0;
    syncNotes();
    $('#sheet-title').setAttribute('tabindex', '-1');
    $('#sheet-title').focus({ preventScroll: true });
  } else if (hit && C.glossary[hit.dataset.term!]) {
    showTerm(hit.dataset.term!);
    /* Altijd bovenaan beginnen: de focus op Sluiten (onderaan) mag het vel niet naar beneden schuiven. */
    $('#sheet-close').focus({ preventScroll: true });
    sheetBox.scrollTop = 0;
  } else if (target.id === 'sheet-close' || target.closest('[data-win-close]')) closeSheet();
  /* Een vastgepind venster blijft staan als je naast het venster tikt of een link volgt. */
  else if ((target === sheet || target.closest('#sheet a')) && !pinned()) closeSheet();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.classList.contains('open') && !pinned()) closeSheet(); });
sheet.addEventListener('input', (e) => {
  const box = (e.target as HTMLElement).closest<HTMLTextAreaElement>('[data-note-text]');
  if (box) { notes = { ...notes, text: { ...notes.text, [box.dataset.noteText!]: box.value } }; saveNotes(notes); }
});
if (notes.open && notes.cur) showTerm(notes.cur); else syncNotes();
sheet.addEventListener('input', (e) => { const f = (e.target as HTMLElement).closest<HTMLInputElement>('[data-term-find]'); if (f) void loadBouwLessen().then(() => showTermHits($('[data-term-hits]', sheet), f.value)); });
sheet.addEventListener('click', (e) => {
  const fix = (e.target as HTMLElement).closest<HTMLElement>('[data-term-q]'), f = sheet.querySelector<HTMLInputElement>('[data-term-find]');
  if (fix && f) { f.value = fix.dataset.termQ!; showTermHits($('[data-term-hits]', sheet), f.value); }
});

const PAGES: Record<string, { tab: string; render: () => void; sub?: boolean }> = {
  werktafel: { tab:'leren', render:renderField },
  projecten: { tab: 'leren', render: renderProjects },
  start: { tab: 'start', render: renderHome },
  ontdekken: { tab: 'ontdekken', render: renderOntdekken },
  plek: { tab: 'ontdekken', render: () => renderPlek(location.hash.replace(/^#plek-/, '')) },
  vragen: { tab: 'start', render: renderQuestions },
  onderwerp: { tab: 'start', render: () => renderOnderwerp(location.hash.replace(/^#onderwerp-/, '')) },
  routes: { tab: 'leren', render: renderRoutes },
  leren: { tab: 'leren', render: renderLearn },
  /* Opgeruimd in fase 2 van plan Schakel 1.0 (keuze Rene 20 dec 2026); oude adressen sturen door. De keuzehulp en de
     Samenhangskaart zijn opgegaan in de onderwerpen op Start, Mijn werkplaats in Mijn voortgang. */
  kaart: { tab: 'start', render: () => location.replace('#start') },
  keuze: { tab: 'start', render: () => location.replace('#start') },
  stad: { tab: 'leren', render: renderCity },
  puzzel: { tab: 'leren', render: renderPuzzle },
  werkplaats: { tab: 'meer', render: () => location.replace('#voortgang'), sub: true },
  geleerd: { tab: 'leren', render: () => renderLearned(location.hash.replace(/^#(geleerd|diploma)-/, '')) },
  niveau: { tab: 'leren', render: renderLevel },
  theorie: { tab: 'leren', render: () => location.replace('#leren') },
  oefenen: { tab: 'leren', render: () => renderPractice() },
  herhalen: { tab: 'leren', render: () => renderPractice() },
  proefbord: { tab: 'leren', render: renderProefbord },
  bestellen: { tab: 'meer', render: renderOrder },
  onderdelen: { tab: 'meer', render: renderOrder },
  begrippen: { tab: 'begrippen', render: renderGlossary },
  zoeken: { tab: 'begrippen', render: renderSearch },
  bronnen: { tab: 'begrippen', render: () => renderBronnen('bronnen') },
  account: { tab: 'meer', render: renderAccount, sub: true },
  meer: { tab: 'meer', render: renderMore },
  weergave: { tab: 'meer', render: renderDisplay, sub: true },
  sam: { tab: 'meer', render: renderSamSettings, sub: true },
  chat: { tab: 'meer', render: renderSamPage },
  'betere-stem': { tab: 'meer', render: renderVoiceHelp, sub: true },
  voortgang: { tab: 'meer', render: renderProgress, sub: true },
  nieuw: { tab: 'meer', render: renderNews, sub: true },
  over: { tab: 'meer', render: renderAbout, sub: true },
  bouwtest: { tab: 'meer', render: renderBuildTest, sub: true },
  /* Een pakket (src/pakket.ts) heeft geen accounts, beheer en reacties: die praten met diensten buiten de eigen map. */
  ...(ZONDER_DIENSTEN ? {} : {
    admin: { tab: 'meer', render: renderAdmin, sub: true },
    inloggen: { tab: 'meer', render: renderAuth },
    registreren: { tab: 'meer', render: renderAuth },
    'wachtwoord-vergeten': { tab: 'meer', render: renderAuth },
    inlogcode: { tab: 'meer', render: renderAuth },
    reacties: { tab: 'meer', render: renderReactions },
  }),
};

/** De lessen Jouw reis zijn vervangen door lessen over de inhoud (Rene, 14 dec 2026), en lessen met dubbele stof zijn verhuisd of samengevoegd. Oude links gaan naar de nieuwe les. */
const RENAMED: Record<string, string> = {
  'verhaal-jouw-reis': 'verhaal-van-rekenkamer-tot-telefoon',
  'ai-verhaal-jouw-reis': 'ai-verhaal-van-schaakcomputer-tot-chatbot',
  'verhaal-programmeren-jouw-reis': 'verhaal-programmeren-van-ponskaart-tot-blokken',
  'verhaal-robots-jouw-reis': 'verhaal-robots-waar-ben-ik',
  'verhaal-sensoren-jouw-reis': 'verhaal-sensoren-van-meting-tot-getal',
  'verhaal-pico-jouw-reis': 'verhaal-pico-half-aan',
  'verhaal-esp32-jouw-reis': 'verhaal-esp32-zuinig-met-stroom',
  'verhaal-samenstellen-jouw-reis': 'verhaal-samenstellen-opstarten',
  'verhaal-netwerk-jouw-reis': 'verhaal-netwerk-koper-glas-radio',
  ...VERPLAATST,
  ...Object.fromEntries(Object.entries(REPLACED_LESSONS).map(([old, now]) => ['code-' + old, 'code-' + now])),
};

/* Lessen met eigen proefjes laden hun code pas als je ze opent. Zo hoeft de site bij het eerste bezoek minder te laden.
   De service worker bewaart die stukken toch op het toestel, dus zonder internet werken ze ook. */
type CodeMod = typeof import('./code.ts');
let codeMod: CodeMod | undefined;
const loadCode = (): Promise<CodeMod> => import('./code.ts').then((x) => (codeMod = x));
const leaveCode = (): void => codeMod?.leaveCode();
function later<M>(load: () => Promise<M>, run: (x: M) => void): void {
  const at = location.hash;
  view.setAttribute('aria-busy', 'true');
  void load().then((x) => {
    if (location.hash !== at) return;
    view.removeAttribute('aria-busy');
    run(x);
    document.title = (view.querySelector('.les-title, h1')?.textContent ?? t('Snap hoe techniek werkt')) + t(' · Schakel');
    rememberBuddyLesson(location.hash, view, undefined);
    watchTitle();
    window.scrollTo(0, 0);
  });
}
/** Een kijkles heeft zijn tekeningen nodig: laad ze tegelijk met de proefjes. */
const kijk = <M,>(load: () => Promise<M>) => (): Promise<M> => Promise.all([load(), loadLessonArt()]).then(([x]) => x);
const renderCodeLab = (o?: import('./code.ts').LabOptions): void => later(loadCode, (x) => x.renderCodeLab(o));
const renderCodeLesson = (slug: string): void => later(loadCode, (x) => x.renderCodeLesson(slug));
const renderModellenlab = (h: string): void => later(() => import('./modellenlab.ts'), (x) => x.renderModellenlab(h));
const renderBronnen = (h: string): void => later(() => import('./bronnen.ts'), (x) => x.renderBronnen(h));
const renderLesVersies = (h: string): void => later(() => Promise.all([import('./les-versies.ts'), loadLesVersies()]), ([x, alle]) => x.renderLesVersies(h, alle));
const renderDenkpuzzel = (h: string): void => later(() => import('./denkpuzzel.ts'), (x) => x.renderDenkpuzzel(h));
const renderAiLesson = (h: string): void => later(kijk(() => import('./ai.ts')), (x) => x.renderAiLesson(h));
const renderDiepLesson = (h: string): void => later(kijk(() => import('./diep.ts')), (x) => x.renderDiepLesson(h));
const renderVakLesson = (h: string): void => later(kijk(() => import('./vak.ts')), (x) => x.renderVakLesson(h));
const renderIdeeenLesson = (h: string): void => later(kijk(() => import('./ideeen.ts')), (x) => x.renderIdeeenLesson(h));
const renderSoftwareLesson = (h: string): void => later(kijk(() => import('./software.ts')), (x) => x.renderSoftwareLesson(h));
const renderPcbLesson = (h: string): void => later(kijk(() => import('./pcbouw.ts')), (x) => x.renderPcbLesson(h));
const renderNetLesson = (h: string): void => later(kijk(() => import('./netwerk.ts')), (x) => x.renderNetLesson(h));
const renderRekenLesson = (h: string): void => later(kijk(() => import('./reken.ts')), (x) => x.renderRekenLesson(h));
const renderVerhaalLesson = (h: string): void => later(kijk(() => import('./verhaal.ts')), (x) => x.renderVerhaalLesson(h));
const renderGeschiedenisLesson = (h: string): void => later(kijk(() => import('./geschiedenis.ts')), (x) => x.renderGeschiedenisLesson(h));
const renderToekomstLesson = (h: string): void => later(kijk(() => import('./geschiedenis.ts')), (x) => x.renderToekomstLesson(h));
const renderAppLesson = (h: string): void => later(kijk(() => import('./apparaten.ts')), (x) => x.renderAppLesson(h));
/** Energie en elektriciteit: de nieuwe lessen (energie-…) en de lessen die uit Hoe apparaten werken verhuisd zijn en hun naam app-… hielden. */
const renderEnergieLesson = (h: string): void => later(kijk(() => import('./energie.ts')), (x) => x.renderEnergieLesson(h));
/** Wiskunde achter techniek: de lessen wis-…. */
const renderWiskundeLesson = (h: string): void => later(kijk(() => import('./wiskunde.ts')), (x) => x.renderWiskundeLesson(h));
const renderBevLesson = (h: string): void => later(kijk(() => import('./beveiliging.ts')), (x) => x.renderBevLesson(h));
const renderRuimteLesson = (h: string): void => later(kijk(() => import('./ruimtevaart.ts')), (x) => x.renderRuimteLesson(h));
/* Eigen inhoud van een organisatie en de lesmaker (docs/organisaties.md). */
const loadOrg = () => import('./organisatie/scherm.ts');
const renderOrg = (naam: 'organisatie' | 'lesmaker', sub?: string): void => later(loadOrg, (x) => x.renderOrganisatie(naam, sub));
const renderEigenLes = (naam: 'organisatie' | 'lesmaker' | 'bibliotheek', slug: string): void => later(kijk(loadOrg), (x) => x.renderEigenLes(naam, slug));
const renderLesmaker = (sub?: string): void => later(() => import('./organisatie/lesmaker.ts'), (x) => x.renderLesmaker(sub));
const renderInsturen = (): void => later(() => import('./organisatie/insturen.ts'), (x) => x.renderInsturen());
const renderMaakLesson = (h: string): void => later(kijk(() => import('./maken-uitleg.ts')), (x) => x.renderMaakLesson(h));
const renderSensorDataLesson = (h: string): void => later(kijk(() => import('./sensor-data.ts')), (x) => x.renderSensorDataLesson(h));

/**
 * Laden per pad (keuze Rene, 18 dec 2026): deze schermen hebben genoeg aan de lijst van de bouwlessen.
 * Alle andere schermen wachten eerst tot de bouwlessen zelf binnen zijn (loadBouwLessen).
 */
const LICHT = /^#?(start|modellenlab([-\/].*)?|leren|ontdekken|plek-.*|vragen|routes|onderwerp-.*|kaart|keuze|stad|meer|chat|over|over-.*|nieuw|bronnen|bronnen-.*|bron-.*|versies-.*|bestellen|bestellen-.*|spullen-.*|pad-.*|route-.*|(pc|ai|pcb|net|reken|diep|vak|verhaal|geschiedenis|toekomst|idee|prog|app|data|ruimte|energie|wis)-.*)?$/;
let routeNr = 0;
function route(): void {
  const nr = ++routeNr;
  const later = (): void => { void loadBouwLessen().then(() => { if (nr === routeNr) routeNow(); }); };
  /* Volg je een route (?via=), dan toont het voorblad de nieuwe woorden in je route: die rekent Schakel uit de lessen zelf uit. */
  const licht = LICHT.test(location.hash.split('?')[0]) && !/[?&]via=/.test(location.hash);
  if (!bouwKlaar() && !licht) { later(); return; }
  try { routeNow(); } catch (e) {
    /* Vroeg een licht scherm toch iets uit een bouwles: laad de lessen en teken het opnieuw. */
    if (bouwKlaar() || !String(e).includes('Bouwles nog niet geladen')) throw e;
    console.warn('Schakel: bouwlessen nodig voor %s', location.hash, (e as Error).stack);
    later();
  }
}
function routeNow(): void {
  leaveLessonLinks();
  algemeenBeeld();
  const renamed = RENAMED[location.hash.slice(1).split('?')[0]];
  if (renamed) { location.replace('#' + renamed); return; }
  /* De hoofdstukken van Leren zitten nu in de les zelf. Oude links gaan naar die les. */
  const old = /^#cursus-/.test(location.hash) ? parseCourseHash(location.hash.slice(1)) : undefined;
  if (old || location.hash.startsWith('#cursus-')) { location.replace('#' + (old ? 'les-' + old.chapter.practice.lesson : 'leren')); return; }
  if (stage) { stage.dispose(); stage = null; }
  leaveProefbord(); leaveCode();
  clearInterval(ticker); clearInterval(fastTicker); clearTimeout(tapTimer);
  view.onclick = null; view.onchange = null;
  view.classList.remove('les'); document.body.classList.remove('lesmodus');
  view.classList.toggle('wide', /^#(les-|code|robot|uitdaging-)/.test(location.hash));
  /* Start, Lessen en de padpagina's zijn op een groot scherm breder, met de padkaarten naast elkaar. */
  view.classList.toggle('broad', /^#?(start|chat|vragen|vraag-.*|onderwerp-.*|routes|leren|kaart|keuze|stad|pad-.*|route-.*|over-.*|spullen-.*|organisatie(\/.*)?|lesmaker-bekijk(\/.*)?)?$/.test(location.hash.split('?')[0]));
  const raw = (location.hash || '#start').slice(1), addr = readLessonAddress(raw);
  const h = raw.includes('?') && (addr.via || new URLSearchParams(raw.split('?', 2)[1]).has('stap')) && /^(code-|pc-|ai-|pcb-|net-|reken-|diep-|vak-|verhaal-|geschiedenis-|toekomst-|idee-|prog-|app-|data-|bev-|ruimte-|energie-|wis-|eigen-|bib-|lesmaker-les-)/.test(addr.base) ? addr.base : raw, m = parseLessonHash(h), page = (h.startsWith('proefbord-') ? PAGES.proefbord : /^(organisatie|eigen-|bib-)/.test(h) ? PAGES.leren : h.startsWith('lesmaker') ? PAGES.meer : h.startsWith('theorie-') || h.startsWith('spel-') || h.startsWith('meer-oefenen-') ? PAGES.theorie : h.startsWith('werktafel-') ? PAGES.werktafel : h.startsWith('project-') ? PAGES.projecten : h.startsWith('pad-') || h.startsWith('route-') || h.startsWith('over-') || h.startsWith('spullen-') || h.startsWith('verhaal-') || h.startsWith('pc-') || h.startsWith('ai-') || h.startsWith('pcb-') || h.startsWith('net-') || h.startsWith('reken-') || h.startsWith('diep-') || h.startsWith('vak-') || h.startsWith('geschiedenis-') || h.startsWith('toekomst-') || h.startsWith('app-') || h.startsWith('energie-') || h.startsWith('wis-') || h.startsWith('data-') || h.startsWith('bev-') || h === 'code' || h.startsWith('code-') || h.startsWith('robot') || h.startsWith('uitdaging-') || h.startsWith('denkpuzzel-') || h === 'samen' || h.startsWith('groep') || h.startsWith('modellenlab') ? PAGES.leren : h.startsWith('bestellen-') ? PAGES.bestellen : h.startsWith('werkplaats-') ? PAGES.werkplaats : h.startsWith('geleerd-') || h.startsWith('diploma-') ? PAGES.geleerd : h.startsWith('begrip-') ? PAGES.begrippen : h.startsWith('versies-') ? PAGES.leren : h.startsWith('bron-') || h.startsWith('bronnen-') ? PAGES.bronnen : h.startsWith('zoeken') ? PAGES.zoeken : h.startsWith('reacties-') ? PAGES.reacties : h.startsWith('onderwerp-') ? PAGES.onderwerp : h.startsWith('plek-') ? PAGES.plek : PAGES[h] ?? (h.startsWith('leren?') ? PAGES.leren : undefined)) ?? PAGES.start;
  const chapter = /^hoofdstuk-(\d+)$/.exec(h);
  const practice = /^oefenen-(\d+)$/.exec(h);
  const board = /^proefbord-(les|bewerk)-(.+)$/.exec(h), boardLesson = board ? C.lessons.find((l) => l.slug === board[2]) : undefined;
  const org = /^(organisatie|lesmaker-bekijk)(?:\/(.+))?$/.exec(h), maker = /^lesmaker(?:\/(.+))?$/.exec(h);
  if (org) renderOrg(org[1] === 'organisatie' ? 'organisatie' : 'lesmaker', org[2]);
  else if (h.startsWith('eigen-')) renderEigenLes('organisatie', h.slice(6));
  else if (h.startsWith('bib-')) renderEigenLes('bibliotheek', h.slice(4));
  else if (h.startsWith('lesmaker-les-')) renderEigenLes('lesmaker', h.slice(13));
  else if (h === 'lesmaker-insturen') renderInsturen();
  else if (maker) renderLesmaker(maker[1]);
  else if (h.startsWith('vraag-')) renderQuestion(h.slice(6));
  else if (boardLesson && onProefbord(boardLesson)) renderProefbord({ lesson: boardLesson, mode: board![1] === 'les' ? 'bouw' : 'bewerk' }); else if (/^proefbord-\d+$/.test(h)) renderProefbord(+h.slice(10)); else if (h.startsWith('meer-oefenen-')) renderExercises(h.slice(13)); else if (h.startsWith('theorie-')) renderModule(h.slice(8)); else if (h.startsWith('spel-')) renderGame(h.slice(5)); else if (practice) renderPractice(lessonById(+practice[1])); else if (chapter) renderPath('computer', +chapter[1]); else if (h.startsWith('over-')) renderPathInfo(h.slice(5), 'leer'); else if (h.startsWith('spullen-')) renderPathInfo(h.slice(8), 'spullen'); else if (h.startsWith('pad-')) renderPath(h.slice(4)); else if (h.startsWith('route-')) renderRoute(h.slice(6)); else if (h === 'modellenlab' || /^modellenlab[-/]/.test(h)) renderModellenlab(h); else if (h === 'code') renderCodeLab(); else if (h.startsWith('code-deel-')) renderCodeLab({ shared: h.slice(10) }); else if (h === 'robotlab') renderCodeLab({ robot: true }); else if (h.startsWith('robot-deel-')) { const x = h.slice(11), i = x.indexOf('-'); renderCodeLab({ robot: true, worldKey: x.slice(0, i), shared: x.slice(i + 1) }); } else if (h.startsWith('uitdaging-')) renderCodeLab({ challenge: h.slice(10) }); else if (h.startsWith('denkpuzzel-')) renderDenkpuzzel(h.slice(11)); else if (h === 'samen') renderSamen(); else if (h === 'groep' || h.startsWith('groep-')) renderGroups(h); else if (h.startsWith('code-')) renderCodeLesson(h.slice(5)); else if (h.startsWith('pc-')) renderPcLesson(h); else if (h.startsWith('ai-')) renderAiLesson(h); else if (h.startsWith('pcb-')) renderPcbLesson(h); else if (h.startsWith('net-')) renderNetLesson(h); else if (h.startsWith('reken-')) renderRekenLesson(h); else if (h.startsWith('verhaal-')) renderVerhaalLesson(h); else if (h.startsWith('diep-')) renderDiepLesson(h); else if (h.startsWith('vak-')) renderVakLesson(h); else if (h.startsWith('geschiedenis-')) renderGeschiedenisLesson(h); else if (h.startsWith('toekomst-')) renderToekomstLesson(h); else if (h.startsWith('idee-')) renderIdeeenLesson(h); else if (h.startsWith('prog-')) renderSoftwareLesson(h); else if (h.startsWith('energie-') || (h.startsWith('app-') && kijkOf(h)?.mod === 'energie')) renderEnergieLesson(h); else if (h.startsWith('wis-')) renderWiskundeLesson(h); else if (h.startsWith('app-')) renderAppLesson(h); else if (h.startsWith('data-')) renderSensorDataLesson(h); else if (h.startsWith('bev-')) renderBevLesson(h); else if (h.startsWith('ruimte-')) renderRuimteLesson(h); else if (h.startsWith('maak-')) renderMaakLesson(h); else if (h.startsWith('begrip-')) renderTerm(h.slice(7)); else if (h.startsWith('bron-') || h.startsWith('bronnen-')) renderBronnen(h); else if (h.startsWith('versies-')) renderLesVersies(h); else if (m) renderLesson(m.id, m.work); else page.render();
  headAccount(me, uiIcon('profiel'));
  if (!m && page.sub) view.insertAdjacentHTML('afterbegin', '<a class="back" href="#meer">' + t('← Meer') + '</a>');
  const tab = m || chapter || practice ? 'leren' : page.tab;
  document.querySelectorAll<HTMLElement>('.tabs a').forEach((a) => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  reviewDot();
  document.title = (view.querySelector('.les-title, h1')?.textContent ?? t('Snap hoe techniek werkt')) + t(' · Schakel');
  rememberBuddyLesson(location.hash, view, m ? lessonById(m.id)?.title : boardLesson?.title);
  watchTitle();
  if (chapter) document.getElementById('hoofdstukken')?.scrollIntoView();
  else window.scrollTo(0, 0);
}

/** Een stipje bij Lessen als er vandaag vragen klaarstaan om te herhalen. Zo staat dat persoonlijke bericht niet groot op Start. */
function reviewDot(): void {
  const tab = document.querySelector<HTMLElement>('.tabs a[data-tab="leren"]');
  if (!tab) return;
  const n = reviewToday();
  tab.querySelector('.tab-dot')?.remove();
  if (n) tab.insertAdjacentHTML('beforeend', '<span class="tab-dot"><span>' + t('Vragen om te herhalen') + ': ' + n + '</span></span>');
}

/* Header: verdwijnt bij naar beneden scrollen, komt terug bij omhoog scrollen.
   Is de kop van de pagina uit beeld, dan staat de paginatitel in de header. */
/* Hoe hoog het menu onderin is, zodat knoppen die blijven staan er precies boven passen. */
const dock = document.querySelector<HTMLElement>('.dock');
if (dock) new ResizeObserver(() => document.documentElement.style.setProperty('--dock-h', dock.offsetHeight + 'px')).observe(dock);
const head = $('#head'), headTitle = $('#head-title');
let lastY = window.scrollY, titleWatch: IntersectionObserver | null = null, niveauWatch: IntersectionObserver | null = null;
function showHead(on: boolean): void { head.classList.toggle('away', !on); document.body.classList.toggle('head-on', on); }
window.addEventListener('scroll', () => {
  const y = window.scrollY, dy = y - lastY;
  if (y < 60 || dy < -6) showHead(true); else if (dy > 6 && !kopStaat && !head.contains(document.activeElement)) showHead(false);
  head.classList.toggle('scrolled', y > 4);
  if (Math.abs(dy) > 6 || y < 60) lastY = y;
}, { passive: true });
head.addEventListener('focusin', () => showHead(true));
function watchTitle(): void {
  titleWatch?.disconnect(); head.classList.remove('titled'); showHead(true); lastY = 0;
  watchNiveaus();
  const h1 = view.querySelector('h1');
  headTitle.textContent = h1?.textContent ?? '';
  if (!h1 || view.querySelector('.landing-hero') || !('IntersectionObserver' in window)) return;
  titleWatch = new IntersectionObserver(([e]) => head.classList.toggle('titled', !e.isIntersecting && e.boundingClientRect.top < 0));
  titleWatch.observe(h1);
}
/** Pagina's buiten de les waar de tekeningen meegaan met het niveau: daar staat de keuze altijd in de kop (wens Rene, 26 dec 2026). */
const MET_NIVEAU = /^#(vragen|vraag-.*|onderwerp-.*|routes|route-.*|leren|hoofdstuk-.*|pad-.*|ontdekken|plek-.*|begrippen|begrip-.*|zoeken)$/;
/** Deze pagina's tekenen een ander plaatje per niveau. Op de andere verandert alleen de opmaak van de tekening, via data-beeld. */
const HERTEKEN = /^#(vragen|vraag-|onderwerp-|route|leren|hoofdstuk-|pad-)/;
let kopStaat = false;
/** Op Start komen de niveauknoppen in de kop zodra je er voorbij scrolt, op de andere pagina's staan ze er meteen. De kop blijft daar staan. */
function watchNiveaus(): void {
  const box = $('#head-niveaus'), keuze = view.querySelector('.sq-niveaus');
  niveauWatch?.disconnect(); niveauWatch = null;
  const vast = !keuze && MET_NIVEAU.test(location.hash.split('?')[0]) && !document.body.classList.contains('lesmodus');
  kopStaat = vast || !!keuze;
  head.classList.toggle('met-niveaus', vast); head.classList.toggle('niveau-vast', vast);
  const teken = (): void => { box.innerHTML = kopStaat ? headNiveaus(store.level, vast) : ''; };
  teken();
  if (!kopStaat) return;
  box.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    if ('levelOpen' in b.dataset) {
      const menu = b.nextElementSibling as HTMLElement;
      menu.hidden = !menu.hidden;
      b.setAttribute('aria-expanded', String(!menu.hidden));
      return;
    }
    const level = levelOf(b.dataset.headNiveau), inMenu = !!b.closest('.level-menu');
    if (keuze) keuze.querySelector<HTMLElement>('[data-start-niveau="' + level + '"]')?.click();
    else {
      setLevel(level);
      if (HERTEKEN.test(location.hash)) hertekenPagina();
    }
    teken();
    box.querySelector<HTMLElement>(inMenu ? '[data-level-open]' : '[data-head-niveau="' + level + '"]')?.focus({ preventScroll: true });
  };
  if (!keuze || !('IntersectionObserver' in window)) return;
  niveauWatch = new IntersectionObserver(([e]) => {
    teken();
    head.classList.toggle('met-niveaus', !e.isIntersecting && e.boundingClientRect.top < head.offsetHeight);
  }, { rootMargin: '-' + head.offsetHeight + 'px 0px 0px' });
  niveauWatch.observe(keuze);
}
/** Teken dezelfde pagina opnieuw op dezelfde plek. Tabs, bladzijden en filters staan in de geschiedenis en blijven dus staan. */
function hertekenPagina(): void {
  const y = window.scrollY;
  view.style.minHeight = view.offsetHeight + 'px';
  route();
  const terug = (): void => window.scrollTo(0, y);
  terug();
  /* De tekeningen vullen zich vlak na het tekenen; daarna mag de pagina weer zijn eigen hoogte hebben. */
  requestAnimationFrame(() => requestAnimationFrame(() => { view.style.minHeight = ''; terug(); }));
}

/* Taal: de vaste teksten van de pagina en de knop om te wisselen. */
document.documentElement.lang = lang;
document.querySelectorAll<HTMLElement>('[data-t]').forEach((el) => { el.textContent = t(el.textContent ?? ''); });
$('.tabs').setAttribute('aria-label', t('Hoofdmenu'));
const me = $<HTMLAnchorElement>('#head-me');
document.querySelectorAll<HTMLElement>('.tabs a').forEach((a) => { a.insertAdjacentHTML('afterbegin', uiIcon(({ leren: 'bouwen', theorie: 'leren' } as Record<string, string>)[a.dataset.tab ?? ''] ?? a.dataset.tab ?? '')); });
const searchButton = $('#head-search');
searchButton.innerHTML = icon('search');
searchButton.setAttribute('aria-label', t('Zoeken'));
searchButton.title = t('Zoeken');
/* Weergave: hetzelfde knopje als in de lesbalk, alleen voor het beeld (Rene, 14 dec 2026). */
$('#head-display').innerHTML = displaySwitch();
/* Taal en versie staan ook los in de kop (Rene, 14 dec 2026). */
const langButton = $('#lang');
langButton.textContent = lang === 'nl' ? 'EN' : 'NL';
langButton.setAttribute('aria-label', lang === 'nl' ? 'Switch to English' : 'Schakel over naar Nederlands');
langButton.onclick = () => setLang(lang === 'nl' ? 'en' : 'nl');
$('#head-version').textContent = VERSION;

/* Offline: de service worker bewaart de site op het toestel. Zonder werkt alles ook, alleen niet zonder internet. */
/* In de Android-app zit de site al op het toestel: daar is geen service worker nodig. */
if ('serviceWorker' in navigator && import.meta.env.PROD && !/SchakelApp\//.test(navigator.userAgent)) navigator.serviceWorker.register('./sw.js').catch(() => { /* geen melding nodig */ });
/* Bezoekers tellen zonder cookies (statistiek.ts). Niet in de ontwikkelversie. */
if (import.meta.env.PROD) startStats();
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); install.event = e as unknown as { prompt(): Promise<unknown> }; if (location.hash === '#meer') route(); });
/* Een les die je op een padpagina of hoofdstukscherm aantikt, sluit je weer naar die pagina. */
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
  if (a) onthoudHerkomst(a.getAttribute('href')!, location.hash);
}, true);
window.addEventListener('hashchange', () => { if (!openInsideLesson()) route(); });
/* Vangnet: vraagt een scherm later (na een await) toch iets uit een bouwles die nog niet geladen is, laad dan de lessen en teken het scherm opnieuw. */
const nogNietGeladen = (e: unknown): boolean => !bouwKlaar() && String((e as Error)?.message ?? e).includes('Bouwles nog niet geladen');
window.addEventListener('error', (e) => { if (nogNietGeladen(e.error)) { e.preventDefault(); void loadBouwLessen().then(route); } });
window.addEventListener('unhandledrejection', (e) => { if (nogNietGeladen(e.reason)) { e.preventDefault(); void loadBouwLessen().then(route); } });
/* De hoogte van de lesbalk bovenin, voor alles wat er vast onder blijft staan (de opdracht bij Proberen). */
{
  let seen: Element | null = null;
  const ro = new ResizeObserver(([e]) => document.documentElement.style.setProperty('--lestop-h', Math.round((e.target as HTMLElement).offsetHeight) + 'px'));
  new MutationObserver(() => { const el = document.querySelector('.lestop'); if (el && el !== seen) { if (seen) ro.unobserve(seen); seen = el; ro.observe(el); } }).observe(document.body, { childList: true, subtree: true });
}
view.addEventListener('click', handleStepCopy);
wireTips();
/* Waar ook een chipnaam op het scherm komt: zet erachter wat de chip is (chip-view.ts). Eén keer per beeld, na de wijzigingen. */
let chipFrame = 0;
new MutationObserver(() => { if (!chipFrame) chipFrame = requestAnimationFrame(() => { chipFrame = 0; annotateChips(document.body); autoTour(); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
/* In het SCORM-pakket: aanmelden bij het leerplatform en naar de route of het hoofdstuk van het onderdeel (scorm.ts). */
const scorm = PAKKET === 'scorm' ? import('./scorm.ts').then((m) => m.startScorm()) : Promise.resolve();
void scorm.then(restoreGoogle).then(route);
/* Met een Schakel-account: voortgang bijwerken. Kwam er iets bij van een ander toestel, dan tekenen overzichtspagina's opnieuw. */
startSync(() => { if (['', '#start', '#voortgang', '#account', '#leren'].includes(location.hash)) route(); });
mountBuddy();
/* Knoppen krijgen waar het kan een icoon, ook knoppen die later op de pagina komen. */
watchIcons(document.body);

/** Uitstapje naar Rekenen met lampjes: dezelfde som eenvoudig op het scherm, en de speelplaats. */
function rekenCard(L: Lesson): string {
  const r = kijkLesson(REKEN_LINKS[L.slug] ?? '');
  if (!r) return '';
  return '<div class="card stack"><h3>' + t('Eerst zien hoe het rekent?') + '</h3><p class="note">' + t('In Rekenen met lampjes zie je dit zo eenvoudig mogelijk, met lampjes op het scherm.') + '</p>' +
    nameLinks([{ href: '#' + r.slug, title: lang === 'en' ? r.title[1] : r.title[0] }, { href: '#reken-speelplaats', title: t('Rekenspeelplaats') }]) + '</div>';
}

/** Verwijzing naar de lessen in Eigen chips waarin je de poorten uit dit blokje zelf bouwt. */
function selfBuildCard(L: Lesson): string {
  const own = (SELF_BUILD[L.slug] ?? []).map((slug) => C.lessons.find((l) => l.slug === slug)).filter((l): l is Lesson => !!l);
  if (!own.length) return '';
  return '<div class="card stack"><h3>' + t('Zelf bouwen, zonder blokje') + '</h3><p class="note">' + t('In de route Eigen chips bouw je de poorten uit dit blokje zelf, uit stroomdeurtjes of uit andere poorten.') + '</p>' +
    nameLinks(own.map((l) => ({ href: '#les-' + l.id, title: l.title }))) + '</div>';
}

/** Op het voorblad: bouw deze les met een blokje, of van binnen uit losse stroomdeurtjes. */
/** De onderdelen in één regel: hoeveel, en welke nieuw zijn ten opzichte van de vorige lessen. */
function partsLine(L: Lesson): string {
  const count = L.parts.length;
  return count + ' ' + (count === 1 ? t('onderdeel') : t('onderdelen')) + ' · ' + L.parts.slice(0, 3).map(([p]) => C.parts[p]?.name ?? p).join(', ') + (L.parts.length > 3 ? ' …' : '');
}

function buildChoice(L: Lesson): string {
  const tw = twinOf(L.slug), other = tw && C.lessons.find((l) => l.slug === tw.slug);
  if (!tw || !other) return '';
  const opt = (inside: boolean) => {
    const here = inside !== tw.inside, label = inside ? icon('eye') + t('Van binnen') : icon('chip') + t('Met blokje');
    return here ? '<span class="choice-on" aria-current="true">' + label + '</span>' : '<a href="#les-' + other.id + '">' + label + '</a>';
  };
  return '<div class="build-choice"><div class="pace-toggle" role="group" aria-label="' + t('Hoe wil je bouwen?') + '">' + opt(false) + opt(true) + '</div><p class="note">' +
    (tw.inside ? t('Van binnen bouw je hetzelfde uit losse stroomdeurtjes, zonder blokje.') : t('Met blokje bouw je hetzelfde met een chip, in minder stappen.')) + '</p></div>';
}
