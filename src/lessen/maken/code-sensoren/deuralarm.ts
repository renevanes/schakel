import { codeles } from '../../codeles.ts';
import { KIT_DOOR, P, lv, moreThan } from './hulp.ts';
import { isImage, litCount } from '../../../code-core.ts';

export default codeles({
  slug: 'deuralarm', hoofdstuk: 'alarm', kit: KIT_DOOR, invoer: [],
  titel: ['Het deuralarm', 'The door alarm'],
  doel: ['Laat een zoemer piepen en een kruis zien als de deur opengaat.', 'Make a buzzer beep and show a cross when the door opens.'],
  wat: ['Een deurcontact is een schakelaar met een magneet. Zit de magneet ernaast (deur dicht), dan is het contact dicht; gaat de deur open, dan gaat het contact open. Op het scherm druk je op het deurcontact om de deur te openen.', 'A door contact is a switch with a magnet. When the magnet is next to it (door closed), the contact is closed; when the door opens, the contact opens. On the screen you press the door contact to open the door.'],
  leer: ['Een schakelaar op een aansluiting geeft maar twee getallen: 0 of 1023.', 'A switch on a pin gives only two numbers: 0 or 1023.'],
  stappen: [
    { text: ['Zet in Steeds een Als … anders met de vraag: aansluiting 0 (deurcontact) groter dan 500.', 'Put an If … else in Forever with the question: pin 0 (door contact) greater than 500.'], why: ['Open is 1023, dicht is 0. Alles boven het midden telt als open. Een deurcontact bestaat uit twee delen, vaak met een magneet. Gaat de deur open, dan komen ze los van elkaar.', 'Open is 1023, closed is 0. Everything above the middle counts as open. A door contact has two parts, often with a magnet. When the door opens, they come apart and the number jumps up.'] },
    { text: ['Zet bij dan: Zet aansluiting 1 (zoemer) aan en Toon plaatje Nee.', 'Under then put: Set pin 1 (buzzer) on and Show picture No.'], why: ['Alarm! Het bordje kijkt vele keren per seconde, dus de zoemer gaat vrijwel direct aan zodra de deur opengaat. Het plaatje op het bordje laat zien waarom hij lawaai maakt.', 'Alarm! The board looks many times a second, so the buzzer comes on almost at once when the door opens. The picture on the board shows why it is making noise.'] },
    { text: ['Zet bij anders: Zet aansluiting 1 uit en Wis scherm.', 'Under else put: Set pin 1 off and Clear screen.'], why: ['Deur dicht: alles stil. Je alarm stopt dus zodra de deur weer dicht is. Een echt inbraakalarm blijft juist loeien tot iemand een code intoetst. Dat kun je later zelf toevoegen.', 'Door closed: all quiet. So your alarm stops as soon as the door is closed again. A real burglar alarm keeps wailing until someone enters a code. You can add that yourself later.'] },
  ],
  snap: ['Een alarm doet niets anders dan steeds kijken of het contact nog dicht is. Zodra het opengaat, schakelt het bordje de zoemer. Veel alarmen werken zo: een kring die dicht hoort te zijn, en alarm als hij opengaat. Dan gaat het alarm ook af als iemand een draad doorknipt.', 'An alarm does nothing but keep checking whether the contact is still closed. As soon as it opens, the board switches on the buzzer. Many alarms work this way: a circuit that should be closed, and an alarm when it opens. Then the alarm also goes off when someone cuts a wire.'],
  uitdaging: ['Laat het alarm doorgaan tot je op A drukt, ook als de deur weer dicht is. Tip: onthoud in een variabele dat het alarm is afgegaan.', 'Keep the alarm going until you press A, even when the door is closed again. Tip: remember in a variable that the alarm went off.'],
  echt: ['Haal de magneet weg van het deurcontact: de zoemer piept. Leg hem terug: het is stil.', 'Move the magnet away from the door contact: the buzzer beeps. Put it back: it is quiet.'],
  niveaus: lv(
    ['Een digitale ingang met pull-up; een normaal gesloten kring is veiliger.', 'A digital input with pull-up; a normally closed circuit is safer.'],
    ['Een open aansluiting geeft een willekeurig getal, daarom hoort er een weerstand bij die hem naar een vaste stand trekt (pull-up of pull-down). Een kring die normaal dicht is, merkt ook een doorgeknipte draad.', 'An open pin gives a random number, so it needs a resistor that pulls it to a fixed level (pull-up or pull-down). A circuit that is normally closed also notices a cut wire.'],
    ['Reedcontact NC met interne pull-up (set_pull); fail-safe ontwerp.', 'Reed contact NC with internal pull-up (set_pull); fail-safe design.'],
    ['Met pin0.set_pull(pin0.PULL_UP) en read_digital() heb je geen externe weerstand nodig. Kies een NC-contact: een kabelbreuk geeft dan dezelfde toestand als een open deur (fail-safe). Een actieve zoemer werkt op een digitale uitgang; een passieve heeft een toon nodig (music.pitch).', 'With pin0.set_pull(pin0.PULL_UP) and read_digital() you need no external resistor. Choose an NC contact: a broken cable then gives the same state as an open door (fail-safe). An active buzzer works on a digital output; a passive one needs a tone (music.pitch).'],
  ),
  oplossing: P({ steeds: [{ k: 'als', c: moreThan('pin0', 500), dan: [{ k: 'pin', p: 1, aan: true }, { k: 'plaatje', p: 'nee' }], anders: [{ k: 'pin', p: 1, aan: false }, { k: 'wis' }] }] }),
  controle: (fresh) => {
    const r = fresh();
    r.set('pin0', 0); r.advance(300);
    if (r.board.out[1]) return ['De deur is dicht, maar de zoemer gaat al. Zet aansluiting 1 uit bij anders.', 'The door is closed, but the buzzer is already on. Switch pin 1 off under else.'];
    r.set('pin0', 1023); r.advance(300);
    if (!r.board.out[1]) return ['De deur gaat open, maar de zoemer blijft stil. Zet aansluiting 1 aan als aansluiting 0 groter is dan 500.', 'The door opens, but the buzzer stays quiet. Switch pin 1 on when pin 0 is greater than 500.'];
    if (!isImage(r.board.leds, 'nee')) return ['De zoemer gaat. Laat er ook een kruis (Nee) bij zien.', 'The buzzer sounds. Also show a cross (No).'];
    r.set('pin0', 0); r.advance(300);
    return !r.board.out[1] && litCount(r.board.leds) === 0 ? null : ['Als de deur weer dicht is, moet het stil en donker worden.', 'When the door is closed again, it should become quiet and dark.'];
  },
  kern: [
    ["Een schakelaar op een meetaansluiting geeft maar twee getallen: 0 of 1023.","A switch on a measuring pin gives only two numbers: 0 or 1023."],
    ["Gaat de deur open, dan verandert het getal en kan het programma alarm slaan.","When the door opens, the number changes and the program can raise the alarm."],
    ["Een zoemer en een plaatje laten zien dat er iets gebeurt.","A buzzer and a picture show that something is happening."],
  ],
});
