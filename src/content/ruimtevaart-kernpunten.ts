/** De kernpunten van de lessen in het pad Ruimtevaart (Nederlands, Engels). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const RUIMTE_KERNPUNTEN: Record<string, Point[]> = {
  'verhaal-ruimtevaart-omhoog': [
    ['De lucht wordt dunner naarmate je hoger komt; op 100 kilometer spreken we af dat de ruimte begint.', 'The air gets thinner the higher you go; at 100 kilometres we agree that space begins.'],
    ['Boven blijven gaat om snelheid opzij: bijna 8 kilometer per seconde.', 'Staying up is about sideways speed: almost 8 kilometres per second.'],
    ['In de ruimte is geen lucht, dus geen adem, geen geluid en heel grote verschillen in warmte.', 'In space there is no air, so no breath, no sound and very big differences in warmth.'],
  ],
  'verhaal-ruimtevaart-race': [
    ['Spoetnik was in 1957 de eerste satelliet en deed niets anders dan piepen op de radio.', 'Sputnik was the first satellite in 1957 and did nothing but beep on the radio.'],
    ['In 1961 ging de eerste mens om de aarde en in 1969 liepen mensen op de Maan.', 'In 1961 the first person went around the Earth and in 1969 people walked on the Moon.'],
    ['Sinds 2000 wonen er altijd mensen in het ruimtestation, waar landen samenwerken.', 'Since 2000 people have always lived in the space station, where countries work together.'],
  ],
  'verhaal-ruimtevaart-nut': [
    ['Weersatellieten zien een storm dagen van tevoren aankomen.', 'Weather satellites see a storm coming days in advance.'],
    ['Je telefoon bepaalt je plek uit hoe lang signalen van satellieten onderweg zijn.', 'Your phone finds your place from how long signals from satellites are on their way.'],
    ['Satellieten houden ijs, bossen, zee en overstromingen in de gaten.', 'Satellites keep an eye on ice, forests, the sea and floods.'],
  ],
  'ruimte-hoe-een-raket-omhoog-komt': [
    ['Een raket gaat vooruit door heet gas hard naar achteren te gooien, zoals een ballon die je loslaat.', 'A rocket moves forward by throwing hot gas backwards fast, like a balloon you let go.'],
    ['Hij duwt niet tegen de lucht en neemt zijn eigen zuurstof mee, dus hij werkt ook in de ruimte.', 'It does not push against the air and takes its own oxygen, so it also works in space.'],
    ['Eerst gaat hij recht omhoog uit de dikke lucht, daarna kantelt hij om snelheid opzij te maken.', 'First it goes straight up out of the thick air, then it tilts to build sideways speed.'],
  ],
  'ruimte-waarom-een-raket-in-stukken-gaat': [
    ['Extra brandstof maakt een raket zwaarder, dus elke extra snelheid kost steeds meer brandstof.', 'Extra fuel makes a rocket heavier, so every extra bit of speed costs more and more fuel.'],
    ['Een raket bestaat uit trappen: een lege trap valt af, zodat de rest geen dood gewicht meesleept.', 'A rocket is made of stages: an empty stage drops off, so the rest carries no dead weight.'],
    ['Maar een paar procent van de raket komt in een baan; sommige eerste trappen landen en vliegen opnieuw.', 'Only a few percent of the rocket reaches orbit; some first stages land and fly again.'],
  ],
  'ruimte-vallen-en-toch-missen': [
    ['Een satelliet valt de hele tijd, maar gaat zo hard opzij dat hij de aarde steeds mist.', 'A satellite falls all the time, but goes sideways so fast that it keeps missing the Earth.'],
    ['Te langzaam valt terug, precies goed blijft rond en boven ongeveer 11 kilometer per seconde ontsnap je.', 'Too slow falls back, just right stays round and above about 11 kilometres per second you escape.'],
    ['Hoe hoger de baan, hoe langer een rondje duurt; een lage baan zakt langzaam door de dunne lucht.', 'The higher the orbit, the longer a lap takes; a low orbit slowly sinks through the thin air.'],
  ],
  'ruimte-wat-satellieten-doen': [
    ['Elke taak heeft een eigen hoogte: camera’s laag, navigatie in het midden, tv hoog boven één plek.', 'Each task has its own height: cameras low, navigation in the middle, TV high above one spot.'],
    ['Een satelliet maakt stroom met zonnepanelen en gebruikt een accu in de schaduw van de aarde.', 'A satellite makes power with solar panels and uses a battery in the Earth’s shadow.'],
    ['Hij draait zich met wielen binnenin of kleine straaltjes gas, en moet rommel in de ruimte ontwijken.', 'It turns with wheels inside or tiny jets of gas, and has to dodge junk in space.'],
  ],
  'ruimte-hoe-je-telefoon-weet-waar-je-bent': [
    ['Uit de tijd dat een signaal onderweg is volgt de afstand: 300 kilometer per milliseconde.', 'The time a signal is on its way gives the distance: 300 kilometres per millisecond.'],
    ['Met drie afstanden vind je je plek; een vierde satelliet maakt de klok van je telefoon goed.', 'With three distances you find your place; a fourth satellite corrects your phone’s clock.'],
    ['De klokken boven lopen iets anders en dat wordt verbeterd; tussen hoge gebouwen kaatst het signaal.', 'The clocks up there run slightly differently and that is corrected; between tall buildings the signal bounces.'],
  ],
  'ruimte-leven-in-het-ruimtestation': [
    ['In het ruimtestation zweeft alles omdat alles samen even snel om de aarde valt.', 'In the space station everything floats because everything falls around the Earth equally fast.'],
    ['Water en zuurstof worden steeds opnieuw gemaakt, want alles naar boven brengen is duur.', 'Water and oxygen are made again and again, because bringing everything up is expensive.'],
    ['Astronauten sporten elke dag twee uur tegen zwakke spieren en botten, en zien zestien keer per dag de zon opkomen.', 'Astronauts exercise two hours a day against weak muscles and bones, and see sixteen sunrises a day.'],
  ],
  'ruimte-praten-met-een-ruimtesonde': [
    ['Een radiobericht naar de Maan duurt ruim een seconde, naar Mars 3 tot 22 minuten.', 'A radio message to the Moon takes over a second, to Mars 3 to 22 minutes.'],
    ['Grote schotels op drie plekken op aarde zorgen dat er altijd één naar de sonde kijkt.', 'Big dishes in three places on Earth make sure one is always looking at the probe.'],
    ['Signalen van ver zijn heel zwak; met laserlicht kun je veel meer gegevens tegelijk sturen.', 'Signals from far away are very weak; with laser light you can send much more data at once.'],
  ],
  'ruimte-landen-op-mars': [
    ['Een landing duurt meestal korter dan een bericht naar de aarde, dus de sonde moet alles zelf doen.', 'A landing usually takes less time than a message to Earth, so the probe must do everything itself.'],
    ['Eerst remt een hitteschild op de lucht, dan een parachute en daarna remraketten.', 'First a heat shield brakes on the air, then a parachute and after that braking rockets.'],
    ['Een zware rover zakt aan kabels uit een zwevend platform, dat daarna wegvliegt.', 'A heavy rover is lowered on cables from a hovering platform, which then flies away.'],
  ],
};
