/**
 * Zoeken in gewone taal (plan Vinden en ontdekken, 24 dec 2026): wat mensen typen, en welke les dan bij de eerste drie lessen hoort.
 * Valt er een vraag af, kijk dan eerst of de les verhuisd is, en vul anders ANDERE_WOORDEN aan (src/content/zoekwoorden.ts).
 */
import { describe, expect, it } from 'vitest';
import { nl } from '../src/content/nl.ts';
import { en } from '../src/content/en.ts';
import { theoryModules } from '../src/content/theorie.ts';
import { KIJK_TERMS } from '../src/content/kijk-begrippen.gen.ts';
import { allLessons } from '../src/vindbaar.ts';
import { libraryBase } from '../src/bibliotheek-index.ts';
import { search, searchItems, zoekBreed } from '../src/begrippen-core.ts';
import { ANDERE_WOORDEN } from '../src/content/zoekwoorden.ts';

/* De bibliotheek heeft de taal van de site, en Node is Engels; vindbaar.ts geeft de lessen altijd in het Nederlands. */
const items = searchItems(nl, theoryModules(), 'nl', allLessons(nl).map((l) => ({ ...l, pathTitle: '' })), KIJK_TERMS);
const enItems = searchItems(en, theoryModules(), 'en', libraryBase(en), KIJK_TERMS);
const lessen = (q: string, list = items, lang: 'nl' | 'en' = 'nl') => zoekBreed(list, q, lang).hits.filter((h) => h.kind === 'les').map((h) => h.key);

/** De vraag, en de lessen waarvan er minstens één bij de eerste drie staat. */
const VRAGEN: [string, string][] = [
  ['magnetron', 'app-de-magnetron'], ['hoe werkt een magnetron', 'app-de-magnetron'], ['wasmachine', 'app-de-wasmachine'], ['koelkast', 'app-koelkast-en-warmtepomp'],
  ['inductie koken', 'app-inductiekoken'], ['hoe werkt een touchscreen', 'app-het-aanraakscherm'], ['afstandsbediening', 'app-de-afstandsbediening'], ['bluetooth', 'app-wifi-bluetooth-en-5g'],
  ['5g', 'app-wifi-bluetooth-en-5g'], ['gps', 'app-gps-en-satellieten'], ['hoe weet mijn telefoon waar ik ben', 'ruimte-hoe-je-telefoon-weet-waar-je-bent'], ['contactloos betalen', 'app-betalen-met-pas-en-telefoon'],
  ['pinnen', 'app-betalen-met-pas-en-telefoon'], ['videobellen', 'app-een-videogesprek'], ['camera', 'app-een-camera-van-binnen'], ['oled', 'app-oled-en-led'], ['tv scherm', 'app-lcd app-oled-en-led app-lijn-voor-lijn app-van-uitzending-tot-stream'],
  ['netflix', 'app-van-uitzending-tot-stream app-muziek-streamen'], ['spotify', 'app-muziek-streamen geschiedenis-computer-speelt-muziek ai-stemmen-en-muziek'], ['speaker', 'app-luidspreker-en-microfoon'], ['röntgen', 'app-een-rontgenfoto'],
  ['mri', 'app-de-mri-scanner'], ['hartslag', 'app-je-hartslag-meten'], ['gehoorapparaat', 'app-het-gehoorapparaat'], ['airbag', 'app-gordel-en-airbag'], ['abs', 'app-remmen-en-abs'], ['hoe werkt een automotor', 'app-de-verbrandingsmotor'],
  ['waarom vliegt een vliegtuig', 'app-waarom-een-vliegtuig-vliegt'], ['drone', 'app-hoe-een-drone-stil-hangt'], ['straalmotor', 'app-de-straalmotor'], ['trein', 'app-een-trein-die-zelf-remt app-stroom-van-de-bovenleiding'],
  ['3d printer', 'app-de-3d-printer'], ['laserprinter', 'app-de-laserprinter'],
  ['zonnepanelen', 'app-het-zonnepaneel'], ['windmolen', 'app-de-windmolen'], ['kernenergie', 'energie-kerncentrale energie-uit-een-atoomkern'], ['kernfusie', 'energie-kernfusie'], ['warmtepomp', 'energie-de-warmtepomp app-koelkast-en-warmtepomp'],
  ['batterij', 'app-wat-er-in-een-batterij-gebeurt app-soorten-batterijen'], ['elektrische auto', 'app-de-elektrische-fiets-en-auto'], ['slimme meter', 'app-de-slimme-meter'], ['stroomuitval', 'energie-als-het-net-uitvalt'], ['energierekening', 'energie-wat-een-apparaat-kost energie-sluipverbruik app-watt-en-kilowattuur'],
  ['kraanwater', 'energie-drinkwater-maken energie-water-onder-druk'], ['wc', 'energie-riool-en-zuivering'], ['isolatie', 'energie-isoleren'], ['dynamo', 'app-de-dynamo'], ['elektromotor', 'app-de-elektromotor'], ['stopcontact', 'app-stroom-uit-het-stopcontact'],
  ['chatgpt', 'ai-zo-wordt-een-chatbot-gemaakt ai-een-vraag-aan-een-chatbot verhaal-ai-gebruiken-waar-het-goed-in-is'], ['hoe werkt chatgpt', 'ai-zo-wordt-een-chatbot-gemaakt ai-een-vraag-aan-een-chatbot'], ['wat is ai', 'ai-wat-is-ai'], ['neuraal netwerk', 'ai-lagen-van-neuronen ai-een-netwerk-narekenen ai-een-neuron ai-waarom-neuronen'],
  ['deepfake', 'ai-gebruik-nep-herkennen ai-een-nepstem-bij-fraude'], ['zelfrijdende auto', 'ai-zelfrijdende-auto'], ['ai plaatjes maken', 'ai-plaatjes-maken'], ['waarom verzint een chatbot dingen', 'ai-gebruik-waarom-het-verzint'], ['ai op het werk', 'ai-werk-regels-op-het-werk verhaal-ai-werk-al-op-je-werk'],
  ['hoeveel stroom kost ai', 'ai-wereld-stroom-voor-ai ai-waar-rekent-ai'], ['toeslagenaffaire', 'ai-wereld-de-toeslagenaffaire'], ['auteursrecht', 'ai-wereld-makers-en-auteursrecht'], ['siri', 'ai-hoe-je-telefoon-je-verstaat'], ['taalmodel', 'ai-een-taalmodel'], ['prompt', 'ai-gebruik-duidelijk-vragen ai-gebruik-voorbeelden-geven ai-gebruik-stap-voor-stap'],
  ['tiktok', 'ai-wat-je-hierna-ziet'], ['ai in de zorg', 'ai-wereld-ai-in-de-zorg ai-werk-zorg-en-welzijn'],
  ['hoe werkt wifi', 'app-wifi-bluetooth-en-5g net-wifi-in-elke-kamer net-wifi-veilig'], ['router', 'net-wat-je-router-doet net-adressen'], ['whatsapp', 'net-een-chatbericht-via-de-server net-van-begin-tot-eind-versleuteld verhaal-netwerk-reis-van-een-bericht'], ['e-mail', 'net-een-email-reist'], ['cookies', 'net-wat-een-cookie-onthoudt'],
  ['de cloud', 'net-de-cloud'], ['datacenter', 'net-wat-er-in-een-datacenter-staat'], ['glasvezel', 'net-koper-en-glasvezel'], ['google', 'net-hoe-een-zoekmachine-kiest bev-inloggen-met-google-of-apple'], ['nepnieuws', 'net-een-bron-nakijken ai-wereld-nep-en-verkiezingen'], ['internet doet het niet', 'net-internet-valt-uit net-zoeken-als-het-niet-werkt'],
  ['starlink satelliet internet', 'net-internet-via-satellieten'], ['website maken', 'net-hoe-een-website-werkt maak-een-webpagina-op-je-bordje'], ['zeekabel', 'net-kabels-onder-de-zee'],
  ['telefoon hacken', 'bev-je-telefoon-op-slot net-telefoon-kwijt net-nummer-gestolen net-wat-is-een-aanval net-wat-een-app-mag'], ['hacken', 'net-wat-is-een-aanval net-vak-inbreken-met-toestemming net-vak-een-aanval-afhandelen'], ['phishing', 'net-echt-of-nep net-nepmedewerker-bank net-valse-factuur'], ['wachtwoord vergeten', 'net-account-terug net-wachtwoorden net-wachtwoordkluis'],
  ['sterk wachtwoord', 'net-wachtwoorden'], ['vpn', 'bev-een-tunnel-door-internet'], ['virus', 'bev-soorten-kwaadaardige-software bev-hoe-een-virusscanner-werkt'], ['ransomware', 'net-gijzelsoftware'], ['passkey', 'net-inloggen-zonder-wachtwoord'], ['telefoon kwijt', 'net-telefoon-kwijt'], ['enigma', 'bev-de-enigma'], ['geheimschrift', 'bev-geheimschrift-door-de-eeuwen'], ['slotje browser', 'net-slotje'], ['firewall', 'net-firewall'],
  ['hoe werkt een computer', 'verhaal-wat-doet-een-computer'], ['kwantumcomputer', 'toekomst-de-quantumcomputer'], ['processor', 'pc-processor pcb-processor-en-koeler geschiedenis-een-processor-op-een-chip'], ['ram geheugen', 'pc-werkgeheugen pcb-geheugen-en-ssd pcb-hoeveel-geheugen-en-opslag'], ['videokaart', 'pc-scherm-en-videokaart pc-duizenden-kleine-rekenaars'], ['windows', 'ai-het-besturingssysteem pcb-besturingssysteem-erop'],
  ['zelf pc bouwen', 'pc-samenstellen verhaal-samenstellen-wat-zit-erin pcb-alles-in-de-kast'], ['laptop traag', 'pcb-een-oude-laptop-sneller pcb-traag-warm-of-luid'], ['solderen', 'maak-solderen'], ['binair rekenen', 'reken-lampjes-zijn-getallen geheimtaal-van-lampjes'], ['minecraft', 'ai-hoe-een-spel-een-wereld-tekent'], ['robot', 'verhaal-robots-wat-is-een-robot'], ['python', 'verhaal-pico-python'], ['sorteren', 'idee-sorteren'], ['algoritme', 'idee-wat-een-algoritme-is'],
  ['raket', 'ruimte-hoe-een-raket-omhoog-komt'], ['astronaut', 'ruimte-leven-in-het-ruimtestation'], ['noorderlicht', 'ruimte-poollicht'], ['mars', 'ruimte-landen-op-mars'], ['telescoop', 'ruimte-hoe-een-telescoop-werkt'], ['procenten', 'wis-procenten-en-rendement'], ['kansberekening', 'wis-wat-een-kans-is wis-kansen-bij-elkaar'], ['grafiek lezen', 'data-grafiek-lezen'], ['logaritme', 'wis-logaritmen'],
];

describe('zoeken in gewone taal', () => {
  it('geeft bij gewone zoekvragen een passende les bij de eerste drie', () => {
    expect(VRAGEN.length).toBeGreaterThanOrEqual(100);
    const mis = VRAGEN.filter(([q, goed]) => !lessen(q).slice(0, 3).some((k) => goed.split(' ').includes(k))).map(([q]) => q + ' → ' + lessen(q).slice(0, 3).join(', '));
    expect(mis).toEqual([]);
  });
  it('werkt ook in het Engels', () => {
    const vragen: [string, string][] = [['how does a microwave work', 'app-de-magnetron'], ['chatgpt', 'ai-zo-wordt-een-chatbot-gemaakt ai-een-vraag-aan-een-chatbot verhaal-ai-gebruiken-waar-het-goed-in-is'], ['vpn', 'bev-een-tunnel-door-internet'], ['cpu', 'pc-processor pcb-processor-en-koeler pcb-processors-vergelijken'], ['touchscreen', 'app-het-aanraakscherm']];
    const mis = vragen.filter(([q, goed]) => !lessen(q, enItems, 'en').slice(0, 3).some((k) => goed.split(' ').includes(k))).map(([q]) => q + ' → ' + lessen(q, enItems, 'en').slice(0, 3).join(', '));
    expect(mis).toEqual([]);
  });
  it('verwijst bij elk ander woord naar iets dat er is', () => {
    for (const [list, lang, map] of [[items, 'nl', ANDERE_WOORDEN.nl], [enItems, 'en', ANDERE_WOORDEN.en]] as const) {
      const leeg = [...new Set([...map.values()].flat())].filter((w) => !search(list, w, lang).some((h) => h.how !== 'vergevend'));
      expect(leeg, lang).toEqual([]);
    }
  });
  it('geeft niets bij onzin, en zegt het als niet alles past', () => {
    expect(zoekBreed(items, 'xyzzyq').hits).toEqual([]);
    expect(zoekBreed(items, 'magnetron xyzzyq').precies).toBe(false);
    expect(zoekBreed(items, 'niet').hits[0].key).toBe('not');
  });
});
