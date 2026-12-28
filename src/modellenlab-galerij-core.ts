/**
 * De galerij van het Modellenlab: modellen van Schakel die al getraind zijn. De gegevens zijn verzonnen; het trainen gebeurt
 * pas als je een model opent, met dezelfde rekenregels als in de werkbanken. De schermen staan in modellenlab.ts.
 */
import { stapgroottes, leeg, leer, oefenRijen, type Getal } from './modellenlab-core.ts';
import type { Twee } from './modellenlab-basis.ts';
import { leesWoorden, type Naam } from './modellenlab-naam-core.ts';
import type { LabProject } from './modellenlab-pak.ts';
import { leesGesprek, type Praat } from './modellenlab-praat-core.ts';
import { WEER_HULP } from './modellenlab-praat-voorbeelden.ts';
import { begin, bewaarNet, samples, stap, strooi, verdeel, type Soort } from './modellenlab-soort-core.ts';

export interface GalerijModel { sleutel: string; bank: LabProject['bank']; titel: Twee; over: Twee; maak: (taal: 0 | 1) => LabProject }

const BLOEMEN: readonly [string, string] = [
  'aster anemoon akelei anjer begonia boterbloem brem camelia chrysant clematis dahlia distel duizendblad fresia fuchsia gentiaan geranium gerbera gladiool goudsbloem heide hibiscus hortensia hyacint iris jasmijn kamille klaproos klaver korenbloem krokus lavendel lelie lobelia lupine magnolia madelief margriet narcis orchidee paardenbloem papaver petunia pioen primula ridderspoor roos salvia sering sleutelbloem sneeuwklokje tulp vergeetmijniet viooltje vlier vuurpijl zinnia zonnebloem',
  'aster anemone azalea begonia bluebell buttercup camellia carnation chrysanthemum clematis clover columbine cornflower cowslip crocus daffodil dahlia daisy dandelion delphinium forsythia foxglove freesia fuchsia gardenia geranium gerbera gladiolus heather hibiscus honeysuckle hyacinth hydrangea iris jasmine lavender lilac lily lobelia lupin magnolia marigold narcissus orchid pansy peony petunia poppy primrose rose salvia snapdragon snowdrop sunflower tulip verbena violet wisteria zinnia',
];

/* Tellen tussen flits en donder: geluid legt in een seconde ongeveer 0,34 kilometer af. De metingen zitten er een beetje naast. */
const DONDER = [[3, 1.1], [6, 2], [9, 3.1], [2, 0.6], [12, 4], [15, 5.2], [5, 1.8], [8, 2.6], [18, 6.1], [11, 3.8], [4, 1.3], [21, 7.1], [14, 4.7], [7, 2.4], [24, 8.2], [10, 3.3]];

export const GALERIJ_MODELLEN: GalerijModel[] = [
  { sleutel: 'onweer', bank: 'getal', titel: ['Hoe ver is het onweer?', 'How far is the storm?'], over: ['Tel de seconden tussen de flits en de donder. Het model vond zelf hoe snel geluid gaat.', 'Count the seconds between the flash and the thunder. The model worked out how fast sound travels.'],
    maak: (taal) => {
      const p: Getal = { bank: 'getal', titel: ['Hoe ver is het onweer?', 'How far is the storm?'][taal], invoer: [['Seconden tot de donder', 'Seconds until thunder'][taal]], uit: ['Kilometers ver', 'Kilometres away'][taal], rijen: DONDER.map((r) => [...r]), aan: [0], maat: 1 };
      const rijen = oefenRijen(p), n = 300;
      return { ...p, m: { ...leer(leeg(p.aan), rijen, p.aan, stapgroottes(rijen, p.aan)[1], n), n }, niet: ['Beslissen of het buiten veilig is', 'Deciding whether it is safe outside'][taal] };
    } },
  { sleutel: 'kamer', bank: 'soort', titel: ['Is deze kamer prettig?', 'Is this room pleasant?'], over: ['Niet te koud en niet te warm, niet te droog en niet te vochtig. Daar zijn verborgen neuronen voor nodig.', 'Not too cold or too warm, not too dry or too damp. That takes hidden neurons.'],
    maak: (taal) => {
      const p: Soort = {
        bank: 'soort', titel: ['Is deze kamer prettig?', 'Is this room pleasant?'][taal], soorten: [['Niet prettig', 'Prettig'], ['Not pleasant', 'Pleasant']][taal] as [string, string],
        assen: [{ naam: ['Graden in de kamer', 'Degrees in the room'][taal], van: 10, tot: 32 }, { naam: ['Vochtigheid in procent', 'Humidity in per cent'][taal], van: 10, tot: 90 }],
        stippen: strooi(4, 30, [10, 32], [10, 90], [1, 0], (g, v) => { const d = Math.hypot((g - 21) / 4.5, (v - 50) / 18); return d > 0.88 && d < 1.12 ? null : d <= 0.88 ? 1 : 0; }), neuronen: 8, maat: 1, start: 1,
      };
      const d = samples(p, verdeel(p).oefen), n = 3000;
      let net = begin(p); for (let i = 0; i < n; i++) net = stap(net, d, p.maat);
      return { ...p, m: bewaarNet(net, n), niet: ['Advies over je gezondheid', 'Advice about your health'][taal] };
    } },
  { sleutel: 'bloem', bank: 'naam', titel: ['Verzonnen bloemen', 'Made-up flowers'], over: ['Leerde van bijna zestig echte bloemennamen en verzint er letter voor letter nieuwe bij.', 'Learned from almost sixty real flower names and invents new ones letter by letter.'],
    maak: (taal): Naam & { niet: string } => ({ bank: 'naam', titel: ['Verzonnen bloemen', 'Made-up flowers'][taal], woorden: leesWoorden(BLOEMEN[taal]).woorden, terug: 2, m: { n: 30 }, niet: ['Opzoeken of een bloem echt bestaat', 'Checking whether a flower is real'][taal] }) },
  { sleutel: 'weer', bank: 'praat', titel: ['Weerhulpje', 'Weather helper'], over: ['Een klein tekstmodel dat uitlegt waar regen, wind en onweer vandaan komen. Je toestel traint het als je het opent.', 'A small text model that explains where rain, wind and thunder come from. Your device trains it when you open it.'],
    maak: (taal): Praat & { niet: string } => ({ bank: 'praat', titel: ['Weerhulpje', 'Weather helper'][taal], blokken: leesGesprek(WEER_HULP[taal]), d: 24, m: { n: 400, o: 1, t: 0.5 }, niet: ['Weten wat voor weer het morgen wordt', 'Knowing what the weather will be tomorrow'][taal] }) },
];
