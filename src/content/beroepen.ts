/**
 * Beroepen in de bibliotheek (Lessen): bij welk werkveld een les past, voor wie leert voor zijn werk of wil weten waar de stof terugkomt.
 * Een les hoort bij de beroepen van zijn deel of hoofdstuk (BEROEP_PER_DEEL, per pad), plus wat BEROEP_EXTRA per les toevoegt.
 * Koppel alleen waar de inhoud echt past: een les zonder beroep mag. tests/bibliotheek.test.ts keurt een beroep zonder lessen af.
 * De koppeling verdraagt paden die er (nog) niet zijn, zodat een nieuw pad hier al kan staan.
 * Teksten in het Nederlands met de Engelse vertaling erbij, zoals in onderwerpen.ts.
 */
type Words = readonly [nl: string, en: string];
export type BeroepKey = 'elektronica' | 'installatie' | 'ict' | 'cyber' | 'software' | 'data-ai' | 'energie' | 'zorg' | 'media' | 'ruimtevaart';

/** icon is een lijnicoon uit src/icons.ts. */
export interface Beroep { key: BeroepKey; icon: string; title: Words; sub: Words }

export const BEROEPEN: Beroep[] = [
  { key: 'elektronica', icon: 'chip', title: ['Elektronica en hardware', 'Electronics and hardware'], sub: ['Schakelingen, chips, printplaten en apparaten ontwerpen en repareren', 'Designing and repairing circuits, chips, circuit boards and devices'] },
  { key: 'installatie', icon: 'bolt', title: ['Elektrotechniek en installatie', 'Electrical engineering and installation'], sub: ['Stroom in huis en gebouw, motoren en het stroomnet', 'Power in homes and buildings, motors and the grid'] },
  { key: 'ict', icon: 'server', title: ['ICT-beheer en netwerken', 'IT support and networks'], sub: ['Computers, servers en netwerken laten werken', 'Keeping computers, servers and networks running'] },
  { key: 'cyber', icon: 'lock', title: ['Cyberveiligheid', 'Cyber security'], sub: ['Systemen, gegevens en mensen beschermen tegen aanvallen', 'Protecting systems, data and people from attacks'] },
  { key: 'software', icon: 'screen', title: ['Softwareontwikkeling', 'Software development'], sub: ['Programma’s en apps bedenken, maken en testen', 'Designing, building and testing programs and apps'] },
  { key: 'data-ai', icon: 'grid', title: ['Data en AI', 'Data and AI'], sub: ['Gegevens verzamelen en lezen, en modellen die leren', 'Collecting and reading data, and models that learn'] },
  { key: 'energie', icon: 'sun', title: ['Energie en duurzaamheid', 'Energy and sustainability'], sub: ['Stroom opwekken, opslaan en zuinig gebruiken', 'Generating, storing and saving electricity'] },
  { key: 'zorg', icon: 'plus', title: ['Zorgtechniek', 'Healthcare technology'], sub: ['Apparaten die in je lichaam kijken, meten en helpen', 'Devices that look inside your body, measure and help'] },
  { key: 'media', icon: 'speak', title: ['Audio, beeld en media', 'Audio, video and media'], sub: ['Geluid, beeld, schermen en uitzenden', 'Sound, pictures, screens and broadcasting'] },
  { key: 'ruimtevaart', icon: 'send', title: ['Lucht- en ruimtevaart', 'Aerospace'], sub: ['Raketten, satellieten en verbinding met de ruimte', 'Rockets, satellites and links with space'] },
];

/**
 * Per pad de beroepen van een deel of hoofdstuk. De sleutel is het deel (zoals '29-15') of het hoofdstuk (zoals 29);
 * '*' geldt voor alles in het pad zonder eigen regel. Een lege lijst betekent: geen beroep.
 */
export const BEROEP_PER_DEEL: Record<string, Record<string, BeroepKey[]>> = {
  computer: {
    '*': ['elektronica'], 15: [], '9-1': ['elektronica', 'ict'], '9-2': ['elektronica', 'ict'], '9-3': ['software', 'ict'], '16-1': ['software'], '16-2': ['software', 'ict'],
    '26-1': [], '26-2': [], '26-3': [], '30-1': ['software'], '30-2': ['software', 'data-ai'],
  },
  maken: {
    '*': ['elektronica', 'software'], 19: ['software'], data: ['data-ai', 'software'], database: ['data-ai', 'software', 'ict'], esp32: ['elektronica', 'software', 'ict'], 'esp32-huis': ['elektronica', 'software', 'ict'], 'echt-apparaat': ['elektronica', 'installatie'],
    32: ['software'], 33: ['software', 'data-ai'],
  },
  ai: { '*': ['data-ai'] },
  'ai-gebruiken': { '*': ['data-ai'], 49: [] },
  'ai-wereld': { '*': ['data-ai'], 50: [] },
  'ai-werk': { '*': ['data-ai'], 51: [] },
  'ai-binnen': { '*': ['data-ai'], 47: [], '17-22': ['data-ai', 'software'], '17-23': ['data-ai', 'software'], '17-1': ['data-ai', 'software'], '17-10': ['data-ai', 'cyber'] },
  'ai-bouwen': { '*': ['data-ai', 'software'], 48: [], '60-15': ['data-ai', 'elektronica'] },
  samenstellen: { '*': ['ict'], '11-1': ['ict', 'elektronica'], '11-3': ['ict', 'elektronica'] },
  netwerk: { '*': ['ict'], '13-8': ['ict', 'cyber'], '13-11': ['ict', 'software'], '13-13': ['ict', 'installatie'] },
  apparaten: {
    '*': ['elektronica'], 28: ['elektronica', 'media'], '29-1': ['media', 'elektronica'], '29-2': ['media', 'elektronica'], '29-3': ['elektronica', 'ict'],
    '29-4': ['media', 'elektronica'], '29-5': ['media', 'elektronica'],
    '29-8': ['installatie'], '29-9': ['elektronica', 'ruimtevaart'], '29-10': ['ict', 'elektronica'], '29-11': ['media', 'elektronica'],
    '29-15': ['zorg'], '29-16': ['elektronica'], '29-17': ['ruimtevaart', 'elektronica'], '29-18': ['elektronica'], '29-19': ['elektronica', 'installatie'], '29-20': ['elektronica', 'ruimtevaart'], '29-22': ['elektronica', 'installatie'], '29-21': ['elektronica', 'zorg'],
  },
  energie: { '*': ['energie', 'installatie'], '42-10': ['energie'], '42-9': ['installatie'], '42-3': ['energie', 'elektronica'], '42-6': ['energie', 'installatie', 'elektronica'] },
  beveiliging: { '*': ['cyber'], '35-4': ['cyber', 'ict'], '35-5': ['cyber', 'ict'], '35-7': ['cyber', 'ict'], '35-8': ['cyber', 'ict'] },
  ruimtevaart: { '*': ['ruimtevaart'], 37: [] },
  wiskunde: { '*': ['data-ai'], 45: [], '46-1': ['elektronica', 'installatie'], '46-2': ['ict', 'software'], '46-3': ['data-ai'], '46-4': ['data-ai', 'zorg'], '46-5': ['data-ai', 'software'], '46-6': ['software', 'elektronica'] },
};

/** Lessen die ook bij een ander beroep horen dan hun deel. */
export const BEROEP_EXTRA: Record<string, BeroepKey[]> = {
  'toekomst-chips-voor-ai': ['data-ai'],
  'toekomst-open-en-zuinig': ['energie'],
  'pc-voeding-en-warmte': ['energie'],
  'net-koelen-en-stroom': ['energie'],
  'net-internet-via-satellieten': ['ruimtevaart'],
  'net-wat-apps-over-je-weten': ['data-ai'],
  'verhaal-esp32-zuinig-met-stroom': ['energie'],
  'zuinig-meten-esp32': ['energie'],
  'ai-een-nepstem-bij-fraude': ['cyber'],
  'ai-wat-je-in-een-chatbot-zet': ['cyber'],
  'prog-ai-veilig-met-code-van-ai': ['cyber'],
  'app-je-oor': ['zorg'],
  'app-vak-decibel-en-gehoor': ['zorg'],
  'app-wifi-bluetooth-en-5g': ['ict'],
  'app-betalen-met-pas-en-telefoon': ['cyber'],
  'app-de-elektrische-fiets-en-auto': ['energie'],
  'app-koelkast-en-warmtepomp': ['energie'],
  'app-inductiekoken': ['energie'],
  'app-een-netwerk-in-je-auto': ['cyber', 'ict'],
};
