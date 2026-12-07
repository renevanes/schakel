import { samCallout } from './sam';
import { conceptFigure, enableConceptZoom } from './concepts';
import { BoardPlan } from './board-plan';
import { scoped } from './profiles';
import { rewardPanel } from './rewards';
import { dailyGoal } from './practice';
/** De schermen rond de lessen: start, leerpad, voortgang, bestellen, meer en over. */
import { thumb } from './art';
import { badgeLegend, lessonThumb, metaBadges } from './visuals';
import { realWorldIcon } from './real-world';
import { kits } from './kits';
import { byShop, orderList } from './order';
import { lessonGuide, $, C, LOG, VERSION, doneCount, euro, exportCode, icon, importCode, uiIcon, install, nextLesson, save, store, view } from './shared';
import { lang, setLang, t } from './i18n';

const chapterLessons = (id: number) => C.lessons.filter((l) => l.chapter === id);
const copy = (text: string, msg: HTMLElement, box: HTMLTextAreaElement, ok: string): void => {
  const fallback = () => { box.hidden = false; box.value = text; box.select(); msg.textContent = t('Kopiëren lukte niet. Selecteer de tekst hieronder en kopieer hem zelf.'); };
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { msg.textContent = ok; }).catch(fallback); else fallback();
};

/* ================= Start ================= */
/** De route van de startpagina: vier dingen die je echt bouwt, elk met een apparaat uit het dagelijks leven dat net zo werkt. */
function homeRoute(): string {
  const steps: [string, string, string][] = [
    ['je-eerste-lampje', t('Lampje'), t('zoals een zaklamp')],
    ['het-geheime-slot', t('Slot'), t('dat pas opengaat met twee knoppen')],
    ['de-rekenmachine', t('Rekenmachine'), t('die tot 30 optelt')],
    ['eerste-programma', t('Computer'), t('die een programma uitvoert')],
  ];
  return '<figure class="route"><figcaption>' + t('Dit ga je bouwen') + '</figcaption><ol>' + steps.map(([slug, title, sub], i) => {
    const l = C.lessons.find((x) => x.slug === slug)!, done = !!store.done[slug];
    return '<li><a href="#les-' + l.id + '"' + (done ? ' class="done"' : '') + '><span class="route-ico">' + realWorldIcon(slug) + (done ? '<i>✓</i>' : '<i>' + (i + 1) + '</i>') + '</span><b>' + title + '</b><small>' + sub + '</small></a></li>';
  }).join('') + '</ol><p>' + t('Elke stap bouw je echt, op een prikbord, en eerst probeer je hem hier op je scherm.') + '</p></figure>';
}

export function renderHome(): void {
  const next = nextLesson(), started = doneCount() > 0;
  const lamp = C.lessons.find(l => l.slug === 'de-seinlamp')!;
  view.innerHTML = '<section class="landing-hero"><div class="stack"><p class="landing-kicker">' + t('Schakel · Leerwerkplaats') + '</p><h1>' + t('Bouw je eigen computer, lampje voor lampje') + '</h1><p>' + t('Steek draadjes en onderdelen in een prikbord. Eerst maak je een lamp die reageert op jouw knop. Later laat je een zelfgebouwd bord rekenen, onthouden en opdrachten uitvoeren. Je bouwt zonder te solderen.') + '</p><div class="row"><a class="btn primary" href="#les-' + next.id + '">' + (started ? t('Ga verder: ') + next.title : t('Start de eerste les')) + '</a><a href="#projecten">' + t('Kies je bouwproject') + ' →</a></div></div>' +
    homeRoute() + '</section>' + samCallout(t('Hoi, ik ben Sam'),t('Ik probeer de proeven met je mee. Begin bij één schakelaar en ontdek wat je er allemaal mee kunt bouwen.'),t('Hulp van Sam')) +
    '<section class="stack"><h2>' + t('Probeer de seinlamp') + '</h2><figure class="landing-bench"><div id="lamp-preview"></div><figcaption><b>' + lamp.title + '</b><button type="button" class="btn" id="lamp-switch" aria-pressed="false">' + t('Bedien de knop') + '</button><span id="lamp-result" aria-live="polite"></span></figcaption></figure></section>' +
    '<section class="card stack"><h2>' + t('Van een knop naar een computer') + '</h2><ol class="how">' +
    [[t('Geef een teken'),t('Met een knop stuur je een lamp. Zo geef je iets door met twee standen: aan en uit.')],[t('Laat het bord kiezen en rekenen'),t('Twee knoppen samen bepalen of een slot opent. Met meer van zulke schakelingen kun je getallen optellen.')],[t('Laat het bord iets onthouden'),t('Een computer bewaart een getal terwijl hij de volgende opdracht uitvoert. Met elke druk zie jij welke stap hij zet.')]].map(([h,p]) => '<li><b>'+h+'</b><span>'+p+'</span></li>').join('') + '</ol><p>'+t('Nieuw hier? Begin met Je spullen. Heb je al een project gebouwd? Open de werktafelproeven bij dat project en test je eigen bord.')+'</p></section>' +
    '<section class="stack"><h2>' + t('Waar wil je beginnen?') + '</h2><ul class="tiles">' +
    [[t('Kies je bouwproject'),t('Van seinlamp tot computer. Bekijk per project de route en de spullen.'),'#projecten','lamp'],[t('Bekijk de bouwlessen'),t('Volg alle lessen op volgorde en zie je volgende stap.'),'#leren','computer'],[t('Stel je bestellijst samen'),t('Bekijk onderdelen, herken ze aan hun vorm en vind de winkel.'),'#bestellen','box']].map(([name,sub,url,img]) => '<li><a href="' + url + '">' + icon(img) + '<span><b>' + name + '</b><small>' + sub + '</small></span></a></li>').join('') + '</ul></section>' +
    '<details class="card"><summary>' + t('Voor wie is Schakel?') + '</summary><p>' + t('Voor nieuwsgierige bouwers vanaf 8 jaar, ouders en leerkrachten. Je kunt als gast beginnen. Elke les start in gewone woorden en biedt extra uitleg als je wilt weten hoe iets vanbinnen werkt.') + '</p></details>' +
    '<details class="card"><summary>' + t('Wat heb ik nodig om te beginnen?') + '</summary><p>' + t('De eerste twee lessen en al het proberen op het scherm kun je doen zonder iets te kopen.') + '</p><p>' + t('Gebruik alleen batterijen of een USB-voeding van 5 volt. Nooit het stopcontact. Ben je jonger dan 12? Bouw dan samen met een volwassene. Sluit de voeding altijd als laatste aan.') + '</p></details>';
  enableConceptZoom(view);
  const plan = new BoardPlan($('#lamp-preview'), {...lamp, rows: 11});
  const toggle = $('#lamp-switch');
  function show(pressed: boolean) {
    const st = { S: pressed };
    plan.apply(st,lamp.logic(st,{},{}));
    toggle.setAttribute('aria-pressed',String(pressed));
    $('#lamp-result').textContent = pressed ? t('Knop ingedrukt. Het lampje brandt.') : t('Knop los. Het lampje is uit.');
  }
  toggle.onclick = () => show(toggle.getAttribute('aria-pressed') !== 'true');
  show(false);
}

/* ================= Leren ================= */
export function renderLearn(selected?: number): void {
  const next = nextLesson(), done = doneCount(), all = C.lessons.length;
  view.innerHTML =
    '<section class="stack"><h1>' + t('Bouwen') + '</h1><p class="lead">' + t('Van je eerste lampje tot een computer. Elke les bouwt voort op de vorige.') + '</p>' +
    samCallout(t('Een bouwtip van Sam'),t('Probeer een schakeling eerst op je scherm. Pak je prikbord erbij als je weet wat je wilt testen.'),t('Hulp van Sam')) +
    '<details class="card"><summary>' + t('Wat betekenen tijd en niveau?') + '</summary>' + badgeLegend() + '<p>' + t('De tijd is een schatting voor je eerste keer, inclusief uitleg en uitproberen. Bij een bouwles telt het bouwen op je prikbord mee.') + '</p><p>' + t('Instap: je kunt meteen beginnen. Een stap verder: je gebruikt iets uit een eerdere les. Uitdagend: je combineert meerdere schakelingen en controleert ze één voor één.') + '</p></details>' +
    '<div class="card stack"><p class="total"><span>' + done + t(' van ') + all + t(' lessen klaar') + '</span><a href="#voortgang">' + t('Mijn voortgang') + '</a></p><div class="bar"><i style="width:' + (done / all) * 100 + '%"></i></div>' +
    '<div class="row"><a class="btn primary" href="#les-' + next.id + '">' + (done ? t('Ga verder: ') : t('Begin: ')) + next.title + '</a></div></div></section>' +
    '<section class="stack">' + C.chapters.map((ch) => {
      const ls = chapterLessons(ch.id), n = ls.filter((l) => store.done[l.slug]).length;
      const head = icon(ch.icon) + '<span><b>' + ch.title + '</b><small>' + ch.sub + '</small></span>';
      if (!ls.length) return '<div class="chapter soon"><div class="chead">' + head + '<span class="pill">' + t('Volgt') + '</span></div><ul class="shadow">' + (ch.soon ?? []).map((x) => '<li>' + x + '</li>').join('') + '</ul></div>';
      return '<details id="chapter-' + ch.id + '" class="chapter"' + (ch.id === (selected ?? next.chapter) ? ' open' : '') + '><summary class="chead">' + head + '<span class="pill' + (n === ls.length ? ' ok' : '') + '">' + n + t(' van ') + ls.length + '</span></summary><ol class="path">' +
        ls.map((l) => '<li><a href="#les-' + l.id + '" class="' + (store.done[l.slug] ? 'done' : '') + '">' + lessonThumb(l) + '<span class="n">' + (store.done[l.slug] ? '✓' : C.lessons.indexOf(l) + 1) + '</span><span><b>' + l.title + '</b><small>' + l.goal + '</small>' + metaBadges(l) + '</span></a></li>').join('') +
        (ch.soon ?? []).map((x) => '<li class="later"><span class="n">…</span><span><b>' + x + '</b><small>' + t('Volgt') + '</small></span></li>').join('') +
        '</ol></details>';
    }).join('') + '</section>' +
    '<section class="card stack"><h2>' + t('Dagelijkse oefenronde') + '</h2><p>' + t('Drie korte vragen over je lessen. Wat je lastig vond, komt terug.') + '</p><p class="note">' + dailyGoal() + '</p><div class="row"><a class="btn" href="#oefenen">' + t('Start de oefenronde') + '</a></div></section>' +
    '<section class="card stack"><h2>' + t('Proefbord') + '</h2><p>' + t('Bouw zelf een schakeling op je scherm, met opdrachten. Schakel rekent meteen na of het werkt.') + '</p><div class="row"><a class="btn" href="#proefbord">' + t('Open het proefbord') + '</a></div></section>' +
    rewardPanel();
}

/* ================= Mijn voortgang ================= */
export function renderProgress(): void {
  const done = C.lessons.filter((l) => store.done[l.slug]);
  const words = [...new Set(done.flatMap((l) => l.names))];
  view.innerHTML =
    '<section class="stack"><h1>' + t('Mijn voortgang') + '</h1><p class="lead">' + t('Hier zie je wat je met dit profiel hebt gebouwd en geoefend.') + '</p><a href="#account">' + t('Mijn bouwprofiel') + '</a></section>' +
    rewardPanel(true) +
    '<section class="card stack"><p class="total"><span>' + done.length + t(' van ') + C.lessons.length + t(' lessen klaar') + '</span></p><div class="bar"><i style="width:' + (done.length / C.lessons.length) * 100 + '%"></i></div>' +
    '<ul class="plain">' + C.chapters.filter((c) => chapterLessons(c.id).length).map((ch) => { const ls = chapterLessons(ch.id); return '<li>' + ch.title + ': ' + ls.filter((l) => store.done[l.slug]).length + t(' van ') + ls.length + '</li>'; }).join('') + '</ul>' +
    '<div class="row"><a class="btn primary" href="#les-' + nextLesson().id + '">' + (done.length ? t('Ga verder: ') : t('Begin: ')) + nextLesson().title + '</a></div></section>' +
    '<section class="card stack"><h2>' + t('Dit heb je gedaan') + '</h2>' + (done.length ? '<ul class="plain">' + done.map((l) => '<li><a href="#les-' + l.id + '">' + l.title + '</a></li>').join('') + '</ul>' : '<p class="note">' + t('Nog niets. Na je eerste les staat hier wat je gemaakt hebt.') + '</p>') + '</section>' +
    '<section class="card stack"><h2>' + t('Woorden die je kent') + '</h2>' + (words.length ? '<div class="row">' + words.map((w) => '<button class="term" type="button" data-term="' + w + '">' + C.glossary[w].t + '</button>').join('') + '</div>' : '<p class="note">' + t('Na elke les komen hier de woorden bij die je geleerd hebt.') + '</p>') + '</section>' +
    '<section class="card stack"><h2>' + t('Meenemen naar een ander toestel') + '</h2><p class="note">' + t('Maak hier een code en vul die in op je andere toestel. Je voortgang, je bestellijst en wat je al in huis hebt gaan mee.') + '</p>' +
    '<div class="row"><button class="btn" type="button" id="pmake">' + t('Maak een code') + '</button></div><textarea class="search" id="pcode" rows="4" readonly hidden></textarea>' +
    '<label class="note" for="ppaste">' + t('Heb je een code van een ander toestel? Plak hem hier.') + '</label><textarea class="search" id="ppaste" rows="3"></textarea>' +
    '<div class="row"><button class="btn" type="button" id="puse">' + t('Zet over') + '</button></div><p class="say" id="pmsg" aria-live="polite"></p></section>' +
    '<section class="card stack"><h2>' + t('Opnieuw beginnen') + '</h2><p class="note">' + t('Dit wist je voortgang op dit toestel. Dat kan niet ongedaan worden gemaakt.') + '</p><div class="row"><button class="btn" type="button" id="preset">' + t('Wis mijn voortgang') + '</button></div><div class="row" id="pconfirm" hidden><button class="btn" type="button" id="pno">' + t('Toch niet') + '</button><button class="btn primary" type="button" id="pyes">' + t('Ja, wis alles') + '</button></div></section>';
  view.onclick = (e) => {
    const id = (e.target as HTMLElement).closest('button')?.id;
    if (id === 'pmake') { const code = exportCode(); copy(code, $('#pmsg'), $<HTMLTextAreaElement>('#pcode'), t('De code staat op je klembord.')); const box = $<HTMLTextAreaElement>('#pcode'); box.hidden = false; box.value = code; }
    else if (id === 'puse') { if (importCode($<HTMLTextAreaElement>('#ppaste').value)) renderProgress(); else $('#pmsg').textContent = t('Deze code klopt niet. Kopieer hem opnieuw, helemaal van begin tot eind.'); }
    else if (id === 'preset') $('#pconfirm').hidden = false;
    else if (id === 'pno') $('#pconfirm').hidden = true;
    else if (id === 'pyes') { delete store.builder; store.practice = {}; store.kit = false; store.done = {}; store.have = {}; store.order = []; store.test = {}; save(); renderProgress(); }
  };
}

/* ================= Bestellen ================= */
export function renderOrder(): void {
  const chapters = C.chapters.filter((c) => chapterLessons(c.id).some((l) => l.parts.length));
  if (!store.order.length) store.order = chapterLessons(chapters[0].id).filter((l) => l.parts.length).map((l) => l.slug);
  const shoppingLines = () => {
    const lines = orderList(C, store.order);
    return store.kit && lines.some(l => l.id === 'pwr') ? lines.filter(l => l.id !== 'bb' && l.id !== 'wire') : lines;
  };
  const draw = (): void => {
    const lines = shoppingLines(), groups = byShop(C, lines.filter((l) => !store.have[l.id]), t('Nog geen winkel'));
    const total = groups.reduce((s, g) => s + g.sum, 0), open = groups.reduce((s, g) => s + g.open, 0);
    view.innerHTML =
      '<section class="stack"><h1>' + t('Bestellen') + '</h1><p class="lead">' + t('Kies de lessen die je wilt bouwen. Je krijgt één lijst met alles wat je daarvoor nodig hebt. Onderdelen gebruik je opnieuw, dus je koopt ze maar één keer.') + '</p></section>' +
      '<section class="stack"><h2>' + t('Startdozen') + '</h2><p class="note">' + t('Per hoofdstuk één doos met wat je voor dat hoofdstuk nieuw nodig hebt. Wat al in een eerdere doos zat, zit er niet nog eens in.') + '</p><ul class="tiles">' +
        kits(C).map((k) => '<li><button class="kit-card" type="button" data-kit="' + k.chapter + '"><span><b>' + t('Doos ') + k.title + '</b><small>' + k.items.length + t(' soorten onderdelen') + ' · ' + t('ongeveer ') + euro(k.cost) + (k.open ? ' + ' + k.open + t(' zonder prijs') : '') + '</small><small>' + k.items.map((i) => (i.n > 1 ? i.n + ' × ' : '') + C.parts[i.part].name).join(', ') + '</small></span><span class="pill">' + t('Kies') + '</span></button></li>').join('') + '</ul>' +
        '<p class="note">' + t('Schakel verkoopt de dozen nog niet zelf. Kies een doos en je krijgt hieronder de lijst om los te bestellen.') + '</p></section>' +
      '<section class="card stack"><h2>' + t('1. Kies je lessen') + '</h2><div class="row"><button class="chip" type="button" data-pick="all">' + t('Alles') + '</button><button class="chip" type="button" data-pick="none">' + t('Niets') + '</button></div>' +
      chapters.map((ch) => {
        const ls = chapterLessons(ch.id).filter((l) => l.parts.length), on = ls.every((l) => store.order.includes(l.slug));
        return '<div class="pick"><button class="chip head" type="button" aria-pressed="' + on + '" data-chapter="' + ch.id + '">' + t('Hoofdstuk ') + ch.title + '</button><div class="row">' +
          ls.map((l) => '<button class="chip" type="button" aria-pressed="' + store.order.includes(l.slug) + '" data-lesson="' + l.slug + '">' + (C.lessons.indexOf(l) + 1) + ' · ' + l.title + '</button>').join('') + '</div></div>';
      }).join('') + '</section>' +
      '<section class="stack"><h2>' + t('2. Jouw bestellijst') + '</h2>' + (lines.length ? '<p class="note">' + store.order.length + (store.order.length === 1 ? t(' les') : t(' lessen')) + t(' gekozen. Vink af wat je al in huis hebt.') + '</p>' : '<p class="note">' + t('Kies hierboven minstens één les.') + '</p>') +
      (lines.some(l => l.id === 'pwr') ? '<label class="card"><input type="checkbox" id="choose-kit"' + (store.kit ? ' checked' : '') + '> ' + t('Ik gebruik de E23-kit met prikbord en draadjes. Haal die losse aankopen van mijn lijst.') + '</label>' : '') +
      '<div class="card"><ul class="need">' + lines.map((l) => {
        const p = C.parts[l.id];
        return '<li><label><input type="checkbox" id="have-' + l.id + '" data-have="' + l.id + '"' + (store.have[l.id] ? ' checked' : '') + '>' + thumb(l.id) + '<span><b>' + (l.n > 1 ? l.n + ' × ' : '') + p.name + '</b><small>' + p.spec + '</small></span></label>' +
          '<span class="price">' + (p.price === null ? t('zie winkel') : euro(p.price * l.n)) + '</span>' + '<small class="what">' + p.what + (p.note ? ' ' + p.note : '') + '</small>' + (p.url ? '<a class="buy" href="' + p.url + '" target="_blank" rel="noopener">' + t('Open bij ') + p.shop + '</a>' : '') +
          (p.offers?.length ? '<small class="what also">' + t('Ook te koop bij: ') + p.offers.map((o) => '<a href="' + o.url + '" target="_blank" rel="noopener">' + o.shop + (o.price === null ? '' : ' ' + euro(o.price * l.n)) + '</a>').join(', ') + '</small>' : '') + '</li>';
      }).join('') + '</ul></div></section>' +
      (groups.length ? '<section class="card stack"><h2>' + t('3. Bestel per winkel') + '</h2>' + groups.map((g) => '<p class="total"><span>' + g.shop + ' (' + g.lines.length + (g.lines.length === 1 ? t(' onderdeel') : t(' onderdelen')) + ')</span><span>' + euro(g.sum) + '</span></p>').join('') +
        '<p class="total sum"><span>' + t('Subtotaal met bekende prijzen') + '</span><span>' + euro(total) + '</span></p><p class="note">' + t('Richtprijzen inclusief btw, bekeken op ') + C.checked + t(', zonder verzendkosten.') + (open ? ' ' + open + (open === 1 ? t(' onderdeel heeft') : t(' onderdelen hebben')) + t(' nog geen prijs.') : '') + '</p>' +
        '<p class="note">' + t('De winkels hebben geen link waarmee alles in één keer in het mandje komt. Open de onderdelen één voor één; ze blijven in je mandje staan tot je afrekent.') + '</p>' +
        '<div class="row"><button class="btn primary" type="button" id="ocopy">' + t('Kopieer bestellijst') + '</button></div><p class="say" id="omsg" aria-live="polite"></p><textarea class="search" id="otext" rows="8" readonly hidden></textarea></section>' : '');
  };
  const text = (): string => {
    const groups = byShop(C, shoppingLines().filter((l) => !store.have[l.id]), t('Nog geen winkel'));
    return t('Bestellijst Schakel\nLessen: ') + C.lessons.filter((l) => store.order.includes(l.slug)).map((l) => l.title).join(', ') + '\n\n' +
      groups.map((g) => g.shop + '\n' + g.lines.map((l) => '- ' + l.n + ' × ' + C.parts[l.id].name + (C.parts[l.id].url ? ': ' + C.parts[l.id].url : '')).join('\n')).join('\n\n') +
      t('\n\nSubtotaal met bekende prijzen: ') + euro(groups.reduce((s, g) => s + g.sum, 0)) + t(', zonder verzendkosten.');
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const all = C.lessons.filter((l) => l.parts.length).map((l) => l.slug), d = b.dataset;
    if (b.id === 'ocopy') return copy(text(), $('#omsg'), $<HTMLTextAreaElement>('#otext'), t('De bestellijst staat op je klembord.'));
    if (d.kit) { store.order = chapterLessons(+d.kit).filter((l) => l.parts.length).map((l) => l.slug); save(); draw(); document.querySelector('.pick')?.scrollIntoView({ behavior: 'smooth' }); return; }
    if (d.pick) store.order = d.pick === 'all' ? all : [];
    else if (d.lesson) store.order = store.order.includes(d.lesson) ? store.order.filter((s) => s !== d.lesson) : [...store.order, d.lesson];
    else if (d.chapter) { const ls = chapterLessons(+d.chapter).filter((l) => l.parts.length).map((l) => l.slug), on = ls.every((s) => store.order.includes(s)); store.order = on ? store.order.filter((s) => !ls.includes(s)) : [...new Set([...store.order, ...ls])]; }
    else return;
    save(); draw();
  };
  view.onchange = (e) => { const el = e.target as HTMLInputElement; if (el.id === 'choose-kit') { store.kit = el.checked; save(); draw(); return; } if (!el.dataset.have) return; store.have[el.dataset.have] = el.checked; save(); draw(); };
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
  view.innerHTML = '<section class="stack"><h1>' + t('Meer') + '</h1><ul class="tiles">' +
    item('#account', t('Mijn bouwprofiel'), t('Wissel van bouwer of open je account'), 'profiel') +
    item('#proefbord', t('Proefbord'), t('Bouw zelf een schakeling op je scherm, met opdrachten'), 'bouwen') +
    item('#voortgang', t('Mijn voortgang'), t('Wat je gedaan hebt, en meenemen naar een ander toestel'), 'voortgang') +
    item('#nieuw', t('Wat is er nieuw'), t('Versie ') + VERSION + t(' en alle eerdere wijzigingen'), 'nieuw') +
    item('#over', t('Over Schakel'), t('Voor wie het is, hoe lessen gecontroleerd worden en wat er met je gegevens gebeurt'), 'over') +
    item('#admin', t('Beheer'), t('Publicaties, lescontrole en chatanalyse'), 'beheer') +
    item('#bouwtest', t('Bouwtest voor testers'), t('Bouw een les echt na en noteer wat er gebeurt'), 'test') +
    '</ul></section>' +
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
  view.innerHTML = '<section class="stack"><h1>' + t('Over Schakel') + '</h1><p class="lead">' + t('Schakel is een leerplatform waarmee je zelf een computer leert bouwen, vanaf het allereerste lampje.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Voor wie') + '</h2><p>' + t('Voor kinderen vanaf 8 jaar, samen met een volwassene, en voor iedereen die altijd al wilde weten wat er in een computer gebeurt. De eerste hoofdstukken kan een kind van acht met hulp. Voor de complete computer is geduld nodig; reken daar op 12 jaar en ouder.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Hoe lessen gecontroleerd worden') + '</h2><p>' + t('Elke schakeling wordt automatisch nagerekend: of alles goed verbonden is, of er geen kortsluiting in zit en of de lampjes doen wat de les belooft. De lessen zijn nog niet allemaal met echte onderdelen nagebouwd. Daarom heet deze versie bèta. Versie 1.0 komt als elke les echt gebouwd en getest is.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Je gegevens') + '</h2><p>' + t('Gastprofielen en bouwprofielen op dit toestel bewaren je werk in deze browser. Kies je Google-login, dan verzorgt Google de aanmelding. Met een reservekopie bewaar je zelf geselecteerde voortgang bij je account.') + '</p></section>' +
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
    el.querySelectorAll<HTMLElement>('.hole').forEach((h) => {
      const hc = h.dataset.c!, same = rail ? hc === c : hc.length === 1 && h.dataset.r === r && 'abcde'.includes(hc) === left;
      h.classList.toggle('on', same);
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

export function computerSim(el: HTMLElement): void {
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
    el.innerHTML =
      '<div class="cpu">' +
      '<div class="cpu-parts"><span class="' + (timer ? 'on' : '') + '">' + t('Tikker') + '</span><span>' + t('Teller') + ': ' + t('stap') + ' ' + (pc + 1) + '</span><span>' + t('Rekenblok') + '</span><span>' + t('Register') + ': ' + reg + '</span></div>' +
      '<div class="cpu-out"><span class="bignum">' + reg + '</span><span class="lamps">' + bits.map((b) => '<span class="lamp' + (reg & b ? ' on' : '') + '" style="--c:#2fb457"><i></i>' + b + '</span>').join('') + '</span></div>' +
      '<p class="say" aria-live="polite">' + (halted ? t('De computer is gestopt na ') + ticks + t(' tikken.') : ticks ? t('Tik ') + ticks + '. ' + t('Nu aan de beurt: stap ') + (pc + 1) + '.' : t('Zet opdrachten in het geheugen en druk op Start.')) + '</p>' +
      '<div class="row"><button class="btn primary" type="button" data-run>' + (timer ? t('Pauze') : t('Start')) + '</button><button class="btn" type="button" data-step>' + t('Eén stap') + '</button><button class="btn" type="button" data-reset>' + t('Opnieuw') + '</button></div>' +
      '<h3>' + t('Het geheugen: jouw programma') + '</h3><ol class="prog">' + prog.map((ins, i) => {
        const num = ins.op === 'add' || ins.op === 'sub' || ins.op === 'jump';
        return '<li class="' + (i === pc && !halted ? 'cur' : '') + '"><span class="n">' + (i + 1) + '</span><button class="chip" type="button" data-op="' + i + '">' + name(ins.op) + '</button>' +
          (num ? '<span class="stepper"><button type="button" data-dn="' + i + '" aria-label="' + t('Minder') + '">−</button><b>' + ins.n + '</b><button type="button" data-up="' + i + '" aria-label="' + t('Meer') + '">+</button></span>' : '') + '</li>';
      }).join('') + '</ol>' +
      '<p class="note">' + t('Tik op een opdracht om een andere te kiezen. Met − en + kies je het getal.') + '</p>' +
      '<h3>' + t('Voorbeelden') + '</h3><div class="row">' + EXAMPLES.map(([label], i) => '<button class="chip" type="button" data-ex="' + i + '">' + label + '</button>').join('') + '<button class="chip" type="button" data-clear>' + t('Leeg geheugen') + '</button></div>' +
      '<h3>' + t('Opdrachten') + '</h3><ul class="goals">' + GOALS.map(([g], i) => '<li class="' + (done.has(i) ? 'ok' : '') + '">' + (done.has(i) ? '✓ ' : '') + g + '</li>').join('') + '</ul></div>';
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
