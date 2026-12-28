/**
 * Vaktermen uit Hoe AI werkt deel 17-5, Grote modellen trainen en bewaken (18 dec 2026).
 * VAKTERMEN in ../vaktermen.ts neemt de Nederlandse op, vaktermenEn in ../en-vaktermen.ts de Engelse.
 */
import type { Vakterm, VaktermText } from '../vaktermen.ts';

export const AI_SCHAAL_VAKTERMEN: Record<string, Vakterm> = {
  schaalwet: { nl: ['Schaalwet', 'groter wordt voorspelbaar beter', 'Een regelmatige lijn die zegt hoeveel kleiner de fout van een model wordt als je meer gewichten, tekst of rekenwerk gebruikt.', 'Het verlies daalt ongeveer als een macht van het rekenwerk: op logaritmische assen een rechte lijn. Met kleine proefmodellen meet je die lijn en voorspel je waar een groot model uitkomt. Bij een vast budget is zo’n 20 woordstukjes per gewicht het beste.'], w: { nl: ['schaalwet', 'schaalwetten'], en: ['scaling law', 'scaling laws'] } },
  checkpoint: { nl: ['Checkpoint', 'bewaarde stand van een training', 'Een kopie van alle gewichten en de rest van de training op één moment, zodat je na een storing verder kunt vanaf daar.', 'Ook de toestand van de leerregel en de plek in de data gaan erin. Hoe vaak je bewaart is een afweging tussen de tijd die bewaren kost en het werk dat je kwijtraakt bij een storing.'], w: { nl: ['checkpoint', 'checkpoints'], en: ['checkpoint', 'checkpoints'] } },
  proefuitrol: { nl: ['Proefuitrol', 'eerst een klein groepje', 'Een nieuwe versie eerst aan een klein deel van de gebruikers geven, en pas als dat goed gaat aan iedereen.', 'In het Engels canary release. Je vergelijkt de groep met de nieuwe versie met de groep met de oude, op fouten, klachten en snelheid. Gaat het mis, dan zet je de oude versie terug.'], w: { nl: ['proefuitrol', 'proefuitrollen'], en: ['canary release', 'canary releases'] } },
  datadrift: { nl: ['Drift', 'de wereld verandert onder een model', 'Een model wordt slechter zonder dat het veranderde, omdat de vragen of de goede antwoorden veranderen.', 'Bij invoerdrift veranderen de vragen zelf; dat meet je door verdelingen te vergelijken. Bij conceptdrift verandert wat het goede antwoord is; dat zie je alleen met nieuwe, nagekeken voorbeelden.'], w: { nl: ['invoerdrift', 'conceptdrift'], en: ['input drift', 'concept drift'] } },
};

export const AI_SCHAAL_VAKTERMEN_EN: Record<string, VaktermText> = {
  schaalwet: ['Scaling law', 'bigger gets predictably better', 'A regular line that says how much smaller the error of a model gets when you use more weights, text or computing.', 'The loss falls roughly as a power of the compute: a straight line on logarithmic axes. With small trial models you measure that line and predict where a large model will land. With a fixed budget about 20 tokens per weight is best.'],
  checkpoint: ['Checkpoint', 'saved state of a training run', 'A copy of all the weights and the rest of the training at one moment, so that after a failure you can carry on from there.', 'The state of the learning rule and the position in the data go in too. How often you save is a trade-off between the time saving takes and the work you lose in a failure.'],
  proefuitrol: ['Canary release', 'a small group first', 'Giving a new version to a small share of the users first, and only to everyone if that goes well.', 'You compare the group with the new version to the group with the old one, on errors, complaints and speed. If it goes wrong, you put the old version back.'],
  datadrift: ['Drift', 'the world changes under a model', 'A model gets worse without being changed, because the questions or the right answers change.', 'With input drift the questions themselves change; you measure it by comparing distributions. With concept drift what the right answer is changes; you only see that with new, checked examples.'],
};
