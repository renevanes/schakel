import { codeles } from '../../codeles.ts';
import { KIT_PLANT, P, lessThan, lv } from './hulp.ts';
import { isImage } from '../../../code-core.ts';

export default codeles({
  slug: 'plantenwachter', hoofdstuk: 'plant', kit: KIT_PLANT, invoer: [],
  titel: ['De plantenwachter', 'The plant keeper'],
  doel: ['Geef de plant vanzelf water: is de grond droog, dan pompt het bordje tot hij weer nat is.', 'Water the plant by itself: when the soil is dry, the board pumps until it is wet again.'],
  wat: ['Je combineert de vochtsensor uit de eerste les met een pompje. Op het scherm zie je de grond natter worden zolang de pomp draait.', 'You combine the moisture sensor from the first lesson with a little pump. On the screen you see the soil getting wetter while the pump runs.'],
  leer: ['Meten en schakelen samen geeft een regelkring: het bordje houdt zelf iets op peil.', 'Measuring and switching together make a control loop: the board keeps something at the right level by itself.'],
  stappen: [
    { text: ['Zet in Steeds een Als … anders met de vraag: aansluiting 0 (vochtsensor) kleiner dan 300.', 'Put an If … else in Forever with the question: pin 0 (moisture sensor) less than 300.'], why: ['Droog betekent: water nodig. Het is dezelfde vraag als bij de vochtmeter. Alleen volgt er nu niet alleen een plaatje op, maar ook echt een actie.', 'Dry means: water needed. It is the same question as with the moisture meter. Only now it is followed not just by a picture, but by a real action.'] },
    { text: ['Zet bij dan: Zet aansluiting 1 (pomp) aan en Toon plaatje Verdrietig.', 'Under then put: Set pin 1 (pump) on and Show picture Sad.'], why: ['De pomp geeft water, het gezicht laat zien dat de plant dorst heeft. De pomp blijft lopen zolang het antwoord ja is. Ondertussen meet het bordje gewoon door en ziet het de grond natter worden.', 'The pump gives water, the face shows that the plant is thirsty. The pump keeps running as long as the answer is yes. Meanwhile the board goes on measuring and sees the soil get wetter.'] },
    { text: ['Zet bij anders: Zet aansluiting 1 uit en Toon plaatje Blij.', 'Under else put: Set pin 1 off and Show picture Happy.'], why: ['Genoeg water: pomp uit, anders loopt de pot over. Zo geeft de plantenwachter nooit meer dan nodig is. De plant krijgt water op maat, ook als jij er niet bent.', 'Enough water: pump off, or the pot overflows. That way the plant guard never gives more than needed. The plant gets just enough water, even when you are not there.'] },
    { text: ['Druk op Starten. Maak de grond droog met de schuif en kijk wat er gebeurt.', 'Press Start. Make the soil dry with the slider and watch what happens.'], why: ['De pomp maakt de grond natter tot de sensor boven 300 komt. Dan stopt de pomp vanzelf. Steeds meten, iets doen en opnieuw meten heet een regelkring. Die zit ook in een verwarming.', 'The pump makes the soil wetter until the sensor goes above 300. Then the pump stops by itself. Measure, act and measure again: that is called a control loop, and a heating system has one too.'] },
  ],
  snap: ['Dit is een regelkring: meten, beslissen, iets doen, en weer meten. De pomp verandert precies wat de sensor meet. Zo houdt het bordje de grond op peil zonder dat iemand hoeft te kijken, net als een thermostaat de kamer warm houdt.', 'This is a control loop: measure, decide, act, and measure again. The pump changes exactly what the sensor measures. So the board keeps the soil at the right level without anyone watching, just like a thermostat keeps a room warm.'],
  uitdaging: ['Echte grond wordt niet meteen nat: het water moet zakken. Laat de pomp één seconde lopen en wacht dan vijf seconden voor je opnieuw meet.', 'Real soil does not get wet at once: the water has to sink in. Let the pump run for one second and then wait five seconds before measuring again.'],
  echt: ['Haal de sensor uit de grond (droog): het pompje gaat lopen. Steek hem in een glas water: het stopt.', 'Take the sensor out of the soil (dry): the pump starts. Put it in a glass of water: it stops.'],
  niveaus: lv(
    ['Een aan-uitregeling: meten en schakelen in één lus.', 'An on-off control: measuring and switching in one loop.'],
    ['Dit heet een aan-uitregeling. Omdat water tijd nodig heeft om te zakken, schiet zo’n regeling vaak door: de pomp loopt nog als de grond al nat genoeg is. Daarom pompen echte systemen in korte stootjes.', 'This is called on-off control. Because water needs time to sink in, such a control often overshoots: the pump still runs when the soil is already wet enough. That is why real systems pump in short bursts.'],
    ['Bang-bang-regeling met dode tijd; los op met pulsen en wachttijd, of hysterese.', 'Bang-bang control with dead time; solve with pulses and wait time, or hysteresis.'],
    ['Een systeem met transportvertraging (dode tijd) gaat bij bang-bang-regeling oscilleren. Pulsgewijs doseren met een meetpauze is een eenvoudige oplossing; een PI-regelaar is de volgende stap. Gebruik een 5V-pompje via MOSFET en een eigen voeding.', 'A system with transport delay (dead time) oscillates under bang-bang control. Dosing in pulses with a measuring pause is a simple fix; a PI controller is the next step. Use a 5V pump through a MOSFET and its own supply.'],
  ),
  oplossing: P({ steeds: [{ k: 'als', c: lessThan('pin0', 300), dan: [{ k: 'pin', p: 1, aan: true }, { k: 'plaatje', p: 'verdrietig' }], anders: [{ k: 'pin', p: 1, aan: false }, { k: 'plaatje', p: 'blij' }] }] }),
  controle: (fresh) => {
    const r = fresh();
    r.set('pin0', 100); r.advance(200);
    if (!r.board.out[1]) return ['De grond is droog (100), maar de pomp staat uit. Zet aansluiting 1 aan als het vocht kleiner is dan 300.', 'The soil is dry (100), but the pump is off. Switch pin 1 on when the moisture is less than 300.'];
    let off = false;
    for (let t = 0; t < 6000 && !off; t += 100) { r.advance(100); off = !r.board.out[1]; }
    if (!off) return ['De pomp blijft lopen, ook als de grond nat is. Zet aansluiting 1 uit bij anders.', 'The pump keeps running, even when the soil is wet. Switch pin 1 off under else.'];
    r.advance(300);
    if (!isImage(r.board.leds, 'blij')) return ['De plant heeft water, maar ik zie geen blij gezicht.', 'The plant has water, but I see no happy face.'];
    r.set('pin0', 50); r.advance(300);
    return isImage(r.board.leds, 'verdrietig') ? null : ['Bij droge grond zou het gezicht verdrietig moeten zijn.', 'With dry soil the face should be sad.'];
  },
  kern: [
    ["Meten en schakelen samen geven een regelkring.","Measuring and switching together make a control loop."],
    ["Is de grond droog, dan pompt het bordje water tot de grond weer nat is.","If the soil is dry, the board pumps water until the soil is wet again."],
    ["Zo houdt een apparaat zelf iets op peil, zonder dat jij oplet.","That way a device keeps something at the right level by itself, without you watching."],
  ],
});
