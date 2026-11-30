/** De schermen rond de lessen: start, leerpad, voortgang, bestellen, meer en over. */
import { thumb } from './art';
import { byShop, orderList } from './order';
import { $, C, LOG, VERSION, doneCount, euro, exportCode, icon, importCode, install, nextLesson, save, store, view } from './shared';
import { lang, setLang, t } from './i18n';

const chapterLessons = (id: number) => C.lessons.filter((l) => l.chapter === id);
const copy = (text: string, msg: HTMLElement, box: HTMLTextAreaElement, ok: string): void => {
  const fallback = () => { box.hidden = false; box.value = text; box.select(); msg.textContent = t('Kopiëren lukte niet. Selecteer de tekst hieronder en kopieer hem zelf.'); };
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { msg.textContent = ok; }).catch(fallback); else fallback();
};

/* ================= Start ================= */
export function renderHome(): void {
  const next = nextLesson(), started = doneCount() > 0;
  const first = orderList(C, chapterLessons(1).map((l) => l.slug)), sum = first.reduce((s, l) => s + (C.parts[l.id].price ?? 0) * l.n, 0);
  view.innerHTML =
    '<section class="stack hero"><p class="eyebrow">' + t('Leerplatform in bèta') + '</p><h1>' + t('Leer hoe een computer werkt door er zelf een te bouwen') + '</h1>' +
    '<p class="lead">' + t('Schakel neemt je stap voor stap mee: van één lampje naar een rekenmachine en een bord dat je eigen vier opdrachten uitvoert. Voor iedereen vanaf 8 jaar. Voorkennis heb je niet nodig.') + '</p>' +
    '<div class="row"><a class="btn primary" href="#les-' + next.id + '">' + (started ? t('Ga verder: ') + next.title : t('Begin bij het begin')) + '</a><a class="btn" href="#leren">' + t('Bekijk het leerpad') + '</a></div></section>' +
    '<section class="stack"><h2>' + t('Zo werkt een les') + '</h2><ol class="how">' +
    '<li><b>' + t('Probeer het op je scherm') + '</b><span>' + t('Je ziet wat je gaat maken en speelt ermee, voordat je iets koopt of bouwt.') + '</span></li>' +
    '<li><b>' + t('Bouw het echt') + '</b><span>' + t('Stap voor stap, op een bord dat je in 3D kunt draaien. Bij elke stap staat waarom je hem doet.') + '</span></li>' +
    '<li><b>' + t('Snap waarom het werkt') + '</b><span>' + t('Eerst in gewone woorden. Daarna leer je hoe bouwers het noemen, en wie wil gaat de diepte in.') + '</span></li></ol></section>' +
    '<section class="stack"><h2>' + t('Dit ga je maken') + '</h2><ul class="tiles">' + C.chapters.map((ch) => {
      const n = chapterLessons(ch.id).length;
      return '<li><a href="#hoofdstuk-' + ch.id + '"' + (n ? '' : ' class="soon"') + '>' + icon(ch.icon) + '<span><b>' + ch.title + '</b><small>' + ch.sub + '</small></span><span class="pill">' + (n ? n + (n === 1 ? t(' les') : t(' lessen')) : t('Volgt')) + '</span></a></li>';
    }).join('') + '</ul></section>' +
    '<section class="card stack"><h2>' + t('Dit heb je nodig') + '</h2><p>' + t('Voor het bouwhoofdstuk Licht is het subtotaal van de bekende prijzen ') + euro(sum) + t(', plus de drukknoppen, voeding en verzendkosten. Je gebruikt ze in alle volgende lessen opnieuw.') + '</p>' +
    '<p class="note">' + t('De eerste twee lessen en al het proberen op het scherm kun je doen zonder iets te kopen.') + '</p><div class="row"><a class="btn" href="#bestellen">' + t('Stel je bestellijst samen') + '</a></div></section>' +
    '<section class="card stack"><h2>' + t('Voor ouders en leraren') + '</h2><p>' + t('Je hoeft zelf niets van elektronica te weten. Elke les zegt wat je kind leert en hoe je helpt zonder voor te zeggen. Reken op twintig tot veertig minuten per les. Er is geen account nodig en er worden geen gegevens verzameld.') + '</p></section>' +
    '<section class="card safe stack"><h2>' + t('Veilig bouwen') + '</h2><p>' + t('Gebruik alleen batterijen of een USB-voeding van 5 volt. Nooit het stopcontact. Ben je jonger dan 12? Bouw dan samen met een volwassene. Sluit de voeding altijd als laatste aan.') + '</p></section>' +
    '<p class="note foot">' + t('Schakel bèta ') + VERSION + ' · <a href="#nieuw">' + t('Wat is er nieuw') + '</a> · <a href="#over">' + t('Over Schakel') + '</a></p>';
}

/* ================= Leren ================= */
export function renderLearn(selected?: number): void {
  const next = nextLesson(), done = doneCount(), all = C.lessons.length;
  view.innerHTML =
    '<section class="stack"><h1>' + t('Het leerpad') + '</h1><p class="lead">' + t('Zes hoofdstukken, van je eerste lampje tot een computer. Volg ze op volgorde: elke les bouwt voort op de vorige.') + '</p>' +
    '<div class="card stack"><p class="total"><span>' + done + t(' van ') + all + t(' lessen klaar') + '</span><a href="#voortgang">' + t('Mijn voortgang') + '</a></p><div class="bar"><i style="width:' + (done / all) * 100 + '%"></i></div>' +
    '<div class="row"><a class="btn primary" href="#les-' + next.id + '">' + (done ? t('Ga verder: ') : t('Begin: ')) + next.title + '</a></div></div></section>' +
    '<section class="stack">' + C.chapters.map((ch) => {
      const ls = chapterLessons(ch.id), n = ls.filter((l) => store.done[l.slug]).length;
      const head = icon(ch.icon) + '<span><b>' + ch.title + '</b><small>' + ch.sub + '</small></span>';
      if (!ls.length) return '<div class="chapter soon"><div class="chead">' + head + '<span class="pill">' + t('Volgt') + '</span></div><ul class="shadow">' + (ch.soon ?? []).map((x) => '<li>' + x + '</li>').join('') + '</ul></div>';
      return '<details id="chapter-' + ch.id + '" class="chapter"' + (ch.id === (selected ?? next.chapter) ? ' open' : '') + '><summary class="chead">' + head + '<span class="pill' + (n === ls.length ? ' ok' : '') + '">' + n + t(' van ') + ls.length + '</span></summary><ol class="path">' +
        ls.map((l) => '<li><a href="#les-' + l.id + '" class="' + (store.done[l.slug] ? 'done' : '') + '"><span class="n">' + (store.done[l.slug] ? '✓' : C.lessons.indexOf(l) + 1) + '</span><span><b>' + l.title + '</b><small>' + l.goal + '</small><small>' + (l.steps.length && !l.tour ? t('Bouwen') : t('Op je scherm')) + t(' · ongeveer ') + l.minutes + t(' minuten') + '</small></span></a></li>').join('') +
        (ch.soon ?? []).map((x) => '<li class="later"><span class="n">…</span><span><b>' + x + '</b><small>' + t('Volgt') + '</small></span></li>').join('') +
        '</ol></details>';
    }).join('') + '</section>';
}

/* ================= Mijn voortgang ================= */
export function renderProgress(): void {
  const done = C.lessons.filter((l) => store.done[l.slug]);
  const words = [...new Set(done.flatMap((l) => l.names))];
  view.innerHTML =
    '<section class="stack"><h1>' + t('Mijn voortgang') + '</h1><p class="lead">' + t('Wat je gedaan hebt staat alleen op dit toestel. Er is geen account en er gaat niets naar een server.') + '</p></section>' +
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
    else if (id === 'pyes') { store.kit = false; store.done = {}; store.have = {}; store.order = []; store.test = {}; save(); renderProgress(); }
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
          '<span class="price">' + (p.price === null ? t('zie winkel') : euro(p.price * l.n)) + '</span>' + '<small class="what">' + p.what + (p.note ? ' ' + p.note : '') + '</small>' + (p.url ? '<a class="buy" href="' + p.url + '" target="_blank" rel="noopener">' + t('Open bij ') + p.shop + '</a>' : '') + '</li>';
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
export function renderMore(): void {
  const item = (href: string, title: string, sub: string) => '<li><a href="' + href + '"><span><b>' + title + '</b><small>' + sub + '</small></span></a></li>';
  view.innerHTML = '<section class="stack"><h1>' + t('Meer') + '</h1><ul class="tiles">' +
    item('#voortgang', t('Mijn voortgang'), t('Wat je gedaan hebt, en meenemen naar een ander toestel')) +
    item('#nieuw', t('Wat is er nieuw'), t('Versie ') + VERSION + t(' en alle eerdere wijzigingen')) +
    item('#over', t('Over Schakel'), t('Voor wie het is, hoe lessen gecontroleerd worden en wat er met je gegevens gebeurt')) +
    item('#bouwtest', t('Bouwtest voor testers'), t('Bouw een les echt na en noteer wat er gebeurt')) +
    '</ul></section>' +
    '<section class="card stack"><h2>' + t('Schakel op je telefoon') + '</h2><p>' + t('Zet Schakel op je beginscherm. Dan opent het als een app en werken de lessen ook zonder internet.') + '</p>' +
    (install.event ? '<div class="row"><button class="btn primary" type="button" id="minstall">' + t('Installeer Schakel') + '</button></div>' : '') +
    '<ul class="plain"><li><b>' + t('iPhone of iPad:') + '</b>' + t(' open Schakel in Safari, tik op Deel en kies Zet op beginscherm.') + '</li><li><b>' + t('Android:') + '</b>' + t(' open het menu van Chrome en kies App installeren of Toevoegen aan startscherm.') + '</li></ul>' +
    '<p class="note" id="mstate">' + t('Heb je Schakel één keer met internet geopend, dan staan de lessen op je toestel.') + '</p></section>' +
    '<section class="card stack"><h2>Taal · Language</h2><div class="row"><button class="tog press" type="button" data-lang="nl" aria-pressed="' + (lang === 'nl') + '">Nederlands</button><button class="tog press" type="button" data-lang="en" aria-pressed="' + (lang === 'en') + '">English</button></div>' +
    (lang === 'en' ? '<p class="note">The lessons are translated from Dutch. The shops in the order list are Dutch shops.</p>' : '') + '</section>';
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (b?.dataset.lang === 'nl' || b?.dataset.lang === 'en') { if (b.dataset.lang !== lang) setLang(b.dataset.lang); }
    else if (b?.id === 'minstall' && install.event) { void install.event.prompt(); install.event = null; renderMore(); }
  };
  navigator.serviceWorker?.getRegistration().then((r) => { const el = document.getElementById('mstate'); if (r?.active && el) el.textContent = t('De lessen staan op dit toestel. Je kunt ze ook zonder internet doen.'); }).catch(() => { /* geen melding nodig */ });
}

export function renderAbout(): void {
  const first = orderList(C, chapterLessons(1).map((l) => l.slug)).reduce((s, l) => s + (C.parts[l.id].price ?? 0) * l.n, 0);
  view.innerHTML = '<section class="stack"><h1>' + t('Over Schakel') + '</h1><p class="lead">' + t('Schakel is een leerplatform waarmee je zelf een computer leert bouwen, vanaf het allereerste lampje.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Voor wie') + '</h2><p>' + t('Voor kinderen vanaf 8 jaar, samen met een volwassene, en voor iedereen die altijd al wilde weten wat er in een computer gebeurt. De eerste hoofdstukken kan een kind van acht met hulp. Voor de complete computer is geduld nodig; reken daar op 12 jaar en ouder.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Hoe lessen gecontroleerd worden') + '</h2><p>' + t('Elke schakeling wordt automatisch nagerekend: of alles goed verbonden is, of er geen kortsluiting in zit en of de lampjes doen wat de les belooft. De lessen zijn nog niet allemaal met echte onderdelen nagebouwd. Daarom heet deze versie bèta. Versie 1.0 komt als elke les echt gebouwd en getest is.') + '</p></section>' +
    '<section class="card stack"><h2>' + t('Je gegevens') + '</h2><p>' + t('Er is geen account. Je voortgang en je bestellijst staan alleen op je eigen toestel. Schakel verzamelt niets, gebruikt geen cookies en haalt niets op bij andere bedrijven. Alleen als je op een winkellink tikt, ga je naar de website van die winkel.') + '</p></section>' +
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

