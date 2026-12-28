import { codeles } from '../../codeles.ts';
import { LIGHT, P, lv, wait } from './hulp.ts';

export default codeles({
  slug: 'lichtmeter-pico', hoofdstuk: 'meten', kit: LIGHT, invoer: [],
  titel: ['De lichtmeter', 'The light meter'],
  doel: ['Meet hoeveel licht er is en schrijf het elke halve seconde in de shell.', 'Measure how much light there is and write it in the shell every half second.'],
  wat: ['Een lichtsensor (LDR) en een stroomrem van 10k maken samen een spanningsdeler op GP26. GP26 kan meten: hij geeft een getal van 0 tot 1023.', 'A light sensor (LDR) and a 10k brake together make a voltage divider on GP26. GP26 can measure: it gives a number from 0 to 1023.'],
  leer: ['Sommige pootjes meten een spanning in plaats van alleen 0 of 1. Meer licht geeft hier een hoger getal.', 'Some pins measure a voltage instead of just 0 or 1. Here more light gives a higher number.'],
  stappen: [
    { text: ['Op het prikbord: de lichtsensor van 3V3 (pootje 36) naar een lege strip. Van die strip een draadje naar GP26 (pootje 31) en een stroomrem van 10k naar de min-rij (GND).', 'On the board: the light sensor from 3V3 (pin 36) to an empty strip. From that strip a wire to GP26 (pin 31) and a 10k brake to the minus rail (GND).'], why: ['In het donker heeft de lichtsensor een grote weerstand en komt er weinig spanning op GP26. In het licht wordt hij klein en komt er meer. Zo wordt licht een spanning, en die spanning kan de Pico meten. Met alleen de sensor en zonder stroomrem lukt dat niet.', 'In the dark the light sensor has a big resistance and little voltage reaches GP26. In the light it gets small and more arrives. That turns light into a voltage, and the Pico can measure that voltage. With only the sensor and no brake it does not work.'] },
    { text: ['Zet in Steeds: Schrijf getal in de shell met sensor lichtsensor, en Wacht 500 ms.', 'Put in Forever: Write number in the shell with sensor light sensor, and Wait 500 ms.'], why: ['Zonder Wacht schrijft de Pico vijftig regels per seconde. Dat is niet te lezen. Met een halve seconde ertussen kun je elk getal lezen, en zie je toch snel dat er iets verandert.', 'Without Wait the Pico writes fifty lines a second. You cannot read that. With half a second in between you can read every number, and still see quickly that something is changing.'] },
    { text: ['Druk op Starten en schuif de lichtsensor van donker naar licht.', 'Press Start and slide the light sensor from dark to light.'], why: ['Op het scherm speel jij het licht. Met de echte sensor houd je je hand erboven. Schrijf eens op welk getal je krijgt in het donker en welk in het licht. Die twee heb je nodig om straks een grens te kiezen.', 'On the screen you play the light. With the real sensor you hold your hand over it. Write down which number you get in the dark and which in the light. You need those two to choose a limit later.'] },
  ],
  snap: ['GP26 is een analoge ingang. Hij meet de spanning tussen de lichtsensor en de stroomrem, en maakt daar een getal van. Hoe meer licht, hoe kleiner de weerstand van de sensor, hoe hoger het getal.', 'GP26 is an analog input. It measures the voltage between the light sensor and the brake, and turns it into a number. The more light, the smaller the resistance of the sensor, the higher the number.'],
  uitdaging: ['Schrijf DONKER in de shell als het getal onder de 300 komt, en anders LICHT.', 'Write DARK in the shell when the number drops below 300, and LIGHT otherwise.'],
  echt: ['In de shell verschijnt elke halve seconde een getal. Houd je hand boven de sensor: het getal zakt.', 'A number appears in the shell every half second. Hold your hand over the sensor: the number drops.'],
  niveaus: lv(
    ['Een analoge ingang (ADC) maakt van een spanning een getal.', 'An analog input (ADC) turns a voltage into a number.'],
    ['ADC(26).read_u16() geeft een getal van 0 tot 65535. Gedeeld door 64 wordt dat 0 tot 1023, net als op de micro:bit. De lichtsensor en de stroomrem verdelen de 3,3 volt: hoeveel er op GP26 komt hangt af van het licht.', 'ADC(26).read_u16() gives a number from 0 to 65535. Divided by 64 that becomes 0 to 1023, just like on the micro:bit. The light sensor and the brake share the 3.3 volts: how much reaches GP26 depends on the light.'],
    ['Spanningsdeler met een LDR op de 12-bits ADC van de RP2040.', 'Voltage divider with an LDR on the 12-bit ADC of the RP2040.'],
    ['Vuit = 3,3 × 10k / (R_LDR + 10k). De ADC is 12 bits; read_u16() schaalt naar 16 bits. Kies de vaste weerstand rond de LDR-weerstand bij het licht waar je het gevoeligst wilt meten. GP26 tot GP28 zijn de enige analoge pootjes; ADC(4) is de interne temperatuursensor.', 'Vout = 3.3 × 10k / (R_LDR + 10k). The ADC is 12 bits; read_u16() scales to 16 bits. Choose the fixed resistor near the LDR resistance at the light level where you want to be most sensitive. GP26 to GP28 are the only analog pins; ADC(4) is the internal temperature sensor.'],
  ),
  oplossing: P({ steeds: [{ k: 'toongetal', e: { k: 'sensor', s: 'pin0' } }, wait(500)] }),
  controle: (fresh) => {
    const r = fresh();
    r.set('pin0', 700); r.advance(1100);
    const first = r.board.shell.length;
    if (!first) return ['In de shell staat niets. Schrijf je de sensor lichtsensor in de shell?', 'There is nothing in the shell. Do you write the light sensor in the shell?'];
    if (first > 6) return ['De Pico schrijft te veel regels: ' + first + ' in een seconde. Zet Wacht 500 ms in Steeds.', 'The Pico writes too many lines: ' + first + ' in one second. Put Wait 500 ms in Forever.'];
    if (!r.board.shell.includes('700')) return ['Ik zet het licht op 700, maar dat getal staat niet in de shell. Schrijf je de sensor lichtsensor, of een ander getal?', 'I set the light to 700, but that number is not in the shell. Do you write the light sensor, or a different number?'];
    r.set('pin0', 150); r.advance(1100);
    return r.board.shell.includes('150') ? null : ['Als het donker wordt (150), verandert het getal in de shell niet. Meet je steeds opnieuw in Steeds?', 'When it gets dark (150), the number in the shell does not change. Do you measure again and again in Forever?'];
  },
  kern: [
    ["Sommige pootjes meten een spanning in plaats van alleen 0 of 1.","Some pins measure a voltage instead of only 0 or 1."],
    ["Meer licht geeft hier een hoger getal.","Here more light gives a higher number."],
    ["Door het getal steeds te schrijven, zie je de meting veranderen.","By writing the number again and again, you see the measurement change."],
  ],
});
