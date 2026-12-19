/** De kernpunten van de uitleglessen in Zelf apparaten maken (Nederlands, Engels). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const MAAK_KERNPUNTEN: Record<string, Point[]> = {
  'maak-wat-er-op-je-bordje-zit': [
    ['Een bordje is een kleine computer: een processor die je programma uitvoert, met zijn eigen geheugen.', 'A board is a small computer: a processor that runs your program, with its own memory.'],
    ['Sensoren zoals knoppen, de kantelmeter en de microfoon zijn invoer; lampjes en luidspreker zijn uitvoer.', 'Sensors like buttons, the tilt meter and the microphone are input; lights and speaker are output.'],
    ['Met de radio en de pinnen langs de rand praat het bordje met andere bordjes en onderdelen.', 'With the radio and the pins along the edge the board talks to other boards and parts.'],
  ],
  'maak-25-lampjes-met-10-draden': [
    ['In een raster hangt elk lampje tussen een rijdraad en een kolomdraad: 25 lampjes met 10 draden.', 'In a grid each light hangs between a row wire and a column wire: 25 lights with 10 wires.'],
    ['Het bordje zet steeds één rij tegelijk aan, honderden keren per seconde.', 'The board switches on one row at a time, hundreds of times per second.'],
    ['Je oog is te traag om dat knipperen te zien en ziet een stilstaand plaatje.', 'Your eye is too slow to see that blinking and sees a still picture.'],
  ],
  'maak-wat-een-knop-van-binnen-doet': [
    ['Een knop laat twee stukjes metaal raken; de pin leest dan een 0 of een 1.', 'A button makes two pieces of metal touch; the pin then reads a 0 or a 1.'],
    ['Een stroomrem naar de plus houdt een losse pin netjes op 1 zolang je niet drukt.', 'A brake to the plus keeps a loose pin neatly at 1 as long as you are not pressing.'],
    ['Het metaal stuitert bij elke druk; even wachten voorkomt dat één druk als tien telt.', 'The metal bounces with every press; waiting a moment stops one press counting as ten.'],
  ],
  'maak-steeds-opnieuw-kijken': [
    ['Een programma op een bordje draait in een lus die nooit stopt.', 'A program on a board runs in a loop that never stops.'],
    ['Steeds opnieuw kijken is eenvoudig, maar je mist wat korter duurt dan één rondje.', 'Checking again and again is simple, but you miss what lasts shorter than one lap.'],
    ['Bij een onderbreking stopt de chip even, voert het stukje voor de knop uit en gaat dan verder.', 'On an interruption the chip briefly stops, runs the piece for the button and then continues.'],
  ],
  'maak-van-spanning-naar-getal': [
    ['Veel sensoren geven een spanning die meegaat met wat ze meten.', 'Many sensors give a voltage that goes along with what they measure.'],
    ['Een omzetter in de chip maakt van die spanning een getal, bij de micro:bit van 0 tot 1023.', 'A converter in the chip turns that voltage into a number, on the micro:bit from 0 to 1023.'],
    ['Met twee ijkpunten reken je dat getal om naar iets wat je snapt, zoals procent vocht.', 'With two reference points you convert that number into something you understand, like percent moisture.'],
  ],
  'maak-een-lampje-dat-licht-meet': [
    ['Een lampje werkt ook andersom: licht dat erop valt maakt een piepklein stroompje.', 'A light also works backwards: light falling on it makes a tiny current.'],
    ['De micro:bit laadt zijn lampjes even op en meet hoe snel de lading weglekt.', 'The micro:bit briefly charges its lights and measures how fast the charge leaks away.'],
    ['Voor een nauwkeurige meting gebruik je een losse lichtsensor.', 'For an accurate measurement you use a separate light sensor.'],
  ],
  'maak-waarom-een-motor-een-schakelaar-nodig-heeft': [
    ['Een pin levert een paar milliampère; een motor vraagt er honderden.', 'A pin supplies a few milliamps; a motor asks for hundreds.'],
    ['Een transistor laat met een klein signaal een grote stroom uit een eigen batterij door.', 'A transistor lets a large current from its own battery through with a small signal.'],
    ['Een diode over de motor vangt de spanningsklap op; 230 volt sluit je nooit zelf aan.', 'A diode across the motor catches the voltage kick; you never connect 230 volts yourself.'],
  ],
  'maak-een-servo-draait-tot-een-hoek': [
    ['Een servo meet zijn eigen stand en stuurt bij tot hij op de gevraagde hoek staat.', 'A servo measures its own position and corrects until it is at the requested angle.'],
    ['De lengte van een pulsje zegt de hoek: 1 milliseconde is 0 graden, 2 milliseconden 180 graden.', 'The length of a pulse says the angle: 1 millisecond is 0 degrees, 2 milliseconds 180 degrees.'],
    ['Een servo krijgt stroom uit een eigen batterij, zodat het bordje niet herstart.', 'A servo gets power from its own battery, so the board does not restart.'],
  ],
  'maak-afstand-meten-met-geluid': [
    ['De afstandsmeter stuurt een piepje dat te hoog is om te horen en luistert naar de echo.', 'The distance meter sends a beep too high to hear and listens for the echo.'],
    ['Afstand is tijd maal 34 centimeter per milliseconde, gedeeld door twee.', 'Distance is time times 34 centimetres per millisecond, divided by two.'],
    ['Zachte en schuine dingen kaatsen het geluid slecht terug.', 'Soft and slanted things reflect the sound badly.'],
  ],
  'maak-hoe-een-robot-een-lijn-ziet': [
    ['Wit kaatst veel licht terug en zwart bijna niets; dat meten de sensoren onder de robot.', 'White reflects a lot of light and black almost none; the sensors under the robot measure that.'],
    ['Twee sensoren geven vier situaties: rechtdoor, links, rechts of de lijn kwijt.', 'Two sensors give four situations: straight on, left, right or line lost.'],
    ['Door kruisingen te tellen weet een robot waar hij is.', 'By counting crossings a robot knows where it is.'],
  ],
  'maak-stapjes-in-een-meting': [
    ['Elke bit erbij verdubbelt het aantal stapjes: 12 bits zijn 4096 stapjes.', 'Each extra bit doubles the number of steps: 12 bits are 4096 steps.'],
    ['Een sensor die maar een klein stukje van het bereik gebruikt, meet grof.', 'A sensor that uses only a small part of the range measures coarsely.'],
    ['Een vaste stroomrem even groot als de sensor geeft de grootste verandering.', 'A fixed brake as big as the sensor gives the biggest change.'],
  ],
  'maak-een-webpagina-op-je-bordje': [
    ['De router geeft het bordje een adres in huis, waarmee je telefoon het vindt.', 'The router gives the board an address in the house, with which your phone finds it.'],
    ['Het bordje is een kleine webserver: een tik op een knop is een nieuwe vraag.', 'The board is a small web server: a tap on a button is a new request.'],
    ['Zonder cloud blijft alles in huis en werkt het ook zonder internet.', 'Without a cloud everything stays in the house and it also works without internet.'],
  ],
};
