/**
 * Sam schrijft een programma: je beschrijft in gewone woorden wat het bordje (of de robotauto) moet doen,
 * Sam zet de blokken neer en legt per plek uit wat ze doen. Het doel is snappen wat de code doet, niet zelf typen.
 * De site kijkt het programma daarna zelf na (cleanProgram in src/code-core.ts) voordat het op het scherm komt.
 */
export type Lang = 'nl' | 'en';
export interface ProgramRequest { taal: Lang; vraag: string; robot: boolean; huidig: string }
export interface ProgramAnswer { uitleg: string; programma: string; plekken: { plek: string; uitleg: string }[]; kan_niet: string }

export const PROGRAM_LIMITS = { question: 500, current: 8000 } as const;

export function readProgramRequest(b: unknown): ProgramRequest | string {
  if (!b || typeof b !== 'object') return 'vorm';
  const x = b as Record<string, unknown>;
  const taal = x.taal === 'en' ? 'en' : 'nl';
  const vraag = typeof x.vraag === 'string' ? x.vraag.trim() : '';
  if (vraag.length < 3 || vraag.length > PROGRAM_LIMITS.question) return 'vraag';
  const huidig = typeof x.huidig === 'string' && x.huidig.length <= PROGRAM_LIMITS.current ? x.huidig : '';
  return { taal, vraag, robot: x.robot === true, huidig };
}

const SLOTS = ['start', 'knopA', 'knopB', 'schud', 'steeds'];
export const PROGRAM_SCHEMA = {
  type: 'object',
  properties: {
    uitleg: { type: 'string' },
    programma: { type: 'string' },
    plekken: { type: 'array', items: { type: 'object', properties: { plek: { type: 'string', enum: SLOTS }, uitleg: { type: 'string' } }, required: ['plek', 'uitleg'], additionalProperties: false } },
    kan_niet: { type: 'string' },
  },
  required: ['uitleg', 'programma', 'plekken', 'kan_niet'],
  additionalProperties: false,
} as const;

export function readProgramAnswer(text: string): ProgramAnswer | null {
  try {
    const a = JSON.parse(text) as ProgramAnswer;
    if (typeof a.uitleg !== 'string' || typeof a.programma !== 'string' || !Array.isArray(a.plekken) || typeof a.kan_niet !== 'string') return null;
    return {
      uitleg: a.uitleg.slice(0, 1200), programma: a.programma.slice(0, 20000), kan_niet: a.kan_niet.slice(0, 600),
      plekken: a.plekken.filter((p) => p && SLOTS.includes(p.plek) && typeof p.uitleg === 'string').slice(0, 5).map((p) => ({ plek: p.plek, uitleg: p.uitleg.slice(0, 500) })),
    };
  } catch { return null; }
}

/** De taal van de blokken, precies zoals de site ze kent (src/code-core.ts). */
const BLOCKS = `Een programma is JSON met vijf plekken, elk een lijst blokken:
{"start":[…],"knopA":[…],"knopB":[…],"schud":[…],"steeds":[…]}
start draait één keer bij het aanzetten. knopA en knopB draaien als je op die knop drukt. schud draait als je het bordje schudt. steeds draait daarna steeds opnieuw, met 20 ms rust per ronde.

Blokken (k is de soort):
- {"k":"plaatje","p":NAAM} met NAAM een van: hart, kleinhart, blij, verdrietig, boos, ja, nee, vierkant, ruit, pijl, alles
- {"k":"toongetal","e":WAARDE} laat een getal zien (lange getallen schuiven voorbij)
- {"k":"tekst","t":"HALLO"} laat tekst voorbijschuiven (alleen gewone letters, hooguit 40 tekens)
- {"k":"wis"} maakt het scherm leeg
- {"k":"lichtje","x":0-4,"y":0-4,"aan":true|false} één lichtje van het 5×5-scherm; x is de kolom van links, y de rij van boven
- {"k":"wacht","ms":GETAL} wacht zoveel milliseconden
- {"k":"herhaal","n":GETAL,"body":[…]} doet de blokken in body n keer
- {"k":"als","c":WAARDE,"dan":[…],"anders":[…]} kiest; c is waar als het niet 0 is
- {"k":"zet","n":"naam","e":WAARDE} en {"k":"verhoog","n":"naam","e":WAARDE} voor een variabele (naam: kleine letters, zonder spaties)
- {"k":"pin","p":0|1|2,"aan":true|false} zet aansluiting 0, 1 of 2 aan of uit (bijvoorbeeld een lampje of zoemer)
- {"k":"servo","p":0|1|2,"hoek":0-180} draait een servo
ROBOT

Waarden:
- {"k":"getal","v":5}, {"k":"var","n":"naam"}, {"k":"willekeurig","min":1,"max":6}
- {"k":"knop","b":"A"} is 1 zolang knop A is ingedrukt
- {"k":"sensor","s":S} met S: temperatuur (°C), licht (0-255), kompas (0-359 graden), kantel (-1024 tot 1024, links/rechts), geluid (0-255, hoe hard het is), magneet (magneetveld in nanotesla, ongeveer 50000 zonder magneet in de buurt), pin0, pin1, pin2 (0-1023)SENSORS
- {"k":"vergelijk","op":"<"|">"|"=","a":WAARDE,"b":WAARDE} en {"k":"reken","op":"+"|"-","a":WAARDE,"b":WAARDE}`;
const ROBOT_BLOCKS = `
- {"k":"motoren","l":-100..100,"r":-100..100} laat het linker- en rechterwiel draaien (negatief is achteruit; ongelijk is een bocht)
- {"k":"stop"} zet beide motoren stil`;
const ROBOT_SENSORS = `, afstand (cm tot het eerste obstakel voor de auto), lijnL en lijnR (1 als die lijnvolger op zwart staat)`;

export function programPrompt(r: ProgramRequest): string {
  const blocks = BLOCKS.replace('ROBOT', r.robot ? ROBOT_BLOCKS : '').replace('SENSORS', r.robot ? ROBOT_SENSORS : '');
  return [
    'Je bent Sam, de AI-assistent van Schakel, een leerplatform over elektronica en computers voor iedereen die wil leren.',
    r.robot ? 'Iemand programmeert een robotauto met een micro:bit erop.' : 'Iemand programmeert een micro:bit-bordje.',
    'Die persoon beschrijft in gewone woorden wat het moet doen. Jij schrijft het programma met de blokken hieronder. Het doel is dat de persoon snapt wat de code doet, niet dat die zelf leert typen.',
    blocks,
    'Regels:',
    '- Zet in programma alleen de JSON van het programma, als tekst. Gebruik alleen de blokken en waarden hierboven.',
    '- Houd het programma zo kort en duidelijk mogelijk. Gebruik een Wacht in elke herhaling die in steeds staat.',
    '- Bestaat er al een programma en vraagt de persoon om een verandering, verander dan alleen wat nodig is.',
    '- uitleg: twee tot vier korte zinnen over hoe het programma werkt, in gewone woorden, rustige toon, niet kinderachtig. Noem vakwoorden met een gewone uitleg erbij.',
    '- plekken: voor elke plek die blokken heeft één zin over wat die blokken doen en waarom.',
    '- Kan het bordje iets niet (geluid, internet, foto\'s, meer dan dit scherm), maak dan het dichtstbijzijnde dat wel kan en zeg in kan_niet in één zin wat niet kan. Anders is kan_niet leeg.',
    '- Vraagt iemand iets dat niets met het bordje te maken heeft, of iets kwetsends, maak dan een leeg programma {} en zeg in kan_niet vriendelijk dat je hier alleen programma\'s voor het bordje maakt.',
    '- Vraag nooit om persoonlijke gegevens en zet ze nooit in een programma.',
    r.taal === 'en' ? '- Write uitleg, plekken and kan_niet in English. Keep variable names and the JSON keys as they are.' : '- Schrijf uitleg, plekken en kan_niet in het Nederlands.',
  ].join('\n');
}

export function programMessage(r: ProgramRequest): string {
  return (r.huidig ? '<huidig_programma>\n' + r.huidig + '\n</huidig_programma>\n' : '') + '<vraag>\n' + r.vraag.replace(/<\/?(vraag|huidig_programma)>/g, '') + '\n</vraag>';
}
