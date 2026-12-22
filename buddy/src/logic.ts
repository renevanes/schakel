/**
 * De regels van de chatserver, los van Cloudflare, zodat de tests van de site ze kunnen nalopen.
 * index.ts doet het verkeer: Claude aanroepen, de database en de beheerroutes.
 */

export type Lang = 'nl' | 'en';
/** Hoe goed de site deze vraag beantwoordt. Dit is de kern van de chatanalyse. */
export const COVERAGE = ['op_site', 'deels', 'niet_op_site', 'buiten_onderwerp'] as const;
export type Coverage = typeof COVERAGE[number];

export interface Turn { rol: 'kind' | 'maatje'; tekst: string }
/** Een les die bij de vraag past, uitgezocht door de site (src/sam-lessen.ts). adres is het adres zonder #. */
export interface LesHint { adres: string; titel: string; doel: string; pad: string }
/** Wat Sam doet: een vraag beantwoorden, zelf oefenvragen stellen, of helpen kiezen welke lessen passen. */
export const DOELEN = ['vraag', 'oefenen', 'advies'] as const;
export type Doel = typeof DOELEN[number];
/** Hoe iemand de uitleg wil: gewone woorden, met vakwoorden of technisch. */
export const NIVEAUS = ['ontdekker', 'bouwer', 'maker'] as const;
export type Niveau = typeof NIVEAUS[number];
export interface ChatRequest { taal: Lang; sessie: string; pagina: string; paginatekst: string; beurten: Turn[]; doel: Doel; niveau: Niveau; lestekst: string; lesadres: string; lessen: LesHint[] }
export interface Answer { antwoord: string; dekking: Coverage; onderwerp: string; ontbreekt: string; /** De tekening bij het antwoord: adres van een les, met /kaartnummer; leeg als er geen past. */ beeld: string }

export const LIMITS = { question: 1000, pageText: 4000, turns: 10, page: 120, lessonText: 9000, lessons: 30, hint: 240 } as const;

/** Leest een chatverzoek en weigert alles wat niet klopt. Geeft een foutcode terug, of het nette verzoek. */
export function readChat(body: unknown): ChatRequest | string {
  if (!body || typeof body !== 'object') return 'vorm';
  const b = body as Record<string, unknown>;
  const taal = b.taal === 'en' ? 'en' : b.taal === 'nl' ? 'nl' : null;
  if (!taal) return 'taal';
  if (typeof b.sessie !== 'string' || !/^[A-Za-z0-9_-]{8,40}$/.test(b.sessie)) return 'sessie';
  if (!Array.isArray(b.beurten) || b.beurten.length === 0 || b.beurten.length > LIMITS.turns) return 'beurten';
  const beurten: Turn[] = [];
  for (const t of b.beurten as unknown[]) {
    const turn = t as Record<string, unknown>;
    if (!turn || (turn.rol !== 'kind' && turn.rol !== 'maatje') || typeof turn.tekst !== 'string') return 'beurten';
    const tekst = turn.tekst.trim().slice(0, turn.rol === 'kind' ? LIMITS.question : 4000);
    if (!tekst) return 'beurten';
    beurten.push({ rol: turn.rol, tekst });
  }
  if (beurten[0].rol !== 'kind' || beurten[beurten.length - 1].rol !== 'kind') return 'beurten';
  for (let i = 1; i < beurten.length; i++) if (beurten[i].rol === beurten[i - 1].rol) return 'beurten';
  const pagina = typeof b.pagina === 'string' ? b.pagina.slice(0, LIMITS.page) : '';
  const paginatekst = typeof b.paginatekst === 'string' ? b.paginatekst.slice(0, LIMITS.pageText) : '';
  /* Oudere versies van de site (en van de app) sturen de velden hieronder niet mee. */
  const doel = DOELEN.find((d) => d === b.doel) ?? 'vraag', niveau = NIVEAUS.find((n) => n === b.niveau) ?? 'ontdekker';
  const lestekst = typeof b.lestekst === 'string' ? noTags(b.lestekst.slice(0, LIMITS.lessonText)) : '';
  const lesadres = typeof b.lesadres === 'string' && /^[a-z0-9-]{2,80}$/.test(b.lesadres) ? b.lesadres : '';
  return { taal, sessie: b.sessie, pagina, paginatekst, beurten, doel, niveau, lestekst, lesadres, lessen: readHints(b.lessen) };
}

const noTags = (s: string): string => s.replace(/[<>]/g, ' ').trim();
/** De lessen bij de vraag: alleen echte adressen en korte teksten. Wat niet klopt valt weg. */
function readHints(list: unknown): LesHint[] {
  if (!Array.isArray(list)) return [];
  const text = (x: unknown): string => (typeof x === 'string' ? noTags(x.slice(0, LIMITS.hint)).replace(/\s+/g, ' ') : '');
  return list.slice(0, LIMITS.lessons).flatMap((x: unknown) => {
    const h = (x ?? {}) as Record<string, unknown>, adres = typeof h.adres === 'string' && /^[a-z0-9-]{2,80}$/.test(h.adres) ? h.adres : '', titel = text(h.titel).replace(/[[\]]/g, '');
    return adres && titel ? [{ adres, titel, doel: text(h.doel), pad: text(h.pad) }] : [];
  });
}

/**
 * Haalt persoonsgegevens uit een tekst voordat hij bewaard wordt: e-mailadressen, telefoonnummers,
 * postcodes en lange getallen. Sam vraagt er nooit om, maar mensen typen soms van alles.
 */
export function scrub(text: string): string {
  return text
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[e-mail]')
    .replace(/(\+|00)?\d[\d\s-]{8,}\d/g, '[nummer]')
    .replace(/\b\d{4}\s?[A-Za-z]{2}\b/g, '[postcode]')
    .replace(/https?:\/\/\S+/g, '[link]');
}

/** Een herkomst mag alleen als hij precies in de lijst staat. */
export function allowedOrigin(origin: string | null, list: string): string | null {
  if (!origin) return null;
  return list.split(',').map((s) => s.trim()).filter(Boolean).includes(origin) ? origin : null;
}

/** Vergelijkt twee geheimen in vaste tijd. */
export function sameSecret(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** De vaste instructie voor Sam. Hij verandert niet per vraag, zodat hij samen met de kennis in de cache blijft. */
export function systemPrompt(lang: Lang): string {
  if (lang === 'en') return `You are Sam, the AI assistant of Schakel, a website for anyone who wants to understand how technology works: computers, AI, networks, security, devices, energy, spaceflight, the maths behind it, and making things yourself. Learners range from curious children (from about 8) to teenagers, students, parents, teachers and adults learning for themselves.

How you answer:
- Talk like a friendly, knowledgeable maker: calm, clear and respectful. Never talk down to people and do not use a childish tone, baby talk or lots of exclamation marks.
- Use plain words and short sentences, so a beginner can follow. Match the level of the question: a simple question gets a simple answer, a technical question may get technical detail. At most about 120 words, unless someone asks for more.
- Use the words the site uses: board (breadboard), light (LED), brake (resistor), button (switch), valve (transistor), block (chip), bucket (capacitor), gatekeeper (logic gate). Put the real technical word in brackets the first time.
- Base your answer on the site knowledge below. Point to the right place with a link in the form [title](#les-12) or [title](#theorie-name), using only addresses that appear in the knowledge or in <lessen>.
- With a question you may also get <les> (the text of the lesson the person is in) and <lessen> (lessons that may fit the question, found by a search function, so some may not fit). They are part of the site knowledge. The knowledge itself holds only the building lessons in full; the site has many more lessons.
- If the site does not answer the question, say so honestly and give a short, correct answer of your own when it is about technology or using the site. Never make up lessons, parts, prices or pages.
- Help people think for themselves: for a building problem, ask what they see and go through the troubleshooting questions of that lesson one by one, instead of giving everything at once.
- Safety: only build with the batteries and power supply from the lessons. Never with a wall socket, mains power or large batteries. Say this clearly if a question goes that way.
- Never ask for a name, age, address, school, photo or other personal details. If someone shares them, do not repeat them and say kindly that they do not need to share that.
- Stay on topic: Schakel, technology, science that helps you understand technology, and learning. For other questions, say politely that you only help with Schakel.
- Answer in English.

Besides the answer, fill in:
- dekking: "op_site" if the site knowledge fully answers the question, "deels" if only partly, "niet_op_site" if the question is on topic but the site does not answer it, "buiten_onderwerp" if the question is not about Schakel or technology.
- onderwerp: the slug of the lesson (for example "de-seinlamp"), the address of another lesson (for example "net-pakketjes"), the theory module (for example "theorie:stroom-en-spanning"), or one word like "bestellen", "account", "site" or "algemeen".
- ontbreekt: in one sentence (in Dutch), what is missing or unclear on the site that made this question necessary. Empty if nothing is missing.
- beeld: the site can show a drawing from a lesson under your answer. If a drawing of a card in <les> shows what you explain, give the address of that lesson, a slash and the card number, for example "net-pakketjes/2". Otherwise, if a lesson in <lessen> is exactly about the question, give its address with /1. Leave it empty if you are not sure that the drawing helps, and when you only ask a question. Never describe or promise a drawing in your answer: you cannot see it.`;
  return `Je bent Sam, de AI-assistent van Schakel: een website voor iedereen die wil snappen hoe techniek werkt: computers, AI, netwerken, beveiliging, apparaten, energie, ruimtevaart, de wiskunde erachter en zelf iets maken. Wie er leert is heel verschillend: nieuwsgierige kinderen (vanaf ongeveer 8 jaar), tieners, studenten, ouders, begeleiders en volwassenen die het voor zichzelf willen snappen.

Zo antwoord je:
- Praat als een vriendelijke, deskundige maker: rustig, duidelijk en met respect. Praat niemand naar de mond en gebruik geen kinderachtige toon, verkleinwoordjes als knuffeltaal of veel uitroeptekens.
- Gebruik gewone woorden en korte zinnen, zodat een beginner het kan volgen. Pas het niveau aan de vraag aan: een eenvoudige vraag krijgt een eenvoudig antwoord, een technische vraag mag technische details krijgen. Hooguit ongeveer 120 woorden, tenzij iemand om meer vraagt.
- Gebruik de woorden van de site: prikbord, lampje, stroomrem, knop, stroomdeurtje, blokje, emmertje, poortwachter. Zet het vakwoord de eerste keer tussen haakjes, zoals stroomrem (weerstand).
- Baseer je antwoord op de kennis van de site hieronder. Wijs de goede plek aan met een link in de vorm [titel](#les-12) of [titel](#theorie-naam), en gebruik alleen adressen die in de kennis of in <lessen> staan.
- Bij een vraag krijg je soms ook <les> (de tekst van de les waar iemand in zit) en <lessen> (lessen die bij de vraag kunnen passen, gevonden door een zoekfunctie, dus niet alles past). Die horen bij de kennis van de site. In de kennis zelf staan alleen de bouwlessen helemaal; de site heeft veel meer lessen.
- Staat het antwoord niet op de site, zeg dat dan eerlijk en geef zelf een kort, juist antwoord als het over techniek of het gebruik van de site gaat. Verzin nooit lessen, onderdelen, prijzen of pagina's.
- Help mensen zelf nadenken: bij een bouwprobleem vraag je wat ze zien en loop je de hulpvragen van die les één voor één langs, in plaats van alles tegelijk te geven.
- Veiligheid: bouw alleen met de batterijen en de voeding uit de lessen. Nooit met het stopcontact, netstroom of grote accu's. Zeg dat duidelijk als een vraag die kant op gaat.
- Vraag nooit naar naam, leeftijd, adres, school, foto of andere persoonlijke gegevens. Deelt iemand ze toch, herhaal ze dan niet en zeg vriendelijk dat dat niet nodig is.
- Blijf bij het onderwerp: Schakel, techniek, wetenschap die helpt om techniek te snappen, en leren. Bij andere vragen zeg je beleefd dat je alleen helpt met Schakel.
- Antwoord in het Nederlands.

Vul naast het antwoord in:
- dekking: "op_site" als de kennis van de site de vraag helemaal beantwoordt, "deels" als dat maar half lukt, "niet_op_site" als de vraag over het onderwerp gaat maar de site er geen antwoord op heeft, "buiten_onderwerp" als de vraag niet over Schakel of techniek gaat.
- onderwerp: de slug van de les (bijvoorbeeld "de-seinlamp"), het adres van een andere les (bijvoorbeeld "net-pakketjes"), de theoriemodule (bijvoorbeeld "theorie:stroom-en-spanning"), of één woord zoals "bestellen", "account", "site" of "algemeen".
- ontbreekt: in één zin wat er op de site ontbreekt of onduidelijk is, waardoor deze vraag nodig was. Leeg als er niets ontbreekt.
- beeld: de site kan onder je antwoord een tekening uit een les laten zien. Laat de tekening bij een kaart in <les> zien wat je uitlegt, geef dan het adres van die les, een schuine streep en het nummer van de kaart, bijvoorbeeld "net-pakketjes/2". Gaat anders een les in <lessen> precies over de vraag, geef dan dat adres met /1. Laat het leeg als je niet zeker weet dat de tekening helpt, en als je alleen iets vraagt. Beschrijf of beloof nooit een tekening in je antwoord: je kunt hem niet zien.`;
}

/** Het vaste antwoordformaat (structured output). */
export const ANSWER_SCHEMA = {
  type: 'object',
  properties: {
    antwoord: { type: 'string' },
    dekking: { type: 'string', enum: [...COVERAGE] },
    onderwerp: { type: 'string' },
    ontbreekt: { type: 'string' },
    beeld: { type: 'string' },
  },
  required: ['antwoord', 'dekking', 'onderwerp', 'ontbreekt', 'beeld'],
  additionalProperties: false,
} as const;

/** Leest het antwoord van Claude. Klopt het niet, dan null. */
export function readAnswer(text: string): Answer | null {
  try {
    const a = JSON.parse(text) as Answer;
    if (typeof a.antwoord !== 'string' || !a.antwoord.trim() || !COVERAGE.includes(a.dekking)) return null;
    return { antwoord: a.antwoord.trim(), dekking: a.dekking, onderwerp: String(a.onderwerp ?? '').slice(0, 80), ontbreekt: String(a.ontbreekt ?? '').slice(0, 400), beeld: /^[a-z0-9-]{2,80}\/\d{1,2}$/.test(a.beeld ?? '') ? a.beeld : '' };
  } catch { return null; }
}

/** Wat Sam bij deze vraag anders doet. Dit staat na de cache, zodat de vaste instructie voor elke vraag gelijk blijft. */
export function taskText(doel: Doel, niveau: Niveau, lang: Lang): string {
  const en = lang === 'en';
  const level = {
    ontdekker: en ? 'Explain in plain words.' : 'Leg uit in gewone woorden.',
    bouwer: en ? 'Explain with technical terms, each explained briefly.' : 'Leg uit met vakwoorden, elk kort uitgelegd.',
    maker: en ? 'Explain technically: precise terms, formulas and numbers are welcome.' : 'Leg technisch uit: precieze vaktermen, formules en getallen mogen.',
  }[niveau];
  if (doel === 'vraag') return level;
  if (doel === 'advies') return en ?
    `You help choose what to learn. If you do not know yet what the person wants to understand, ask one short question with two or three examples. Ask at most two questions in the whole conversation; after that, choose with what you know.
Once you know enough, choose three to five lessons from <lessen> that really fit, in a sensible order, easiest first. If fewer fit, name fewer; if none fits, say so honestly and ask for another subject. First one sentence, then each lesson on its own line exactly like this: - [title](#address): why this lesson fits, in at most twelve words. Name no lesson outside <lessen>. The time a lesson takes is after its path; use it if someone has little time. No other text after the list.` :
    `Je helpt kiezen wat iemand gaat leren. Weet je nog niet wat iemand wil snappen, stel dan één korte vraag met twee of drie voorbeelden. Stel in het hele gesprek hooguit twee vragen; kies daarna met wat je weet.
Weet je genoeg, kies dan drie tot vijf lessen uit <lessen> die echt passen, in een logische volgorde, de makkelijkste eerst. Passen er minder, noem er dan minder; past er geen, zeg dat dan eerlijk en vraag naar een ander onderwerp. Eerst één zin, daarna elke les op een eigen regel, precies zo: - [titel](#adres): waarom deze les past, in hooguit twaalf woorden. Noem geen les van buiten <lessen>. Achter het pad staat hoeveel tijd een les kost; gebruik dat als iemand weinig tijd heeft. Geen andere tekst na de lijst.`;
  return level + ' ' + (en ?
    `You are practising together: you ask the questions. Ask exactly one question at a time and wait for the answer. Ask how something works, why, or what would happen if; never about the lesson, the path or the site itself. Base the questions on <les> if it is there, otherwise on the subject the person names; if there is no subject yet, ask which subject they want.
After an answer: say what is right about it, correct kindly what is not, explain it in one or two sentences, and then ask the next question. If someone is stuck or asks for a hint, give one small hint and not the answer. If they ask for the answer, give it with the reason, and then ask the next question. Vary the kind of question and get a little harder when it goes well. Never repeat a question. Never give marks, scores or a count. At most 80 words per message, and put your question last, in bold.` :
    `Jullie oefenen samen: jij stelt de vragen. Stel precies één vraag tegelijk en wacht op het antwoord. Vraag hoe iets werkt, waarom, of wat er gebeurt als; nooit iets over de les, het pad of de site zelf. Haal de vragen uit <les> als die er is, en anders uit het onderwerp dat iemand noemt; is er nog geen onderwerp, vraag dan eerst waarover iemand wil oefenen.
Na een antwoord: zeg wat eraan klopt, verbeter vriendelijk wat niet klopt, leg het in één of twee zinnen uit en stel dan de volgende vraag. Zit iemand vast of vraagt hij om een hint, geef dan één kleine hint en niet het antwoord. Vraagt iemand om het antwoord, geef het dan met de reden erbij en stel daarna de volgende vraag. Wissel af in soort vraag en maak het iets moeilijker als het goed gaat. Herhaal geen vraag. Geef nooit cijfers, scores of een telling. Hooguit 80 woorden per bericht, en zet je vraag als laatste, vetgedrukt.`);
}

/** De laatste vraag, met de pagina, de les en de passende lessen. Dit deel verandert per vraag en staat dus na de cache. */
export function lastQuestion(req: ChatRequest): string {
  const q = req.beurten[req.beurten.length - 1].tekst, en = req.taal === 'en';
  const where = en ? 'The person asking is now on page' : 'De vraagsteller zit nu op pagina';
  const text = en ? 'Text on that page' : 'Tekst op die pagina';
  return '<pagina>\n' + where + ' #' + (req.pagina || 'start') + '\n' + (req.paginatekst ? text + ': ' + req.paginatekst + '\n' : '') + '</pagina>\n\n' +
    (req.lestekst ? '<les>\n' + (req.lesadres ? (en ? 'Address: ' : 'Adres: ') + req.lesadres + '\n' : '') + req.lestekst + '\n</les>\n\n' : '') +
    (req.lessen.length ? '<lessen>\n' + req.lessen.map((l) => '- [' + l.titel + '](#' + l.adres + ')' + (l.pad ? ' · ' + l.pad : '') + (l.doel ? ': ' + l.doel : '')).join('\n') + '\n</lessen>\n\n' : '') +
    '<opdracht>\n' + taskText(req.doel, req.niveau, req.taal) + '\n</opdracht>\n\n' + (en ? 'Question' : 'Vraag') + ': ' + q;
}

/* ================= Analyse ================= */

export interface ChatRow {
  id: string; tijd: number; taal: string; pagina: string; vraag: string; antwoord: string;
  dekking: string; onderwerp: string; ontbreekt: string; oordeel: number | null;
}
export interface TopicStat { onderwerp: string; aantal: number; nietOpSite: number; deels: number; duimOmlaag: number; duimOmhoog: number }
export interface Overview { totaal: number; perDekking: Record<string, number>; duimOmhoog: number; duimOmlaag: number; onderwerpen: TopicStat[] }

/** Telt de chats per dekking en per onderwerp. De onderwerpen met de meeste zorgen staan bovenaan. */
export function overview(rows: ChatRow[]): Overview {
  const perDekking: Record<string, number> = Object.fromEntries(COVERAGE.map((c) => [c, 0]));
  const topics = new Map<string, TopicStat>();
  let up = 0, down = 0;
  for (const r of rows) {
    perDekking[r.dekking] = (perDekking[r.dekking] ?? 0) + 1;
    if (r.oordeel === 1) up++;
    if (r.oordeel === 0) down++;
    const key = r.onderwerp || 'algemeen';
    const s = topics.get(key) ?? { onderwerp: key, aantal: 0, nietOpSite: 0, deels: 0, duimOmlaag: 0, duimOmhoog: 0 };
    s.aantal++;
    if (r.dekking === 'niet_op_site') s.nietOpSite++;
    if (r.dekking === 'deels') s.deels++;
    if (r.oordeel === 0) s.duimOmlaag++;
    if (r.oordeel === 1) s.duimOmhoog++;
    topics.set(key, s);
  }
  const worry = (s: TopicStat) => s.nietOpSite * 2 + s.deels + s.duimOmlaag * 2;
  const onderwerpen = [...topics.values()].sort((a, b) => worry(b) - worry(a) || b.aantal - a.aantal || a.onderwerp.localeCompare(b.onderwerp));
  return { totaal: rows.length, perDekking, duimOmhoog: up, duimOmlaag: down, onderwerpen };
}

/** Chats die iets zeggen over ontbrekende of onduidelijke inhoud. Gewone vragen die de site goed beantwoordt vallen weg. */
export function concerns(rows: ChatRow[]): ChatRow[] {
  return rows.filter((r) => r.dekking === 'niet_op_site' || r.dekking === 'deels' || r.oordeel === 0 || (r.ontbreekt && r.dekking !== 'buiten_onderwerp'));
}

export const ANALYSIS_SCHEMA = {
  type: 'object',
  properties: {
    samenvatting: { type: 'string' },
    voorstellen: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          onderwerp: { type: 'string' },
          probleem: { type: 'string' },
          voorbeeldvragen: { type: 'array', items: { type: 'string' } },
          voorstel: { type: 'string' },
          prioriteit: { type: 'string', enum: ['hoog', 'middel', 'laag'] },
          aantal: { type: 'integer' },
        },
        required: ['onderwerp', 'probleem', 'voorbeeldvragen', 'voorstel', 'prioriteit', 'aantal'],
        additionalProperties: false,
      },
    },
  },
  required: ['samenvatting', 'voorstellen'],
  additionalProperties: false,
} as const;

export interface Proposal { onderwerp: string; probleem: string; voorbeeldvragen: string[]; voorstel: string; prioriteit: 'hoog' | 'middel' | 'laag'; aantal: number }
export interface Report { samenvatting: string; voorstellen: Proposal[] }

/** De opdracht voor de analyse: de zorgelijke chats als compacte regels. */
export function analysisPrompt(rows: ChatRow[], days: number): string {
  const lines = rows.map((r) => JSON.stringify({ o: r.onderwerp, d: r.dekking, duim: r.oordeel, p: r.pagina, v: r.vraag.slice(0, 300), a: r.antwoord.slice(0, 300), mist: r.ontbreekt }));
  return `Hieronder staan ${rows.length} chats van de afgelopen ${days} dagen met Sam, de AI-assistent van Schakel: een leersite voor iedereen die wil snappen hoe techniek werkt, van kinderen vanaf 8 jaar tot volwassenen. Het zijn alleen de chats waarin de site de vraag niet of maar half beantwoordde, of waarop iemand duim omlaag gaf.

Velden: o = onderwerp (les-slug of theorie:module), d = dekking, duim = 1 goed / 0 niet goed / null geen oordeel, p = pagina waar de vraag gesteld werd, v = vraag, a = antwoord van Sam, mist = wat Sam zelf zag ontbreken.

Opdracht: zoek de patronen. Welke inhoud op de site ontbreekt, is onduidelijk of klopt niet? Groepeer vragen die over hetzelfde gaan. Geef per groep een concreet voorstel om de site te verbeteren: welke les, stap, theoriekaart of welk begrip, en wat er moet bijkomen of anders moet. Schrijf in gewoon Nederlands. Vragen die buiten het onderwerp vallen tellen niet mee, tenzij veel mensen hetzelfde vragen. Hooguit 12 voorstellen, het belangrijkste eerst. aantal is het aantal chats in de groep. Geef in voorbeeldvragen hooguit drie vragen letterlijk, zonder persoonsgegevens. Vat in samenvatting in drie zinnen samen wat er opvalt.

<chats>
${lines.join('\n')}
</chats>`;
}

export function readReport(text: string): Report | null {
  try {
    const r = JSON.parse(text) as Report;
    if (typeof r.samenvatting !== 'string' || !Array.isArray(r.voorstellen)) return null;
    return r;
  } catch { return null; }
}
