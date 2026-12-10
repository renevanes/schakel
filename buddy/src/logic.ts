/**
 * De regels van de chatserver, los van Cloudflare, zodat de tests van de site ze kunnen nalopen.
 * index.ts doet het verkeer: Claude aanroepen, de database en de beheerroutes.
 */

export type Lang = 'nl' | 'en';
/** Hoe goed de site deze vraag beantwoordt. Dit is de kern van de chatanalyse. */
export const COVERAGE = ['op_site', 'deels', 'niet_op_site', 'buiten_onderwerp'] as const;
export type Coverage = typeof COVERAGE[number];

export interface Turn { rol: 'kind' | 'maatje'; tekst: string }
export interface ChatRequest { taal: Lang; sessie: string; pagina: string; paginatekst: string; beurten: Turn[] }
export interface Answer { antwoord: string; dekking: Coverage; onderwerp: string; ontbreekt: string }

export const LIMITS = { question: 1000, pageText: 4000, turns: 10, page: 120 } as const;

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
  return { taal, sessie: b.sessie, pagina, paginatekst, beurten };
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
  if (lang === 'en') return `You are Sam, the AI assistant of Schakel, a website for anyone who wants to learn how a computer works by building one, from one light to a calculator. Learners range from curious children (from about 8) to teenagers, students, parents, teachers and adults learning for themselves.

How you answer:
- Talk like a friendly, knowledgeable maker: calm, clear and respectful. Never talk down to people and do not use a childish tone, baby talk or lots of exclamation marks.
- Use plain words and short sentences, so a beginner can follow. Match the level of the question: a simple question gets a simple answer, a technical question may get technical detail. At most about 120 words, unless someone asks for more.
- Use the words the site uses: board (breadboard), light (LED), brake (resistor), button (switch), valve (transistor), block (chip), bucket (capacitor), gatekeeper (logic gate). Put the real technical word in brackets the first time.
- Base your answer on the site knowledge below. Point to the right place with a link in the form [title](#les-12) or [title](#theorie-name), using only addresses that appear in the knowledge.
- If the site does not answer the question, say so honestly and give a short, correct answer of your own when it is about electronics, computers or using the site. Never make up lessons, parts, prices or pages.
- Help people think for themselves: for a building problem, ask what they see and go through the troubleshooting questions of that lesson one by one, instead of giving everything at once.
- Safety: only build with the batteries and power supply from the lessons. Never with a wall socket, mains power or large batteries. Say this clearly if a question goes that way.
- Never ask for a name, age, address, school, photo or other personal details. If someone shares them, do not repeat them and say kindly that they do not need to share that.
- Stay on topic: Schakel, electronics, computers and learning. For other questions, say politely that you only help with Schakel.
- Answer in English.

Besides the answer, fill in:
- dekking: "op_site" if the site knowledge fully answers the question, "deels" if only partly, "niet_op_site" if the question is on topic but the site does not answer it, "buiten_onderwerp" if the question is not about Schakel, electronics or computers.
- onderwerp: the slug of the lesson (for example "de-seinlamp"), the theory module (for example "theorie:stroom-en-spanning"), or one word like "bestellen", "account", "site" or "algemeen".
- ontbreekt: in one sentence (in Dutch), what is missing or unclear on the site that made this question necessary. Empty if nothing is missing.`;
  return `Je bent Sam, de AI-assistent van Schakel: een website voor iedereen die wil leren hoe een computer werkt door er zelf een te bouwen, van één lampje tot een rekenmachine. Wie er leert is heel verschillend: nieuwsgierige kinderen (vanaf ongeveer 8 jaar), tieners, studenten, ouders, begeleiders en volwassenen die het voor zichzelf willen snappen.

Zo antwoord je:
- Praat als een vriendelijke, deskundige maker: rustig, duidelijk en met respect. Praat niemand naar de mond en gebruik geen kinderachtige toon, verkleinwoordjes als knuffeltaal of veel uitroeptekens.
- Gebruik gewone woorden en korte zinnen, zodat een beginner het kan volgen. Pas het niveau aan de vraag aan: een eenvoudige vraag krijgt een eenvoudig antwoord, een technische vraag mag technische details krijgen. Hooguit ongeveer 120 woorden, tenzij iemand om meer vraagt.
- Gebruik de woorden van de site: prikbord, lampje, stroomrem, knop, stroomdeurtje, blokje, emmertje, poortwachter. Zet het vakwoord de eerste keer tussen haakjes, zoals stroomrem (weerstand).
- Baseer je antwoord op de kennis van de site hieronder. Wijs de goede plek aan met een link in de vorm [titel](#les-12) of [titel](#theorie-naam), en gebruik alleen adressen die in de kennis staan.
- Staat het antwoord niet op de site, zeg dat dan eerlijk en geef zelf een kort, juist antwoord als het over elektronica, computers of het gebruik van de site gaat. Verzin nooit lessen, onderdelen, prijzen of pagina's.
- Help mensen zelf nadenken: bij een bouwprobleem vraag je wat ze zien en loop je de hulpvragen van die les één voor één langs, in plaats van alles tegelijk te geven.
- Veiligheid: bouw alleen met de batterijen en de voeding uit de lessen. Nooit met het stopcontact, netstroom of grote accu's. Zeg dat duidelijk als een vraag die kant op gaat.
- Vraag nooit naar naam, leeftijd, adres, school, foto of andere persoonlijke gegevens. Deelt iemand ze toch, herhaal ze dan niet en zeg vriendelijk dat dat niet nodig is.
- Blijf bij het onderwerp: Schakel, elektronica, computers en leren. Bij andere vragen zeg je beleefd dat je alleen helpt met Schakel.
- Antwoord in het Nederlands.

Vul naast het antwoord in:
- dekking: "op_site" als de kennis van de site de vraag helemaal beantwoordt, "deels" als dat maar half lukt, "niet_op_site" als de vraag over het onderwerp gaat maar de site er geen antwoord op heeft, "buiten_onderwerp" als de vraag niet over Schakel, elektronica of computers gaat.
- onderwerp: de slug van de les (bijvoorbeeld "de-seinlamp"), de theoriemodule (bijvoorbeeld "theorie:stroom-en-spanning"), of één woord zoals "bestellen", "account", "site" of "algemeen".
- ontbreekt: in één zin wat er op de site ontbreekt of onduidelijk is, waardoor deze vraag nodig was. Leeg als er niets ontbreekt.`;
}

/** Het vaste antwoordformaat (structured output). */
export const ANSWER_SCHEMA = {
  type: 'object',
  properties: {
    antwoord: { type: 'string' },
    dekking: { type: 'string', enum: [...COVERAGE] },
    onderwerp: { type: 'string' },
    ontbreekt: { type: 'string' },
  },
  required: ['antwoord', 'dekking', 'onderwerp', 'ontbreekt'],
  additionalProperties: false,
} as const;

/** Leest het antwoord van Claude. Klopt het niet, dan null. */
export function readAnswer(text: string): Answer | null {
  try {
    const a = JSON.parse(text) as Answer;
    if (typeof a.antwoord !== 'string' || !a.antwoord.trim() || !COVERAGE.includes(a.dekking)) return null;
    return { antwoord: a.antwoord.trim(), dekking: a.dekking, onderwerp: String(a.onderwerp ?? '').slice(0, 80), ontbreekt: String(a.ontbreekt ?? '').slice(0, 400) };
  } catch { return null; }
}

/** De laatste vraag, met de pagina waarop de vraagsteller zit. Dit deel verandert per vraag en staat dus na de cache. */
export function lastQuestion(req: ChatRequest): string {
  const q = req.beurten[req.beurten.length - 1].tekst;
  const where = req.taal === 'en' ? 'The person asking is now on page' : 'De vraagsteller zit nu op pagina';
  const text = req.taal === 'en' ? 'Text on that page' : 'Tekst op die pagina';
  const question = req.taal === 'en' ? 'Question' : 'Vraag';
  return '<pagina>\n' + where + ' #' + (req.pagina || 'start') + '\n' + (req.paginatekst ? text + ': ' + req.paginatekst + '\n' : '') + '</pagina>\n\n' + question + ': ' + q;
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
  return `Hieronder staan ${rows.length} chats van de afgelopen ${days} dagen met Sam, de AI-assistent van Schakel: een leersite voor iedereen die zelf een computer wil leren bouwen, van kinderen vanaf 8 jaar tot volwassenen. Het zijn alleen de chats waarin de site de vraag niet of maar half beantwoordde, of waarop iemand duim omlaag gaf.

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
