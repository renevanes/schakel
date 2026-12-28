import { codeles } from '../../codeles.ts';
import { KIT_FAN, P, lv, moreThan } from './hulp.ts';

export default codeles({
  slug: 'ventilator', hoofdstuk: 'schakelen', kit: KIT_FAN, invoer: ['temperatuur'],
  titel: ['De slimme ventilator', 'The smart fan'],
  doel: ['Laat een ventilator vanzelf aangaan als het warmer is dan 25 graden.', 'Make a fan switch on by itself when it is warmer than 25 degrees.'],
  wat: ['Een motor heeft meer stroom nodig dan het bordje kan geven. Daarom zit er een schakelmodule tussen: het bordje geeft een klein seintje op aansluiting 1, de module zet de ventilator aan.', 'A motor needs more current than the board can give. That is why a switch module sits in between: the board gives a small signal on pin 1, the module switches the fan on.'],
  leer: ['Een aansluiting kan ook iets aanzetten: aan is ongeveer 3 volt, uit is 0 volt.', 'A pin can also switch something on: on is about 3 volts, off is 0 volts.'],
  stappen: [
    { text: ['Zet in Steeds een Als … anders met de vraag: temperatuur groter dan 25.', 'Put an If … else in Forever with the question: temperature greater than 25.'], why: ['Boven 25 graden vinden de meeste mensen het te warm. Het bordje vraagt dit steeds opnieuw. Wordt het koeler, dan is het antwoord vanzelf weer nee. Jij hoeft daar niets voor te doen.', 'Above 25 degrees most people find it too warm. The board keeps asking this. When it gets cooler, the answer becomes no again by itself. You do not have to do anything.'] },
    { text: ['Zet bij dan: Zet aansluiting 1 (ventilator) aan. Zet bij anders: Zet aansluiting 1 uit.', 'Under then put: Set pin 1 (fan) on. Under else put: Set pin 1 off.'], why: ['Je moet de ventilator ook weer uitzetten, anders blijft hij draaien. Aan blijft aan, tot je programma iets anders zegt. Een aansluiting onthoudt de laatste opdracht die hij kreeg.', 'You also have to switch the fan off again, or it keeps running. On stays on, until your program says something else. A pin remembers the last instruction it was given.'] },
    { text: ['Druk op Starten en schuif de temperatuur boven en onder 25.', 'Press Start and slide the temperature above and below 25.'], why: ['Kijk naar de ventilator naast het bordje. Blijf je precies rond 25, dan gaat hij steeds aan en uit. Een echte thermostaat gebruikt daarom twee grenzen.', 'Watch the fan next to the board. If you stay right around 25, it keeps going on and off. That is why a real thermostat uses two limits.'] },
  ],
  snap: ['Het bordje meet, beslist en schakelt. Dat is de kern van elk slim apparaat. De aansluiting geeft maar een klein beetje stroom; de schakelmodule zet een grotere stroom voor de ventilator open en dicht, net als een stroomdeurtje (transistor).', 'The board measures, decides and switches. That is the core of every smart device. The pin only gives a little current; the switch module works like a valve that opens and closes a bigger current for the fan, just like a valve (transistor).'],
  uitdaging: ['Zet de ventilator pas aan boven 26 en weer uit onder 24. Waarom is dat beter dan één grens?', 'Switch the fan on only above 26 and off again below 24. Why is that better than one limit?'],
  echt: ['Warm het bordje op met je hand: na een tijdje gaat de ventilator aan.', 'Warm the board with your hand: after a while the fan switches on.'],
  niveaus: lv(
    ['Een digitale uitgang is 0 of 1. Een schakelmodule (transistor of relais) schakelt de grotere stroom.', 'A digital output is 0 or 1. A switch module (transistor or relay) switches the bigger current.'],
    ['Een aansluiting van de micro:bit kan maar een paar milliampère geven. Een motortje vraagt honderden milliampère. Een transistor of relais laat het kleine signaal de grote stroom schakelen, uit een eigen batterij.', 'A micro:bit pin can only give a few milliamps. A little motor asks for hundreds of milliamps. A transistor or relay lets the small signal switch the big current, from its own battery.'],
    ['write_digital stuurt een MOSFET of relaisdriver; vergeet de terugloopdiode bij een motor niet.', 'write_digital drives a MOSFET or relay driver; do not forget the flyback diode with a motor.'],
    ['Gebruik een logic-level MOSFET (bijvoorbeeld AO3400) of een relaismodule met transistor en diode. Een motor is een spoel: bij uitschakelen geeft hij een spanningspiek, die de terugloopdiode opvangt. Met twee grenzen (hysterese) voorkom je dat het relais gaat klapperen.', 'Use a logic-level MOSFET (for example AO3400) or a relay module with transistor and diode. A motor is a coil: when switched off it gives a voltage spike, which the flyback diode catches. With two limits (hysteresis) you prevent the relay from chattering.'],
  ),
  oplossing: P({ steeds: [{ k: 'als', c: moreThan('temperatuur', 25), dan: [{ k: 'pin', p: 1, aan: true }], anders: [{ k: 'pin', p: 1, aan: false }] }] }),
  controle: (fresh) => {
    const r = fresh();
    r.set('temperatuur', 30); r.advance(300);
    if (!r.board.out[1]) return ['Bij 30 graden staat de ventilator nog uit. Zet aansluiting 1 aan als de temperatuur groter is dan 25.', 'At 30 degrees the fan is still off. Switch pin 1 on when the temperature is greater than 25.'];
    r.set('temperatuur', 20); r.advance(300);
    return r.board.out[1] ? ['Bij 20 graden blijft de ventilator draaien. Zet aansluiting 1 uit bij anders.', 'At 20 degrees the fan keeps running. Switch pin 1 off under else.'] : null;
  },
  kern: [
    ["Een aansluiting kan ook iets aanzetten: aan is ongeveer 3 volt, uit is 0 volt.","A pin can also switch something on: on is about 3 volts, off is 0 volts."],
    ["Met een grens laat je het programma beslissen wanneer de ventilator draait.","With a limit you let the program decide when the fan runs."],
    ["Meten en schakelen samen maken een apparaat dat zichzelf regelt.","Measuring and switching together make a device that controls itself."],
  ],
});
