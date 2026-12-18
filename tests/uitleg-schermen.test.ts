import { describe, expect, it } from 'vitest';
import { KIJK_DATA } from '../src/content/kijk-index.gen';

/*
 * Meer uitleg vóór de vragen (wens Rene, 18 dec 2026): elke kijkles heeft minstens vijf uitlegschermen.
 * Extra kaarten staan in src/content/meer-uitleg/, achter de kaarten die de les al had.
 * De lijst NOG_KORT wordt alleen korter: een les die vijf kaarten heeft, gaat eruit.
 */
const MIN = 5;
const NOG_KORT = new Set<string>([
  'pc-samenstellen', 'ai-verhaal-van-schaakcomputer-tot-chatbot', 'ai-een-vraag-aan-een-chatbot', 'ai-wat-je-in-een-chatbot-zet',
  'ai-een-mens-beslist', 'ai-hoe-fout-is-fout', 'ai-bergafwaarts-lopen', 'ai-hoe-groot-zijn-je-stapjes', 'ai-bochten-in-een-neuron',
  'ai-terugrekenen', 'ai-rijen-getallen-en-videokaarten', 'ai-een-filter-dat-schuift', 'ai-rekenen-met-woorden', 'ai-aandacht',
  'ai-het-transformerblok', 'ai-hoe-groot-is-een-model', 'ai-leren-met-beloning', 'ai-plaatjes-maken-uit-ruis', 'pcb-een-oude-laptop-sneller',
  'pcb-stof-en-koelpasta', 'pcb-een-nieuwe-accu', 'pcb-een-tweede-leven', 'net-hoe-een-website-werkt', 'net-hoe-een-zoekmachine-kiest',
  'net-een-bron-nakijken', 'net-een-foto-nakijken', 'net-wat-apps-over-je-weten', 'net-van-begin-tot-eind-versleuteld', 'net-koper-en-glasvezel',
  'net-kabels-onder-de-zee', 'net-zendmasten-en-cellen', 'net-wat-er-gebeurt-als-je-belt', 'net-internet-via-satellieten',
  'net-wat-er-in-een-datacenter-staat', 'net-koelen-en-stroom', 'net-de-cloud', 'net-een-tik-op-verstuur', 'net-dubbel-bewaren',
  'net-als-een-server-uitvalt', 'net-hoeveel-procent-altijd-aan', 'net-verdelen-over-veel-servers', 'net-een-kopie-dichtbij',
  'net-inloggen-zonder-wachtwoord', 'net-digitaal-bewijzen', 'app-de-slimme-meter', 'app-een-videogesprek', 'app-vak-decibel-en-gehoor',
  'app-vak-golven-uit-elkaar-halen', 'app-vak-filters-uitgerekend', 'app-vak-modulatie-uitgerekend', 'app-vak-hoeveel-bits-erdoor-passen',
  'app-vak-beeld-in-blokjes', 'reken-schakelaar-en-lampje', 'reken-lampjes-zijn-getallen', 'reken-optellen', 'reken-aftrekken', 'reken-keer',
  'reken-delen', 'verhaal-van-rekenkamer-tot-telefoon', 'diep-een-stroomrem-van-potlood', 'diep-een-schakelaar-van-een-paperclip',
  'diep-een-relais-van-een-spijker', 'diep-een-poort-van-relais', 'diep-zo-maak-je-een-transistor', 'diep-zo-maak-je-een-chip',
  'diep-zo-werkt-een-lettervenster', 'diep-zo-onthoudt-een-eeprom', 'idee-wat-een-algoritme-is', 'idee-sorteren', 'idee-raad-het-getal',
  'idee-de-kortste-route', 'idee-inpakken-zonder-verlies', 'idee-fouten-zelf-herstellen', 'idee-hoe-snel-groeit-het-werk',
  'idee-een-opdracht-die-zichzelf-aanroept', 'idee-wat-een-computer-nooit-kan', 'prog-code-van-anderen', 'data-grafiek-lezen',
  'data-hoe-een-database-zoekt', 'data-tabellen-en-valkuilen', 'data-tekens-en-emojis', 'ruimte-hoe-een-raket-omhoog-komt',
  'ruimte-waarom-een-raket-in-stukken-gaat', 'ruimte-vallen-en-toch-missen', 'ruimte-wat-satellieten-doen',
  'ruimte-hoe-je-telefoon-weet-waar-je-bent', 'ruimte-leven-in-het-ruimtestation', 'ruimte-praten-met-een-ruimtesonde', 'ruimte-landen-op-mars',
]);

describe('uitleg vóór de vragen', () => {
  const lessons = KIJK_DATA.flatMap((c) => c.lessons);
  it('geeft elke kijkles minstens vijf uitlegschermen', () => {
    expect(lessons.filter((l) => l.n[0] < MIN && !NOG_KORT.has(l.slug)).map((l) => l.slug + ': ' + l.n[0])).toEqual([]);
  });
  it('houdt de lijst nog te kort bij: een les met genoeg uitleg staat er niet meer in', () => {
    expect([...NOG_KORT].filter((s) => (lessons.find((l) => l.slug === s)?.n[0] ?? MIN) >= MIN)).toEqual([]);
  });
});
