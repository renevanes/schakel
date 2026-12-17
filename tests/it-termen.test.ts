/**
 * Gangbare IT-termen en woorden met twee betekenissen.
 * - Een woord dat iemand dagelijks tegenkomt (wifi, wachtwoord, besturingssysteem) hoort een begrip te zijn dat je kunt aantikken.
 *   NOG_TE_DOEN zijn de termen die nog geen begrip zijn; die lijst mag alleen korter worden.
 * - Een woord met een andere betekenis mag niet de uitleg van een ander begrip krijgen: streamen is geen AI-tekst maken,
 *   de portier van je router is geen logische poort, "carry it out" is geen carry.
 */
import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl';
import { en } from '../src/content/en';
import { NOT_TERMS, TERM_WORDS } from '../src/content/term-links';
import { KIJK_TERMS } from '../src/content/kijk-begrippen.gen';
import { findTerms, termMatcher, type Lang } from '../src/begrippen-core';

const glossary = { nl: nl.glossary, en: en.glossary };
const found = (text: string, lang: Lang = 'nl') => [...findTerms(text, glossary[lang], lang)];
/** Is het woord zelf een schrijfwijze van een begrip? */
const isTerm = (word: string): boolean => !!termMatcher(nl.glossary, 'nl').key.get(word.toLowerCase());

/** Per onderwerp, op hoe vaak je ze tegenkomt (plans/ontbrekende-it-termen.plan.md). */
const IT_TERMEN: Record<string, string[]> = {
  internet: ['internet', 'website', 'webpagina', 'browser', 'webadres', 'URL', 'domeinnaam', 'account', 'inloggen', 'downloaden', 'uploaden', 'e-mail', 'sociale media', 'melding', 'cookie', 'zoekmachine'],
  veilig: ['wachtwoord', 'wachtwoordkluis', 'tweestapsverificatie', 'phishing', 'versleutelen', 'encryptie', 'update', 'reservekopie', 'back-up', 'gijzelsoftware', 'ransomware', 'firewall', 'malware', 'virus', 'hacker', 'privacy', 'persoonsgegevens', 'datalek', 'certificaat', 'hash', 'digitale handtekening', 'social engineering', 'brute force', 'captcha', 'DDoS'],
  apparaten: ['processor', 'gigahertz', '64-bit', 'werkgeheugen', 'opslag', 'harde schijf', 'flashgeheugen', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte', 'moederbord', 'videokaart', 'accu', 'batterij', 'oplader', 'aanraakscherm', 'sensor', 'GPS', 'NFC', 'RFID', 'smartwatch', 'slimme speaker', 'barcode', 'webcam', 'VR-bril', 'e-reader', 'quantumcomputer'],
  netwerk: ['wifi', 'router', 'pakketje', 'glasvezel', '5G', 'bluetooth', 'bandbreedte', 'IP-adres', 'modem', 'internetprovider', 'thuisnetwerk', 'hotspot', 'VPN', 'ethernet', 'protocol', 'satelliet'],
  software: ['software', 'hardware', 'besturingssysteem', 'bestand', 'bestandsformaat', 'installeren', 'opstarten', 'stuurprogramma', 'versie', 'open source', 'licentie', 'cache', 'virtuele machine'],
  ai: ['AI-model', 'neuraal netwerk', 'neuron', 'chatbot', 'taalmodel', 'LLM', 'training', 'machinaal leren', 'machine learning', 'diep leren', 'deepfake', 'vooroordeel', 'AI-agent', 'spraakherkenning', 'spraakassistent', 'generatieve AI', 'gezichtsherkenning', 'robot'],
  cloud: ['cloud', 'datacenter', 'synchroniseren', 'CDN', 'streamen', 'streamingdienst'],
  programmeren: ['programmeertaal', 'Python', 'Scratch', 'variabele', 'functie', 'bug', 'debuggen', 'versiebeheer', 'API', 'compileren', 'recursie', 'bibliotheek', 'JavaScript'],
  data: ['database', 'spreadsheet', 'metadata', 'Unicode', 'emoji', 'grafiek', 'gemiddelde', 'zip'],
};

/** Nog geen begrip. Wordt een term een begrip, haal hem dan hier weg. */
const NOG_TE_DOEN = new Set([
  'internet', 'website', 'webpagina', 'browser', 'webadres', 'URL', 'domeinnaam', 'account', 'inloggen', 'downloaden', 'uploaden', 'e-mail', 'sociale media', 'melding', 'zoekmachine',
  'wachtwoord', 'wachtwoordkluis', 'tweestapsverificatie', 'phishing', 'versleutelen', 'encryptie', 'update', 'reservekopie', 'back-up', 'gijzelsoftware', 'ransomware', 'firewall', 'malware', 'virus', 'hacker', 'privacy', 'persoonsgegevens', 'datalek', 'certificaat', 'hash', 'digitale handtekening', 'social engineering', 'brute force', 'captcha', 'DDoS',
  'processor', 'gigahertz', '64-bit', 'werkgeheugen', 'opslag', 'harde schijf', 'flashgeheugen', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte', 'moederbord', 'videokaart', 'accu', 'batterij', 'oplader', 'aanraakscherm', 'sensor', 'GPS', 'NFC', 'RFID', 'smartwatch', 'slimme speaker', 'barcode', 'webcam', 'VR-bril', 'e-reader', 'quantumcomputer',
  'wifi', 'router', 'pakketje', 'glasvezel', '5G', 'bluetooth', 'bandbreedte', 'modem', 'internetprovider', 'thuisnetwerk', 'hotspot', 'VPN', 'ethernet', 'protocol', 'satelliet',
  'software', 'hardware', 'besturingssysteem', 'bestand', 'installeren', 'opstarten', 'versie', 'open source', 'licentie', 'cache', 'virtuele machine',
  'neuraal netwerk', 'neuron', 'chatbot', 'taalmodel', 'LLM', 'training', 'machinaal leren', 'machine learning', 'diep leren', 'vooroordeel', 'AI-agent', 'spraakherkenning', 'spraakassistent', 'generatieve AI', 'gezichtsherkenning', 'robot',
  'cloud', 'datacenter', 'synchroniseren', 'CDN',
  'programmeertaal', 'Python', 'Scratch', 'variabele', 'functie', 'bug', 'debuggen', 'versiebeheer', 'API', 'compileren', 'recursie', 'bibliotheek', 'JavaScript',
  'database', 'spreadsheet', 'Unicode', 'emoji', 'grafiek', 'gemiddelde', 'zip',
]);

describe('gangbare IT-termen', () => {
  const all = Object.values(IT_TERMEN).flat();
  it('maakt van elke gangbare IT-term een begrip', () => {
    expect(all.filter((w) => !NOG_TE_DOEN.has(w) && !isTerm(w))).toEqual([]);
  });
  it('houdt de lijst nog te doen bij: een term die al een begrip is, staat er niet meer in', () => {
    expect([...NOG_TE_DOEN].filter(isTerm)).toEqual([]);
    expect([...NOG_TE_DOEN].filter((w) => !all.includes(w))).toEqual([]);
  });
});

describe('woorden met twee betekenissen', () => {
  /* Per kijkles een begrip dat er niet in hoort: het woord betekent daar iets anders. */
  const WRONG: [slug: string, id: string][] = [
    ['app-muziek-streamen', 'genereren'], ['net-firewall', 'poort'], ['pcb-besturingssysteem-erop', 'driver'],
    ['verhaal-samenstellen-opstarten', 'driver'], ['verhaal-samenstellen-opstarten', 'convolutie'], ['ai-het-besturingssysteem', 'contextvenster'],
    ['net-sleutelpaar', 'aandacht'], ['pc-processor', 'carry'], ['net-koper-en-glasvezel', 'carry'], ['app-transformator-en-oplader', 'transformer'],
    ['app-wat-geluid-is', 'string'], ['net-wat-er-in-een-datacenter-staat', 'knooppunt'], ['ai-een-beslisboom', 'knooppunt'],
    ['ai-vak-evalueren', 'lekstroom'], ['pc-voeding-en-warmte', 'basis'], ['ai-oefenen-en-toetsen', 'basis'], ['ai-oefenen-en-toetsen', 'schuiven'],
    ['app-het-stroomnet', 'verliesfunctie'], ['verhaal-schakelaartjes', 'regelkring'], ['ai-een-beslisboom', 'versterking'],
  ];
  it('geeft een woord niet de uitleg van een ander begrip', () => {
    const wrong = WRONG.filter(([slug, id]) => (KIJK_TERMS[slug] ?? []).join(' ').split(' ').includes(id));
    expect(WRONG.filter(([slug]) => !KIJK_TERMS[slug])).toEqual([]);
    expect(wrong).toEqual([]);
  });
  it('geeft het eigen begrip waar dat wel hoort', () => {
    for (const [slug, id] of [['app-muziek-streamen', 'streamen'], ['pcb-besturingssysteem-erop', 'stuurprogramma'], ['app-transformator-en-oplader', 'transformator']]) {
      expect(KIJK_TERMS[slug][0].split(' '), slug).toContain(id);
      expect(KIJK_TERMS[slug][3].split(' '), slug + ' (en)').toContain(id);
    }
  });
  it('maakt gewone woordgroepen niet aantikbaar', () => {
    expect(found('Een taalmodel kiest op basis van wat het las. Koppel alle vier de lampjes. Een bal stuitert. Dezelfde klant komt terug.')).toEqual([]);
    expect(found('Fetch an instruction and carry it out. Wait a bit longer. A zip file packs without loss. Pylons carry it far. A guitar string vibrates. Every key has a value.', 'en')).toEqual([]);
    expect(found('Een bit is 0 of 1. Schrijf 0 en onthoud de carry.')).toEqual(['bit', 'carry']);
    expect(found('1 + 1 = 10: write 0 and carry 1.', 'en')).toEqual(['carry']);
  });
  it('zet geen algemeen woord bij de schrijfwijzen van een begrip', () => {
    const ALGEMEEN = { nl: ['klant', 'architectuur', 'kern'], en: ['key', 'value', 'values', 'query', 'heads', 'shift', 'shifting', 'closed loop', 'architecture', 'stream'] };
    for (const lang of ['nl', 'en'] as const) {
      const forms = new Set(Object.values(TERM_WORDS).flatMap((w) => w[lang].map((f) => f.toLowerCase())));
      expect(ALGEMEEN[lang].filter((w) => forms.has(w)), lang).toEqual([]);
    }
    expect(termMatcher(nl.glossary, 'nl').key.get('streamen')).toBe('streamen');
    expect(termMatcher(en.glossary, 'en').key.get('streaming')).toBe('streamen');
  });
  it('heeft in elke woordgroep zonder begrip een schrijfwijze die hij tegenhoudt', () => {
    for (const lang of ['nl', 'en'] as const) {
      const forms = Object.values(TERM_WORDS).flatMap((w) => w[lang].map((f) => f.toLowerCase()));
      const useless = NOT_TERMS[lang].filter((p) => !forms.some((f) => new RegExp('(^|[^\\p{L}])' + f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\p{L}])', 'u').test(p.toLowerCase())));
      expect(useless, lang).toEqual([]);
    }
  });
});
