/**
 * Begrippen die vanzelf aantikbaar worden als ze los in een tekst staan, zodat niemand een woord tegenkomt
 * dat nergens wordt uitgelegd. Per begrip de schrijfwijzen in het Nederlands en het Engels.
 * Gewone lesnamen (lampje, knop) staan er bewust niet in: die zijn al bekend.
 */
import { chipWords } from './chips';
import { vaktermWords } from './vaktermen';

export const TERM_WORDS: Record<string, { nl: string[]; en: string[] }> = {
  ...chipWords(),
  ...vaktermWords(),
  nor: { nl: ['NOR-poort', 'NOF-poort', 'NOR', 'NOF'], en: ['NOR gate', 'NOR'] },
  nand: { nl: ['NAND-poort', 'NEN-poort', 'NAND', 'NEN'], en: ['NAND gate', 'NAND'] },
  xor: { nl: ['XOR-poort', 'ANDERS-poort', 'XOR', 'ANDERS'], en: ['XOR gate', 'XOR', 'XORs'] },
  and: { nl: ['AND-poort', 'EN-poort', 'AND', 'EN'], en: ['AND gate', 'AND'] },
  or: { nl: ['OR-poort', 'OF-poort', 'OR', 'OF'], en: ['OR gate', 'OR'] },
  not: { nl: ['NOT-poort', 'NIET-poort', 'NOT', 'NIET', 'inverter', 'inverters'], en: ['NOT gate', 'NOT', 'inverter', 'inverters'] },
  poort: { nl: ['logische poort', 'poortwachter', 'poortwachters'], en: ['logic gate', 'gatekeeper', 'gatekeepers'] },
  transistor: { nl: ['transistor', 'transistors', 'stroomdeurtje', 'stroomdeurtjes'], en: ['transistor', 'transistors', 'valve', 'valves'] },
  basis: { nl: ['basis', 'stuurpoot'], en: ['base'] },
  collector: { nl: ['collector'], en: ['collector'] },
  emitter: { nl: ['emitter'], en: ['emitter'] },
  halfgeleider: { nl: ['halfgeleider', 'halfgeleiders'], en: ['semiconductor', 'semiconductors'] },
  silicium: { nl: ['silicium'], en: ['silicon'] },
  elektron: { nl: ['elektron', 'elektronen'], en: ['electron', 'electrons'] },
  diode: { nl: ['diode', 'diodes'], en: ['diode', 'diodes'] },
  anode: { nl: ['anode'], en: ['anode'] },
  kathode: { nl: ['kathode'], en: ['cathode'] },
  led: { nl: ['LED', "LED's"], en: ['LED', 'LEDs'] },
  ldr: { nl: ['LDR'], en: ['LDR'] },
  condensator: { nl: ['condensator'], en: ['capacitor'] },
  spanning: { nl: ['spanning', 'volt'], en: ['voltage', 'volts'] },
  flipflop: { nl: ['flipflop', 'flip-flop', 'D-flipflop'], en: ['flip-flop', 'D flip-flop'] },
  latch: { nl: ['latch', 'latches', 'SR-latch', 'SR-latches'], en: ['latch', 'latches', 'SR latch', 'SR latches', 'SR-latch'] },
  eeprom: { nl: ['EEPROM'], en: ['EEPROM'] },
  register: { nl: ['register', 'registers'], en: ['register', 'registers'] },
  alu: { nl: ['ALU'], en: ['ALU'] },
  binair: { nl: ['binair'], en: ['binary'] },
  bit: { nl: ['bit', 'bits', 'byte', 'bytes', '8-bit', '32-bit', '64-bit'], en: ['bit', 'bits', 'byte', 'bytes', '8-bit', '32-bit', '64-bit'] },
  carry: { nl: ['carry'], en: ['carry'] },
  halfadder: { nl: ['halve opteller', 'half adder'], en: ['half adder'] },
  decoder: { nl: ['decoder', 'decoders', 'decodering', 'decodeert', 'gedecodeerd', 'decoderen', 'instructiedecodering', 'segmentdecodering'], en: ['decoder', 'decoders', 'decoding', 'decodes', 'decoded', 'instruction decoding'] },
  pulldown: { nl: ['pull-down'], en: ['pull-down'] },
  datasheet: { nl: ['datasheet'], en: ['datasheet'] },
  multimeter: { nl: ['multimeter', 'meetapparaat'], en: ['multimeter'] },
  segment: { nl: ['7-segmentdisplay'], en: ['7-segment display'] },
  teller: { nl: ['programmateller'], en: ['program counter'] },
};

/**
 * Woordgroepen die op een begrip lijken maar iets anders betekenen: "carry it out" is geen carry, "op basis van" geen
 * basis van een transistor. Ze worden nooit aantikbaar. De langste schrijfwijze wint, dus een woordgroep hier gaat
 * voor het losse woord in TERM_WORDS. tests/it-termen.test.ts bewaakt dat ze werken.
 */
export const NOT_TERMS: { nl: string[]; en: string[] } = {
  nl: ['op basis van', 'aan de basis', 'koppel alle', 'bal stuitert', 'smalle gesloten lus', 'nieuwe generatie', 'generatie chips', 'plaat van glasvezel', 'glasvezel met epoxy', 'gratis training', 'bestand tegen', 'bestand zijn', 'context switch', 'context switches'],
  en: [
    'carry it out', 'carry out instructions', 'carry on', 'can carry', 'they carry', 'frequencies carry', 'to carry the', 'pylons carry', 'carry data', 'does it carry', 'now carry', 'that carry', 'to carry only', 'together carry',
    'a bit more', 'a bit less', 'a bit further', 'a bit different', 'a bit longer', 'a bit better', 'a bit extra', 'a bit warmer', 'a bit bigger', 'a bit smaller', 'a bit of', 'quite a bit', 'wait a bit',
    'voltage loss', 'with loss', 'without loss', 'at a loss', 'less loss', 'packet loss', 'power loss', 'energy loss', 'hearing loss', 'data loss', 'some loss', 'more loss', 'the loss in the wire', 'waiting for loss',
    'copper base', 'base model', 'base frequency', 'times base', 'base-2', 'base-two', 'data leakage', 'information gain', 'you gain',
    'context switch', 'context switches', 'new generation', 'guitar string', 'guitar strings', 'gas valve', 'water valve', 'million fibres', 'a scratch', 'into account', 'bank account', 'free training', 'in sync', 'hardware shop', 'hardware shops',
    'a node with two branches', 'becomes a node', 'every node receives', 'no node needs', 'every node has',
  ],
};

/** Waar je bij Leren meer leest over een begrip. */
export const TERM_MODULE: Record<string, string> = {
  nor: 'meer-poorten', nand: 'nen', xor: 'anders', and: 'en', or: 'meer-poorten', not: 'meer-poorten', poort: 'nen',
  transistor: 'de-transistor', basis: 'de-transistor', collector: 'de-transistor', emitter: 'de-transistor',
  halfgeleider: 'geleiders', silicium: 'geleiders', elektron: 'stroom-en-spanning', spanning: 'stroom-en-spanning', stroom: 'stroom-en-spanning', weerstand: 'stroom-en-spanning', kring: 'stroom-en-spanning',
  diode: 'diode-en-led', anode: 'diode-en-led', kathode: 'diode-en-led', led: 'diode-en-led',
  condensator: 'het-emmertje', klok: 'het-emmertje', flipflop: 'flipflop', latch: 'flipflop', register: 'register-en-teller', teller: 'register-en-teller',
  alu: 'rekenblok', binair: 'binair-tellen', bit: 'binair-tellen', carry: 'binair-optellen', halfadder: 'binair-optellen', programma: 'de-processor', schakelaar: 'aan-en-uit',
};

/**
 * Waar een begrip voor het eerst wordt uitgelegd, als dat niet al volgt uit de begrippen van een les (names)
 * of uit de theoriemodule erbij. Het vroegste van de drie telt.
 */
export const TERM_INTRO: Record<string, string> = {
  breadboard: 'je-spullen', led: 'je-spullen', weerstand: 'je-spullen', schakelaar: 'je-spullen', transistor: 'je-spullen', chip: 'je-spullen',
  condensator: 'je-spullen', ldr: 'je-spullen', segment: 'cijfers-op-een-schermpje', eeprom: 'geheugen-dat-blijft', rail: 'het-prikbord', pin: 'het-geheime-slot',
  spanning: 'je-spullen', r220: 'je-eerste-lampje', r1k: 'het-alarm', r10k: 'de-seinlamp', r100k: 'het-nachtlampje', pulldown: 'de-seinlamp',
  datasheet: 'de-onzichtbare-vinger', multimeter: 'je-spullen', register: 'het-geheugenvakje', nand: 'het-alarm', poort: 'het-alarm',
};

/** Begrippen die bij elkaar horen. Het werkt in twee richtingen: staat b bij a, dan staat a ook bij b. */
export const TERM_RELATED: Record<string, string[]> = {
  software: ['hardware', 'besturingssysteem'],
  besturingssysteem: ['stuurprogramma', 'opstarten'],
  bestand: ['bestandsformaat', 'ssd'],
  installeren: ['besturingssysteem'],
  opstarten: ['bios'],
  opensource: ['licentie', 'software'],
  cache: ['sram'],
  neuron: ['neuraalnetwerk', 'activatiefunctie'],
  neuraalnetwerk: ['machinaalleren', 'trainen'],
  trainen: ['dataset', 'verliesfunctie'],
  chatbot: ['taalmodel', 'hallucinatie'],
  taalmodel: ['token', 'transformer', 'genereren'],
  vooroordeel: ['dataset'],
  generatief: ['diffusie', 'genereren'],
  gezichtsherkenning: ['convolutie'],
  cloud: ['datacenter', 'server', 'abonnement'],
  datacenter: ['server', 'cdn'],
  synchroniseren: ['cloud'],
  abonnement: ['streamen'],
  programmeertaal: ['python', 'scratch', 'javascript', 'compileren'],
  variabele: ['geheugenadres'],
  functie: ['recursie'],
  versiebeheer: ['versie'],
  compileren: ['machinecode'],
  bibliotheek: ['api'],
  internet: ['router', 'pakketje', 'tcp'],
  website: ['browser', 'server', 'http'],
  webadres: ['dns', 'website'],
  account: ['website'],
  downloaden: ['bandbreedte'],
  socialemedia: ['aanbeveling'],
  zoekmachine: ['zoekindex'],
  app: ['server', 'melding'],
  wifi: ['router', 'bluetooth'],
  hotspot: ['wifi'],
  router: ['tcp', 'nat'],
  pakketje: ['tcp', 'router'],
  protocol: ['tcp', 'pakketje'],
  glasvezel: ['bandbreedte'],
  bandbreedte: ['bitsnelheid'],
  modem: ['router', 'provider'],
  provider: ['modem'],
  mobielnet: ['glasvezel'],
  thuisnetwerk: ['router', 'wifi'],
  vpn: ['wifi'],
  ethernet: ['router', 'wifi'],
  stroom: ['spanning', 'weerstand', 'kring', 'elektron'],
  spanning: ['weerstand', 'rail', 'multimeter'],
  kring: ['schakelaar', 'rail'],
  weerstand: ['r220', 'r1k', 'r10k', 'r100k', 'ldr', 'pulldown'],
  led: ['diode', 'anode', 'kathode', 'r220'],
  diode: ['anode', 'kathode', 'halfgeleider'],
  halfgeleider: ['silicium', 'transistor', 'elektron'],
  transistor: ['basis', 'collector', 'emitter', 'schakelaar', 'not', 'chip'],
  chip: ['pin', 'datasheet', 'poort', 'silicium'],
  poort: ['and', 'or', 'not', 'xor', 'nand', 'nor'],
  and: ['nand', 'halfadder', 'or'],
  or: ['nor', 'xor'],
  not: ['nand', 'nor'],
  xor: ['halfadder', 'binair'],
  nand: ['latch', 'nor'],
  bit: ['binair', 'register', 'flipflop'],
  binair: ['carry', 'halfadder', 'segment'],
  carry: ['halfadder', 'alu'],
  halfadder: ['alu'],
  latch: ['flipflop', 'klok'],
  flipflop: ['register', 'klok'],
  register: ['teller', 'alu'],
  klok: ['teller', 'condensator'],
  teller: ['programma'],
  programma: ['alu', 'eeprom', 'register'],
  segment: ['decoder'],
  decoder: ['binair'],
  breadboard: ['rail', 'pin'],
  schakelaar: ['pulldown'],
  streamen: ['buffer', 'codec', 'bitsnelheid', 'genereren'],
  transformator: ['spanning', 'frequentie'],
  kern: ['cpu', 'gpu'],
  bytes: ['bit', 'ssd'],
  flash: ['ssd', 'eeprom'],
  moederbord: ['cpu', 'ram'],
  accu: ['lithiumion', 'spanning'],
  oplader: ['accu', 'transformator'],
  aanraakscherm: ['condensator'],
  sensor: ['ldr', 'beeldsensor'],
  smartwatch: ['sensor'],
  slimmespeaker: ['server'],
  barcode: ['qr'],
  webcam: ['beeldsensor'],
  vrbril: ['sensor'],
  quantumcomputer: ['bit'],
};

/**
 * Begrippen die geen bouwles hebben: de kijk- of programmeerles waar je het leert (Hier leer je het).
 * Het begrip moet in de gewone tekst van die les staan; tests/begrippen.test.ts kijkt dat na.
 * Begrippen die hier niet staan krijgen vanzelf de les die erover gaat (titel) of waar ze het eerst staan.
 */
export const TERM_LESSON: Record<string, string> = {
  transformer: 'ai-het-transformerblok', aandacht: 'ai-aandacht', token: 'ai-tekst-in-stukjes', tokenizer: 'ai-tekst-in-stukjes',
  verliesfunctie: 'ai-hoe-fout-is-fout', afgeleide: 'ai-bergafwaarts-lopen', gradient: 'ai-bergafwaarts-lopen', hyperparameter: 'ai-hoe-groot-zijn-je-stapjes',
  parameter: 'ai-hoe-groot-is-een-model', embedding: 'ai-woorden-als-plekken', dimensie: 'ai-woorden-als-plekken', contextvenster: 'ai-geheugen-en-verzinnen',
  hallucinatie: 'ai-geheugen-en-verzinnen', kennisgrens: 'ai-zo-wordt-een-chatbot-gemaakt', fijnafstemmen: 'ai-zo-wordt-een-chatbot-gemaakt', versterkend: 'ai-zo-wordt-een-chatbot-gemaakt',
  sampling: 'ai-kiezen-met-temperatuur', dataset: 'ai-leren-van-voorbeelden', epoch: 'ai-leren-van-voorbeelden', knn: 'ai-dichtstbijzijnde-buur',
  convolutie: 'ai-een-filter-dat-schuift', diffusie: 'ai-plaatjes-maken-uit-ruis', prompt: 'ai-een-antwoord-woord-voor-woord', genereren: 'ai-een-antwoord-woord-voor-woord',
  wifi: 'app-wifi-bluetooth-en-5g', bluetooth: 'app-wifi-bluetooth-en-5g', hotspot: 'app-wifi-bluetooth-en-5g', router: 'net-adressen', pakketje: 'net-pakketjes', protocol: 'net-pakketjes', glasvezel: 'net-koper-en-glasvezel', bandbreedte: 'net-koper-en-glasvezel', modem: 'net-koper-en-glasvezel', provider: 'net-koper-en-glasvezel', mobielnet: 'net-zendmasten-en-cellen', thuisnetwerk: 'net-wifi-veilig', vpn: 'net-wifi-veilig', ethernet: 'net-bits-over-een-draad', satelliet: 'net-internet-via-satellieten',
  rgb: 'ai-een-plaatje-is-getallen', jpeg: 'ai-een-plaatje-is-getallen', qr: 'ai-een-plaatje-is-getallen', generaliseren: 'ai-oefenen-en-toetsen',
  kwantiseren: 'ai-waar-rekent-ai', algoritme: 'ai-wat-is-ai', avg: 'ai-slim-en-veilig', promptinjectie: 'ai-assistenten-die-zelf-doen',
  streamen: 'app-muziek-streamen', stuurprogramma: 'pcb-besturingssysteem-erop', transformator: 'app-transformator-en-oplader',
  internet: 'verhaal-netwerk-reis-van-een-bericht', email: 'verhaal-netwerk-reis-van-een-bericht', website: 'net-hoe-een-website-werkt', browser: 'net-hoe-een-website-werkt', webadres: 'net-hoe-een-website-werkt', account: 'net-wachtwoorden',
  downloaden: 'net-koper-en-glasvezel', socialemedia: 'ai-wat-je-hierna-ziet', melding: 'prog-een-app-en-een-server', app: 'prog-een-app-en-een-server', zoekmachine: 'net-hoe-een-zoekmachine-kiest',
  cloud: 'net-de-cloud', abonnement: 'net-de-cloud', datacenter: 'net-wat-er-in-een-datacenter-staat', synchroniseren: 'net-dubbel-bewaren', cdn: 'net-een-kopie-dichtbij',
  programmeertaal: 'verhaal-programmeren-opdrachten', python: 'verhaal-pico-python', scratch: 'verhaal-programmeren-van-ponskaart-tot-blokken', variabele: 'prog-een-naam-voor-een-geheugenvakje', functie: 'prog-een-stukje-dat-je-vaker-gebruikt',
  bug: 'prog-fouten-vinden', versiebeheer: 'prog-versies-bewaren', compileren: 'ai-van-woorden-naar-getallen', recursie: 'idee-een-opdracht-die-zichzelf-aanroept', bibliotheek: 'prog-ai-veilig-met-code-van-ai', javascript: 'net-hoe-een-website-werkt',
  software: 'verhaal-wat-doet-een-computer', hardware: 'verhaal-wat-doet-een-computer', besturingssysteem: 'ai-het-besturingssysteem', bestand: 'pc-opslag', installeren: 'pcb-besturingssysteem-erop', opstarten: 'pc-opstarten',
  versie: 'prog-versies-bewaren', opensource: 'toekomst-open-en-zuinig', licentie: 'toekomst-open-en-zuinig', cache: 'pc-werkgeheugen', vm: 'net-wat-er-in-een-datacenter-staat',
  neuron: 'ai-een-neuron', neuraalnetwerk: 'ai-lagen-van-neuronen', machinaalleren: 'ai-wat-is-ai', trainen: 'ai-leren-van-voorbeelden', chatbot: 'ai-zo-wordt-een-chatbot-gemaakt', taalmodel: 'ai-een-taalmodel',
  vooroordeel: 'ai-eerlijk-voor-iedereen', spraakherkenning: 'ai-hoe-je-telefoon-je-verstaat', generatief: 'ai-plaatjes-maken-uit-ruis', gezichtsherkenning: 'ai-plaatjes-herkennen', robot: 'verhaal-robots-wat-is-een-robot',
  kern: 'pc-processor', bytes: 'pc-opslag', flash: 'pc-opslag', moederbord: 'pc-moederbord', accu: 'app-wat-er-in-een-batterij-gebeurt', oplader: 'app-transformator-en-oplader', aanraakscherm: 'app-het-aanraakscherm', sensor: 'verhaal-sensoren-meten', gps: 'app-gps-en-satellieten', smartwatch: 'app-kompas-en-bewegingsmeter', slimmespeaker: 'ai-hoe-je-telefoon-je-verstaat', barcode: 'ai-een-plaatje-is-getallen', webcam: 'app-een-camera-van-binnen', vrbril: 'app-beweging-uit-beeldjes', ereader: 'app-lcd', quantumcomputer: 'toekomst-de-quantumcomputer',
  activatiefunctie: 'ai-bochten-in-een-neuron', softmax: 'ai-vak-kansen-en-verlies', beslisboom: 'ai-een-beslisboom', aanbeveling: 'ai-wat-je-hierna-ziet',
  zoekindex: 'net-hoe-een-zoekmachine-kiest', nepnieuws: 'net-een-bron-nakijken', deepfake: 'net-een-foto-nakijken', metadata: 'net-een-foto-nakijken',
  tracker: 'net-wat-apps-over-je-weten', advertentieprofiel: 'net-wat-apps-over-je-weten', cookie: 'net-wat-apps-over-je-weten', eindtoteind: 'net-van-begin-tot-eind-versleuteld',
};
