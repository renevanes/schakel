/* Hulpjes die meer bouwlessen delen: hulpvragen, uitlegzinnen en kleine rekenfuncties. */
import { ne555Hz, potTop, type State } from '../../../core.ts';
import type { Pair, Triple } from '../../../content/en.ts';

export const bit = (v: boolean | undefined) => (v ? 1 : 0);
export const knopHulp = { q: 'Zit de knop over de middengleuf, met twee pootjes links en twee rechts?', fix: 'Trek de knop los, draai hem een kwartslag en druk hem opnieuw vast. Hij past maar op één manier goed.' };
export const voedingHulp = { q: 'Zit rood van de voeding in de plus-rij en zwart in de min-rij, en staat de voeding aan?', fix: 'Wissel rood en zwart om als ze verkeerd zitten, en zet de voeding aan. Heb je een meetapparaat? Houd de pennen op de plus-rij en de min-rij: je zou ongeveer 5 volt moeten zien.' };
/** De getallen waarmee Rekenen tot 255 wordt nagerekend: de randen, elk bit apart en sommen waarbij de één doorreist. */
export const SOMMEN = [0, 1, 2, 4, 8, 15, 16, 32, 64, 100, 127, 128, 200, 255];
/** De som van het neuron met stroomremmen als deel van 5 volt: A en B door 10k, C door 4,7k. */
export const neuronSum = (s: State): number => ((s.A ? 1 / 10 : 0) + (s.B ? 1 / 10 : 0) + (s.C ? 1 / 4.7 : 0)) / (2 / 10 + 1 / 4.7);
/** De toon van De toonzoemer: 1k van plus naar pootje 7, het bovenste stuk van de draaiknop naar pootje 6, en 100 nF. */
export const zoemerHz = (s: State): number => ne555Hz(1000, potTop(s.K), 0.1);
export const VOEDING: [string, string] = [
  'De voeding gaat er als laatste op. Zo bouw je nooit aan iets dat al aan staat. Zodra hij aangesloten is, gaat de stroom lopen en doet je schakeling meteen wat je gebouwd hebt. Gebeurt er iets vreemds, haal hem er dan eerst weer af.',
  'Zonder voeding gebeurt er niets. Sluit je hem te vroeg aan, dan kan een verkeerd gestoken onderdeel meteen stukgaan.',
];
export const LOS: [string, string] = [
  'Ongebruikte ingangen mogen niet loshangen. Daarom zet je ze vast op min of plus. Aan het lampje zie je geen verschil. Maar het blokje blijft er rustig van, en je schakeling doet elke keer hetzelfde.',
  'Een ingang die nergens aan vastzit vangt storing op. Het blokje kan dan warm worden, meer stroom gebruiken of het lampje laten flikkeren.',
];
export const LOS_VAKJE: [string, string] = [
  'Het tweede vakje gebruik je niet. Zijn ingangen mogen niet loshangen, dus zet je ze vast op plus. Zo blijft het stil, en kan het je eigen vakje niet storen. Dit doe je bij elk blokje waarvan je maar een deel gebruikt.',
  'Een ingang die nergens aan vastzit vangt storing op. Het blokje kan dan warm worden, meer stroom gebruiken of het lampje laten flikkeren.',
];
export const BLOKJE_STROOM: [string, string] = [
  'Een blokje heeft eigen stroom nodig: plus rechtsboven, min linksonder. Het draadje onderaan brengt plus naar rechts. Zodra de voeding aan gaat, wordt het blokje wakker en gaat het naar zijn ingangen kijken. Van buiten zie je daar niets van.',
  'Zonder stroom geeft het blokje geen antwoord en blijft het lampje uit.',
];
export const POWER: Triple = [
  'Connect the power supply: red to plus, black to minus.',
  'The power supply goes on last. That way you never build on something that is already on. As soon as it is connected, current flows and your circuit does what you built. If something odd happens, disconnect it first.',
  'Without the power supply nothing happens. If you connect it too early, a part that is plugged in wrong can break right away.',
];
export const HELP_POWER: Pair = [
  'Is the red wire of the power supply in the plus row and the black one in the minus row, and is the power switched on?',
  'Swap red and black if they are the wrong way round, and switch the power on. Do you have a meter? Hold the probes on the plus row and the minus row: you should see about 5 volts.',
];
export const BLOCK_POWER: [string, string] = [
  'A block needs its own power: plus top right, minus bottom left. The wire at the bottom brings plus to the right. As soon as the power is switched on, the block wakes up and starts looking at its inputs. You cannot see that from the outside.',
  'Without power the block gives no answer and the light stays off.',
];
export const LOOSE: [string, string] = [
  'Unused inputs must not dangle loose. So you fix them at minus or plus. You see no difference in the light. But it keeps the block calm, and your circuit does the same thing every time.',
  'An input that is not connected to anything picks up noise. The block can then get warm, use more current or make the light flicker.',
];
export const LOOSE_BOX: [string, string] = [
  'You don’t use the second box. Its inputs must not dangle loose, so you fix them at plus. That keeps it quiet, so it cannot disturb the box you use. You do this with every block of which you only use a part.',
  LOOSE[1],
];
export const HELP_BUTTON: Pair = [
  'Does the button sit across the centre gap, with two legs on the left and two on the right?',
  'Pull the button out, give it a quarter turn and press it in again. It only fits properly one way.',
];
export const HELP_FLAT: Pair = ['Does the flat side of the valve point to the left?', 'Turn it around. The other way round, the legs are swapped.'];
export const HELP_BLOCK_10: Pair = ['Does the block have power: a wire to j10 from plus, and from a16 to minus?', 'Connect the missing wires. Also check the wire that connects the two plus rows at the bottom.'];
export const LOOSE_WIRE = 'A switch wire must never dangle loose.';
