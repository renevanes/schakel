/** De schermen rond de lessen: start, leerpad, voortgang, bestellen, meer en over. */
import { byShop, orderList } from './order';
import { $, C, LOG, VERSION, doneCount, euro, exportCode, icon, importCode, install, nextLesson, save, store, view } from './shared';

const chapterLessons = (id: number) => C.lessons.filter((l) => l.chapter === id);
const copy = (text: string, msg: HTMLElement, box: HTMLTextAreaElement, ok: string): void => {
  const fallback = () => { box.hidden = false; box.value = text; box.select(); msg.textContent = 'Kopiëren lukte niet. Selecteer de tekst hieronder en kopieer hem zelf.'; };
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => { msg.textContent = ok; }).catch(fallback); else fallback();
};

/* ================= Start ================= */
export function renderHome(): void {
  const next = nextLesson(), started = doneCount() > 0;
  const first = orderList(C, chapterLessons(1).map((l) => l.slug)), sum = first.reduce((s, l) => s + (C.parts[l.id].price ?? 0) * l.n, 0);
  view.innerHTML =
    '<section class="stack hero"><p class="eyebrow">Leerplatform in bèta</p><h1>Leer hoe een computer werkt door er zelf een te bouwen</h1>' +
    '<p class="lead">Schakel neemt je stap voor stap mee: van één lampje naar een rekenmachine, en later een complete computer. Voor iedereen vanaf 8 jaar. Voorkennis heb je niet nodig.</p>' +
    '<div class="row"><a class="btn primary" href="#les-' + next.id + '">' + (started ? 'Ga verder: ' + next.title : 'Begin bij het begin') + '</a><a class="btn" href="#leren">Bekijk het leerpad</a></div></section>' +
    '<section class="stack"><h2>Zo werkt een les</h2><ol class="how">' +
    '<li><b>Probeer het op je scherm</b><span>Je ziet wat je gaat maken en speelt ermee, voordat je iets koopt of bouwt.</span></li>' +
    '<li><b>Bouw het echt</b><span>Stap voor stap, op een bord dat je in 3D kunt draaien. Bij elke stap staat waarom je hem doet.</span></li>' +
    '<li><b>Snap waarom het werkt</b><span>Eerst in gewone woorden. Daarna leer je hoe bouwers het noemen, en wie wil gaat de diepte in.</span></li></ol></section>' +
    '<section class="stack"><h2>Dit ga je maken</h2><ul class="tiles">' + C.chapters.map((ch) => {
      const n = chapterLessons(ch.id).length;
      return '<li><a href="#leren"' + (ch.soon ? ' class="soon"' : '') + '>' + icon(ch.icon) + '<span><b>' + ch.title + '</b><small>' + ch.sub + '</small></span><span class="pill">' + (ch.soon ? 'Volgt' : n + (n === 1 ? ' les' : ' lessen')) + '</span></a></li>';
    }).join('') + '</ul></section>' +
    '<section class="card stack"><h2>Dit heb je nodig</h2><p>Een telefoon of computer voor de lessen, en een doos met onderdelen om echt te bouwen. De onderdelen voor het eerste hoofdstuk kosten ongeveer ' + euro(sum) + ', zonder voeding en verzendkosten. Je gebruikt ze in alle volgende lessen opnieuw.</p>' +
    '<p class="note">De eerste twee lessen en al het proberen op het scherm kun je doen zonder iets te kopen.</p><div class="row"><a class="btn" href="#bestellen">Stel je bestellijst samen</a></div></section>' +
    '<section class="card stack"><h2>Voor ouders en leraren</h2><p>Je hoeft zelf niets van elektronica te weten. Elke les zegt wat je kind leert en hoe je helpt zonder voor te zeggen. Reken op twintig tot veertig minuten per les. Er is geen account nodig en er worden geen gegevens verzameld.</p></section>' +
    '<section class="card safe stack"><h2>Veilig bouwen</h2><p>Gebruik alleen batterijen of een USB-voeding van 5 volt. Nooit het stopcontact. Ben je jonger dan 12? Bouw dan samen met een volwassene. Sluit de voeding altijd als laatste aan.</p></section>' +
    '<p class="note foot">Schakel bèta ' + VERSION + ' · <a href="#nieuw">Wat is er nieuw</a> · <a href="#over">Over Schakel</a></p>';
}

/* ================= Leren ================= */
export function renderLearn(): void {
  const next = nextLesson(), done = doneCount(), all = C.lessons.length;
  view.innerHTML =
    '<section class="stack"><h1>Het leerpad</h1><p class="lead">Vijf hoofdstukken, van je eerste lampje tot een computer. Volg ze op volgorde: elke les bouwt voort op de vorige.</p>' +
    '<div class="card stack"><p class="total"><span>' + done + ' van ' + all + ' lessen klaar</span><a href="#voortgang">Mijn voortgang</a></p><div class="bar"><i style="width:' + (done / all) * 100 + '%"></i></div>' +
    '<div class="row"><a class="btn primary" href="#les-' + next.id + '">' + (done ? 'Ga verder: ' : 'Begin: ') + next.title + '</a></div></div></section>' +
    '<section class="stack">' + C.chapters.map((ch) => {
      const ls = chapterLessons(ch.id), n = ls.filter((l) => store.done[l.slug]).length;
      const head = icon(ch.icon) + '<span><b>' + ch.title + '</b><small>' + ch.sub + '</small></span>';
      if (ch.soon) return '<div class="chapter soon"><div class="chead">' + head + '<span class="pill">Volgt</span></div><ul class="shadow">' + ch.soon.map((t) => '<li>' + t + '</li>').join('') + '</ul></div>';
      return '<details class="chapter"' + (ch.id === next.chapter ? ' open' : '') + '><summary class="chead">' + head + '<span class="pill' + (n === ls.length ? ' ok' : '') + '">' + n + ' van ' + ls.length + '</span></summary><ol class="path">' +
        ls.map((l) => '<li><a href="#les-' + l.id + '" class="' + (store.done[l.slug] ? 'done' : '') + '"><span class="n">' + (store.done[l.slug] ? '✓' : l.id) + '</span><span><b>' + l.title + '</b><small>' + l.goal + '</small><small>' + (l.steps.length && !l.tour ? 'Bouwen' : 'Op je scherm') + ' · ongeveer ' + l.minutes + ' minuten</small></span></a></li>').join('') +
        '</ol></details>';
    }).join('') + '</section>';
}

/* ================= Mijn voortgang ================= */
export function renderProgress(): void {
  const done = C.lessons.filter((l) => store.done[l.slug]);
  const words = [...new Set(done.flatMap((l) => l.names))];
  view.innerHTML =
    '<section class="stack"><h1>Mijn voortgang</h1><p class="lead">Wat je gedaan hebt staat alleen op dit toestel. Er is geen account en er gaat niets naar een server.</p></section>' +
    '<section class="card stack"><p class="total"><span>' + done.length + ' van ' + C.lessons.length + ' lessen klaar</span></p><div class="bar"><i style="width:' + (done.length / C.lessons.length) * 100 + '%"></i></div>' +
    '<ul class="plain">' + C.chapters.filter((c) => !c.soon).map((ch) => { const ls = chapterLessons(ch.id); return '<li>' + ch.title + ': ' + ls.filter((l) => store.done[l.slug]).length + ' van ' + ls.length + '</li>'; }).join('') + '</ul>' +
    '<div class="row"><a class="btn primary" href="#les-' + nextLesson().id + '">' + (done.length ? 'Ga verder: ' : 'Begin: ') + nextLesson().title + '</a></div></section>' +
    '<section class="card stack"><h2>Dit heb je gedaan</h2>' + (done.length ? '<ul class="plain">' + done.map((l) => '<li><a href="#les-' + l.id + '">' + l.title + '</a></li>').join('') + '</ul>' : '<p class="note">Nog niets. Na je eerste les staat hier wat je gemaakt hebt.</p>') + '</section>' +
    '<section class="card stack"><h2>Woorden die je kent</h2>' + (words.length ? '<div class="row">' + words.map((w) => '<button class="term" type="button" data-term="' + w + '">' + C.glossary[w].t + '</button>').join('') + '</div>' : '<p class="note">Na elke les komen hier de woorden bij die je geleerd hebt.</p>') + '</section>' +
    '<section class="card stack"><h2>Meenemen naar een ander toestel</h2><p class="note">Maak hier een code en vul die in op je andere toestel. Je voortgang, je bestellijst en wat je al in huis hebt gaan mee.</p>' +
    '<div class="row"><button class="btn" type="button" id="pmake">Maak een code</button></div><textarea class="search" id="pcode" rows="4" readonly hidden></textarea>' +
    '<label class="note" for="ppaste">Heb je een code van een ander toestel? Plak hem hier.</label><textarea class="search" id="ppaste" rows="3"></textarea>' +
    '<div class="row"><button class="btn" type="button" id="puse">Zet over</button></div><p class="say" id="pmsg" aria-live="polite"></p></section>' +
    '<section class="card stack"><h2>Opnieuw beginnen</h2><p class="note">Dit wist je voortgang op dit toestel. Dat kan niet ongedaan worden gemaakt.</p><div class="row"><button class="btn" type="button" id="preset">Wis mijn voortgang</button></div><div class="row" id="pconfirm" hidden><button class="btn" type="button" id="pno">Toch niet</button><button class="btn primary" type="button" id="pyes">Ja, wis alles</button></div></section>';
  view.onclick = (e) => {
    const id = (e.target as HTMLElement).closest('button')?.id;
    if (id === 'pmake') { const code = exportCode(); copy(code, $('#pmsg'), $<HTMLTextAreaElement>('#pcode'), 'De code staat op je klembord.'); const box = $<HTMLTextAreaElement>('#pcode'); box.hidden = false; box.value = code; }
    else if (id === 'puse') { if (importCode($<HTMLTextAreaElement>('#ppaste').value)) renderProgress(); else $('#pmsg').textContent = 'Deze code klopt niet. Kopieer hem opnieuw, helemaal van begin tot eind.'; }
    else if (id === 'preset') $('#pconfirm').hidden = false;
    else if (id === 'pno') $('#pconfirm').hidden = true;
    else if (id === 'pyes') { store.done = {}; store.have = {}; store.order = []; store.test = {}; save(); renderProgress(); }
  };
}

/* ================= Bestellen ================= */
export function renderOrder(): void {
  const chapters = C.chapters.filter((c) => chapterLessons(c.id).some((l) => l.parts.length));
  if (!store.order.length) store.order = chapterLessons(chapters[0].id).filter((l) => l.parts.length).map((l) => l.slug);
  const draw = (): void => {
    const lines = orderList(C, store.order), groups = byShop(C, lines.filter((l) => !store.have[l.id]));
    const total = groups.reduce((s, g) => s + g.sum, 0), open = groups.reduce((s, g) => s + g.open, 0);
    view.innerHTML =
      '<section class="stack"><h1>Bestellen</h1><p class="lead">Kies de lessen die je wilt bouwen. Je krijgt één lijst met alles wat je daarvoor nodig hebt. Onderdelen gebruik je opnieuw, dus je koopt ze maar één keer.</p></section>' +
      '<section class="card stack"><h2>1. Kies je lessen</h2><div class="row"><button class="chip" type="button" data-pick="all">Alles</button><button class="chip" type="button" data-pick="none">Niets</button></div>' +
      chapters.map((ch) => {
        const ls = chapterLessons(ch.id).filter((l) => l.parts.length), on = ls.every((l) => store.order.includes(l.slug));
        return '<div class="pick"><button class="chip head" type="button" aria-pressed="' + on + '" data-chapter="' + ch.id + '">Hoofdstuk ' + ch.title + '</button><div class="row">' +
          ls.map((l) => '<button class="chip" type="button" aria-pressed="' + store.order.includes(l.slug) + '" data-lesson="' + l.slug + '">' + l.id + ' · ' + l.title + '</button>').join('') + '</div></div>';
      }).join('') + '</section>' +
      '<section class="stack"><h2>2. Jouw bestellijst</h2>' + (lines.length ? '<p class="note">' + store.order.length + (store.order.length === 1 ? ' les' : ' lessen') + ' gekozen. Vink af wat je al in huis hebt.</p>' : '<p class="note">Kies hierboven minstens één les.</p>') +
      '<div class="card"><ul class="need">' + lines.map((l) => {
        const p = C.parts[l.id];
        return '<li><label><input type="checkbox" id="have-' + l.id + '" data-have="' + l.id + '"' + (store.have[l.id] ? ' checked' : '') + '><span><b>' + (l.n > 1 ? l.n + ' × ' : '') + p.name + '</b><small>' + p.spec + '. ' + p.what + (p.note ? ' ' + p.note : '') + '</small></span></label>' +
          '<span class="price">' + (p.price === null ? 'zie winkel' : euro(p.price * l.n)) + '</span>' + (p.url ? '<a class="buy" href="' + p.url + '" target="_blank" rel="noopener">Open bij ' + p.shop + '</a>' : '') + '</li>';
      }).join('') + '</ul></div></section>' +
      (groups.length ? '<section class="card stack"><h2>3. Bestel per winkel</h2>' + groups.map((g) => '<p class="total"><span>' + g.shop + ' (' + g.lines.length + (g.lines.length === 1 ? ' onderdeel' : ' onderdelen') + ')</span><span>' + euro(g.sum) + '</span></p>').join('') +
        '<p class="total sum"><span>Nog te bestellen</span><span>' + euro(total) + '</span></p><p class="note">Richtprijzen inclusief btw, bekeken op ' + C.checked + ', zonder verzendkosten.' + (open ? ' ' + open + (open === 1 ? ' onderdeel heeft' : ' onderdelen hebben') + ' nog geen prijs.' : '') + '</p>' +
        '<p class="note">De winkels hebben geen link waarmee alles in één keer in het mandje komt. Open de onderdelen één voor één; ze blijven in je mandje staan tot je afrekent.</p>' +
        '<div class="row"><button class="btn primary" type="button" id="ocopy">Kopieer bestellijst</button></div><p class="say" id="omsg" aria-live="polite"></p><textarea class="search" id="otext" rows="8" readonly hidden></textarea></section>' : '');
  };
  const text = (): string => {
    const groups = byShop(C, orderList(C, store.order).filter((l) => !store.have[l.id]));
    return 'Bestellijst Schakel\nLessen: ' + C.lessons.filter((l) => store.order.includes(l.slug)).map((l) => l.title).join(', ') + '\n\n' +
      groups.map((g) => g.shop + '\n' + g.lines.map((l) => '- ' + l.n + ' × ' + C.parts[l.id].name + (C.parts[l.id].url ? ': ' + C.parts[l.id].url : '')).join('\n')).join('\n\n') +
      '\n\nTotaal ongeveer ' + euro(groups.reduce((s, g) => s + g.sum, 0)) + ', zonder verzendkosten.';
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (!b) return;
    const all = C.lessons.filter((l) => l.parts.length).map((l) => l.slug), d = b.dataset;
    if (b.id === 'ocopy') return copy(text(), $('#omsg'), $<HTMLTextAreaElement>('#otext'), 'De bestellijst staat op je klembord.');
    if (d.pick) store.order = d.pick === 'all' ? all : [];
    else if (d.lesson) store.order = store.order.includes(d.lesson) ? store.order.filter((s) => s !== d.lesson) : [...store.order, d.lesson];
    else if (d.chapter) { const ls = chapterLessons(+d.chapter).filter((l) => l.parts.length).map((l) => l.slug), on = ls.every((s) => store.order.includes(s)); store.order = on ? store.order.filter((s) => !ls.includes(s)) : [...new Set([...store.order, ...ls])]; }
    else return;
    save(); draw();
  };
  view.onchange = (e) => { const el = e.target as HTMLInputElement; if (!el.dataset.have) return; store.have[el.dataset.have] = el.checked; save(); draw(); };
  draw();
}

/* ================= Meer, Over en Wat is er nieuw ================= */
export function renderMore(): void {
  const item = (href: string, title: string, sub: string) => '<li><a href="' + href + '"><span><b>' + title + '</b><small>' + sub + '</small></span></a></li>';
  view.innerHTML = '<section class="stack"><h1>Meer</h1><ul class="tiles">' +
    item('#voortgang', 'Mijn voortgang', 'Wat je gedaan hebt, en meenemen naar een ander toestel') +
    item('#nieuw', 'Wat is er nieuw', 'Versie ' + VERSION + ' en alle eerdere wijzigingen') +
    item('#over', 'Over Schakel', 'Voor wie het is, hoe lessen gecontroleerd worden en wat er met je gegevens gebeurt') +
    item('#bouwtest', 'Bouwtest voor testers', 'Bouw een les echt na en noteer wat er gebeurt') +
    '</ul></section>' +
    '<section class="card stack"><h2>Schakel op je telefoon</h2><p>Zet Schakel op je beginscherm. Dan opent het als een app en werken de lessen ook zonder internet.</p>' +
    (install.event ? '<div class="row"><button class="btn primary" type="button" id="minstall">Installeer Schakel</button></div>' : '') +
    '<ul class="plain"><li><b>iPhone of iPad:</b> open Schakel in Safari, tik op Deel en kies Zet op beginscherm.</li><li><b>Android:</b> open het menu van Chrome en kies App installeren of Toevoegen aan startscherm.</li></ul>' +
    '<p class="note" id="mstate">Heb je Schakel één keer met internet geopend, dan staan de lessen op je toestel.</p></section>' +
    '<p class="note">Taal: Nederlands. Een Engelse versie is in voorbereiding.</p>';
  view.onclick = (e) => { if ((e.target as HTMLElement).id !== 'minstall' || !install.event) return; void install.event.prompt(); install.event = null; renderMore(); };
  navigator.serviceWorker?.getRegistration().then((r) => { const el = document.getElementById('mstate'); if (r?.active && el) el.textContent = 'De lessen staan op dit toestel. Je kunt ze ook zonder internet doen.'; }).catch(() => { /* geen melding nodig */ });
}

export function renderAbout(): void {
  const first = orderList(C, chapterLessons(1).map((l) => l.slug)).reduce((s, l) => s + (C.parts[l.id].price ?? 0) * l.n, 0);
  view.innerHTML = '<section class="stack"><h1>Over Schakel</h1><p class="lead">Schakel is een leerplatform waarmee je zelf een computer leert bouwen, vanaf het allereerste lampje.</p></section>' +
    '<section class="card stack"><h2>Voor wie</h2><p>Voor kinderen vanaf 8 jaar, samen met een volwassene, en voor iedereen die altijd al wilde weten wat er in een computer gebeurt. De eerste hoofdstukken kan een kind van acht met hulp. Voor de complete computer is geduld nodig; reken daar op 12 jaar en ouder.</p></section>' +
    '<section class="card stack"><h2>Hoe lessen gecontroleerd worden</h2><p>Elke schakeling wordt automatisch nagerekend: of alles goed verbonden is, of er geen kortsluiting in zit en of de lampjes doen wat de les belooft. De lessen zijn nog niet allemaal met echte onderdelen nagebouwd. Daarom heet deze versie bèta. Versie 1.0 komt als elke les echt gebouwd en getest is.</p></section>' +
    '<section class="card stack"><h2>Je gegevens</h2><p>Er is geen account. Je voortgang en je bestellijst staan alleen op je eigen toestel. Schakel verzamelt niets, gebruikt geen cookies en haalt niets op bij andere bedrijven. Alleen als je op een winkellink tikt, ga je naar de website van die winkel.</p></section>' +
    '<section class="card stack"><h2>Bestellen</h2><p>Schakel verkoopt zelf geen onderdelen en verdient niets aan de links. De prijzen zijn richtprijzen van de dag waarop ze bekeken zijn.</p></section>' +
    '<section class="card"><h2>Veelgestelde vragen</h2>' + ([
      ['Moet ik kunnen solderen?', 'Nee. Alles steek je in een prikbord. Er komt geen soldeerbout, lijm of gereedschap aan te pas.'],
      ['Is het gevaarlijk?', 'Nee, zolang je batterijen of een USB-voeding van 5 volt gebruikt. Daar voel je niets van. Gebruik nooit het stopcontact. Kleine onderdelen zijn niet geschikt voor heel jonge kinderen.'],
      ['Wat kost het?', 'De lessen zijn gratis. De onderdelen voor het eerste hoofdstuk kosten ongeveer ' + euro(first) + ', zonder voeding en verzendkosten. Bij Bestellen zie je per les wat je nodig hebt en wat het kost.'],
      ['Kan er iets stukgaan?', 'Een lampje of blokje kan stukgaan als het verkeerd om zit of geen stroomrem heeft. Dat is niet erg en hoort bij leren: ze kosten een paar cent. Elke les waarschuwt op het moment dat het ertoe doet.'],
      ['Mijn prikbord ziet er anders uit', 'Er bestaan korte en lange prikborden. De lessen gaan uit van een bord met 30 rijen. Op een langer bord werkt alles hetzelfde: tel de rijen vanaf 1.'],
      ['Het werkt niet. Wat nu?', 'Elke bouwles heeft een hulp die vraag voor vraag de oorzaak zoekt. Tik bij Test op Nee, nog niet.'],
    ] as const).map(([q, a]) => '<details><summary>' + q + '</summary><p>' + a + '</p></details>').join('') + '</section>' +
    '<section class="card stack"><h2>Open broncode</h2><p>De code en alle lessen zijn openbaar onder de MIT-licentie, copyright ESAPE Holding BV. Zie je een fout of heb je een idee? Meld het op <a href="https://github.com/renevanes/schakel/issues" target="_blank" rel="noopener">GitHub</a>.</p><p class="note">Versie ' + VERSION + ' · <a href="#nieuw">Wat is er nieuw</a></p></section>';
}

export function renderNews(): void {
  view.innerHTML = '<section class="stack"><h1>Wat is er nieuw</h1><p class="lead">Elke versie van Schakel, met de nieuwste bovenaan.</p></section>' +
    LOG.map((v) => '<section class="card stack"><h2>Versie ' + v.version + '</h2><p class="note">' + new Date(v.date + 'T12:00:00').toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }) + '</p><ul class="plain">' + v.changes.map((c) => '<li>' + c + '</li>').join('') + '</ul></section>').join('');
}

/* ================= Het prikbord ontdekken ================= */
export function boardExplorer(el: HTMLElement): void {
  const cols = ['L+', 'L-', 'a', 'b', 'c', 'd', 'e', '', 'f', 'g', 'h', 'i', 'j', 'R+', 'R-'], rows = 10, found = new Set<string>();
  el.innerHTML = '<div class="board" role="group" aria-label="Prikbord">' + cols.map((c) => '<span class="bh">' + (c.length === 2 ? (c[1] === '+' ? '+' : '−') : c) + '</span>').join('') +
    Array.from({ length: rows }, (_, r) => cols.map((c) => (c ? '<button type="button" class="hole' + (c.length === 2 ? (c[1] === '+' ? ' plus' : ' min') : '') + '" data-c="' + c + '" data-r="' + (r + 1) + '" aria-label="' + (c.length === 2 ? (c[1] === '+' ? 'plus-rij' : 'min-rij') : c + (r + 1)) + '"></button>' : '<span class="gap">' + (r + 1) + '</span>')).join('')).join('') +
    '</div><p class="say" id="bmsg" aria-live="polite">Tik op een gaatje.</p><p class="note" id="bfound"></p>';
  el.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.hole');
    if (!b) return;
    const c = b.dataset.c!, r = b.dataset.r!, rail = c.length === 2, left = 'abcde'.includes(c);
    el.querySelectorAll<HTMLElement>('.hole').forEach((h) => {
      const hc = h.dataset.c!, same = rail ? hc === c : hc.length === 1 && h.dataset.r === r && 'abcde'.includes(hc) === left;
      h.classList.toggle('on', same);
    });
    found.add(rail ? 'rand' : left ? 'links' : 'rechts');
    $('#bmsg', el).textContent = rail ? 'De hele ' + (c[1] === '+' ? 'plus-rij' : 'min-rij') + ' zit aan elkaar vast, van boven tot onder.'
      : 'Gat ' + c + r + ' zit vast aan de andere vier gaatjes van rij ' + r + ' aan deze kant van de gleuf. De overkant hoort er niet bij.';
    $('#bfound', el).textContent = found.size === 3 ? 'Je hebt alle drie de soorten strips gevonden: de rand, links van de gleuf en rechts ervan.' : found.size + ' van de 3 soorten strips gevonden.';
  };
}
