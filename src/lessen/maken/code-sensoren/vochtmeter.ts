import { codeles } from '../../codeles.ts';
import { KIT_VOCHT, P, lessThan, lv } from './hulp.ts';
import { isImage } from '../../../code-core.ts';

export default codeles({
  slug: 'vochtmeter', hoofdstuk: 'meten', kit: KIT_VOCHT, invoer: [],
  titel: ['De vochtmeter', 'The moisture meter'],
  doel: ['Sluit een vochtsensor aan en laat het bordje zien hoe nat de grond is.', 'Connect a moisture sensor and let the board show how wet the soil is.'],
  wat: ['Voor dit pad heb je naast je micro:bit nodig: krokodillenklemmen of een aansluitbordje (breakout), een bodemvochtsensor, een kleine servo (SG90), een schakelmodule (relais of transistor) met een ventilatortje of pompje, een zoemer en een deurcontact (reedschakelaar met magneet). In deze eerste les gebruik je alleen de vochtsensor: hij steekt in de grond en geeft een getal van 0 (droog) tot 1023 (nat).', 'For this path you need, besides your micro:bit: crocodile clips or a breakout board, a soil moisture sensor, a small servo (SG90), a switch module (relay or transistor) with a little fan or pump, a buzzer and a door contact (reed switch with magnet). In this first lesson you only use the moisture sensor: it goes into the soil and gives a number from 0 (dry) to 1023 (wet).'],
  leer: ['Een sensor op een aansluiting geeft een getal. Het bordje kan dat getal lezen en ermee rekenen.', 'A sensor on a pin gives a number. The board can read that number and calculate with it.'],
  stappen: [
    { text: ['Zet in Steeds een Als … anders. Kies als vraag: sensor aansluiting 0 (vochtsensor) kleiner dan 300.', 'Put an If … else in Forever. As the question pick: sensor pin 0 (moisture sensor) less than 300.'], why: ['Onder 300 is de grond droog. Het getal kiezen we zelf: zo spreek je af wat droog is. De sensor geeft een getal van 0 tot 1023. Hoe natter de grond, hoe beter hij stroom geleidt en hoe hoger het getal.', 'Below 300 the soil is dry. We choose the number ourselves: that is how you agree on what dry means. The sensor gives a number from 0 to 1023. The wetter the soil, the better it conducts current and the higher the number.'] },
    { text: ['Zet bij dan: Toon plaatje Verdrietig. Zet bij anders: Toon plaatje Blij.', 'Under then put: Show picture Sad. Under else put: Show picture Happy.'], why: ['Een droge plant is verdrietig, een natte plant blij. Zo hoef je het getal zelf niet te onthouden. In één oogopslag zie je of je water moet geven.', 'A dry plant is sad, a wet plant is happy. That way you do not have to remember the number yourself. At a glance you see whether you need to water the plant.'] },
    { text: ['Druk op Starten en schuif de vochtsensor van droog naar nat.', 'Press Start and slide the moisture sensor from dry to wet.'], why: ['Op het scherm speel jij de grond. Bij een echte plant gaat het vanzelf. Let op het moment waarop het gezicht omslaat: dat is precies bij jouw grens van 300. Een ander getal geeft een ander moment.', 'On the screen you play the soil. With a real plant it happens by itself. Watch for the moment the face changes: that is exactly at your limit of 300. Another number gives another moment.'] },
  ],
  snap: ['De vochtsensor heeft twee pootjes in de grond. Natte grond geleidt stroom beter dan droge, dus komt er meer spanning terug op de aansluiting. Het bordje maakt daar een getal van, en jouw Als … anders kiest een gezicht.', 'The moisture sensor has two legs in the soil. Wet soil conducts electricity better than dry soil, so more voltage comes back to the pin. The board turns that into a number, and your If … else picks a face.'],
  uitdaging: ['Maak drie standen: verdrietig onder 300, een ruit tussen 300 en 700, blij boven 700. Tip: zet een tweede Als … anders binnen anders.', 'Make three levels: sad below 300, a diamond between 300 and 700, happy above 700. Tip: put a second If … else inside else.'],
  echt: ['In droge grond zie je een verdrietig gezicht. Giet je water bij de plant, dan wordt het blij.', 'In dry soil you see a sad face. Pour water on the plant and it becomes happy.'],
  niveaus: lv(
    ['Een analoge ingang meet een spanning en maakt er een getal van 0 tot 1023 van.', 'An analog input measures a voltage and turns it into a number from 0 to 1023.'],
    ['De aansluiting meet een spanning tussen 0 en ongeveer 3 volt. Een omzetter (ADC) maakt daar een getal van 0 tot 1023 van: 10 bits. Natte grond heeft een lagere weerstand, dus valt er meer spanning over de meetpunten van de sensor.', 'The pin measures a voltage between 0 and about 3 volts. A converter (ADC) turns that into a number from 0 to 1023: 10 bits. Wet soil has a lower resistance, so more voltage reaches the measuring point of the sensor.'],
    ['pin0.read_analog() leest de 10-bits ADC; de sensor vormt met een vaste weerstand een spanningsdeler.', 'pin0.read_analog() reads the 10-bit ADC; the sensor forms a voltage divider with a fixed resistor.'],
    ['Een resistieve bodemvochtsensor is een spanningsdeler: Vuit = Vcc × R2 / (R1 + R2). Door elektrolyse corroderen de pennen als er steeds stroom loopt; zet de sensor daarom via een tweede aansluiting alleen aan tijdens het meten, of kies een capacitieve sensor.', 'A resistive soil sensor is a voltage divider: Vout = Vcc × R2 / (R1 + R2). Electrolysis corrodes the pins when current flows all the time; so power the sensor from a second pin only while measuring, or choose a capacitive sensor.'],
  ),
  oplossing: P({ steeds: [{ k: 'als', c: lessThan('pin0', 300), dan: [{ k: 'plaatje', p: 'verdrietig' }], anders: [{ k: 'plaatje', p: 'blij' }] }] }),
  controle: (fresh) => {
    const r = fresh();
    r.set('pin0', 100); r.advance(300);
    if (!isImage(r.board.leds, 'verdrietig')) return ['In droge grond (100) zie ik geen verdrietig gezicht. Lees je aansluiting 0 en vergelijk je met 300?', 'In dry soil (100) I see no sad face. Do you read pin 0 and compare with 300?'];
    r.set('pin0', 800); r.advance(300);
    return isImage(r.board.leds, 'blij') ? null : ['In natte grond (800) zou het gezicht blij moeten zijn. Staat Blij bij anders?', 'In wet soil (800) the face should be happy. Is Happy under else?'];
  },
  kern: [
    ["Een sensor op een aansluiting geeft een getal.","A sensor on a pin gives a number."],
    ["Het bordje kan dat getal lezen en ermee rekenen.","The board can read that number and calculate with it."],
    ["Natte grond geleidt beter dan droge, en dat zie je aan het getal.","Wet soil conducts better than dry soil, and you see that in the number."],
  ],
});
