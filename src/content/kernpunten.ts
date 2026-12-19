/**
 * De kernpunten van elke les: wat je na de les weet, in drie korte zinnen (Nederlands, Engels).
 * Ze staan op het Klaar-scherm onder Dit weet je nu (src/klaar.ts). Schrijf over de inhoud, niet over de les zelf.
 * tests/klaar.test.ts keurt een les zonder drie kernpunten af.
 */
import { BEV_KERNPUNTEN } from './beveiliging/kernpunten';
import { WEB_KERNPUNTEN } from './web-kernpunten';
import { KIEZEN_KERNPUNTEN } from './kiezen-kernpunten';
import { STORING_KERNPUNTEN } from './storing-kernpunten';
import { ANALOOG_KERNPUNTEN } from './analoog-kernpunten';
import { FPGA_KERNPUNTEN } from './fpga-kernpunten';
import { OS_KERNPUNTEN } from './os-kernpunten';
import { AI_PRAKTIJK_KERNPUNTEN } from './ai-praktijk-kernpunten';
import { AI_DENKEN_KERNPUNTEN } from './ai-denken-kernpunten';
import { LICHAAM_KERNPUNTEN } from './apparaten/lichaam-kernpunten';
import { RUIMTE_KERNPUNTEN } from './ruimtevaart-kernpunten';
import { RUIMTE_LESSEN } from '../lessen/ruimtevaart';
import { kernVan } from '../lessen/les';
import { MAAK_KERNPUNTEN } from './maken-uitleg-kernpunten';
import { MAAK_BINNEN_KERNPUNTEN } from './maken-binnen-kernpunten';

export type Point = [nl: string, en: string];

export const KERNPUNTEN: Record<string, Point[]> = {
  ...BEV_KERNPUNTEN,
  ...WEB_KERNPUNTEN,
  ...KIEZEN_KERNPUNTEN,
  ...STORING_KERNPUNTEN,
  ...LICHAAM_KERNPUNTEN,
  ...RUIMTE_KERNPUNTEN,
  ...kernVan(RUIMTE_LESSEN),
  ...MAAK_KERNPUNTEN,
  ...MAAK_BINNEN_KERNPUNTEN,
  ...ANALOOG_KERNPUNTEN,
  ...FPGA_KERNPUNTEN,
  ...OS_KERNPUNTEN,
  ...AI_PRAKTIJK_KERNPUNTEN,
  ...AI_DENKEN_KERNPUNTEN,
  'verhaal-apparaten-wat-een-signaal-is': [
    ["Een signaal is iets dat verandert en zo een boodschap draagt: luchtdruk, spanning of licht.", "A signal is something that changes and so carries a message: air pressure, voltage or light."],
    ["Een microfoon, luidspreker, camera en scherm zetten het ene signaal om in het andere.", "A microphone, loudspeaker, camera and screen convert one signal into another."],
    ["Een apparaat is een keten van omzetten, versturen en terug omzetten.", "A device is a chain of converting, sending and converting back."],
  ],
  'verhaal-apparaten-golven-om-je-heen': [
    ["Een golf vervoert een beweging, geen stof: de lucht schuift alleen een beetje heen en weer.", "A wave carries a movement, not matter: the air only shifts back and forth a little."],
    ["Geluid heeft lucht nodig; radio en licht zijn elektromagnetische golven die door de lege ruimte gaan.", "Sound needs air; radio and light are electromagnetic waves that travel through empty space."],
    ["De frequentie is hoe vaak een golf per seconde trilt; de golflengte is de afstand tussen twee toppen.", "The frequency is how often a wave vibrates per second; the wavelength is the distance between two peaks."],
  ],
  'verhaal-apparaten-van-golf-naar-getallen': [
    ["Analoog verandert vloeiend, digitaal is een rij metingen als getallen.", "Analogue changes smoothly, digital is a row of measurements as numbers."],
    ["Getallen kun je zonder verlies kopiëren, versturen en bewerken.", "Numbers can be copied, sent and edited without loss."],
    ["Meet je meer dan twee keer zo vaak als de hoogste toon, dan komt de golf precies terug.", "If you measure more than twice as often as the highest tone, the wave comes back exactly."],
  ],
  'vak-spanning-aan-het-eind': [
    ['De weerstand van de heen- en terugdraad telt mee.', 'Resistance in both the outbound and return wires matters.'],
    ['Bij meer stroom valt er meer spanning over dezelfde kabel.', 'With more current, more voltage drops across the same cable.'],
    ['Meet spanning bij het apparaat terwijl het werkt.', 'Measure voltage at the device while it operates.'],
  ],
  'vak-lading-als-buffer': [
    ['Een condensator kan bij een kort dipje stroom leveren uit opgeslagen lading.', 'A capacitor can supply current from stored charge during a brief dip.'],
    ['Een grotere condensator zakt minder snel in spanning bij dezelfde stroom.', 'A larger capacitor drops in voltage more slowly at the same current.'],
    ['Na een te lange onderbreking is ook een buffer te ver leeg.', 'After too long an interruption even a buffer is too depleted.'],
  ],
  'vak-het-lampje-dimmen': [
    ['Bij pulsen verandert de tijd dat het lampje aan is.', 'With pulses, the time the light stays on changes.'],
    ['De gemiddelde stroom daalt, maar de stroom tijdens aan blijft gelijk.', 'Average current falls, but the current when on stays the same.'],
    ['Een camera kan de losse flitsen zichtbaar maken als strepen.', 'A camera can reveal individual flashes as bands.'],
  ],
  'app-wat-geluid-is': [
    ["Alles wat geluid maakt, trilt en duwt de lucht ernaast aan.", "Everything that makes sound vibrates and pushes the air next to it."],
    ["Geluid gaat in lucht zo’n 343 meter per seconde: drie seconden per kilometer.", "Sound travels about 343 metres per second in air: three seconds per kilometre."],
    ["Harde wanden kaatsen geluid terug, zachte stoffen slikken het op.", "Hard walls bounce sound back, soft materials swallow it."],
  ],
  'app-hoog-en-laag': [
    ["De frequentie bepaalt de toonhoogte; twee keer zo hoog is een octaaf.", "The frequency decides the pitch; twice as high is an octave."],
    ["De amplitude bepaalt hoe hard je iets hoort.", "The amplitude decides how loud you hear something."],
    ["Elke 10 decibel erbij is tien keer zoveel geluidsenergie.", "Every 10 decibels more is ten times as much sound energy."],
  ],
  'app-je-oor': [
    ["Het trommelvlies trilt mee en drie botjes maken de trilling sterker.", "The eardrum vibrates along and three little bones make the vibration stronger."],
    ["In het slakkenhuis hoort elke plek bij een eigen toonhoogte.", "In the cochlea every place belongs to its own pitch."],
    ["Kapotte haarcellen groeien niet terug, dus hoe harder, hoe korter je veilig luistert.", "Broken hair cells do not grow back, so the louder it is, the shorter you can safely listen."],
  ],
  'app-luidspreker-en-microfoon': [
    ["Stroom door een spoel maakt een magneet die van richting wisselt met de stroom.", "Current through a coil makes a magnet that changes direction with the current."],
    ["In een luidspreker duwt en trekt het spoeltje de trechter, zodat de lucht de stroom volgt.", "In a loudspeaker the coil pushes and pulls the cone, so the air follows the current."],
    ["Een microfoon werkt andersom: beweging in een magnetisch veld wordt spanning.", "A microphone works the other way round: movement in a magnetic field becomes voltage."],
  ],
  'app-een-toon-maken': [
    ["Een oscillator zet een uitgang steeds aan en uit; vanaf zo’n 20 keer per seconde hoor je een toon.", "An oscillator keeps switching an output on and off; from about 20 times per second you hear a tone."],
    ["Een groter emmertje of een zwaardere stroomrem maakt de toon lager.", "A bigger bucket or a heavier brake makes the tone lower."],
    ["Een blokgolf klinkt scherp door zijn vele boventonen.", "A square wave sounds sharp because of its many overtones."],
  ],
  'app-klankkleur': [
    ["Bijna elk geluid is een grondtoon met boventonen op 2, 3 en 4 keer de frequentie.", "Almost every sound is a fundamental with overtones at 2, 3 and 4 times the frequency."],
    ["Welke boventonen er zijn en hoe sterk, bepaalt de klankkleur.", "Which overtones there are and how strong decides the tone colour."],
    ["Een spectrum laat zien welke tonen in een geluid zitten.", "A spectrum shows which tones are in a sound."],
  ],
  'app-versterker': [
    ["Een versterker laat stroom uit de voeding door in het patroon van het kleine signaal.", "An amplifier lets current from the supply through in the pattern of the small signal."],
    ["Verder dan de voeding kan niet: dan worden de toppen afgeplat en kraakt het.", "Beyond the supply is impossible: then the peaks get flattened and it crackles."],
    ["Een schakelende versterker gaat snel aan en uit en verliest bijna geen warmte.", "A switching amplifier goes on and off fast and loses almost no heat."],
  ],
  'app-meten-op-vaste-tijden': [
    ["Een computer bewaart een golf als een rij metingen op vaste tijden.", "A computer stores a wave as a row of measurements at fixed times."],
    ["Je moet meer dan twee keer per trilling meten, anders gaat de toon verloren.", "You have to measure more than twice per vibration, or the tone gets lost."],
    ["Een cd meet 44 100 keer per seconde en bewaart zo tonen tot ruim 20 000 hertz.", "A CD measures 44,100 times per second and so stores tones up to just over 20,000 hertz."],
  ],
  'app-bits-per-meting': [
    ["Elke meting wordt afgerond op een vast aantal stapjes; elk bit verdubbelt dat aantal.", "Each measurement is rounded to a fixed number of steps; each bit doubles that number."],
    ["De afrondfout hoor je als zacht gesis, en die wordt kleiner met meer bits.", "You hear the rounding error as a soft hiss, and it gets smaller with more bits."],
    ["Getallen kun je eindeloos kopiëren zonder dat het slechter klinkt.", "Numbers can be copied endlessly without sounding worse."],
  ],
  'app-getallen-terug-naar-geluid': [
    ["Een DAC maakt van elk getal een spanning; elke schakelaar telt een eigen deel mee.", "A DAC turns each number into a voltage; each switch adds its own part."],
    ["Uit de DAC komt eerst een trapje, dat een filter gladstrijkt tot een golf.", "What comes out of the DAC is first a staircase, which a filter smooths into a wave."],
    ["Snel aan en uit schakelen (PWM) geeft gemiddeld ook de goede spanning.", "Switching on and off fast (PWM) also gives the right voltage on average."],
  ],
  'app-weglaten-wat-je-niet-hoort': [
    ["Een MP3 laat weg wat je oor toch niet hoort.", "An MP3 leaves out what your ear cannot hear anyway."],
    ["Een harde toon verbergt zachte tonen vlak ernaast: dat heet maskeren.", "A loud tone hides soft tones right next to it: that is called masking."],
    ["Compressie met verlies maakt een liedje tien keer kleiner, maar wat weg is komt niet terug.", "Lossy compression makes a song ten times smaller, but what is gone does not come back."],
  ],
  'app-muziek-streamen': [
    ["Bij streamen komt een liedje in kleine pakketjes binnen en wordt het daarna vergeten.", "When streaming, a song arrives in small packets and is forgotten afterwards."],
    ["Een voorraadje vooruit, de buffer, houdt de muziek gaande als het internet hapert.", "A little stock ahead, the buffer, keeps the music going when the internet stutters."],
    ["Bij een trage verbinding kiest de app een kleinere versie in plaats van stilte.", "With a slow connection the app picks a smaller version instead of silence."],
  ],
  'app-golven-zonder-lucht': [
    ["Radiogolven hebben geen lucht nodig: ze duwen zichzelf vooruit, ook door de lege ruimte.", "Radio waves need no air: they push themselves along, even through empty space."],
    ["Radio, warmte, licht en röntgen zijn dezelfde soort golf, alleen anders snel trillend.", "Radio, heat, light and X-rays are the same kind of wave, only vibrating at different speeds."],
    ["Hoe hoger de frequentie, hoe korter de golf.", "The higher the frequency, the shorter the wave."],
  ],
  'app-zender-en-draaggolf': [
    ["Een antenne werkt het best als hij een halve golf lang is.", "An antenna works best when it is half a wave long."],
    ["Het geluid lift mee op een snelle draaggolf; dat heet moduleren.", "The sound rides on a fast carrier wave; that is called modulating."],
    ["Elke zender krijgt een eigen frequentie, zodat je radio er één kan kiezen.", "Each station gets its own frequency, so your radio can choose one."],
  ],
  'app-am-en-fm': [
    ["Bij AM volgt de grootte van de draaggolf het geluid.", "With AM the size of the carrier follows the sound."],
    ["Bij FM volgt het tempo van de draaggolf het geluid.", "With FM the pace of the carrier follows the sound."],
    ["Storing maakt vooral de grootte rommelig, daarom kraakt AM meer dan FM.", "Interference mostly makes the size messy, which is why AM crackles more than FM."],
  ],
  'app-afstemmen': [
    ["Een spoel en een condensator samen trillen het liefst op één frequentie.", "A coil and a capacitor together prefer to vibrate at one frequency."],
    ["Alleen de zender op die frequentie bouwt zich op; de rest doet bijna niets.", "Only the station at that frequency builds up; the rest does almost nothing."],
    ["Een grotere condensator geeft een lagere frequentie.", "A bigger capacitor gives a lower frequency."],
  ],
  'app-de-ontvanger': [
    ["Een ontvanger stemt af, versterkt, haalt het geluid eraf en versterkt het opnieuw.", "A receiver tunes, amplifies, takes the sound off and amplifies it again."],
    ["Bij AM halen een diode en een emmertje het geluid van de draaggolf.", "With AM a diode and a bucket take the sound off the carrier."],
    ["Ruis komt van bliksems, de zon, apparaten en de radio zelf.", "Noise comes from lightning, the sun, appliances and the radio itself."],
  ],
  'app-digitale-radio': [
    ["Digitale radio zendt ingepakt geluid als bits op een draaggolf.", "Digital radio broadcasts packed sound as bits on a carrier."],
    ["Hij blijft helder tot de ruis te groot wordt, en valt dan in één keer weg.", "It stays clear until the noise gets too big, and then drops out all at once."],
    ["In één band passen zo’n vijftien zenders, omdat ze de bits delen.", "About fifteen stations fit in one band, because they share the bits."],
  ],
  'app-wifi-bluetooth-en-5g': [
    ["Wifi, bluetooth, 5G en plaatsbepaling zijn allemaal radio met bits.", "Wifi, Bluetooth, 5G and positioning are all radio with bits."],
    ["Lage frequenties gaan ver en door muren.", "Low frequencies travel far and through walls."],
    ["Hoge frequenties en brede banden dragen meer bits, maar komen minder ver.", "High frequencies and wide bands carry more bits, but get less far."],
  ],
  'app-hoe-je-oog-ziet': [
    ["Een lens maakt een beeld op je netvlies, vol staafjes en kegeltjes.", "A lens makes a picture on your retina, full of rods and cones."],
    ["Staafjes werken in het donker maar zien geen kleur; kegeltjes zien kleur en scherpe details.", "Rods work in the dark but see no colour; cones see colour and sharp detail."],
    ["Er zijn drie soorten kegeltjes, daarom maakt een scherm elke kleur uit rood, groen en blauw.", "There are three kinds of cones, which is why a screen makes every colour from red, green and blue."],
  ],
  'app-pixels-en-scherpte': [
    ["Een digitaal beeld is een rooster van pixels, elk een paar getallen.", "A digital picture is a grid of pixels, each a few numbers."],
    ["Hoeveel pixels nodig zijn, hangt af van de grootte en je afstand.", "How many pixels are needed depends on the size and your distance."],
    ["Vergroten maakt een beeld niet scherper: wat niet gemeten is, komt niet terug.", "Enlarging does not make a picture sharper: what was not measured does not come back."],
  ],
  'app-kleur-uit-rgb': [
    ["Elk pixel heeft een rood, een groen en een blauw lampje.", "Each pixel has a red, a green and a blue light."],
    ["Licht tel je op: rood en groen geeft geel, alle drie geeft wit.", "You add light: red and green give yellow, all three give white."],
    ["Een printer haalt met inkt kleuren weg uit wit papier.", "A printer takes colours away from white paper with ink."],
  ],
  'app-beweging-uit-beeldjes': [
    ["Film en video zijn stilstaande beeldjes snel na elkaar.", "Film and video are still pictures quickly one after another."],
    ["Vanaf zo’n twaalf per seconde zie je beweging, vanaf 24 is het vloeiend.", "From about twelve per second you see movement, from 24 it is smooth."],
    ["Flikkeren zie je tot hogere snelheden dan beweging.", "You see flicker up to higher rates than movement."],
  ],
  'app-een-camera-van-binnen': [
    ["Een lens maakt een beeld op een sensor vol lichtgevoelige puntjes.", "A lens makes a picture on a sensor full of light-sensitive dots."],
    ["Elk puntje meet één kleur door een filtertje; de rest rekent de camera bij.", "Each dot measures one colour through a filter; the camera works out the rest."],
    ["Sluitertijd en opening bepalen hoeveel licht er valt, en wat vaag wordt.", "Shutter time and opening decide how much light falls, and what gets blurry."],
  ],
  'app-beeld-kleiner-maken': [
    ["Een foto wordt kleiner door weg te laten wat je oog toch niet ziet.", "A photo gets smaller by leaving out what your eye does not see anyway."],
    ["Kleur wordt minder fijn bewaard dan helderheid.", "Colour is stored less finely than brightness."],
    ["Een video stuurt af en toe een heel beeld en daartussen alleen wat verandert.", "A video sends a whole picture now and then and in between only what changes."],
  ],
  'app-lijn-voor-lijn': [
    ["Een tv tekent het beeld lijn voor lijn, sneller dan je oog kan volgen.", "A TV draws the picture line by line, faster than your eye can follow."],
    ["Oude tv's tekenden eerst de oneven en dan de even lijnen, tegen het flikkeren.", "Old TVs drew the odd lines first and then the even ones, against flicker."],
    ["Een plat scherm zet steeds één rij aan en stuurt alle kolommen tegelijk.", "A flat screen switches on one row at a time and drives all columns at once."],
  ],
  'app-het-beeldsignaal': [
    ["Een beeldsignaal is de helderheid van lijn na lijn, achter elkaar.", "A video signal is the brightness of line after line, one after another."],
    ["Een tik onder zwart vertelt de tv waar een lijn begint.", "A tick below black tells the TV where a line begins."],
    ["Kleur werd als extraatje bovenop het zwart-witsignaal gezet.", "Colour was added as an extra on top of the black-and-white signal."],
  ],
  'app-lcd': [
    ["Een LCD maakt geen licht: pixels laten het licht van een lamp door of houden het tegen.", "An LCD makes no light: pixels let the light of a lamp through or block it."],
    ["Twee dwarse filters houden licht tegen; de kristallen draaien het licht er toch doorheen.", "Two crossed filters block light; the crystals twist the light through after all."],
    ["Spanning zet de kristallen rechtop en maakt het pixel donker.", "Voltage stands the crystals upright and makes the pixel dark."],
  ],
  'app-oled-en-led': [
    ["In een OLED-scherm geeft elk subpixel zelf licht.", "In an OLED screen each subpixel gives off light itself."],
    ["Een zwart pixel is uit, dus zwart is echt zwart en kost geen stroom.", "A black pixel is off, so black is really black and uses no power."],
    ["Grote ledschermen doen hetzelfde met losse ledjes in tegels.", "Big LED screens do the same with separate LEDs in tiles."],
  ],
  'app-beeld-over-een-draad': [
    ["Naar een scherm gaat elk pixel van elk beeld, niet ingepakt.", "Every pixel of every picture goes to a screen, unpacked."],
    ["Dat zijn miljarden bits per seconde over een paar draadparen.", "That is billions of bits per second over a few pairs of wires."],
    ["Wat de kabel haalt, bepaalt welke resolutie en hoeveel beelden per seconde passen.", "What the cable manages decides which resolution and how many pictures per second fit."],
  ],
  'app-van-uitzending-tot-stream': [
    ["Een programma wordt opgenomen, ingepakt en verspreid.", "A programme is recorded, packed and distributed."],
    ["Uitzenden stuurt één signaal naar iedereen; streamen stuurt ieder een eigen stroom.", "Broadcasting sends one signal to everyone; streaming sends everyone their own stream."],
    ["Inpakken en bufferen maken live een paar seconden later.", "Packing and buffering make live a few seconds later."],
  ],
  'app-het-aanraakscherm': [
    ["Onder het glas ligt een rooster van doorzichtige draadjes.", "Under the glass lies a grid of transparent wires."],
    ["Je vinger trekt lading weg bij het kruispunt waar je raakt.", "Your finger draws away charge at the crossing you touch."],
    ["Het scherm meet elk kruispunt apart en ziet zo ook twee vingers.", "The screen measures each crossing separately and so also sees two fingers."],
  ],
  'app-wat-er-in-een-batterij-gebeurt': [
    ["In een batterij wil de ene stof elektronen kwijt en de andere ze hebben.", "In a battery one material wants to get rid of electrons and the other wants to have them."],
    ["De elektronen kunnen alleen buitenom, door je apparaat.", "The electrons can only go round the outside, through your device."],
    ["Achter elkaar tellen de spanningen van cellen op.", "In a row the voltages of cells add up."],
  ],
  'app-de-accu': [
    ["Opladen draait het ruilen in een accu terug.", "Charging winds back the swapping in a rechargeable battery."],
    ["Milliampère-uur gedeeld door de stroom geeft hoe lang hij het volhoudt.", "Milliamp-hours divided by the current give how long it lasts."],
    ["Hitte en steeds helemaal vol laden laten een accu sneller slijten.", "Heat and always charging completely full make a battery wear faster."],
  ],
  'app-soorten-batterijen': [
    ["Batterijen verschillen in hun stoffen, en daardoor in spanning en in of je ze mag opladen.", "Batteries differ in their materials, and so in voltage and in whether you may charge them."],
    ["Een ingeslikte knoopcel brandt binnen twee uur een wond: meteen naar de spoedeisende hulp.", "A swallowed button cell burns a wound within two hours: go straight to the emergency department."],
    ["Alle batterijen gaan naar de inleverbak, zodat de metalen terugkomen.", "All batteries go to the collection bin, so the metals come back."],
  ],
  'app-waarom-een-accu-slijt': [
    ["Bij elk gebruik en door de tijd raakt er lithium vast, en past er minder in.", "With every use and over time lithium gets stuck, and less fits in."],
    ["Kou maakt een accu even zwakker; warmte laat hem blijvend sneller slijten.", "Cold makes a battery weaker for a while; heat makes it wear faster for good."],
    ["Een kapotte cel kan op hol slaan; laad grote accu’s niet onbewaakt en neem een powerbank mee in de handbagage.", "A broken cell can run away; do not charge big batteries unattended and take a power bank in your hand luggage."],
  ],
  'app-watt-en-kilowattuur': [
    ["Watt zegt hoe snel een apparaat energie gebruikt.", "Watts say how fast a device uses energy."],
    ["Kilowattuur is watt maal uren, gedeeld door duizend.", "Kilowatt-hours are watts times hours, divided by a thousand."],
    ["Apparaten die warmte maken gebruiken het meest.", "Devices that make heat use the most."],
  ],
  'app-stroom-uit-het-stopcontact': [
    ["Het stopcontact geeft wisselstroom: 50 keer per seconde heen en weer.", "The socket gives alternating current: back and forth 50 times per second."],
    ["Wisselstroom komt vanzelf uit een generator en is makkelijk om te zetten.", "Alternating current comes naturally from a generator and is easy to convert."],
    ["De aarde voert stroom veilig weg als er iets kapot is.", "The earth carries current away safely if something is broken."],
  ],
  'app-veilig-met-stroom-thuis': [
    ["Je lichaam remt stroom; 9 volt duwt er te weinig doorheen, 230 volt genoeg om je hart van slag te brengen.", "Your body brakes current; 9 volts pushes too little through, 230 volts enough to throw your heart out of rhythm."],
    ["Een zekering schakelt uit bij te veel stroom, zodat de draden in de muur niet te heet worden.", "A fuse switches off at too much current, so the wires in the wall do not get too hot."],
    ["De aardlekschakelaar schakelt uit als er stroom weglekt; de aarde voert stroom weg van een metalen kast.", "The residual current device switches off when current leaks away; the earth carries current away from a metal case."],
  ],
  'app-transformator-en-oplader': [
    ["Een transformator heeft twee spoelen om één ijzeren kern.", "A power transformer has two coils around one iron core."],
    ["De spanning volgt het aantal wikkelingen.", "The voltage follows the number of turns."],
    ["Een lader van nu hakt de stroom heel snel, zodat hij klein en licht kan zijn.", "A charger today chops the current very fast, so it can be small and light."],
  ],
  'app-het-stroomnet': [
    ["Over lange afstand gaat stroom op heel hoge spanning, zodat er weinig verloren gaat.", "Over long distances electricity travels at very high voltage, so little is lost."],
    ["Transformatoren zetten de spanning stap voor stap omlaag tot 230 volt.", "Power transformers step the voltage down step by step to 230 volts."],
    ["Een vol net kan niet meer stroom aan tot er dikkere kabels liggen.", "A full grid cannot handle more current until thicker cables are laid."],
  ],
  'app-het-zonnepaneel': [
    ["Licht slaat in silicium elektronen los, en een grens duwt ze één kant op.", "Light knocks electrons loose in silicon, and a boundary pushes them one way."],
    ["Een paneel vangt het meest als de zon er recht op schijnt.", "A panel catches the most when the sun shines straight onto it."],
    ["Een omvormer maakt van de gelijkstroom wisselstroom voor het huis.", "An inverter turns the direct current into alternating current for the house."],
  ],
  'app-zonnestroom-over-dag-en-jaar': [
    ["Zonnepanelen geven het meest rond het middaguur en in de zomer: in juni zo’n zeven keer zoveel als in december.", "Solar panels give the most around midday and in summer: in June about seven times as much as in December."],
    ["Wat het huis niet zelf gebruikt, gaat via de meter het net op.", "Whatever the house does not use itself goes onto the grid through the meter."],
    ["Een thuisbatterij bewaart de middag voor de avond, maar niet de zomer voor de winter.", "A home battery keeps the afternoon for the evening, but not the summer for the winter."],
  ],
  'app-de-windmolen': [
    ["De wind draait de wieken, en de as draait een generator.", "The wind turns the blades, and the shaft turns a generator."],
    ["Twee keer zo hard waaien geeft acht keer zoveel vermogen.", "Wind twice as hard gives eight times as much power."],
    ["Langere wieken en hogere masten vangen meer wind.", "Longer blades and taller towers catch more wind."],
  ],
  'app-energie-opslaan': [
    ["Stroom bewaar je door hem om te zetten in iets anders.", "You keep electricity by converting it into something else."],
    ["Accu’s zijn goed voor uren, stuwmeren en waterstof voor weken.", "Batteries are good for hours, reservoirs and hydrogen for weeks."],
    ["Bij elke omzetting gaat een stukje verloren.", "With every conversion a bit is lost."],
  ],
  'app-vraag-en-aanbod': [
    ["Het net moet elke seconde evenveel maken als er gebruikt wordt.", "The grid must make as much as is used every second."],
    ["Aan de frequentie zie je of vraag en aanbod in balans zijn.", "The frequency shows whether supply and demand are in balance."],
    ["Gebruik verschuiven naar momenten met veel stroom helpt het net.", "Shifting use to moments with lots of electricity helps the grid."],
  ],
  'app-stroom-maakt-een-magneet': [
    ["Rond een draad met stroom ontstaat een magneetveld.", "A magnetic field forms around a wire carrying current."],
    ["Meer wikkelingen, meer stroom en een ijzeren kern maken de magneet sterker.", "More turns, more current and an iron core make the magnet stronger."],
    ["Een relais schakelt met een klein stroompje een grote stroom.", "A relay switches a large current with a small current."],
  ],
  'app-de-elektromotor': [
    ["In een motor duwen magneten een spoel met stroom rond.", "In a motor magnets push a coil with current round."],
    ["De stroom keert bij elke halve slag om, zodat hij blijft draaien.", "The current reverses at every half turn, so it keeps turning."],
    ["Een elektromotor zet ruim 90 procent van de stroom om in beweging.", "An electric motor turns over 90 percent of the current into movement."],
  ],
  'app-de-dynamo': [
    ["Een magneet die langs een spoel beweegt, duwt stroom door de draad.", "A magnet moving past a coil pushes current through the wire."],
    ["Een ronddraaiende magneet geeft wisselstroom: één rondje is één golf.", "A turning magnet gives alternating current: one turn is one wave."],
    ["De stroom die je maakt, kost beweging.", "The electricity you make costs movement."],
  ],
  'app-stappenmotor-en-servo': [
    ["Een stappenmotor zet bij elk pulsje één stap.", "A stepper motor takes one step with every pulse."],
    ["Een servo meet zijn stand en draait tot die klopt.", "A servo measures its position and turns until it matches."],
    ["Meten en bijsturen heet terugkoppeling.", "Measuring and correcting is called feedback."],
  ],
  'app-de-elektrische-fiets-en-auto': [
    ["Een elektrische fiets of auto is een accu, een elektromotor en een regelaar die de stroom doseert.", "An e-bike or electric car is a battery, an electric motor and a controller that doses the current."],
    ["Hoe ver je komt is de energie in de accu gedeeld door wat je per kilometer gebruikt.", "How far you get is the energy in the battery divided by what you use per kilometre."],
    ["Bij remmen werkt de motor als dynamo en gaat er stroom terug de accu in.", "When braking the motor works as a dynamo and electricity goes back into the battery."],
  ],
  'app-de-magnetron': [
    ["Radiogolven laten watermoleculen meedraaien, en dat schudden is warmte.", "Radio waves make water molecules turn along, and that shaking is heat."],
    ["Het draaiplateau schuift het eten langs warme en koude plekken.", "The turntable moves the food past hot and cold spots."],
    ["De tijd is de energie gedeeld door het vermogen.", "The time is the energy divided by the power."],
  ],
  'app-inductiekoken': [
    ["Een spoel onder het glas maakt een snel wisselend magneetveld.", "A coil under the glass makes a fast-alternating magnetic field."],
    ["Dat veld duwt stroom door de bodem van de pan, en die wordt heet.", "That field pushes current through the bottom of the pan, and it gets hot."],
    ["Alleen een pan met ijzer in de bodem werkt.", "Only a pan with iron in the bottom works."],
  ],
  'app-koelkast-en-warmtepomp': [
    ["Een koelkast pompt warmte van binnen naar buiten.", "A fridge pumps heat from inside to outside."],
    ["Samenpersen maakt het gas heet, verdampen maakt het koud.", "Compressing makes the gas hot, evaporating makes it cold."],
    ["Een warmtepomp doet hetzelfde, met je huis als de warme kant.", "A heat pump does the same, with your house as the warm side."],
  ],
  'app-de-wasmachine': [
    ["Een wasmachine is steeds in één stand.", "A washing machine is always in one state."],
    ["Een gebeurtenis, van een sensor of de klok, brengt hem naar de volgende stand.", "An event, from a sensor or the clock, takes it to the next state."],
    ["Standen met overgangen heten een toestandsmachine.", "States with transitions are called a state machine."],
  ],
  'app-de-afstandsbediening': [
    ["Een afstandsbediening flitst onzichtbaar licht.", "A remote control flashes invisible light."],
    ["Korte en lange pauzes tussen de flitsjes zijn nullen en enen.", "Short and long pauses between the flashes are zeros and ones."],
    ["Elke knop heeft een eigen code, die de tv herkent.", "Each button has its own code, which the TV recognises."],
  ],
  'app-gps-en-satellieten': [
    ["Satellieten zenden steeds uit waar ze zijn en hoe laat het is.", "Satellites keep broadcasting where they are and what time it is."],
    ["Reistijd maal de snelheid van licht is de afstand tot een satelliet.", "Travel time times the speed of light is the distance to a satellite."],
    ["Vier satellieten geven je plek en de fout van je eigen klok.", "Four satellites give your place and the error of your own clock."],
  ],
  'app-echo-sonar-en-radar': [
    ["Een echo is een signaal dat terugkaatst.", "An echo is a signal that bounces back."],
    ["De afstand is snelheid maal tijd, gedeeld door twee.", "The distance is speed times time, divided by two."],
    ["Sonar gebruikt geluid, radar radiogolven, een laser licht.", "Sonar uses sound, radar radio waves, a laser light."],
  ],
  'app-kompas-en-bewegingsmeter': [
    ["Een kompaschip meet het magneetveld van de aarde.", "A compass chip measures the magnetic field of the earth."],
    ["Een gewichtje aan veertjes voelt versnelling en zwaartekracht.", "A weight on springs feels acceleration and gravity."],
    ["Een gyroscoop voelt draaien; samen weten ze hoe de telefoon staat.", "A gyroscope feels turning; together they know how the phone sits."],
  ],
  'app-alles-in-je-zak': [
    ["Een telefoon is veel apparaten in één, met één chip en één accu.", "A phone is many devices in one, with one chip and one battery."],
    ["Eén systeemchip doet het rekenwerk, beeld, AI en geheugen.", "One system on a chip does the computing, images, AI and memory."],
    ["Een telefoon heeft vijf radio’s met antennes in de rand.", "A phone has five radios with antennas in the edge."],
  ],
  'app-van-foto-tot-galerij': [
    ["De sensor telt licht per puntje, achter een kleurfiltertje.", "The sensor counts light per dot, behind a colour filter."],
    ["De chip voegt foto’s samen tegen ruis en maakt ze kleiner.", "The chip merges photos against noise and makes them smaller."],
    ["De cloud is de computer van iemand anders, ver weg.", "The cloud is someone else’s computer, far away."],
  ],
  'app-betalen-met-pas-en-telefoon': [
    ["Een pas heeft geen batterij: het magneetveld van de lezer geeft de chip stroom via een spoel.", "A card has no battery: the reader’s magnetic field gives the chip current through a coil."],
    ["Het veld wordt snel zwakker, daarom werkt het alleen op een paar centimeter.", "The field gets weaker quickly, which is why it only works within a few centimetres."],
    ["De chip rekent met een geheime sleutel elke keer een nieuwe code uit, dus een kopie werkt niet.", "The chip works out a new code every time with a secret key, so a copy does not work."],
  ],
  'net-hoe-een-website-werkt': [
    ["Een website staat op een server die op vragen wacht.", "A website lives on a server that waits for questions."],
    ["Je browser zoekt eerst het nummer bij de naam op.", "Your browser first looks up the number for the name."],
    ["De server stuurt tekst, plaatjes en opmaak; je browser tekent de pagina.", "The server sends text, pictures and layout; your browser draws the page."],
  ],
  'net-koper-en-glasvezel': [
    ["Door koper gaan elektrische signalen die verzwakken met de afstand.", "Electrical signals that weaken with distance go through copper."],
    ["Door glasvezel gaan flitsjes licht die ver komen.", "Flashes of light that travel far go through fibre."],
    ["Veel kleuren licht tegelijk maken één vezel nog sneller.", "Many colours of light at once make one fibre even faster."],
  ],
  'net-kabels-onder-de-zee': [
    ["Bijna al het internet tussen werelddelen gaat door zeekabels.", "Almost all the internet between continents goes through sea cables."],
    ["Om de 70 kilometer maakt een versterker het licht weer fel.", "Every 70 kilometres an amplifier makes the light bright again."],
    ["Licht in glas gaat 200 kilometer per milliseconde.", "Light in glass travels 200 kilometres per millisecond."],
  ],
  'net-zendmasten-en-cellen': [
    ["Het land is verdeeld in cellen, elk met een mast.", "The country is divided into cells, each with a mast."],
    ["Iedereen in een cel deelt de snelheid van de mast.", "Everyone in a cell shares the speed of the mast."],
    ["Achter de mast gaat je bericht gewoon door glasvezel.", "Behind the mast your message simply goes through fibre."],
  ],
  'net-wat-er-gebeurt-als-je-belt': [
    ["Je stem wordt gemeten en klein gemaakt in getallen.", "Your voice is measured and made small in numbers."],
    ["Het netwerk weet bij welke masten de ander is.", "The network knows which masts the other person is near."],
    ["Alles moet binnen een vijfde seconde, anders praat je door elkaar.", "Everything has to happen within a fifth of a second, or you talk over each other."],
  ],
  'net-internet-via-satellieten': [
    ["Satellieten brengen internet waar geen kabel of mast is.", "Satellites bring internet where there is no cable or mast."],
    ["Heen en terug is vier keer de hoogte van de satelliet.", "There and back is four times the height of the satellite."],
    ["Lage satellieten zijn snel, maar je hebt er duizenden nodig.", "Low satellites are fast, but you need thousands of them."],
  ],
  'net-wat-er-in-een-datacenter-staat': [
    ["Een datacenter is een hal vol rekken met servers.", "A data centre is a hall full of racks of servers."],
    ["Switches verbinden de servers met elkaar en met de buitenwereld.", "Switches connect the servers to each other and to the outside world."],
    ["Alles is dubbel uitgevoerd, met accu’s en noodstroom.", "Everything is doubled up, with batteries and emergency power."],
  ],
  'net-koelen-en-stroom': [
    ["Bijna alle stroom van een datacenter wordt warmte.", "Almost all the power of a data centre becomes heat."],
    ["Koelen met buitenlucht maakt een datacenter zuiniger.", "Cooling with outside air makes a data centre more efficient."],
    ["De warmte kan huizen en kassen in de buurt verwarmen.", "The heat can warm homes and greenhouses nearby."],
  ],
  'net-vak-wat-een-chip-verraadt': [
    ["Hoe lang een chip rekent, kan iets over een geheim verraden.", "How long a chip calculates can give away something about a secret."],
    ["Ook de stroom van een chip hangt af van de bits van de sleutel.", "A chip’s current also depends on the bits of the key."],
    ["Goede chips rekenen altijd even lang en verstoppen hun sleutel in wisselende stukjes.", "Good chips always take the same time and hide their key in changing pieces."],
  ],
  'net-vak-sleutel-afspreken': [
    ["Met rekenen met rest komen twee kanten op dezelfde sleutel uit zonder die te versturen.", "With remainder arithmetic two sides arrive at the same key without sending it."],
    ["Vooruit rekenen is snel, terugrekenen kost bij grote getallen te veel werk.", "Calculating forwards is fast, working back costs too much work with big numbers."],
    ["Een handtekening bewijst met wie je de sleutel afspreekt.", "A signature proves who you are agreeing the key with."],
  ],
  'net-vak-aanval-in-het-logboek': [
    ["Een server schrijft alles wat er gebeurt op in een logboek.", "A server writes down everything that happens in a log."],
    ["Raden en aftasten laten een patroon achter dat je kunt herkennen.", "Guessing and probing leave a pattern you can recognise."],
    ["Wie weet wat normaal is, ziet wat afwijkt, maar moet oppassen voor vals alarm.", "Whoever knows what is normal sees what stands out, but must watch out for false alarms."],
  ],
  'net-vak-pakket-in-lagen': [
    ["Elke laag zet een eigen kopje voor het bericht: poortnummer, IP-adres en het adres van het volgende apparaat.", "Every layer puts its own header in front of the message: port number, IP address and the address of the next device."],
    ["Het IP-adres blijft de hele reis gelijk, het buitenste kopje verandert bij elke router.", "The IP address stays the same for the whole journey, the outer header changes at every router."],
    ["Door de lagen kan elk stuk apart veranderen, zoals van wifi naar een kabel.", "Thanks to the layers every part can change separately, such as from wifi to a cable."],
  ],
  'net-vak-blokken-adressen': [
    ["Het getal achter de schuine streep zegt hoeveel bits er voor het netwerk zijn.", "The number after the slash says how many bits are for the network."],
    ["Met de bits die overblijven reken je uit hoeveel adressen er in het blok passen; twee daarvan hebben een eigen taak.", "With the bits that are left you work out how many addresses fit in the block; two of them have their own job."],
    ["Zit een apparaat niet in je blok, dan gaat het pakketje naar de router.", "If a device is not in your block, the packet goes to the router."],
  ],
  'net-vak-kortste-weg': [
    ["Een router heeft een tabel met wegwijzers: voor dit blok adressen ga je naar die buurman.", "A router has a table of signposts: for this block of addresses you go to that neighbour."],
    ["Routers vertellen elkaar hun verbindingen en rekenen daaruit de kortste weg uit.", "Routers tell each other their links and work out the shortest route from that."],
    ["Breekt er een kabel, dan rekenen ze binnen seconden een andere weg uit.", "If a cable breaks, they work out another route within seconds."],
  ],
  'net-vak-tcp-raakt-niets-kwijt': [
    ["TCP spreekt eerst af met drie berichtjes, en nummert daarna elke byte.", "TCP first agrees with three messages, and then numbers every byte."],
    ["De ontvanger meldt steeds het nummer van de eerstvolgende byte die hij verwacht.", "The receiver keeps reporting the number of the next byte it expects."],
    ["Wat kwijtraakt stuurt de zender opnieuw, en bij drukte gaat hij langzamer.", "What gets lost the sender sends again, and when it is busy it slows down."],
  ],
  'net-vak-kanalen-en-storing': [
    ["Op 2,4 GHz overlappen wifi-kanalen; alleen kanalen die minstens 5 nummers uit elkaar liggen, zoals 1, 6 en 11, storen elkaar niet.", "At 2.4 GHz wifi channels overlap; only channels at least 5 numbers apart, such as 1, 6 and 11, do not interfere."],
    ["Hetzelfde kanaal delen gaat eerlijk, maar een half overlappend kanaal is alleen ruis en geeft botsingen.", "Sharing the same channel goes fairly, but a half-overlapping channel is just noise and causes collisions."],
    ["Op 5 en 6 GHz is veel meer ruimte, en daar kun je kanalen samenvoegen tot één breed kanaal.", "At 5 and 6 GHz there is much more room, and there you can merge channels into one wide channel."],
  ],
  'net-vak-om-de-beurt': [
    ["Wifi luistert eerst, want een zender kan een botsing zelf niet horen.", "Wifi listens first, because a sender cannot hear a collision itself."],
    ["Wie eerst klaar is met het aftellen van een willekeurig aantal tijdvakjes, mag zenden.", "Whoever first finishes counting down a random number of time slots may send."],
    ["Elk pakketje krijgt meteen een bevestiging; blijft die uit, dan probeert de zender het opnieuw.", "Every packet gets a confirmation straight away; if it does not come, the sender tries again."],
  ],
  'net-vak-signaalsterkte': [
    ["In dBm is 0 gelijk aan 1 milliwatt en is elke 10 erbij tien keer zoveel.", "In dBm, 0 equals 1 milliwatt and every 10 more is ten times as much."],
    ["Elke keer dat de afstand verdubbelt, wordt het signaal 6 dB zwakker; muren kosten er nog meer af.", "Every time the distance doubles, the signal gets 6 dB weaker; walls take off more."],
    ["Wat telt is hoeveel sterker het signaal is dan de ruis eronder.", "What counts is how much stronger the signal is than the noise underneath."],
  ],
  'net-vak-snelheid-kiezen': [
    ["Elk punt in het rooster draagt een paar bits: 16 punten zijn 4 bits, 1024 punten 10 bits.", "Every point in the grid carries a few bits: 16 points are 4 bits, 1024 points 10 bits."],
    ["Een fijner rooster vraagt een betere signaal-ruisverhouding, zo’n 6 dB per stap.", "A finer grid needs a better signal-to-noise ratio, about 6 dB per step."],
    ["Verder weg kiest de verbinding vanzelf een grover rooster, en dus een lagere snelheid.", "Further away the connection automatically picks a coarser grid, and so a lower speed."],
  ],
  'net-dubbel-bewaren': [
    ["Een datacenter bewaart alles minstens twee keer, want schijven gaan kapot.", "A data centre stores everything at least twice, because disks break."],
    ["Met een controleschijf reken je een kapotte schijf terug.", "With a check disk you work out a broken disk again."],
    ["Een kopie ergens anders beschermt tegen brand en per ongeluk wissen.", "A copy somewhere else protects against fire and deleting by accident."],
  ],
  'net-als-een-server-uitvalt': [
    ["Een server geeft elke paar seconden een hartslag.", "A server gives a heartbeat every few seconds."],
    ["Blijft die weg, dan nemen de andere servers het werk over.", "If it stops, the other servers take over the work."],
    ["Servers stemmen met een oneven aantal, zodat er maar één baas is.", "Servers vote with an odd number, so there is only one boss."],
  ],
  'net-hoeveel-procent-altijd-aan': [
    ["Elke negen erbij maakt de storing tien keer korter.", "Every extra nine makes the outage ten times shorter."],
    ["Onderdelen die allemaal moeten werken, maken het geheel zwakker.", "Parts that all have to work make the whole weaker."],
    ["Twee die elkaar overnemen, zijn samen veel betrouwbaarder.", "Two that take over from each other are much more reliable together."],
  ],
  'net-verdelen-over-veel-servers': [
    ["Een verdeler stuurt elke vraag naar een server die tijd heeft.", "A distributor sends every question to a server that has time."],
    ["Een datacenter groeit met meer gewone servers, niet met één reus.", "A data centre grows with more ordinary servers, not with one giant."],
    ["Ook gegevens worden in stukken over servers verdeeld.", "Data is also split into pieces across servers."],
  ],
  'net-een-kopie-dichtbij': [
    ["Ver weg is traag, ook met het snelste licht.", "Far away is slow, even with the fastest light."],
    ["Populaire dingen staan als kopie dicht bij de mensen.", "Popular things sit as copies close to people."],
    ["Wat persoonlijk is of steeds verandert, komt van de bron.", "What is personal or keeps changing comes from the source."],
  ],
  'net-de-cloud': [
    ["De cloud is computers in datacenters van bedrijven.", "The cloud is computers in companies’ data centres."],
    ["Eén server doet zich voor als veel losse computers.", "One server pretends to be many separate computers."],
    ["Wat ver weg staat, kan een bedrijf lezen; houd ook een eigen kopie.", "What is far away, a company can read; keep your own copy too."],
  ],
  'pcb-schijf-stick-en-schijfje': [
    ["Opslag bewaart bits als lading, magneetjes of putjes.", "Storage keeps bits as charge, little magnets or pits."],
    ["Een SSD is snel, een harde schijf groot en goedkoop.", "An SSD is fast, a hard disk big and cheap."],
    ["Bewaar wat belangrijk is drie keer, één kopie ergens anders.", "Keep what matters three times, one copy somewhere else."],
  ],
  'app-vak-decibel-en-gehoor': [
    ["Elke 10 decibel erbij is tien keer zoveel vermogen, 3 decibel twee keer.", "Every 10 decibels more is ten times the power, 3 decibels twice."],
    ["Je oor hoort verhoudingen, daarom past de decibel erbij.", "Your ear hears ratios, which is why the decibel suits it."],
    ["Met decibel wordt vermenigvuldigen optellen.", "With decibels multiplying becomes adding."],
  ],
  'app-vak-golven-uit-elkaar-halen': [
    ["Elke golf is een som van zuivere tonen.", "Every wave is a sum of pure tones."],
    ["Vermenigvuldigen met een sinus en optellen vindt hoe sterk een toon erin zit.", "Multiplying by a sine and adding finds how strong a tone is in it."],
    ["Fijne toonverschillen vragen lang luisteren.", "Fine pitch differences need long listening."],
  ],
  'app-vak-filters-uitgerekend': [
    ["Een stroomrem en een emmertje laten lage tonen door en houden hoge tegen.", "A brake and a bucket let low tones through and block high ones."],
    ["De kantelfrequentie is 1 gedeeld door 2π maal R maal C.", "The cut-off frequency is 1 divided by 2π times R times C."],
    ["Een computer filtert met rekenen, zoals een gemiddelde.", "A computer filters with arithmetic, such as an average."],
  ],
  'app-vak-modulatie-uitgerekend': [
    ["AM heeft een strookje van twee keer de hoogste toon.", "AM has a strip of twice the highest tone."],
    ["FM is twee keer zwaai plus hoogste toon breed.", "FM is twice the swing plus the highest tone wide."],
    ["Meer bandbreedte koopt bescherming tegen ruis.", "More bandwidth buys protection against noise."],
  ],
  'app-vak-hoeveel-bits-erdoor-passen': [
    ["Meet minstens twee keer per trilling.", "Measure at least twice per vibration."],
    ["Ruis bepaalt hoeveel niveaus je uit elkaar houdt.", "Noise decides how many levels you can tell apart."],
    ["Hooguit breedte maal log2 van 1 plus de signaal-ruisverhouding.", "At most width times log2 of 1 plus the signal-to-noise ratio."],
  ],
  'app-vak-accu-doorgerekend': [
    ["Energie in wattuur is spanning maal ampère-uur: 3,75 volt maal 4 ampère-uur is 15 wattuur.", "Energy in watt-hours is voltage times amp-hours: 3.75 volts times 4 amp-hours is 15 watt-hours."],
    ["Een lader laadt eerst met een vaste stroom en daarna met een vaste spanning, daarom gaat het eind trager.", "A charger first charges with a fixed current and then with a fixed voltage, which is why the end goes slower."],
    ["De weerstand in de accu kost spanning en maakt warmte, vooral als hij koud of oud is.", "The resistance inside the battery costs voltage and makes heat, especially when it is cold or old."],
  ],
  'app-vak-verlies-in-de-draad': [
    ["Vermogen is spanning maal stroom.", "Power is voltage times current."],
    ["Het verlies in een draad is de stroom in het kwadraat maal de weerstand.", "The loss in a wire is the current squared times the resistance."],
    ["Daarom gaat stroom over grote afstand met een hoge spanning: tien keer de spanning is honderd keer minder verlies.", "That is why power travels long distances at a high voltage: ten times the voltage is a hundred times less loss."],
  ],
  'app-vak-een-motor-regelen': [
    ["Een regelaar zet de spanning heel snel aan en uit; het deel dat hij aan staat bepaalt de gemiddelde spanning.", "A controller switches the voltage on and off very quickly; the share it is on decides the average voltage."],
    ["Een draaiende motor maakt een tegenspanning, dus bij het starten loopt er veel meer stroom.", "A spinning motor makes a counter voltage, so much more current flows at the start."],
    ["Met vier schakelaars in een H kan een motor vooruit en achteruit, en bij het remmen laadt hij de accu bij.", "With four switches in an H a motor can go forwards and backwards, and when braking it recharges the battery."],
  ],
  'app-vak-zonnepaneel-op-zijn-best': [
    ["Een zonnepaneel levert het meeste op één punt, waar spanning maal stroom het grootst is.", "A solar panel delivers the most at one point, where voltage times current is greatest."],
    ["De omvormer zoekt dat punt steeds opnieuw met kleine stapjes.", "The inverter keeps looking for that point with small steps."],
    ["Warmte en schaduw kosten vermogen; omloopdiodes beperken het verlies door schaduw.", "Heat and shade cost power; bypass diodes limit the loss from shade."],
  ],
  'app-vak-beeld-in-blokjes': [
    ["Een foto wordt in blokjes van 8 bij 8 beschreven als patroontjes.", "A photo is described in blocks of 8 by 8 as patterns."],
    ["Fijne patroontjes worden na afronden nul.", "Fine patterns become zero after rounding."],
    ["Alleen het afronden gooit echt iets weg.", "Only the rounding really throws something away."],
  ],
  'verhaal-wat-doet-een-computer': [
    ["Een computer doet steeds drie dingen: onthouden, rekenen en laten zien.", "A computer always does three things: remember, calculate and show."],
    ["Alles in een computer is een getal: een letter, een foto en een liedje ook.", "Everything in a computer is a number: a letter, a photo and a song too."],
    ["Elk getal is een rij aan en uit, 1 en 0: dat zijn bits.", "Every number is a row of on and off, 1 and 0: those are bits."],
  ],
  'verhaal-schakelaartjes': [
    ["Stroom loopt alleen in een gesloten rondje, van plus naar min.", "Current only flows in a closed loop, from plus to minus."],
    ["Een stroomdeurtje (transistor) is een schakelaar die je met een klein beetje stroom omzet.", "A valve (transistor) is a switch that a little current turns on."],
    ["Omdat schakelingen elkaar kunnen bedienen, kunnen ze samen beslissen, rekenen en onthouden.", "Because circuits can control each other, together they can decide, calculate and remember."],
  ],
  'verhaal-van-rekenkamer-tot-telefoon': [
    ["De eerste computers gebruikten relais en radiobuizen als schakelaars en vulden een hele zaal.", "The first computers used relays and vacuum tubes as switches and filled a whole room."],
    ["De transistor (1947) was kleiner, zuiniger en ging bijna nooit kapot.", "The transistor (1947) was smaller, used less power and hardly ever broke."],
    ["Op één chip passen nu miljarden transistors: kleiner betekent sneller, zuiniger en goedkoper.", "Billions of transistors now fit on one chip: smaller means faster, more efficient and cheaper."],
  ],
  'geschiedenis-magnetische-trommel': [
    ['Een magnetische laag op een trommel kan gegevens vasthouden.', 'A magnetic coating on a drum can retain data.'],
    ['De kop leest alleen het vak dat voorbij draait.', 'The head only reads the slot passing it.'],
    ['Wie zijn vak net mist, wacht bijna een hele ronde.', 'Missing the slot means waiting almost a whole turn.'],
  ],
  'geschiedenis-computer-speelt-muziek': [
    ['De Australische computer maakte muziek door tikken naar een luidspreker te sturen.', 'The Australian computer made music by sending pulses to a speaker.'],
    ['Kortere tijd tussen de tikken geeft een hogere toon.', 'Less time between pulses produces a higher pitch.'],
    ['Meer tikken met dezelfde tussenruimte maakt dezelfde noot langer.', 'More pulses at the same spacing make the same note longer.'],
  ],
  'geschiedenis-rekenen-met-golven': [
    ['De parametron koos tussen twee tegengestelde golven.', 'The parametron chose between two opposite waves.'],
    ['Met drie even sterke stemmen wint de meerderheid.', 'With three equally strong votes the majority wins.'],
    ['Een vaste nul maakt van de andere twee stemmen een EN-poort.', 'A fixed zero makes the other two votes act as an AND gate.'],
  ],
  'geschiedenis-flash-opslag': [
    ['Flash onthoudt lading als de stroom uit is.', 'Flash retains charge when the power is off.'],
    ['Lezen en schrijven kan per pagina; wissen gaat per blok.', 'Reading and writing work by page; erasing works by block.'],
    ['Kopieer gegevens die je nog nodig hebt voordat je hun blok wist.', 'Copy data you still need before erasing its block.'],
  ],
  'geschiedenis-kralen-en-tandwielen': [
    ["Een telraam en de machine van Pascal schrijven getallen met plekken: enen, tientallen, honderdtallen.", "An abacus and Pascal’s machine write numbers with places: ones, tens, hundreds."],
    ["Het lastige van optellen is doorschuiven: van 9 naar 0 duwt het volgende wiel één verder.", "The tricky part of adding is carrying: from 9 to 0 pushes the next wheel on by one."],
    ["Een computer telt met twee standen, omdat aan of uit altijd duidelijk is.", "A computer counts with two positions, because on or off is always clear."],
  ],
  'geschiedenis-gaatjes-die-sturen': [
    ["Bij het getouw van Jacquard was een gaatje een 1 en geen gaatje een 0.", "On Jacquard’s loom a hole was a 1 and no hole a 0."],
    ["Met andere kaarten doet dezelfde machine ander werk: dat is een programma.", "With other cards the same machine does other work: that is a program."],
    ["Babbage ontwierp al een rekendeel en een geheugen, gestuurd door kaarten.", "Babbage already designed a calculating part and a memory, steered by cards."],
  ],
  'geschiedenis-waar-en-niet-waar': [
    ["Boole rekende met waar en niet waar, met EN, OF en NIET.", "Boole calculated with true and false, with AND, OR and NOT."],
    ["Twee schakelaars achter elkaar zijn EN, naast elkaar zijn ze OF.", "Two switches in a row are AND, side by side they are OR."],
    ["Daarom kun je elke regel van waar en niet waar bouwen met schakelaars.", "That is why you can build any rule of true and false with switches."],
  ],
  'geschiedenis-klikkende-relais': [
    ["Een Turingmachine leest, schrijft en schuift een vakje, en kan daarmee alles uitrekenen.", "A Turing machine reads, writes and moves one square, and with that it can work out anything."],
    ["Eén machine kan elk programma uitvoeren, omdat een programma ook gegevens is.", "One machine can run any program, because a program is data too."],
    ["In een relais, een buis en een stroomdeurtje bedient stroom telkens stroom, elke keer sneller.", "In a relay, a tube and a valve current always controls current, faster each time."],
  ],
  'geschiedenis-een-programma-in-het-geheugen': [
    ["De ENIAC moest je voor elk nieuw programma opnieuw bedraden.", "The ENIAC had to be rewired for every new program."],
    ["Sinds 1948 staat het programma als getallen in hetzelfde geheugen als de gegevens.", "Since 1948 the program has been stored as numbers in the same memory as the data."],
    ["Een computer haalt steeds een opdracht op, voert hem uit en zet de teller één verder.", "A computer keeps fetching an instruction, carrying it out and moving the counter on by one."],
  ],
  'geschiedenis-hoe-computers-onthouden': [
    ["Een bit bewaren kan op veel manieren: als geluid, als magneetje of als lading.", "You can keep a bit in many ways: as sound, as a tiny magnet or as charge."],
    ["Een ringkern lezen wiste de bit, dus de computer schreef hem meteen terug.", "Reading a core erased the bit, so the computer wrote it straight back."],
    ["Werkgeheugen is snel maar vergeet zonder stroom; opslag zoals flash onthoudt ook zonder stroom.", "Working memory is fast but forgets without current; storage such as flash remembers without current."],
  ],
  'geschiedenis-van-transistor-tot-chip': [
    ["De transistor werd in 1947 uitgevonden, als schakelaar zonder glas en gloeidraad.", "The transistor was invented in 1947, as a switch without glass or glowing wire."],
    ["Een chip maakt transistors en verbindingen in één keer op een plaatje silicium.", "A chip makes transistors and connections in one go on a slice of silicon."],
    ["Het aantal transistors op een chip verdubbelde ongeveer elke twee jaar.", "The number of transistors on a chip doubled about every two years."],
  ],
  'geschiedenis-een-processor-op-een-chip': [
    ["Losse poortchips uit de 74-reeks waren lang de bouwstenen van computers.", "Separate gate chips from the 74 series were the building blocks of computers for a long time."],
    ["In 1971 paste een hele processor op één chip: de Intel 4004.", "In 1971 a whole processor fitted on one chip: the Intel 4004."],
    ["De eerste thuiscomputers programmeerde je met schakelaars en lampjes, getal voor getal.", "You programmed the first home computers with switches and lights, number by number."],
  ],
  'geschiedenis-een-computer-voor-iedereen': [
    ["Vanaf 1977 kon je een computer kopen die thuis meteen werkte, met toetsenbord en scherm.", "From 1977 you could buy a computer that worked at home straight away, with keyboard and screen."],
    ["Elke letter op het scherm was een rooster van puntjes, en elke rij was een getal in een geheugenchip.", "Every letter on the screen was a grid of dots, and every row was a number in a memory chip."],
    ["Een gedeelde opbouw, zoals MSX en de pc, liet hetzelfde programma op veel merken draaien.", "A shared design, like MSX and the PC, let the same program run on many brands."],
  ],
  'geschiedenis-computers-gaan-praten': [
    ["Een bericht over het internet reist in pakketjes met een adres en een volgnummer.", "A message over the internet travels in packets with an address and a sequence number."],
    ["De ontvanger legt de pakketjes op nummer en vraagt een ontbrekend pakketje opnieuw.", "The receiver puts the packets in order by number and asks again for a missing packet."],
    ["Het web uit 1989 legde pagina’s met links bovenop het internet.", "The web of 1989 put pages with links on top of the internet."],
  ],
  'geschiedenis-de-computer-in-je-zak': [
    ["Een telefoon is een computer met een accu, dus hij moet zuinig rekenen.", "A phone is a computer with a battery, so it has to calculate thriftily."],
    ["Bijna alles zit op één chip: processor, beelddeel, radio en meer.", "Almost everything sits on one chip: processor, picture part, radio and more."],
    ["Een snellere klok doet meer werk, maar maakt de accu sneller leeg.", "A faster clock does more work, but empties the battery faster."],
  ],
  'idee-wat-een-algoritme-is': [
    ["Een algoritme is een stappenplan waarin elke stap vastligt en dat altijd stopt met een antwoord.", "An algorithm is a step-by-step plan in which every step is fixed and that always stops with an answer."],
    ["Elk algoritme bestaat uit stappen na elkaar, keuzes en herhalen.", "Every algorithm consists of steps one after another, choices and repeating."],
    ["Om de grootste te vinden, hoef je alleen het grootste tot nu toe te onthouden.", "To find the biggest, you only need to remember the biggest so far."],
  ],
  'idee-sorteren': [
    ["Buren wisselen tot alles op volgorde staat heet bubbelsorteren.", "Swapping neighbours until everything is in order is called bubble sort."],
    ["Bij buren wisselen is twee keer zo lang vier keer zoveel werk.", "With swapping neighbours twice as long is four times as much work."],
    ["Splitsen, elke helft sorteren en samenvoegen is bij lange rijen veel sneller.", "Splitting, sorting each half and merging is much faster for long rows."],
  ],
  'idee-raad-het-getal': [
    ["In een gesorteerde lijst kijk je in het midden en gooi je de helft weg.", "In a sorted list you look in the middle and throw half away."],
    ["Een miljoen is na twintig keer halveren één.", "A million becomes one after halving twenty times."],
    ["Binair zoeken werkt alleen als de lijst gesorteerd is.", "Binary search only works if the list is sorted."],
  ],
  'idee-de-kortste-route': [
    ["Voor een computer is een kaart een net van plaatsen en wegen: een graaf.", "For a computer a map is a net of places and roads: a graph."],
    ["Alle routes proberen kost te veel tijd, ook voor een snelle computer.", "Trying every route takes too much time, even for a fast computer."],
    ["Het plan van Dijkstra gaat steeds verder met de plek die het dichtstbij is.", "Dijkstra’s plan always carries on with the place that is nearest."],
  ],
  'idee-inpakken-zonder-verlies': [
    ["Inpakken zoekt herhaling en schrijft die korter op.", "Packing looks for repetition and writes it down more briefly."],
    ["Zonder verlies geeft uitpakken precies elk bit terug; programma’s en tekst moeten zo.", "Without loss, unpacking gives back every bit exactly; programs and text need this."],
    ["Toeval en versleutelde bestanden kun je niet inpakken.", "Chance and encrypted files cannot be packed."],
  ],
  'idee-fouten-zelf-herstellen': [
    ["Een controlebit maakt het aantal enen even, zodat je ziet dat er iets omviel.", "A check bit makes the number of ones even, so you see that something flipped."],
    ["Met een controlebit per rij en kolom zie je ook wáár de fout zit.", "With a check bit per row and column you also see where the error is."],
    ["Zo herstelt de ontvanger een fout zonder dat het bericht opnieuw hoeft.", "That way the receiver fixes an error without the message being sent again."],
  ],
  'idee-hoe-snel-groeit-het-werk': [
    ["Hoe het werk groeit bij grotere invoer zegt meer dan de snelheid van de computer.", "How the work grows with bigger input says more than the speed of the computer."],
    ["Halveren groeit heel langzaam, alle volgordes proberen onvoorstelbaar snel.", "Halving grows very slowly, trying every order unimaginably fast."],
    ["Versleuteling bouwt op vragen waarvoor niemand een snel algoritme kent.", "Encryption relies on questions for which nobody knows a fast algorithm."],
  ],
  'idee-een-opdracht-die-zichzelf-aanroept': [
    ["Een opdracht die zichzelf aanroept lost een kleinere versie van hetzelfde probleem op.", "An instruction that calls itself solves a smaller version of the same problem."],
    ["Er moet altijd een bodem zijn waar het antwoord meteen bekend is.", "There must always be a bottom where the answer is known straight away."],
    ["Een toren verplaats je door eerst de kleinere toren erboven te verplaatsen.", "You move a tower by first moving the smaller tower on top of it."],
  ],
  'idee-wat-een-computer-nooit-kan': [
    ["Geen programma kan voor elk programma voorspellen of het ooit stopt.", "No program can predict for every program whether it ever stops."],
    ["Turing bewees dat met een dwars programma dat het tegenovergestelde doet.", "Turing proved it with a contrary program that does the opposite."],
    ["Daarom vindt geen virusscanner of testprogramma altijd alles.", "That is why no virus scanner or test program always finds everything."],
  ],
  'prog-een-naam-voor-een-geheugenvakje': [
    ["Een variabele is een geheugenvakje met een naam.", "A variable is a memory box with a name."],
    ["punten = punten + 10 is een opdracht: pak wat erin zit, tel 10 erbij en zet het terug.", "points = points + 10 is an instruction: take what is in it, add 10 and put it back."],
    ["Een duidelijke naam helpt mensen en AI het programma later te begrijpen.", "A clear name helps people and AI understand the program later."],
  ],
  'prog-een-stukje-dat-je-vaker-gebruikt': [
    ["Een functie is een rijtje opdrachten met een naam, dat je steeds opnieuw aanroept.", "A function is a row of instructions with a name, which you call again and again."],
    ["Een functie kan een waarde meekrijgen, zodat hetzelfde stukje voor elk geval werkt.", "A function can take a value, so the same piece works for every case."],
    ["Een fout in een functie herstel je op één plek.", "You fix a mistake in a function in one place."],
  ],
  'prog-een-app-en-een-server': [
    ["Een app vraagt gegevens op bij een server, de server zoekt ze op en stuurt ze terug.", "An app asks a server for data, the server looks it up and sends it back."],
    ["App en server spreken precies af hoe vraag en antwoord eruitzien: de koppeling.", "App and server agree exactly what question and answer look like: the interface."],
    ["De app maakt het scherm, de server bewaart de gegevens en doet het zware werk.", "The app makes the screen, the server keeps the data and does the heavy work."],
  ],
  'prog-zeg-precies-wat-je-wilt': [
    ["Wat je een AI niet vertelt, vult hij zelf in.", "What you do not tell an AI, it fills in itself."],
    ["Een goede opdracht zegt wat, voor wie, wat niet en wanneer het klaar is.", "A good instruction says what, for whom, what not and when it is finished."],
    ["Beschrijf een fout met wat je deed, wat je verwachtte en wat er gebeurde.", "Describe a bug with what you did, what you expected and what happened."],
  ],
  'prog-fouten-vinden': [
    ["Een programma doet precies wat er staat, niet wat je bedoelde.", "A program does exactly what it says, not what you meant."],
    ["De eerste regel waar de vakjes anders zijn dan je verwacht, is de plek van de fout.", "The first line where the boxes differ from what you expect is where the mistake is."],
    ["Ook code van een AI moet je proberen en op hoofdlijnen snappen.", "You must also try code from an AI and understand it roughly."],
  ],
  'prog-testen-of-het-klopt': [
    ["Een test is een voorbeeld waarvan je het goede antwoord al weet.", "A test is an example whose right answer you already know."],
    ["Fouten verstoppen zich op de grens, zoals bij precies 50 euro.", "Mistakes hide on the boundary, like at exactly 50 euros."],
    ["De computer voert de tests bij elke wijziging opnieuw uit.", "The computer runs the tests again with every change."],
  ],
  'prog-versies-bewaren': [
    ["Versiebeheer bewaart elke wijziging met een kort briefje.", "Version control saves every change with a short note."],
    ["Gaat iets stuk, ga dan terug naar de laatste versie die werkte en kijk wat er daarna veranderde.", "If something breaks, go back to the last version that worked and look at what changed after it."],
    ["Met versiebeheer werken veel mensen tegelijk aan één programma.", "With version control many people work on one program at once."],
  ],
  'prog-ai-hoe-een-ai-code-schrijft': [
    ["Een AI schrijft code door steeds het stukje te kiezen dat het waarschijnlijkst volgt.", "An AI writes code by always picking the piece most likely to come next."],
    ["Wat vaak voorkomt, is niet altijd wat jij bedoelt, zoals vanaf 50 tegenover boven 50.", "What is common is not always what you mean, such as from 50 versus above 50."],
    ["Goede en foute code klinken even zeker, dus je leest en test hem altijd.", "Good and wrong code sound equally sure, so you always read and test it."],
  ],
  'prog-ai-de-ai-kent-je-project-niet': [
    ["Een AI ziet alleen wat je hem geeft en vult de rest in met wat gebruikelijk is.", "An AI only sees what you give it and fills in the rest with what is usual."],
    ["Laat de stukken zien die er al zijn, zodat hij geen tweede maakt.", "Show the pieces that already exist, so it does not make a second one."],
    ["Afspraken in één bestand en voorbeelden met een uitkomst zeggen precies wat je wilt.", "Agreements in one file and examples with an outcome say exactly what you want."],
  ],
  'prog-ai-lezen-wat-de-ai-schreef': [
    ["Code lezen is makkelijker dan code schrijven.", "Reading code is easier than writing it."],
    ["Laat de AI elke regel uitleggen en vraag door bij woorden die je niet kent.", "Let the AI explain each line and keep asking about words you do not know."],
    ["Waar de uitleg en de code verschillen, zit vaak een fout.", "Where the explanation and the code differ, there is often a bug."],
  ],
  'prog-ai-als-de-ai-iets-verzint': [
    ["Een AI kan functies en pakketten verzinnen die logisch klinken.", "An AI can make up functions and packages that sound logical."],
    ["Een AI leerde tot een bepaalde datum, dus zijn kennis kan verouderd zijn.", "An AI learned up to a certain date, so its knowledge can be out of date."],
    ["In de handleiding kijk je of iets echt bestaat.", "In the documentation you check whether something really exists."],
  ],
  'prog-ai-een-ai-die-zelf-test': [
    ["Schrijf eerst de voorbeelden op, dan weet de AI wanneer hij klaar is.", "Write down the examples first, then the AI knows when it is done."],
    ["Een AI-assistent schrijft, test en herstelt in een rondje tot alles slaagt.", "An AI assistant writes, tests and fixes in a loop until everything passes."],
    ["Kijk wat hij aan de tests verandert, en lees wat hij wil doen voordat je ja zegt.", "Look at what it changes in the tests, and read what it wants to do before you say yes."],
  ],
  'prog-ai-veilig-met-code-van-ai': [
    ["Code die werkt, is nog niet altijd veilig.", "Code that works is not always safe."],
    ["Wachtwoorden horen niet in de code, en invoer controleer je altijd eerst.", "Passwords do not belong in the code, and you always check input first."],
    ["Een AI kan meezoeken naar onveilige plekken, maar jij blijft verantwoordelijk.", "An AI can help look for unsafe spots, but you remain responsible."],
  ],
  'toekomst-de-grens-van-kleiner': [
    ["Een chip wordt laag voor laag met licht getekend.", "A chip is drawn layer by layer with light."],
    ["Voor de smalste lijnen is extreem ultraviolet licht nodig, uit machines van ASML in Veldhoven.", "The narrowest lines need extreme ultraviolet light, from machines made by ASML in Veldhoven."],
    ["Transistors zijn nu maar tientallen atomen groot, dus de winst komt ook uit stapelen en slimmere ontwerpen.", "Transistors are now only tens of atoms in size, so the gain also comes from stacking and smarter designs."],
  ],
  'toekomst-chips-voor-ai': [
    ["AI rekent vooral heel veel vermenigvuldigingen die tegelijk kunnen.", "AI mostly calculates very many multiplications that can happen at the same time."],
    ["Een AI-chip heeft duizenden eenvoudige rekenblokjes in plaats van een paar snelle kernen.", "An AI chip has thousands of simple calculating blocks instead of a few fast cores."],
    ["Getallen aanvoeren kost meer dan ermee rekenen, daarom zit het geheugen er vlak naast.", "Supplying numbers costs more than calculating with them, which is why the memory sits right next to it."],
  ],
  'toekomst-de-quantumcomputer': [
    ["Een qubit kan voor het meten een mengsel van 0 en 1 zijn.", "Before measuring a qubit can be a mixture of 0 and 1."],
    ["Delen van een mengsel kunnen elkaar versterken of uitdoven, net als golven.", "Parts of a mixture can strengthen or cancel each other, just like waves."],
    ["Een quantumcomputer helpt bij sommige sommen, zoals moleculen uitrekenen, en niet bij gewoon werk.", "A quantum computer helps with some sums, such as working out molecules, and not with ordinary work."],
  ],
  'toekomst-open-en-zuinig': [
    ["De opdrachtentaal RISC-V mag iedereen gratis gebruiken, in blokken die je zelf kiest.", "Anyone may use the RISC-V instruction language for free, in blocks you choose yourself."],
    ["Datacenters gebruiken steeds meer stroom, vooral door AI.", "Data centres use more and more electricity, mostly because of AI."],
    ["Een apparaat langer gebruiken scheelt veel, omdat het meeste milieuwerk in het maken zit.", "Using a device for longer makes a big difference, because most of the environmental cost is in making it."],
  ],
  'je-spullen': [
    ["Elk onderdeel heeft één taak: het prikbord verbindt, de stroomrem remt, het lampje licht op.", "Every part has one job: the board connects, the brake slows current, the light lights up."],
    ["Een blokje (chip) heeft pootjes met elk een eigen taak.", "A block (chip) has legs that each have their own job."],
    ["Met deze onderdelen bouw je alles, van één lampje tot een rekenmachine.", "With these parts you build everything, from a single light to a calculator."],
  ],
  'het-prikbord': [
    ["Onder het prikbord zitten metalen strips die gaatjes met elkaar verbinden.", "Under the board, metal strips connect holes to each other."],
    ["In het midden zitten steeds vijf gaatjes in een rij aan elkaar vast.", "In the middle, each row of five holes is connected."],
    ["De lange rijen langs de rand zijn voor plus en min, zodat je overal stroom kunt pakken.", "The long rows along the edge are for plus and minus, so you can get power anywhere."],
  ],
  'je-eerste-lampje': [
    ["Stroom loopt alleen als er een rondje is, van plus terug naar min.", "Current only flows when there is a loop, from plus back to minus."],
    ["Een lampje (LED) heeft een goede kant: het lange pootje gaat naar plus.", "A light (LED) has a right way round: the long leg goes to plus."],
    ["De stroomrem (weerstand) zorgt dat het lampje niet te veel stroom krijgt.", "The brake (resistor) makes sure the light does not get too much current."],
  ],
  'meten-en-fouten-zoeken': [
    ["Een meetapparaat (multimeter) laat zien hoeveel spanning er tussen twee plekken staat.", "A meter (multimeter) shows how much voltage there is between two places."],
    ["De spanning van de voeding verdeelt zich over het rondje: ongeveer 2 volt over het lampje, de rest over de stroomrem.", "The voltage of the power supply is shared along the loop: about 2 volts across the light, the rest across the brake."],
    ["Waar de spanning ophoudt, zit de fout. Doorpiepen, zonder voeding, laat zien of een draadje heel is.", "Where the voltage stops, that is where the fault is. A beep test, without power, shows whether a wire is whole."],
  ],
  'de-seinlamp': [
    ["Een knop (schakelaar) is een bruggetje dat het rondje opent of sluit.", "A button (switch) is a little bridge that opens or closes the loop."],
    ["Dicht betekent stroom en heet 1; open betekent geen stroom en heet 0.", "Closed means current and is called 1; open means no current and is called 0."],
    ["Met aan en uit kun je al berichten versturen, zoals met morse.", "With on and off you can already send messages, as with Morse code."],
  ],
  'de-onzichtbare-vinger': [
    ["Een stroomdeurtje (transistor) is een schakelaar zonder knop.", "A valve (transistor) is a switch without a button."],
    ["Een klein stroompje op de basis zet een grote stroom aan of uit.", "A small current on the base turns a big current on or off."],
    ["Zo kan de ene schakeling de volgende bedienen, zonder dat er een vinger aan te pas komt.", "That way one circuit can control the next, without a finger involved."],
  ],
  'het-nachtlampje': [
    ["Een sensor kan de plaats van je vinger innemen.", "A sensor can take the place of your finger."],
    ["De lichtsensor remt minder stroom in het licht en meer in het donker.", "The light sensor brakes less current in light and more in the dark."],
    ["In het donker gaat het stuurstroompje naar het stroomdeurtje en gaat het lampje aan.", "In the dark the control current goes to the valve and the light turns on."],
  ],
  'het-alarm': [
    ["Twee stroomdeurtjes samen beantwoorden een vraag met ja of nee.", "Two valves together answer a question with yes or no."],
    ["Stroom neemt altijd de makkelijkste weg, ook als die langs het lampje gaat.", "Current always takes the easiest path, even if that goes around the light."],
    ["Zijn deur en raam allebei dicht, dan blijft het lampje uit; gaat er één open, dan gaat het aan.", "If door and window are both closed the light stays off; if one opens, it turns on."],
  ],
  'het-geheime-slot': [
    ["Een blokje (chip) zit vol poortwachters (logische poorten).", "A block (chip) is full of gatekeepers (logic gates)."],
    ["Een EN-poort (AND) zegt alleen ja als beide ingangen ja zeggen.", "An AND gate only says yes when both inputs say yes."],
    ["De 74HC08 heeft vier EN-poorten en krijgt stroom via twee eigen pootjes.", "The 74HC08 has four AND gates and gets power through two legs of its own."],
  ],
  'de-traplamp': [
    ["Een ANDERS-poort (XOR) zegt ja als de twee ingangen verschillend zijn.", "An XOR gate says yes when the two inputs are different."],
    ["Zet je één schakelaar om, dan verandert het antwoord altijd.", "If you flip one switch, the answer always changes."],
    ["Daarom kun je een traplamp zowel boven als beneden aan- en uitzetten.", "That is why you can switch a stair light on and off both upstairs and downstairs."],
  ],
  'geheimtaal-van-lampjes': [
    ["Een computer telt met alleen aan en uit: dat heet binair.", "A computer counts with only on and off: that is called binary."],
    ["Elk lampje is twee keer zoveel waard als zijn rechterbuur: 1, 2, 4, 8, 16.", "Each light is worth twice its right-hand neighbour: 1, 2, 4, 8, 16."],
    ["Tel de waarden op van de lampjes die branden, en je hebt het getal.", "Add up the values of the lights that are on and you have the number."],
  ],
  'optellen-met-lampjes': [
    ["Optellen is twee poortwachters die samenwerken.", "Adding is two gatekeepers working together."],
    ["De ANDERS-poort (XOR) geeft het cijfer, de EN-poort (AND) geeft de één die je onthoudt.", "The XOR gate gives the digit, the AND gate gives the one you carry."],
    ["1 + 1 is in lampjestaal 10: een 0 en een 1 naar links.", "In light language 1 + 1 is 10: a 0 and a 1 moved to the left."],
  ],
  'drie-ingangen': [
    ["Een volledige opteller telt drie bits op: A, B en de één uit de vorige kolom.", "A full adder adds three bits: A, B and the carry from the previous column."],
    ["Twee enen samen schuiven één plek naar links op.", "Two ones together move one place to the left."],
    ["Met de derde ingang kun je optellers aan elkaar koppelen.", "The third input lets you link adders together."],
  ],
  'twee-kolommen': [
    ["Een één die naar links verhuist, wordt twee keer zoveel waard.", "A one that moves to the left becomes worth twice as much."],
    ["De meegenomen één (carry) reist over een draadje naar de volgende kolom.", "The carried one travels over a wire to the next column."],
    ["Zo tel je grotere getallen op, kolom voor kolom, net als op papier.", "That way you add bigger numbers, column by column, just like on paper."],
  ],
  'de-rekenmachine': [
    ["Een rekenmachine is een rij optellers die elkaar doorgeven wat ze onthouden.", "A calculator is a row of adders that pass on what they carry."],
    ["In één blokje (74HC283) zitten vier optellers naast elkaar.", "One block (74HC283) holds four adders side by side."],
    ["Met vier bits tel je twee getallen tot 15 op; de uitkomst kan tot 30 gaan.", "With four bits you add two numbers up to 15; the result can go up to 30."],
  ],
  'cijfers-op-een-schermpje': [
    ["Een cijferschermpje bestaat uit zeven streepjes die elk een eigen lampje zijn.", "A digit display is made of seven segments, each its own light."],
    ["Een vertaler (decoder) weet bij elk getal welke streepjes aan moeten.", "A translator (decoder) knows which segments must light up for each number."],
    ["Zo wordt een getal in lampjestaal een cijfer dat iedereen kan lezen.", "That way a number in light language becomes a digit anyone can read."],
  ],
  'het-lampje-dat-onthoudt': [
    ["Geheugen ontstaat als twee poortwachters naar elkaars antwoord luisteren.", "Memory appears when two gatekeepers listen to each other’s answer."],
    ["AAN zet ze in de ene stand, UIT in de andere, en daar blijven ze.", "ON puts them in one state, OFF in the other, and there they stay."],
    ["Zo’n schakeling (latch) onthoudt één bit zolang er stroom is.", "Such a circuit (latch) remembers one bit as long as there is power."],
  ],
  'de-tikker': [
    ["Een emmertje (condensator) loopt langzaam vol met stroom en weer leeg.", "A bucket (capacitor) slowly fills with current and empties again."],
    ["Door dat vol- en leeglopen knippert het lampje vanzelf.", "Because it fills and empties, the light blinks by itself."],
    ["Zo’n tikker (klok) geeft de maat aan waarin een computer werkt.", "Such a ticker (clock) sets the beat a computer works to."],
  ],
  'het-geheugenvakje': [
    ["Een geheugenvakje (flipflop) onthoudt één bit.", "A memory cell (flip-flop) remembers one bit."],
    ["Het kijkt alleen naar de ingang op het moment van het seintje (de klok).", "It only looks at the input at the moment of the signal (the clock)."],
    ["Daarna mag de ingang veranderen: het vakje houdt vast wat het zag.", "After that the input may change: the cell keeps what it saw."],
  ],
  'de-teller': [
    ["Een teller onthoudt een getal en telt bij elke tik er één bij op.", "A counter remembers a number and adds one with each tick."],
    ["Je leest het getal af uit vier lampjes: 1, 2, 4 en 8.", "You read the number from four lights: 1, 2, 4 and 8."],
    ["Een computer houdt met een teller bij welke programmastap aan de beurt is.", "A computer uses a counter to keep track of which program step is next."],
  ],
  'het-getal-dat-blijft-staan': [
    ["Vier geheugenvakjes naast elkaar bewaren één heel getal.", "Four memory cells side by side store a whole number."],
    ["Ze krijgen hetzelfde seintje en kijken dus tegelijk.", "They get the same signal, so they look at the same time."],
    ["Zo’n rij vakjes heet een register.", "Such a row of cells is called a register."],
  ],
  'plus-en-min': [
    ["Aftrekken is optellen met een trucje.", "Subtracting is adding with a trick."],
    ["Keer alle bits van B om en tel er 1 bij: dan trekt de opteller af.", "Flip all the bits of B and add 1: then the adder subtracts."],
    ["ANDERS-poorten (XOR) kunnen B omkeren als de knop Aftrekken aan staat.", "XOR gates can flip B when the Subtract switch is on."],
  ],
  'de-computer-op-je-scherm': [
    ["Een computer bestaat uit een tikker, een teller, een geheugen, een rekenblok en een register.", "A computer consists of a ticker, a counter, a memory, an arithmetic block and a register."],
    ["Een programma is een lijst opdrachten in het geheugen.", "A program is a list of instructions in memory."],
    ["Verander je het programma, dan doet dezelfde computer iets anders.", "Change the program and the same computer does something else."],
  ],
  'eerste-programma': [
    ["De teller kiest bij elke stap één draadje, en dat draadje kiest de handeling.", "At each step the counter picks one wire, and that wire picks the action."],
    ["Het werkgetal blijft in een register staan tot de volgende opdracht het verandert.", "The working number stays in a register until the next instruction changes it."],
    ["De antwoordlampjes nemen het werkgetal pas over bij de opdracht Toon.", "The answer lights only take the working number at the Show instruction."],
  ],
  'rekenen-tot-255': [
    ["Twee optellers achter elkaar rekenen met acht bits: getallen tot 255.", "Two adders in a row calculate with eight bits: numbers up to 255."],
    ["Wat niet in de eerste past, reist over één draadje naar de tweede.", "What does not fit in the first travels over one wire to the second."],
    ["Hetzelfde rekenhart kan optellen en aftrekken.", "The same arithmetic heart can add and subtract."],
  ],
  'de-telmachine': [
    ["Een rekenmachine onthoudt een tussenantwoord in een geheugen: de accumulator.", "A calculator keeps an intermediate answer in a memory: the accumulator."],
    ["Bij elke druk op = neemt de accumulator de nieuwe uitkomst over.", "With each press of = the accumulator takes the new result."],
    ["Zo kun je steeds een getal erbij optellen of eraf halen.", "That way you can keep adding or subtracting a number."],
  ],
  'keer-met-de-tikker': [
    ["Keer is vaak optellen: 3 × 5 is 5 + 5 + 5.", "Multiplying is adding many times: 3 × 5 is 5 + 5 + 5."],
    ["Een teller houdt bij hoe vaak er nog opgeteld moet worden.", "A counter keeps track of how many more additions are needed."],
    ["Een computer werkt in kleine stapjes, in de maat van de klok.", "A computer works in small steps, to the beat of the clock."],
  ],
  'delen-met-rest': [
    ["Delen is vaak aftrekken: hoe vaak past B in het getal?", "Dividing is subtracting many times: how often does B fit into the number?"],
    ["De teller telt hoe vaak het lukt: dat is het antwoord.", "The counter counts how often it works: that is the answer."],
    ["Wat overblijft in het geheugen is de rest.", "What is left in memory is the remainder."],
  ],
  'drie-cijfers-op-een-rij': [
    ["Van lampjestaal (binair) naar gewone cijfers gaat door te tellen.", "Going from light language (binary) to ordinary digits is done by counting."],
    ["Tientellers tellen op terwijl een kopie van het getal aftelt.", "Decimal counters count up while a copy of the number counts down."],
    ["Een vasthouder laat het oude antwoord staan tot het nieuwe klaar is, zodat niets flikkert.", "A holder keeps the old answer until the new one is ready, so nothing flickers."],
  ],
  'de-rekenmachine-van-255': [
    ["Een knop zet een paar bits in een geheugenvakje: dat is de opdracht.", "A button puts a few bits in a memory cell: that is the instruction."],
    ["De besturing kijkt naar die bits en kiest optellen, aftrekken, keer of delen.", "The control looks at those bits and chooses add, subtract, multiply or divide."],
    ["Een rekenmachine is gemaakt van blokjes die je allemaal al kent.", "A calculator is made of blocks you already know."],
  ],
  'de-geheugenchip': [
    ["Een geheugen is een kast met genummerde laatjes; het nummer heet het adres.", "A memory is a cabinet of numbered drawers; the number is called the address."],
    ["De bus is een rij gedeelde draadjes waarover getallen reizen.", "The bus is a row of shared wires that numbers travel over."],
    ["Er mag altijd maar één blokje tegelijk op de bus praten.", "Only one block at a time may talk on the bus."],
  ],
  'de-programmateller': [
    ["De programmateller wijst de plek in het geheugen aan waar de volgende opdracht staat.", "The program counter points to the place in memory where the next instruction is."],
    ["Bij elke tik telt hij één verder, zo leest de computer zijn programma plek voor plek.", "With each tick it counts one further, so the computer reads its program place by place."],
    ["Een kiezer (multiplexer) kiest welke van twee ingangen wordt doorgegeven.", "A selector (multiplexer) chooses which of two inputs is passed on."],
  ],
  'halen-en-doen': [
    ["Een computer doet steeds twee dingen om en om: opdracht halen en opdracht doen.", "A computer keeps doing two things in turn: fetch an instruction and execute it."],
    ["Dat heet de opdrachtcyclus.", "That is called the instruction cycle."],
    ["De opgehaalde opdracht staat in een eigen register, zodat hij blijft staan terwijl hij wordt uitgevoerd.", "The fetched instruction sits in its own register, so it stays put while it runs."],
  ],
  'de-vertaler': [
    ["Een opdracht is een getal: de ene helft zegt wat er moet gebeuren, de andere helft waar.", "An instruction is a number: one half says what to do, the other half where."],
    ["De vertaler (decoder) maakt van het opdrachtnummer één stuurdraadje.", "The translator (decoder) turns the instruction number into one control wire."],
    ["Met Laad en Toon kan de computer een getal uit het geheugen halen en laten zien.", "With Load and Show the computer can fetch a number from memory and show it."],
  ],
  'rekenen-uit-het-geheugen': [
    ["Het rekenhart (ALU) rekent met het werkgetal en een getal uit het geheugen.", "The arithmetic heart (ALU) calculates with the working number and a number from memory."],
    ["De uitkomst gaat terug in het werkgetal.", "The result goes back into the working number."],
    ["Bij Plus en Min laat de kiezer de som door; bij andere opdrachten niet.", "With Plus and Minus the selector passes the sum on; with other instructions it does not."],
  ],
  'springen-bewaren-en-stoppen': [
    ["Bewaar zet het werkgetal terug in het geheugen.", "Store puts the working number back into memory."],
    ["Spring zet de programmateller op een nieuwe plek, zodat het programma kan herhalen.", "Jump sets the program counter to a new place, so the program can repeat."],
    ["Een vlaggetje zegt of de laatste som over de rand ging, zodat de computer kan beslissen.", "A flag says whether the last sum went over the edge, so the computer can decide."],
  ],
  'jouw-programma': [
    ["Met een paar simpele opdrachten kan een computer alles, als je ze slim achter elkaar zet.", "With a few simple instructions a computer can do anything, if you put them in a clever order."],
    ["Een lus herhaalt stappen; zo maak je keer uit optellen.", "A loop repeats steps; that is how you make multiplication from addition."],
    ["Zo werkt alle software: kleine opdrachten, heel vaak achter elkaar.", "All software works like this: small instructions, many times in a row."],
  ],
  'geheugen-dat-blijft': [
    ["Werkgeheugen (RAM) vergeet alles zonder stroom.", "Working memory (RAM) forgets everything without power."],
    ["Een EEPROM sluit elke bit op als lading achter een isolerend laagje, en houdt hem vast zonder stroom.", "An EEPROM locks each bit away as charge behind an insulating layer, and keeps it without power."],
    ["De SSD in een laptop werkt met hetzelfde idee.", "The SSD in a laptop works on the same idea."],
  ],
  'het-toetsenbord': [
    ["Elke toets wordt een getal.", "Every key becomes a number."],
    ["Toetsenchips maken van de ingedrukte toets een nummer van vier bits en melden dat er een toets is.", "Keyboard chips turn the pressed key into a four-bit number and signal that a key was pressed."],
    ["Twee toetsen na elkaar vullen één getal van acht bits: eerst de opdracht, dan de plek.", "Two keys in a row fill one eight-bit number: first the instruction, then the place."],
  ],
  'het-lettervenster': [
    ["Voor een computer is een letter een getal: H is 72.", "To a computer a letter is a number: H is 72."],
    ["Een scherm heeft een eigen chipje dat bij elk getal de letter tekent.", "A display has its own little chip that draws the letter for each number."],
    ["Met commando’s zet je het scherm aan, maak je het leeg of ga je naar de volgende regel.", "With commands you switch the display on, clear it or move to the next line."],
  ],
  'spring-als-nul': [
    ["De nul-vlag zegt of het werkgetal 0 is.", "The zero flag says whether the working number is 0."],
    ["OF-poorten (OR) kijken samen naar alle bits: staat er nergens een 1, dan is het getal 0.", "OR gates look at all bits together: if there is no 1 anywhere, the number is 0."],
    ["Met Spring als nul stopt een lus precies op tijd.", "With Jump if zero a loop stops exactly on time."],
  ],
  'pc-processor': [
    ["Een laptopprocessor doet hetzelfde als jouw computer: halen en doen, tik na tik.", "A laptop processor does the same as your computer: fetch and execute, tick after tick."],
    ["Gigahertz zegt hoe snel hij tikt: miljarden keren per seconde.", "Gigahertz says how fast it ticks: billions of times a second."],
    ["64-bit betekent dat hij met 64 bits tegelijk rekent, en kernen zijn meerdere processors in één chip.", "64-bit means it calculates with 64 bits at once, and cores are several processors in one chip."],
  ],
  'pc-microcode': [
    ["Microcode is een tabel in een geheugenchip die per opdracht zegt welke stuurdraadjes aan gaan.", "Microcode is a table in a memory chip that says which control wires turn on for each instruction."],
    ["Het adres is de opdracht en de stap; elk bit van het getal is één draadje.", "The address is the instruction and the step; each bit of the number is one wire."],
    ["Met microcode kan een opdracht meer stappen duren dan alleen halen en doen.", "With microcode an instruction can take more steps than just fetch and execute."],
  ],
  'pc-werkgeheugen': [
    ["Jouw geheugenchip (SRAM) houdt bits vast met poortwachters die elkaar vasthouden.", "Your memory chip (SRAM) holds bits with gatekeepers that hold each other."],
    ["Het werkgeheugen van een pc (DRAM) bewaart elk bit in een piepklein emmertje (condensator).", "A PC’s working memory (DRAM) keeps each bit in a tiny bucket (capacitor)."],
    ["Die emmertjes lekken, dus het geheugen ververst ze steeds.", "Those buckets leak, so the memory keeps refreshing them."],
  ],
  'het-lekkende-emmertje': [
    ["Een emmertje (condensator) bewaart een 1 als lading.", "A bucket (capacitor) stores a 1 as charge."],
    ["Via een stroomrem lekt die lading langzaam weg, en dan wordt de 1 een 0.", "Through a brake that charge slowly leaks away, and then the 1 becomes a 0."],
    ["Daarom leest werkgeheugen elk bit vaak uit en vult het de volle emmertjes bij: verversen.", "That is why working memory reads each bit often and tops up the full buckets: refreshing."],
  ],
  'pc-opslag': [
    ["Opslag onthoudt zonder stroom; werkgeheugen niet.", "Storage remembers without power; working memory does not."],
    ["Een SSD sluit elektronen op in flashgeheugen; een harde schijf gebruikt piepkleine magneetjes.", "An SSD traps electrons in flash memory; a hard disk uses tiny magnets."],
    ["Opslag is veel trager, daarom kopieert een laptop een programma eerst naar het werkgeheugen.", "Storage is much slower, so a laptop first copies a program into working memory."],
  ],
  'pc-moederbord': [
    ["Het moederbord is een grote printplaat waar alle onderdelen van een pc op komen.", "The motherboard is a big circuit board that all parts of a PC go on."],
    ["De processor zit in een voetje (socket), het werkgeheugen in sleuven en de SSD in een M.2-sleufje.", "The processor sits in a socket, working memory in slots and the SSD in an M.2 slot."],
    ["Over bussen op het moederbord reizen getallen, net als op jouw prikbord.", "Numbers travel over buses on the motherboard, just like on your board."],
  ],
  'pc-voeding-en-warmte': [
    ["De voeding maakt van 230 volt wisselstroom een paar volt gelijkstroom.", "The power supply turns 230 volts of alternating current into a few volts of direct current."],
    ["Watt is spanning keer stroom: hoeveel energie per seconde.", "Watts are voltage times current: how much energy per second."],
    ["Bijna alle stroom in een chip wordt warmte, daarom zijn er koelers en ventilatoren.", "Almost all the current in a chip becomes heat, which is why there are coolers and fans."],
  ],
  'pc-scherm-en-videokaart': [
    ["Een scherm bestaat uit miljoenen puntjes (pixels), elk een paar getallen in het schermgeheugen.", "A screen is made of millions of dots (pixels), each a few numbers in screen memory."],
    ["Een videokaart (GPU) heeft duizenden kleine rekenblokken die tegelijk werken.", "A graphics card (GPU) has thousands of small arithmetic blocks that work at the same time."],
    ["AI draait op videokaarten, omdat een model vooral heel veel eenvoudige sommen tegelijk is.", "AI runs on graphics cards because a model is mostly a huge number of simple sums at once."],
  ],
  'pc-opstarten': [
    ["Een processor begint na het aanzetten altijd op één vaste plek.", "After switching on, a processor always starts at one fixed place."],
    ["Daar staat de opstartchip (BIOS of UEFI), die het geheugen test en de SSD zoekt.", "That is where the boot chip (BIOS or UEFI) is, which tests memory and looks for the SSD."],
    ["Daarna laadt hij het besturingssysteem: opstarten is een ketting van steeds grotere programma’s.", "Then it loads the operating system: booting is a chain of ever larger programs."],
  ],
  'pc-samenstellen': [
    ["Een pc heeft altijd een processor met koeler, moederbord, werkgeheugen, opslag, voeding en kast.", "A PC always has a processor with cooler, motherboard, working memory, storage, power supply and case."],
    ["De socket en de soort werkgeheugen (DDR4 of DDR5) moeten bij het moederbord passen.", "The socket and the type of working memory (DDR4 or DDR5) must match the motherboard."],
    ["Kies een voeding met ongeveer een derde meer watt dan de onderdelen samen gebruiken.", "Choose a power supply with about a third more watts than the parts use together."],
  ],
  'ai-van-woorden-naar-getallen': [
    ["Elke opdracht voor de processor is een getal, net als de plek waar het getal staat.", "Every instruction for the processor is a number, just like the place the number is stored."],
    ["Een compiler is een programma dat woorden van programmeurs vertaalt naar opdrachtgetallen.", "A compiler is a program that translates programmers’ words into instruction numbers."],
    ["Elke programmeertaal wordt uiteindelijk opdrachtgetallen voor dezelfde processor.", "Every programming language ends up as instruction numbers for the same processor."],
  ],
  'ai-het-besturingssysteem': [
    ["Een processor doet één ding tegelijk, maar wisselt heel snel tussen programma’s.", "A processor does one thing at a time, but switches very quickly between programs."],
    ["Het besturingssysteem verdeelt de beurten: elk programma krijgt een paar duizendste seconde.", "The operating system shares out the turns: each program gets a few thousandths of a second."],
    ["Bij elke wissel schrijft de processor op waar het programma was, en dat kost tijd.", "At each switch the processor writes down where the program was, and that takes time."],
  ],
  'ai-wat-een-bestand-is': [
    ["Een bestand is een rij getallen van 0 tot en met 255, met een naam.", "A file is a row of numbers from 0 to 255, with a name."],
    ["Het bestandsformaat is de afspraak die zegt of die getallen letters, kleuren of geluid zijn.", "The file format is the agreement that says whether those numbers are letters, colours or sound."],
    ["De vaste getallen aan het begin zeggen wat voor bestand het is, ook als de naam niet klopt.", "The fixed numbers at the start say what kind of file it is, even when the name is wrong."],
  ],
  'ai-een-app-krijgt-geheugen': [
    ["Alle apps delen hetzelfde werkgeheugen, en vragen het besturingssysteem om een eigen stuk.", "All apps share the same working memory, and ask the operating system for a piece of their own."],
    ["De processor controleert bij elke plek of die bij de app hoort: een muur om elke app.", "The processor checks for every place whether it belongs to the app: a wall around every app."],
    ["Schrijft een app buiten zijn muur, dan stopt alleen die app en lopen de andere door.", "If an app writes outside its wall, only that app stops and the others carry on."],
  ],
  'ai-hoe-een-spel-een-wereld-tekent': [
    ["Een spel tekent zestig keer per seconde een nieuw stilstaand beeld, want het hangt af van wat jij doet.", "A game draws a new still picture sixty times a second, because it depends on what you do."],
    ["Alles in een spelwereld is gemaakt van driehoekjes, met drie getallen per hoekpunt.", "Everything in a game world is made of triangles, with three numbers per corner."],
    ["Een videokaart kleurt met duizenden kleine kernen alle puntjes van het scherm tegelijk.", "A graphics card colours all the dots of the screen at once with thousands of small cores."],
  ],
  'reken-schakelaar-en-lampje': [
    ["Een lampje is aan (1) of uit (0).", "A light is on (1) or off (0)."],
    ["Twee schakelaars na elkaar moeten allebei dicht: dat is EN (AND).", "Two switches one after the other must both be closed: that is AND."],
    ["Twee schakelaars naast elkaar: één is genoeg, dat is OF (OR).", "Two switches side by side: one is enough, that is OR."],
  ],
  'reken-lampjes-zijn-getallen': [
    ["Met lampjes naast elkaar kun je verder tellen dan 1.", "With lights side by side you can count beyond 1."],
    ["Elk lampje is dubbel zoveel waard als zijn rechterbuur: 1, 2, 4, 8.", "Each light is worth double its right-hand neighbour: 1, 2, 4, 8."],
    ["Tel de waarden van de brandende lampjes op, en je hebt het getal.", "Add the values of the lights that are on and you have the number."],
  ],
  'reken-optellen': [
    ["Met lampjes tel je kolom voor kolom op, van rechts naar links.", "With lights you add column by column, from right to left."],
    ["1 + 1 past niet in één lampje: je schrijft 0 op en geeft 1 door aan de buurman.", "1 + 1 does not fit in one light: you write 0 and pass 1 to the neighbour."],
    ["ANDERS (XOR) geeft het cijfer, EN (AND) geeft wat je doorgeeft.", "XOR gives the digit, AND gives what you carry."],
  ],
  'reken-aftrekken': [
    ["Aftrekken gaat ook kolom voor kolom.", "Subtracting also goes column by column."],
    ["Bij 0 − 1 leen je 1 van de buurman links; die is daar 2 waard.", "With 0 − 1 you borrow 1 from the neighbour on the left; there it is worth 2."],
    ["Een chip trekt af door B om te keren, er 1 bij te tellen en dan op te tellen.", "A chip subtracts by flipping B, adding 1 and then adding."],
  ],
  'reken-keer': [
    ["Keer is vaak optellen: 3 × 5 is 5 + 5 + 5.", "Multiplying is adding often: 3 × 5 is 5 + 5 + 5."],
    ["Een teller telt af hoe vaak er nog opgeteld moet worden.", "A counter counts down how many more additions are needed."],
    ["Keer 2 is alle lampjes één plek naar links schuiven.", "Times 2 is shifting all lights one place to the left."],
  ],
  'reken-delen': [
    ["Delen is vragen hoe vaak een getal past: haal het eraf zolang het kan.", "Dividing asks how often a number fits: take it away as long as you can."],
    ["De teller telt hoe vaak het lukt, en wat overblijft is de rest.", "The counter counts how often it works, and what is left is the remainder."],
    ["Delen door 2 is alle lampjes één plek naar rechts schuiven.", "Dividing by 2 is shifting all lights one place to the right."],
  ],
  'de-omkeerder': [
    ["Een omkeerder doet het omgekeerde van zijn ingang: NIET (NOT).", "An inverter does the opposite of its input: NOT."],
    ["Druk je, dan gaat het stroomdeurtje open en neemt de stroom de makkelijke weg langs het lampje.", "When you press, the valve opens and current takes the easy path around the light."],
    ["Met één stroomdeurtje maak je zo een lampje dat uitgaat als je drukt.", "With one valve you make a light that goes off when you press."],
  ],
  'het-rustlampje': [
    ["Stroomdeurtjes naast elkaar geven de stroom meer wegen.", "Valves side by side give the current more paths."],
    ["Eén open deurtje is dan genoeg om het lampje uit te zetten.", "One open valve is then enough to switch the light off."],
    ["Dat is een NOF-poort (NOR): alleen ja als niemand drukt.", "That is a NOR gate: yes only when nobody presses."],
  ],
  'het-slot-zonder-chip': [
    ["Stroomdeurtjes achter elkaar maken een NEN-poort (NAND): nee als beide knoppen zijn ingedrukt.", "Valves in a row make a NAND gate: no when both buttons are pressed."],
    ["Een omkeerder erachter maakt van NEN een EN-poort (AND).", "An inverter after it turns NAND into an AND gate."],
    ["Dit is precies wat er in een 74HC08 zit, alleen veel kleiner.", "This is exactly what is inside a 74HC08, only much smaller."],
  ],
  'de-bel-voor-en-achter': [
    ["Twee stroomdeurtjes naast elkaar maken een NOF-poort (NOR).", "Two valves side by side make a NOR gate."],
    ["Een omkeerder erachter maakt er een OF-poort (OR) van: ja als één of allebei drukken.", "An inverter after it makes an OR gate: yes when one or both press."],
    ["Zo zit een OF-poort in de 74HC32 van binnen in elkaar.", "That is how an OR gate inside the 74HC32 is put together."],
  ],
  'de-traplamp-zonder-chip': [
    ["ANDERS (XOR) betekent: uit als beide gelijk staan, aan als ze verschillen.", "XOR means: off when both are the same, on when they differ."],
    ["Voor allebei uit en allebei aan bouw je elk een eigen weg langs het lampje.", "For both off and both on you build a separate path around the light."],
    ["Vijf stroomdeurtjes samen maken zo een ANDERS-poort, zoals in de 74HC86.", "Together five valves make an XOR gate this way, as in the 74HC86."],
  ],
  'de-traplamp-uit-vier-nen-poorten': [
    ["Met alleen NEN-poorten (NAND) kun je elke andere poort maken.", "With only NAND gates you can make any other gate."],
    ["Vier NEN-poorten samen vormen een ANDERS-poort (XOR).", "Four NAND gates together form an XOR gate."],
    ["Daarom kun je met één soort poort een hele computer bouwen.", "That is why you can build a whole computer with one kind of gate."],
  ],
  'optellen-zonder-chip': [
    ["Een halve opteller (half adder) is een ANDERS-poort (XOR) en een EN-poort (AND) naast elkaar.", "A half adder is an XOR gate and an AND gate side by side."],
    ["Beide poorten kun je uit stroomdeurtjes maken: samen acht.", "You can make both gates from valves: eight in total."],
    ["Zo zie je dat rekenen in een chip niets anders is dan stroomdeurtjes.", "That shows calculating in a chip is nothing more than valves."],
  ],
  'onthouden-zonder-chip': [
    ["Twee omkeerders die elkaar sturen onthouden één bit.", "Two inverters that control each other remember one bit."],
    ["Staat de ene open, dan blijft de andere dicht, en andersom.", "If one is open the other stays closed, and the other way round."],
    ["Dat kringetje is het hart van elk geheugen.", "That little loop is the heart of every memory."],
  ],
  'het-geheugenvakje-zonder-chip': [
    ["Een geheugenvakje is drie kringetjes van NEN-poorten (NAND).", "A memory cell is three little loops of NAND gates."],
    ["Twee kringetjes letten op de klok en laten alleen op het seintje iets door.", "Two loops watch the clock and only let something through on the signal."],
    ["Het derde kringetje houdt het bit vast, zoals in de 74HC74.", "The third loop holds the bit, as in the 74HC74."],
  ],
  'een-geheugen-met-twee-plekken': [
    ["Een geheugen is een rij plekken, en elke plek heeft een nummer: het adres.", "A memory is a row of places, and each place has a number: the address."],
    ["Het adres kiest welke plek je leest, en bij schrijven welke plek het nieuwe bit krijgt.", "The address chooses which place you read, and when writing which place gets the new bit."],
    ["Een echte geheugenchip werkt precies zo, alleen met veel meer plekken van acht bits.", "A real memory chip works exactly like this, only with many more eight-bit places."],
  ],
  'de-teller-zonder-chip': [
    ["Een teller is een rij geheugenvakjes die op dezelfde tik letten.", "A counter is a row of memory cells that watch the same tick."],
    ["Het eerste vakje klapt bij elke tik om.", "The first cell flips at every tick."],
    ["Een volgend vakje klapt alleen om als alle vakjes ervoor op 1 staan; daar zorgen EN-poorten (AND) voor.", "A later cell only flips when all cells before it are 1; AND gates take care of that."],
  ],
  'op-en-af-tellen-zonder-chip': [
    ["Omlaag tellen is omhoog tellen met de vakjes omgedraaid.", "Counting down is counting up with the cells flipped."],
    ["Een ANDERS-poort (XOR) met de richting doet dat omdraaien.", "An XOR gate with the direction does that flipping."],
    ["Zo kan één teller met één draadje omhoog of omlaag tellen, zoals de 74HC193.", "That way one counter can count up or down with one wire, like the 74HC193."],
  ],
  'de-stappenteller-zonder-chip': [
    ["Geheugenvakjes in een kring lopen langs vaste standen.", "Memory cells in a ring move through fixed states."],
    ["Elke EN-poort (AND) herkent één stand en laat zijn lampje branden.", "Each AND gate recognises one state and lights its light."],
    ["Zo wijst een stappenteller bij elke tik de volgende stap aan, zoals de 74HC4017.", "That way a step counter points to the next step at each tick, like the 74HC4017."],
  ],
  'de-kiezer-zonder-chip': [
    ["Een kiezer (multiplexer) heeft twee wegen die om de beurt open zijn.", "A selector (multiplexer) has two paths that are open in turn."],
    ["Het draadje Kies bepaalt of A of B wordt doorgegeven.", "The Select wire decides whether A or B is passed on."],
    ["Vier kiezers naast elkaar kiezen tussen twee getallen van vier bits, zoals de 74HC157.", "Four selectors side by side choose between two four-bit numbers, like the 74HC157."],
  ],
  'de-vertaler-zonder-chip': [
    ["Een vertaler (decoder) maakt van een getal één draadje per getal.", "A translator (decoder) turns a number into one wire per number."],
    ["Voor elk getal kijkt één EN-poort (AND) naar precies die combinatie van draadjes.", "For each number one AND gate looks at exactly that combination of wires."],
    ["De 74HC138 doet dit voor acht uitgangen, en daar wordt de gekozen uitgang 0.", "The 74HC138 does this for eight outputs, and there the chosen output becomes 0."],
  ],
  'de-toetsenchip-zonder-chip': [
    ["Een toetsenvertaler geeft voorrang aan de hoogste ingedrukte toets.", "A key encoder gives priority to the highest key pressed."],
    ["OF-poorten (OR) maken daarna het nummer van die toets.", "OR gates then make the number of that key."],
    ["Zo worden drie toetsen één getal van twee bits, zoals in de 74HC148.", "That way three keys become one two-bit number, as in the 74HC148."],
  ],
  'het-cijferblokje-zonder-chip': [
    ["Voor elk streepje van een cijfer zoek je uit bij welke cijfers het brandt.", "For each segment of a digit you work out for which digits it lights up."],
    ["Daarvoor maak je een poortje: soms een draadje, soms een omkeerder, soms een OF-poort (OR).", "You make a little gate for that: sometimes a wire, sometimes an inverter, sometimes an OR gate."],
    ["De 74HC4511 doet hetzelfde voor alle zeven streepjes, met meer poorten.", "The 74HC4511 does the same for all seven segments, with more gates."],
  ],
  'het-poortje-zonder-chip': [
    ["Op een bus praten veel onderdelen over hetzelfde draadje, maar om de beurt.", "On a bus many parts talk over the same wire, but in turn."],
    ["Een poortje dat dicht staat laat het draadje helemaal los.", "A gate that is closed lets go of the wire completely."],
    ["Zo voorkom je dat twee zenders tegelijk praten, zoals de 74HC245 doet.", "That stops two senders talking at once, as the 74HC245 does."],
  ],
  'de-volle-opteller-zonder-chip': [
    ["Een volle opteller (full adder) telt drie bits op: A, B en de 1 die van rechts binnenkomt.", "A full adder adds three bits: A, B and the 1 coming in from the right."],
    ["Hij bestaat uit twee halve optellers en een OF-poort (OR).", "It consists of two half adders and an OR gate."],
    ["Vier op een rij tellen tot 15, zoals in de 74HC283.", "Four in a row count to 15, as in the 74HC283."],
  ],
  'de-tikker-zonder-555': [
    ["Een klok is iets dat zichzelf steeds omzet.", "A clock is something that keeps switching itself over."],
    ["Een emmertje (condensator) en een stroomrem bepalen het tempo.", "A bucket (capacitor) and a brake set the pace."],
    ["Een omkeerder met drempel klapt pas om bij een duidelijke spanning, zodat hij niet twijfelt.", "An inverter with a threshold only flips at a clear voltage, so it does not hesitate."],
  ],
  'diep-een-stroomrem-van-potlood': [
    ["Grafiet uit een potlood geleidt stroom, maar minder goed dan koper.", "Graphite from a pencil conducts current, but less well than copper."],
    ["Hoe langer en dunner de weg, hoe meer de stroom wordt afgeremd.", "The longer and thinner the path, the more the current is braked."],
    ["Een echte stroomrem is een staafje met een laagje koolstof of metaal en een spiraal erin.", "A real brake is a little rod with a layer of carbon or metal and a spiral cut into it."],
  ],
  'diep-een-schakelaar-van-een-paperclip': [
    ["Een schakelaar is twee stukjes metaal die elkaar wel of niet raken.", "A switch is two bits of metal that touch or do not touch."],
    ["Schakelaars achter elkaar zijn EN (AND): ze moeten allebei dicht.", "Switches in a row are AND: they must both be closed."],
    ["Schakelaars naast elkaar zijn OF (OR): één dichte is genoeg.", "Switches side by side are OR: one closed switch is enough."],
  ],
  'diep-een-relais-van-een-spijker': [
    ["Stroom door een draad maakt een magneet; om een spijker gewikkeld wordt die sterk.", "Current through a wire makes a magnet; wound around a nail it becomes strong."],
    ["De kracht hangt af van het aantal windingen keer de stroom.", "The strength depends on the number of turns times the current."],
    ["Een relais is een schakelaar die door zo’n elektromagneet wordt omgezet.", "A relay is a switch that such an electromagnet turns over."],
  ],
  'diep-een-poort-van-relais': [
    ["Een relais is een poort met één ingang: de spoel is de ingang, het contact de uitgang.", "A relay is a gate with one input: the coil is the input, the contact the output."],
    ["Met het rustcontact maak je een NIET-poort (NOT).", "With the resting contact you make a NOT gate."],
    ["De eerste computers, zoals de Z3 uit 1941, waren van relais gemaakt.", "The first computers, such as the Z3 from 1941, were made of relays."],
  ],
  'diep-zo-maak-je-een-transistor': [
    ["Uit zand maak je heel zuiver silicium.", "From sand you make very pure silicon."],
    ["Een snufje fosfor maakt het N, een snufje boor maakt het P.", "A pinch of phosphorus makes it N, a pinch of boron makes it P."],
    ["Drie laagjes N, P en N vormen een stroomdeurtje (transistor); de basis in het midden opent de weg.", "Three layers N, P and N form a valve (transistor); the base in the middle opens the way."],
  ],
  'diep-zo-maak-je-een-chip': [
    ["Een chip begint als een dunne plak zuiver silicium (wafer).", "A chip starts as a thin slice of pure silicon (wafer)."],
    ["Licht door een masker tekent elke laag, zoals een stempel.", "Light through a mask draws each layer, like a stamp."],
    ["Laag op laag komen eerst de stroomdeurtjes en dan de koperen draadjes ertussen.", "Layer by layer come first the valves and then the copper wires between them."],
  ],
  'diep-zo-werkt-een-lettervenster': [
    ["Een lichtfilter laat alleen licht door dat in één richting golft.", "A light filter only lets through light that waves in one direction."],
    ["Vloeibaar kristal tussen twee filters draait het licht mee, zodat het toch doorkomt.", "Liquid crystal between two filters turns the light, so it still gets through."],
    ["Spanning zet de kristalstaafjes recht: dan blijft het puntje donker.", "Voltage straightens the crystal rods: then the dot stays dark."],
  ],
  'diep-zo-onthoudt-een-eeprom': [
    ["Een EEPROM-vakje is een stroomdeurtje met een extra, zwevende poort.", "An EEPROM cell is a valve with an extra, floating gate."],
    ["Met hoge spanning duw je elektronen door een heel dun laagje op die poort: tunnelen.", "With a high voltage you push electrons through a very thin layer onto that gate: tunnelling."],
    ["Elektronen op de zwevende poort houden het deurtje dicht, jarenlang en zonder stroom.", "Electrons on the floating gate keep the valve closed, for years and without power."],
  ],
  'vak-de-wetten-van-stroom': [
    ["De wet van Ohm: spanning is stroom keer weerstand.", "Ohm’s law: voltage is current times resistance."],
    ["Stroom verdwijnt nergens: bij een splitsing is wat erin gaat samen wat eruit komt.", "Current never disappears: at a junction what goes in equals what comes out."],
    ["Rondom een rondje tellen alle spanningen op tot de spanning van de batterij.", "Around a loop all voltages add up to the battery voltage."],
  ],
  'vak-rekenen-met-poorten': [
    ["Met de rekenkunde van Boole schrijf je poorten als sommen met alleen 0 en 1.", "With Boolean algebra you write gates as sums with only 0 and 1."],
    ["De regel van De Morgan: niet allebei is hetzelfde als A uit of B uit.", "De Morgan’s rule: not both is the same as A off or B off."],
    ["Van een waarheidstabel maak je een formule, en met rekenregels maak je die korter.", "From a truth table you make a formula, and with rules you make it shorter."],
  ],
  'vak-hoe-snel-kan-een-schakeling': [
    ["Een poort reageert nooit meteen: elk stroomdeurtje heeft even tijd nodig.", "A gate never responds instantly: each valve needs a moment."],
    ["Het langste pad van poorten tussen twee geheugenvakjes bepaalt hoe snel de klok mag.", "The longest path of gates between two memory cells decides how fast the clock may go."],
    ["Extra geheugenvakjes halverwege hakken het pad in stukken, zodat de klok sneller kan.", "Extra memory cells halfway chop the path into pieces, so the clock can go faster."],
  ],
  'vak-poorten-van-binnen': [
    ["In een chip zitten twee soorten stroomdeurtjes: één soort naar plus, één soort naar min.", "A chip has two kinds of valves: one kind to plus, one kind to minus."],
    ["Er is altijd maar één kant open, dus de uitgang is 0 of 1.", "Only one side is ever open, so the output is 0 or 1."],
    ["Een NEN-poort (NAND) is vier deurtjes; een EN-poort (AND) heeft er zes nodig.", "A NAND gate is four valves; an AND gate needs six."],
  ],
  'vak-van-woorden-naar-opdrachtgetallen': [
    ["Een opdrachtgetal heeft vakjes: welke opdracht en welke plek.", "An instruction number has fields: which instruction and which place."],
    ["De bovenste bits gaan naar de vertaler, die de juiste stuurdraden aanzet.", "The top bits go to the translator, which switches on the right control wires."],
    ["Een assembler is een programma dat woorden als Laad 14 in die vakjes invult.", "An assembler is a program that fills those fields from words like Load 14."],
  ],
  'vak-geheugen-en-bussen': [
    ["Elke adresdraad verdubbelt het aantal plekken in het geheugen.", "Each address wire doubles the number of places in memory."],
    ["Op een bus mag er maar één praten; de andere uitgangen staan los.", "Only one may talk on a bus; the other outputs are let go."],
    ["Breedte keer snelheid bepaalt hoeveel er per seconde door een bus kan.", "Width times speed decides how much can pass through a bus per second."],
  ],
  'vak-condensatoren-en-tijd': [
    ["Een condensator is een emmertje voor lading; de capaciteit meet je in farad.", "A capacitor is a bucket for charge; its capacity is measured in farads."],
    ["Stroomrem keer emmertje geeft een tijd: de tijdconstante (RC).", "Brake times bucket gives a time: the time constant (RC)."],
    ["Daarmee reken je vertragingen en klokken uit, en een condensator bij elke chip vangt stroompieken op.", "With it you work out delays and clocks, and a capacitor at each chip catches current spikes."],
  ],
  'vak-toestandsmachines': [
    ["Een toestandsmachine onthoudt in welke toestand hij is, zoals een verkeerslicht.", "A state machine remembers which state it is in, like a traffic light."],
    ["Uit de toestand en de ingang volgt de volgende toestand, en dat schrijf je in een tabel.", "The state and the input give the next state, and you write that in a table."],
    ["Met n geheugenvakjes onthoud je 2 tot de macht n toestanden.", "With n memory cells you can remember 2 to the power n states."],
  ],
  'vak-printplaten': [
    ["Een printplaat heeft koperen sporen in plaats van losse draadjes.", "A circuit board has copper tracks instead of loose wires."],
    ["Een spoor is ook een stroomrem: hoe breder en korter, hoe minder warmte.", "A track is also a brake: the wider and shorter, the less heat."],
    ["Een hele laag als min houdt de terugweg kort en vangt minder storing op.", "A whole layer as minus keeps the return path short and picks up less interference."],
  ],
  'vak-chips-die-met-elkaar-praten': [
    ["Chips sturen bits vaak na elkaar over één draad, volgens afspraken.", "Chips often send bits one after another over a single wire, following agreements."],
    ["UART gebruikt een startbit en een stopbit; I2C praat met adressen over twee draden.", "UART uses a start bit and a stop bit; I2C talks with addresses over two wires."],
    ["SPI is sneller met een klok en een kiesdraad, en een extra bit kan fouten ontdekken.", "SPI is faster with a clock and a select wire, and an extra bit can detect errors."],
  ],
  'verhaal-programmeren-opdrachten': [
    ["Een programma is een lijstje opdrachten die een computer één voor één uitvoert.", "A program is a list of instructions a computer carries out one by one."],
    ["De volgorde telt: dezelfde opdrachten in een andere volgorde doen iets anders.", "The order matters: the same instructions in a different order do something else."],
    ["Blokken en Python zijn twee manieren om dezelfde opdrachten op te schrijven.", "Blocks and Python are two ways to write down the same instructions."],
  ],
  'verhaal-programmeren-invoer-uitvoer': [
    ["Een programma krijgt invoer, verwerkt die en geeft uitvoer.", "A program gets input, processes it and gives output."],
    ["Invoer is bijvoorbeeld een knop, schudden of licht; uitvoer is een lampje of een geluid.", "Input is for example a button, shaking or light; output is a light or a sound."],
    ["Verwerken doe je met als-dan, herhalen en onthouden.", "Processing is done with if-then, repeating and remembering."],
  ],
  'verhaal-programmeren-van-ponskaart-tot-blokken': [
    ["Een processor begrijpt alleen opdrachtgetallen.", "A processor only understands instruction numbers."],
    ["Programmeertalen en blokken bestaan zodat mensen makkelijker kunnen schrijven.", "Programming languages and blocks exist so people can write more easily."],
    ["Een vertaalprogramma maakt er weer opdrachtgetallen van.", "A translating program turns them back into instruction numbers."],
  ],
  'hallo-bordje': [
    ["Een programma is een rijtje opdrachten.", "A program is a list of instructions."],
    ["Bij start voert het bordje die opdrachten één keer uit.", "On start the board carries out those instructions once."],
    ["Op het scherm van lichtjes teken je een plaatje, zoals een hart.", "On the screen of lights you draw a picture, such as a heart."],
  ],
  'kloppend-hart': [
    ["Steeds herhaalt een rijtje opdrachten zonder te stoppen.", "Forever repeats a list of instructions without stopping."],
    ["Met Wacht bepaal je het tempo.", "With Wait you set the pace."],
    ["Zonder wachten gaat alles zo snel dat je het niet ziet.", "Without waiting everything goes so fast that you cannot see it."],
  ],
  'je-naam': [
    ["Tekst is voor een computer een rij letters na elkaar.", "To a computer text is a row of letters one after another."],
    ["Het bordje tekent elke letter met lichtjes.", "The board draws each letter with lights."],
    ["Past de tekst niet op het scherm, dan schuift hij voorbij.", "If the text does not fit on the screen, it scrolls past."],
  ],
  'blij-of-boos': [
    ["Een gebeurtenis is iets dat buiten het programma gebeurt, zoals een druk op een knop.", "An event is something that happens outside the program, such as a button press."],
    ["Je kiest zelf wat het programma dan doet.", "You choose what the program does then."],
    ["Elke knop kan zijn eigen gebeurtenis hebben.", "Each button can have its own event."],
  ],
  'dobbelsteen': [
    ["Een computer kan een willekeurig getal kiezen.", "A computer can pick a random number."],
    ["Je geeft aan tussen welke getallen hij mag kiezen, zoals 1 tot en met 6.", "You set between which numbers it may choose, such as 1 to 6."],
    ["Schudden is ook een gebeurtenis, net als een knop.", "Shaking is also an event, just like a button."],
  ],
  'teller': [
    ["Een variabele is een vakje in het geheugen met een naam.", "A variable is a box in memory with a name."],
    ["Je kunt er een getal in zetten en het verhogen.", "You can put a number in it and increase it."],
    ["Het programma onthoudt de waarde, zodat je kunt tellen.", "The program remembers the value, so you can count."],
  ],
  'aftellen': [
    ["Herhaal voert een rijtje een vast aantal keer uit.", "Repeat runs a list of instructions a fixed number of times."],
    ["Met een variabele weet je bij welke ronde je bent.", "With a variable you know which round you are on."],
    ["Na de lus gaat het programma verder met de volgende opdracht.", "After the loop the program carries on with the next instruction."],
  ],
  'thermometer': [
    ["Een sensor meet iets uit de echte wereld.", "A sensor measures something from the real world."],
    ["Hij geeft dat als een getal aan je programma.", "It gives that to your program as a number."],
    ["Je programma kan dat getal laten zien of er iets mee beslissen.", "Your program can show that number or make a decision with it."],
  ],
  'nachtlicht-code': [
    ["Met Als kiest het programma zelf wat het doet, afhankelijk van een meting.", "With If the program chooses for itself what to do, depending on a measurement."],
    ["De lichtsensor geeft een getal: hoe lager, hoe donkerder.", "The light sensor gives a number: the lower, the darker."],
    ["Een grens bepaalt waar het programma omslaat van aan naar uit.", "A limit decides where the program switches from on to off."],
  ],
  'steen-papier-schaar': [
    ["Een willekeurig getal kan een keuze worden: 1 is steen, 2 is papier, 3 is schaar.", "A random number can become a choice: 1 is rock, 2 is paper, 3 is scissors."],
    ["Met Als vergelijk je het getal en toon je het juiste plaatje.", "With If you compare the number and show the right picture."],
    ["Omdat de computer niet voorspelbaar kiest, is het spel eerlijk.", "Because the computer does not choose predictably, the game is fair."],
  ],
  'verhaal-robots-wat-is-een-robot': [
    ["Een robot is een computer met sensoren en motoren.", "A robot is a computer with sensors and motors."],
    ["Hij meet, beslist en beweegt zelf; een bestuurbaar speelgoedautootje is dus geen robot.", "It measures, decides and moves by itself; so a remote-controlled toy car is not a robot."],
    ["Dat rondje doet hij steeds opnieuw, vaak honderd keer per seconde.", "It repeats that loop over and over, often a hundred times a second."],
  ],
  'verhaal-robots-twee-wielen': [
    ["Een robotauto heeft twee wielen met elk een eigen motor.", "A robot car has two wheels, each with its own motor."],
    ["Gelijk draaien is rechtdoor, verschillend is een bocht, tegengesteld is draaien op de plek.", "Turning equally is straight ahead, differently is a curve, opposite is turning on the spot."],
    ["Twee motoren zijn nooit precies gelijk, dus hij rijdt altijd een beetje scheef.", "Two motors are never exactly equal, so it always drives a little crooked."],
  ],
  'verhaal-robots-waar-ben-ik': [
    ["Een robot kan zijn plek uitrekenen door wielomwentelingen te tellen.", "A robot can work out where it is by counting wheel turns."],
    ["Kleine fouten tellen op en worden na een lange rit groot.", "Small errors add up and grow large after a long drive."],
    ["Herkenningspunten en buiten satellieten zetten de telling weer goed.", "Landmarks and, outdoors, satellites put the count right again."],
  ],
  'rij-naar-de-vlag': [
    ["Afstand is snelheid keer tijd.", "Distance is speed times time."],
    ["Hoe sneller of hoe langer de motoren draaien, hoe verder de auto rijdt.", "The faster or longer the motors turn, the further the car drives."],
    ["Na het rijden moet je de motoren zelf weer stoppen.", "After driving you have to stop the motors yourself."],
  ],
  'rij-een-vierkant': [
    ["Linkerwiel vooruit en rechterwiel achteruit laat de auto op zijn plek draaien.", "Left wheel forward and right wheel backward make the car turn on the spot."],
    ["Hoe lang je draait, bepaalt hoe groot de hoek wordt.", "How long you turn decides how big the angle is."],
    ["Een vierkant is vier keer hetzelfde stuk: rechtdoor en een kwartslag draaien.", "A square is the same piece four times: straight ahead and a quarter turn."],
  ],
  'stop-voor-de-muur': [
    ["Een robot die meet, kan zich aanpassen.", "A robot that measures can adapt."],
    ["De afstandssensor ziet hoe ver de muur is, dus de robot hoeft dat niet vooraf te weten.", "The distance sensor sees how far the wall is, so the robot does not need to know it in advance."],
    ["Het programma meet steeds opnieuw en stopt zodra de muur dichtbij genoeg is.", "The program keeps measuring and stops as soon as the wall is close enough."],
  ],
  'vaker-meten': [
    ["Een sensor zit er soms naast: een echo die niet terugkomt, lijkt een lege gang.", "A sensor is sometimes wrong: an echo that does not come back looks like an empty corridor."],
    ["Geloof een gevaarlijke meting meteen, en een veilige pas als hij een paar keer terugkomt.", "Believe a dangerous reading straight away, and a safe one only when it comes back a few times."],
    ["Een teller onthoudt hoe vaak de weg al vrij leek; dat kost een fractie van een seconde.", "A counter remembers how often the way already looked clear; that costs a fraction of a second."],
  ],
  'soepel-bijsturen': [
    ["Hoe verder de auto naast de lijn zit, hoe harder hij moet sturen.", "The further the car is off the line, the harder it must steer."],
    ["Een beetje ernaast: één wiel iets langzamer. Helemaal kwijt: draaien op de plaats.", "A little off: one wheel a bit slower. Completely lost: turn on the spot."],
    ["Een variabele onthoudt aan welke kant de lijn het laatst was, zodat de auto weet waar hij moet zoeken.", "A variable remembers on which side the line was last, so the car knows where to look."],
  ],
  'volg-de-lijn': [
    ["Twee lijnsensoren zien of de auto links of rechts van de lijn afdwaalt.", "Two line sensors see whether the car drifts left or right of the line."],
    ["Dwaalt hij af, dan stuurt hij de andere kant op bij.", "If it drifts, it steers back the other way."],
    ["Door steeds te meten en bij te sturen volgt hij ook bochten.", "By measuring and steering all the time it follows bends too."],
  ],
  'uit-het-doolhof': [
    ["Met een paar eenvoudige regels vindt een robot zelf een weg.", "With a few simple rules a robot finds a way by itself."],
    ["Een bekende regel: houd steeds een muur aan dezelfde kant.", "A well-known rule: always keep a wall on the same side."],
    ["Niemand hoeft de weg vooraf uit te stippelen.", "Nobody has to plan the route in advance."],
  ],
  'bezorgrobot': [
    ["Een robot doet vaak meerdere dingen tegelijk: lijn volgen, afstand meten, iets laten zien.", "A robot often does several things at once: follow a line, measure distance, show something."],
    ["De belangrijkste regel, niet botsen, komt eerst.", "The most important rule, do not crash, comes first."],
    ["De volgorde van je regels bepaalt wat er gebeurt als ze tegen elkaar in gaan.", "The order of your rules decides what happens when they conflict."],
  ],
  'verhaal-sensoren-meten': [
    ["Een sensor maakt van iets in de wereld een spanning; het bordje maakt daar een getal van.", "A sensor turns something in the world into a voltage; the board turns that into a number."],
    ["Een actuator doet het omgekeerde: van een opdracht maakt hij beweging, lucht of geluid.", "An actuator does the opposite: it turns an instruction into movement, air or sound."],
    ["Een slim apparaat heeft allebei: het meet en het doet.", "A smart device has both: it measures and it acts."],
  ],
  'verhaal-sensoren-regelen': [
    ["Een slim apparaat vergelijkt elke meting met een grens.", "A smart device compares each measurement with a limit."],
    ["Omdat het daarna weer meet, ziet het of het helpt: dat heet terugkoppeling.", "Because it then measures again, it sees whether it helps: that is called feedback."],
    ["Twee grenzen voorkomen dat iets steeds aan en uit klikt.", "Two limits stop something from clicking on and off all the time."],
  ],
  'verhaal-sensoren-van-meting-tot-getal': [
    ["Een sensor verandert warmte, licht of vocht in een spanning.", "A sensor turns heat, light or moisture into a voltage."],
    ["Een omzetter verdeelt die spanning in stapjes en maakt er een getal van.", "A converter divides that voltage into steps and makes a number of it."],
    ["Middelen haalt de ruis weg, en ijken maakt van het getal graden of procenten.", "Averaging removes the noise, and calibrating turns the number into degrees or percent."],
  ],
  'vochtmeter': [
    ["Een sensor op een aansluiting geeft een getal.", "A sensor on a pin gives a number."],
    ["Het bordje kan dat getal lezen en ermee rekenen.", "The board can read that number and calculate with it."],
    ["Natte grond geleidt beter dan droge, en dat zie je aan het getal.", "Wet soil conducts better than dry soil, and you see that in the number."],
  ],
  'hoogste-temperatuur': [
    ["Een variabele kan het hoogste getal tot nu toe onthouden.", "A variable can remember the highest number so far."],
    ["Elke nieuwe meting vergelijk je met dat getal.", "You compare each new measurement with that number."],
    ["Is de meting hoger, dan wordt zij het nieuwe hoogste getal.", "If the measurement is higher, it becomes the new highest number."],
  ],
  'data-grafiek-lezen': [
    ["Een grafiek zet metingen door de tijd naast elkaar, zodat je ziet hoe iets verliep.", "A graph puts measurements side by side over time, so that you see how something went."],
    ["Het gemiddelde is de som gedeeld door het aantal; een uitschieter trekt het mee.", "The average is the sum divided by the count; an outlier pulls it along."],
    ["Kijk altijd waar de staande as begint: ingezoomd lijken kleine verschillen groot.", "Always look at where the vertical axis starts: zoomed in, small differences look big."],
  ],
  'temperatuurlogger': [
    ["Loggen is metingen bewaren door de tijd heen, zodat je achteraf ziet hoe het ging.", "Logging is keeping measurements over time, so that afterwards you see how it went."],
    ["Met de som en het aantal reken je het gemiddelde uit, zonder elke meting te bewaren.", "With the sum and the count you work out the average, without keeping every measurement."],
    ["Het gemiddelde ligt altijd tussen de laagste en de hoogste meting.", "The average always lies between the lowest and the highest measurement."],
  ],
  'vochtgrafiek': [
    ["Ruis is toevallig gewiebel: een sensor geeft nooit twee keer precies hetzelfde getal.", "Noise is random wobbling: a sensor never gives exactly the same number twice."],
    ["Het gemiddelde van een paar metingen vlak na elkaar wiebelt minder dan één meting.", "The average of a few readings right after each other wobbles less than one reading."],
    ["Hoe meer metingen je middelt, hoe rustiger de lijn, maar hoe later je een echte verandering ziet.", "The more readings you average, the calmer the line, but the later you see a real change."],
  ],
  'ventilator': [
    ["Een aansluiting kan ook iets aanzetten: aan is ongeveer 3 volt, uit is 0 volt.", "A pin can also switch something on: on is about 3 volts, off is 0 volts."],
    ["Met een grens laat je het programma beslissen wanneer de ventilator draait.", "With a limit you let the program decide when the fan runs."],
    ["Meten en schakelen samen maken een apparaat dat zichzelf regelt.", "Measuring and switching together make a device that controls itself."],
  ],
  'slagboom': [
    ["Een servo is een motortje dat naar een precieze hoek draait.", "A servo is a small motor that turns to an exact angle."],
    ["Met één opdracht zet je hem op bijvoorbeeld 0 of 90 graden.", "With one instruction you set it to, for example, 0 or 90 degrees."],
    ["Knoppen kunnen zo een slagboom openen en sluiten.", "Buttons can open and close a barrier this way."],
  ],
  'plantenwachter': [
    ["Meten en schakelen samen geven een regelkring.", "Measuring and switching together make a control loop."],
    ["Is de grond droog, dan pompt het bordje water tot de grond weer nat is.", "If the soil is dry, the board pumps water until the soil is wet again."],
    ["Zo houdt een apparaat zelf iets op peil, zonder dat jij oplet.", "That way a device keeps something at the right level by itself, without you watching."],
  ],
  'deuralarm': [
    ["Een schakelaar op een meetaansluiting geeft maar twee getallen: 0 of 1023.", "A switch on a measuring pin gives only two numbers: 0 or 1023."],
    ["Gaat de deur open, dan verandert het getal en kan het programma alarm slaan.", "When the door opens, the number changes and the program can raise the alarm."],
    ["Een zoemer en een plaatje laten zien dat er iets gebeurt.", "A buzzer and a picture show that something is happening."],
  ],
  'codeslot': [
    ["Een variabele telt wat je intikt.", "A variable counts what you type in."],
    ["Bij de laatste knop vergelijk je dat met de geheime code.", "At the last button you compare that with the secret code."],
    ["Klopt het niet, dan begin je weer bij nul.", "If it does not match, you start again from zero."],
  ],
  'verhaal-pico-computer-op-een-chip': [
    ["Een Pico is een computertje op één chip: processor, geheugen en aansluitingen samen.", "A Pico is a little computer on one chip: processor, memory and connections together."],
    ["Een pin als uitgang zet 3,3 volt of 0 volt neer.", "A pin as output puts out 3.3 volts or 0 volts."],
    ["Een pin als ingang leest of er spanning op staat.", "A pin as input reads whether there is voltage on it."],
  ],
  'verhaal-pico-python': [
    ["MicroPython is Python voor kleine bordjes.", "MicroPython is Python for small boards."],
    ["Je schrijft regels tekst, en de Pico voert ze van boven naar beneden uit.", "You write lines of text, and the Pico runs them from top to bottom."],
    ["In de shell zie je wat er gebeurt en kun je zelf een opdracht typen.", "In the shell you see what happens and can type an instruction yourself."],
  ],
  'verhaal-pico-half-aan': [
    ["Een pin staat aan of uit, er zit niets tussen.", "A pin is on or off; there is nothing in between."],
    ["Zet je hem heel snel aan en uit, dan telt alleen het gemiddelde: dat heet PWM.", "If you switch it on and off very fast, only the average counts: that is called PWM."],
    ["Het deel van de tijd dat hij aan is bepaalt hoe fel een lampje is, of welke toon je hoort.", "The share of time it is on decides how bright a light is, or which tone you hear."],
  ],
  'hallo-pico': [
    ["Een programma is een rijtje opdrachten.", "A program is a list of instructions."],
    ["Steeds herhaalt het rijtje, zo lang de Pico stroom heeft.", "Forever repeats the list for as long as the Pico has power."],
    ["Aan, wachten, uit, wachten laat een lampje knipperen.", "On, wait, off, wait makes a light blink."],
  ],
  'lampje-op-het-prikbord': [
    ["Elk pootje van de Pico heeft een nummer, zoals GP15.", "Every pin of the Pico has a number, such as GP15."],
    ["In je programma zeg je welk pootje aan of uit moet.", "In your program you say which pin must be on or off."],
    ["Een lampje op een pootje heeft ook een stroomrem nodig.", "A light on a pin also needs a brake."],
  ],
  'stoplicht-pico': [
    ["Een stoplicht is een vaste volgorde van stappen.", "A traffic light is a fixed order of steps."],
    ["Elke stap heeft zijn eigen tijd.", "Each step has its own time."],
    ["Na de laatste stap begint de volgorde weer opnieuw.", "After the last step the order starts again."],
  ],
  'knop-en-lampje': [
    ["Een ingang leest of er spanning op een pootje staat: 1 of 0.", "An input reads whether there is voltage on a pin: 1 or 0."],
    ["Met Als … anders kies je wat er gebeurt.", "With If … else you choose what happens."],
    ["Het programma kijkt steeds opnieuw, zodat het lampje meteen volgt.", "The program keeps checking, so the light follows straight away."],
  ],
  'teller-in-de-shell': [
    ["Een variabele onthoudt een getal.", "A variable remembers a number."],
    ["Een druk telt één keer, niet zolang je drukt.", "A press counts once, not for as long as you press."],
    ["In de shell zie je de teller veranderen.", "In the shell you see the counter change."],
  ],
  'lichtmeter-pico': [
    ["Sommige pootjes meten een spanning in plaats van alleen 0 of 1.", "Some pins measure a voltage instead of only 0 or 1."],
    ["Meer licht geeft hier een hoger getal.", "Here more light gives a higher number."],
    ["Door het getal steeds te schrijven, zie je de meting veranderen.", "By writing the number again and again, you see the measurement change."],
  ],
  'nachtlampje-pico': [
    ["Een programma kan meten en beslissen.", "A program can measure and decide."],
    ["Het getal waar het omslaat kies je zelf.", "You choose the number where it switches yourself."],
    ["Zet je die grens in een variabele, dan pas je hem makkelijk aan.", "If you put that limit in a variable, you can easily change it."],
  ],
  'verhaal-esp32-wifi': [
    ["Wifi is radio: apparaten praten via de router.", "Wi-Fi is radio: devices talk via the router."],
    ["De router geeft elk apparaat een adres, zoals 192.168.1.42.", "The router gives each device an address, such as 192.168.1.42."],
    ["Een ESP32 kan zelf een webpagina maken en die naar je telefoon sturen: een webserver.", "An ESP32 can make a web page itself and send it to your phone: a web server."],
  ],
  'verhaal-esp32-zonder-cloud': [
    ["De cloud is gewoon computers van een bedrijf, ergens anders.", "The cloud is simply a company’s computers, somewhere else."],
    ["Gaat alles via zo’n bedrijf, dan weet het veel over je huis, en zonder internet werkt het niet.", "If everything goes through such a company, it knows a lot about your home, and without internet it does not work."],
    ["Een apparaat dat alleen in je eigen wifi werkt, houdt je gegevens thuis.", "A device that only works on your own Wi-Fi keeps your data at home."],
  ],
  'verhaal-esp32-zuinig-met-stroom': [
    ["Wifi zenden kost honderden keren meer stroom dan slapen.", "Sending over Wi-Fi uses hundreds of times more current than sleeping."],
    ["In diepe slaap staat bijna alles uit; een klokje wekt het bordje op tijd.", "In deep sleep almost everything is off; a little clock wakes the board on time."],
    ["Even wakker, meten, zenden en weer slapen laat een batterij maanden meegaan.", "Briefly waking, measuring, sending and sleeping again makes a battery last for months."],
  ],
  'schakelaar-esp32': [
    ["Een variabele onthoudt of het lampje aan of uit is.", "A variable remembers whether the light is on or off."],
    ["1 min de oude waarde maakt van 0 een 1 en van 1 een 0.", "1 minus the old value turns 0 into 1 and 1 into 0."],
    ["Zo werkt één knop als aan-uitschakelaar.", "That way one button works as an on-off switch."],
  ],
  'bericht-esp32': [
    ["Twee ESP32’s kunnen rechtstreeks berichten sturen via radio, zonder router (ESP-NOW).", "Two ESP32s can send messages to each other directly by radio, without a router (ESP-NOW)."],
    ["Beide bordjes draaien hetzelfde programma: elk kan zenden en ontvangen.", "Both boards run the same program: each can send and receive."],
    ["Wat binnenkomt staat in een variabele, en die zet je daarna weer op 0.", "What arrives is in a variable, and you then set it back to 0."],
  ],
  'zuinig-meten-esp32': [
    ["Wakker gebruikt de ESP32 veel meer stroom dan in diepe slaap.", "Awake, the ESP32 uses much more current than in deep sleep."],
    ["Kort meten en lang slapen maakt het gemiddelde klein, zodat een batterij veel langer meegaat.", "Measuring briefly and sleeping long makes the average small, so a battery lasts much longer."],
    ["Na diepe slaap begint het programma opnieuw: variabelen zijn dan vergeten.", "After deep sleep the program starts again: variables are forgotten by then."],
  ],
  'lamp-via-telefoon': [
    ["Een webpagina is tekst die een computer op verzoek terugstuurt.", "A web page is text that a computer sends back on request."],
    ["Een knop op de pagina is een verzoek naar een ander adres, zoals /a.", "A button on the page is a request to another address, such as /a."],
    ["Het bordje kijkt welk adres wordt gevraagd en zet het lampje aan of uit.", "The board looks at which address is requested and switches the light on or off."],
  ],
  'meting-op-telefoon': [
    ["Meten en laten zien zijn twee aparte dingen.", "Measuring and showing are two separate things."],
    ["Het programma meet steeds en bewaart de laatste meting.", "The program keeps measuring and stores the latest measurement."],
    ["De webpagina laat de bewaarde meting zien, zodat je hem overal in huis ziet.", "The web page shows the stored measurement, so you can see it anywhere in the house."],
  ],
  'slim-nachtlampje': [
    ["Een slim apparaat heeft een stand, zoals Automatisch of Altijd uit.", "A smart device has a mode, such as Automatic or Always off."],
    ["Per stand gelden andere regels.", "Each mode has different rules."],
    ["Je telefoon kiest de stand, het bordje voert de regels uit.", "Your phone chooses the mode, the board carries out the rules."],
  ],
  'ai-verhaal-overal': [
    ["Je gebruikt AI elke dag: gezichtsherkenning, ondertitels, vertalen.", "You use AI every day: face recognition, subtitles, translation."],
    ["AI geeft bij iets nieuws het antwoord dat het meest waarschijnlijk is, op grond van heel veel voorbeelden.", "For something new, AI gives the most likely answer, based on lots of examples."],
    ["Daaronder zit gewoon rekenen, en omdat AI raadt, gaat het soms mis.", "Underneath is plain arithmetic, and because AI guesses, it sometimes goes wrong."],
  ],
  'ai-verhaal-van-schakelaar-tot-neuron': [
    ["AI draait op gewone chips vol stroomdeurtjes (transistors).", "AI runs on ordinary chips full of valves (transistors)."],
    ["Een neuron telt zijn ingangen op, elk met een gewicht, en zegt ja boven een drempel.", "A neuron adds up its inputs, each with a weight, and says yes above a threshold."],
    ["Leren is die gewichten na elke fout een stukje schuiven.", "Learning is shifting those weights a little after each mistake."],
  ],
  'ai-verhaal-van-schaakcomputer-tot-chatbot': [
    ["Vroege AI, zoals de schaakcomputer Deep Blue, volgde regels die mensen bedachten.", "Early AI, such as the chess computer Deep Blue, followed rules people thought up."],
    ["Moderne AI leert patronen uit voorbeelden.", "Modern AI learns patterns from examples."],
    ["Dat werkt pas sinds er genoeg voorbeelden en genoeg rekenkracht zijn.", "That only works since there are enough examples and enough computing power."],
  ],
  'ai-leer-een-cijfer': [
    ["Een computer ziet een tekening als lichte en donkere vakjes.", "A computer sees a drawing as light and dark squares."],
    ["Het model kiest het opgeslagen voorbeeld dat het meest op de nieuwe tekening lijkt.", "The model picks the stored example that looks most like the new drawing."],
    ["Pas met nieuwe tekeningen die het model niet kende, zie je hoe goed het werkt.", "Only with new drawings the model has not seen do you find out how well it works."],
  ],
  'ai-wat-is-ai': [
    ["Gewone programma’s volgen regels die een mens heeft opgeschreven.", "Ordinary programs follow rules a person wrote down."],
    ["Bij machinaal leren haalt een model zelf patronen uit voorbeelden met het goede antwoord.", "With machine learning a model finds patterns itself in examples with the right answer."],
    ["Een model is goed in één soort taak, niet in alles.", "A model is good at one kind of task, not at everything."],
  ],
  'ai-wat-is-een-model': [
    ["Een model is een rekenregel met getallen erin.", "A model is a calculation rule with numbers in it."],
    ["Trainen kiest de getallen; gebruiken rekent ermee.", "Training picks the numbers; using it calculates with them."],
    ["Een groot model werkt hetzelfde, maar met miljarden getallen.", "A big model works the same way, but with billions of numbers."],
  ],
  'ai-oefenen-en-toetsen': [
    ["Voorbeelden gaan in twee stapels: oefenvoorbeelden en toetsvoorbeelden.", "Examples go into two piles: training examples and test examples."],
    ["Oefent een model te lang op dezelfde voorbeelden, dan leert het ze uit zijn hoofd.", "If a model trains too long on the same examples, it learns them by heart."],
    ["Een toets is alleen eerlijk als hij lijkt op wat het model later echt tegenkomt.", "A test is only fair if it resembles what the model will really meet later."],
  ],
  'ai-dichtstbijzijnde-buur': [
    ["Elk voorbeeld is een punt op een kaart, op grond van zijn kenmerken.", "Each example is a point on a map, based on its features."],
    ["Een nieuw ding krijgt het antwoord van de voorbeelden die er het dichtst bij liggen.", "A new thing gets the answer of the examples closest to it."],
    ["Naar meer buren kijken maakt het model minder gevoelig voor één vreemd voorbeeld.", "Looking at more neighbours makes the model less sensitive to one odd example."],
  ],
  'ai-een-beslisboom': [
    ["Een beslisboom stelt ja-of-neevragen na elkaar.", "A decision tree asks yes-or-no questions one after another."],
    ["De beste vraag eerst is de vraag die de voorbeelden het netst splitst.", "The best question first is the one that splits the examples most cleanly."],
    ["Een mens kan een boom lezen en precies zien waarom hij iets zegt.", "A person can read a tree and see exactly why it says something."],
  ],
  'ai-waarom-neuronen': [
    ["Een neuron weegt veel kleine aanwijzingen samen tot één antwoord.", "A neuron weighs many small clues together into one answer."],
    ["Het idee komt van de zenuwcellen in je hersenen.", "The idea comes from the nerve cells in your brain."],
    ["Het is steeds dezelfde simpele som, en het kan zichzelf bijstellen.", "It is always the same simple sum, and it can adjust itself."],
  ],
  'ai-wat-is-een-gewicht': [
    ["Een gewicht zegt hoe zwaar een ingang meetelt: groot, klein, nul of negatief.", "A weight says how heavily an input counts: large, small, zero or negative."],
    ["De drempel bepaalt vanaf welke som het neuron ja zegt.", "The threshold decides from which sum the neuron says yes."],
    ["Na het trainen zit alles wat een model weet in zijn gewichten.", "After training, everything a model knows is in its weights."],
  ],
  'ai-een-neuron': [
    ["Een neuron telt zijn ingangen op, elk met een gewicht.", "A neuron adds up its inputs, each with a weight."],
    ["Komt de som boven de drempel, dan zegt het ja.", "If the sum reaches the threshold, it says yes."],
    ["Met een andere drempel gedraagt hetzelfde neuron zich als een OF-poort (OR) of een EN-poort (AND).", "With a different threshold the same neuron behaves like an OR gate or an AND gate."],
  ],
  'het-neuron': [
    ["Een neuron telt zijn ingangen en zegt ja vanaf een drempel.", "A neuron counts its inputs and says yes from a threshold."],
    ["Met poorten kun je dat nabouwen: hier zegt het ja als minstens twee van de drie ingangen aan staan.", "You can rebuild that with gates: here it says yes when at least two of the three inputs are on."],
    ["Een echt neuron in een AI leert zijn gewichten zelf.", "A real neuron in an AI learns its weights by itself."],
  ],
  'ai-reken-een-neuron-na': [
    ["Stap 1: vermenigvuldig elke ingang met zijn gewicht.", "Step 1: multiply each input by its weight."],
    ["Stap 2: tel alle uitkomsten op; een negatief gewicht trekt iets af.", "Step 2: add all the results; a negative weight takes something away."],
    ["Stap 3: vergelijk de som met de drempel.", "Step 3: compare the sum with the threshold."],
  ],
  'ai-leren-van-voorbeelden': [
    ["Leren is bij elke fout de gewichten een stapje bijstellen.", "Learning is adjusting the weights a step at each mistake."],
    ["Alle voorbeelden samen heten de dataset.", "All examples together are called the dataset."],
    ["Een model is zo goed als zijn voorbeelden: eenzijdige voorbeelden geven een eenzijdig model.", "A model is as good as its examples: one-sided examples give a one-sided model."],
  ],
  'de-toonzoemer': [
    ["Een tikker die honderden keren per seconde aan en uit gaat, hoor je als een toon.", "A ticker that switches on and off hundreds of times per second, you hear as a tone."],
    ["Een kleiner emmertje of een kleinere stroomrem laat de tikker sneller tikken.", "A smaller bucket or a smaller brake makes the ticker tick faster."],
    ["Sneller trillen klinkt hoger: de toonhoogte is hoe vaak per seconde iets trilt.", "Vibrating faster sounds higher: the pitch is how many times per second something vibrates."],
  ],
  'het-neuron-met-stroomremmen': [
    ["Een stroomrem kan een gewicht zijn: een kleine stroomrem laat meer stroom door en telt zwaarder.", "A brake can be a weight: a small brake lets more current through and counts more heavily."],
    ["De stromen van alle ingangen komen samen tot één spanning: de som.", "The currents of all inputs come together into one voltage: the sum."],
    ["Een vergelijker zegt ja als die som boven de drempel van de draaiknop komt.", "A comparator says yes when that sum goes above the threshold set by the knob."],
  ],
  'ai-een-leerstap-van-dichtbij': [
    ["De fout is het goede antwoord min de gok.", "The error is the right answer minus the guess."],
    ["Elk gewicht krijgt er fout keer ingang bij, dus alleen ingangen die aan stonden veranderen.", "Each weight gets error times input added, so only inputs that were on change."],
    ["Met de nieuwe gewichten wordt de volgende gok beter.", "With the new weights the next guess gets better."],
  ],
  'ai-lagen-van-neuronen': [
    ["Eén neuron kan niet alles, zoals ANDERS (XOR).", "One neuron cannot do everything, such as XOR."],
    ["Neuronen in lagen achter elkaar vormen een neuraal netwerk met verborgen lagen.", "Neurons in layers one after another form a neural network with hidden layers."],
    ["Bij een fout rekent het netwerk terug welk gewicht hoeveel schuld had.", "At a mistake the network works backwards to find how much blame each weight had."],
  ],
  'ai-een-netwerk-narekenen': [
    ["In een netwerk wordt de uitgang van de ene laag de ingang van de volgende.", "In a network the output of one layer becomes the input of the next."],
    ["De eerste laag maakt van de ingangen nieuwe, handigere vragen.", "The first layer turns the inputs into new, more useful questions."],
    ["Zo beantwoorden simpele neuronen samen een vraag die één neuron niet kan.", "That way simple neurons together answer a question one neuron cannot."],
  ],
  'ai-een-plaatje-is-getallen': [
    ["Een plaatje bestaat uit puntjes (pixels).", "A picture is made of dots (pixels)."],
    ["Zwart-wit is 0 en 1, grijs is een getal ertussen.", "Black and white is 0 and 1, grey is a number in between."],
    ["Een kleurenpixel is drie getallen: rood, groen en blauw (RGB).", "A colour pixel is three numbers: red, green and blue (RGB)."],
  ],
  'ai-plaatjes-herkennen': [
    ["Een neuron met een gewicht per puntje kan een patroon zoeken, zoals een streep.", "A neuron with a weight per dot can look for a pattern, such as a line."],
    ["De eerste lagen vinden streepjes, latere lagen zetten die samen tot vormen.", "The first layers find lines, later layers put them together into shapes."],
    ["Een netwerk leert wat in de voorbeelden zit, ook als dat iets anders is dan je bedoelde.", "A network learns what is in the examples, even if that is something other than you meant."],
  ],
  'ai-een-cijferherkenner': [
    ["Een tekening van 5 bij 5 puntjes zijn 25 getallen die het netwerk in gaan.", "A drawing of 5 by 5 dots is 25 numbers that go into the network."],
    ["Het netwerk geeft tien getallen; het grootste wijst het cijfer aan.", "The network gives ten numbers; the largest points to the digit."],
    ["Oefenen met rommelige voorbeelden maakt het netwerk sterker tegen vlekjes.", "Training with messy examples makes the network more robust to smudges."],
  ],
  'ai-tekst-in-stukjes': [
    ["Een taalmodel rekent niet met letters, maar met genummerde stukjes tekst: tokens.", "A language model does not calculate with letters but with numbered pieces of text: tokens."],
    ["Een tekstknipper (tokenizer) kiest stukjes die vaak voorkomen.", "A tokenizer picks pieces that occur often."],
    ["Omdat het model stukjes ziet, gaat letters tellen soms mis.", "Because the model sees pieces, counting letters sometimes goes wrong."],
  ],
  'ai-een-taalmodel': [
    ["Een taalmodel kiest steeds het volgende woord.", "A language model keeps choosing the next word."],
    ["Wat waarschijnlijk is, heeft het geleerd uit heel veel tekst.", "What is likely, it learned from lots of text."],
    ["Klinkt goed is nog niet waar: een chatbot kan zeker klinken en toch fout zijn.", "Sounding right is not the same as being true: a chatbot can sound sure and still be wrong."],
  ],
  'ai-woorden-als-plekken': [
    ["Een taalmodel zet elk stukje tekst om in een rij getallen: een plek op een kaart.", "A language model turns each piece of text into a row of numbers: a place on a map."],
    ["Stukjes die dicht bij elkaar liggen, betekenen iets wat op elkaar lijkt.", "Pieces that lie close together mean similar things."],
    ["Niemand tekent die kaart: het model leert de plekken bij het trainen.", "Nobody draws that map: the model learns the places during training."],
  ],
  'ai-van-scores-naar-kansen': [
    ["Aan het eind geeft een taalmodel elk mogelijk stukje een score.", "At the end a language model gives every possible piece a score."],
    ["Die scores worden kansen, en samen zijn de kansen altijd 100 procent.", "Those scores become probabilities, and together they always add up to 100 percent."],
    ["Een kans zegt hoe vaak iets in de teksten voorkwam, niet of het waar is.", "A probability says how often something appeared in the texts, not whether it is true."],
  ],
  'ai-kiezen-met-temperatuur': [
    ["Het model kiest uit de kansen, zoals met een dobbelsteen.", "The model picks from the probabilities, like with a die."],
    ["Een lage temperatuur kiest bijna altijd het zekerste; een hoge kiest gewaagder.", "A low temperature almost always picks the safest; a high one picks more boldly."],
    ["Voor feiten wil je een lage temperatuur, voor verhalen mag het hoger.", "For facts you want a low temperature, for stories it can be higher."],
  ],
  'ai-een-antwoord-woord-voor-woord': [
    ["Een chatbot krijgt je vraag (prompt) met een stukje tekst ervoor.", "A chatbot gets your question (prompt) with a piece of text in front of it."],
    ["Hij kiest één stukje, plakt het erachter en rekent alles opnieuw.", "It picks one piece, adds it to the end and calculates everything again."],
    ["Er is geen plan vooraf; een speciaal stukje betekent klaar.", "There is no plan in advance; a special piece means done."],
  ],
  'ai-geheugen-en-verzinnen': [
    ["Een model ziet alleen wat in zijn venster (contextvenster) past.", "A model only sees what fits in its window (context window)."],
    ["Weet het iets niet, dan kiest het toch iets dat goed klinkt: het verzint.", "If it does not know something, it still picks something that sounds right: it makes things up."],
    ["Informatie in het gesprek plakken en bronnen nakijken helpt.", "Pasting information into the conversation and checking sources helps."],
  ],
  'ai-een-antwoord-controleren': [
    ["Een vlot antwoord kan verzonnen zijn.", "A smooth answer can be made up."],
    ["Knip het antwoord in losse beweringen en zoek elke bewering op bij een goede bron.", "Split the answer into separate claims and look each one up in a good source."],
    ["Houd alleen wat je terugvindt, zeker bij werkstukken, gezondheid of geld.", "Keep only what you can find again, especially for school work, health or money."],
  ],
  'ai-zo-wordt-een-chatbot-gemaakt': [
    ["Een taalmodel leest eerst een enorme stapel tekst en raadt steeds wat er volgt: voortrainen.", "A language model first reads a huge pile of text and keeps guessing what comes next: pretraining."],
    ["Daarna leert het van mensen hoe een goed antwoord eruitziet: fijnafstemmen.", "Then it learns from people what a good answer looks like: fine-tuning."],
    ["Testers zoeken fouten en gevaarlijke antwoorden voordat een chatbot uitkomt.", "Testers look for mistakes and harmful answers before a chatbot is released."],
  ],
  'ai-wat-je-hierna-ziet': [
    ["Een aanbeveling is een voorspelling van waar jij op klikt of naar blijft kijken.", "A recommendation is a prediction of what you will click on or keep watching."],
    ["Jij en elk filmpje zijn rijen getallen; wat het meest op jouw rij lijkt, komt bovenaan.", "You and every video are rows of numbers; what most resembles your row comes to the top."],
    ["Wat je kijkt, stuurt wat je daarna ziet, en zo versterkt de kring zichzelf.", "What you watch steers what you see next, and that is how the loop reinforces itself."],
  ],
  'ai-hoe-je-telefoon-je-verstaat': [
    ["Een microfoon meet de trilling van de lucht duizenden keren per seconde.", "A microphone measures the vibration of the air thousands of times a second."],
    ["Van dat geluid wordt een klankplaatje gemaakt: toonhoogtes in de tijd.", "That sound becomes a sound picture: pitches over time."],
    ["Een netwerk herkent daarin klanken, en een taalmodel kiest welke woorden het best passen.", "A network recognises sounds in it, and a language model picks which words fit best."],
  ],
  'ai-eerlijk-voor-iedereen': [
    ["Een model is zo eerlijk als zijn voorbeelden.", "A model is as fair as its examples."],
    ["Een gemiddelde score kan verbergen dat het model bij één groep veel vaker fout zit.", "An average score can hide that the model is wrong much more often for one group."],
    ["Meet daarom per groep en vul aan wat ontbreekt.", "So measure per group and add what is missing."],
  ],
  'ai-assistenten-die-zelf-doen': [
    ["Een AI-assistent is een taalmodel dat in een kring werkt: plannen, een hulpmiddel gebruiken, het resultaat lezen, volgende stap.", "An AI assistant is a language model working in a loop: plan, use a tool, read the result, next step."],
    ["Bij stappen die je niet terugdraait, hoort hij eerst jou te vragen.", "For steps that cannot be undone, it should ask you first."],
    ["Verborgen opdrachten in websites of mails kunnen een assistent misleiden.", "Hidden instructions in websites or emails can mislead an assistant."],
  ],
  'ai-waar-rekent-ai': [
    ["Kleine modellen rekenen op je telefoon: snel, zuinig en privé.", "Small models run on your phone: fast, efficient and private."],
    ["Grote modellen draaien in rekencentra vol videokaarten, die veel stroom en koeling vragen.", "Big models run in data centres full of graphics cards, which need lots of power and cooling."],
    ["Trainen kost veel meer dan één vraag beantwoorden, maar al die vragen samen tellen ook op.", "Training costs far more than answering one question, but all those questions together add up too."],
  ],
  'ai-een-mens-beslist': [
    ["Een AI doet een voorstel; hij kent de gevolgen niet en kan niet ter verantwoording worden geroepen. Een mens beslist.", "An AI makes a proposal; it does not know the consequences and cannot be held to account. A person decides."],
    ["Hoe groter de gevolgen van een fout en hoe lastiger te herstellen, hoe meer een mens moet meekijken.", "The bigger the consequences of a mistake and the harder to put right, the more closely a person must check."],
    ["Alleen op Akkoord klikken is geen toezicht: echt meekijken vraagt tijd, kennis en de vrijheid om nee te zeggen.", "Only clicking Approve is not oversight: really checking takes time, knowledge and the freedom to say no."],
  ],
  'ai-ai-en-de-wereld': [
    ["AI leert van mensen, en dus ook van hun vooroordelen.", "AI learns from people, and so also from their biases."],
    ["AI kan nep maken dat echt lijkt, en kost veel stroom en water.", "AI can make fakes that look real, and uses a lot of power and water."],
    ["AI is gereedschap: mensen en wetten bepalen hoe het gebruikt wordt.", "AI is a tool: people and laws decide how it is used."],
  ],
  'ai-slim-en-veilig': [
    ["AI is goed in samenvatten, ideeën bedenken en code schrijven.", "AI is good at summarising, coming up with ideas and writing code."],
    ["Bij feiten, rekenwerk en advies kan het zeker klinken en toch fout zijn: controleer het.", "With facts, calculations and advice it can sound sure and still be wrong: check it."],
    ["Wat je in een chatbot typt kan bewaard worden, dus deel geen wachtwoorden, adressen of privézaken.", "What you type into a chatbot may be stored, so do not share passwords, addresses or private matters."],
  ],
  'ai-wat-je-in-een-chatbot-zet': [
    ["Wat je in een chatbot typt, gaat naar de computers van het bedrijf erachter en kan daar bewaard, gelezen of gebruikt worden om van te leren.", "What you type into a chatbot goes to the computers of the company behind it, where it can be kept, read or used to learn from."],
    ["Wachtwoorden, gegevens over anderen en geheime stukken van je werk zet je er niet in.", "Passwords, data about other people and secret parts of your work do not go in."],
    ["Haal namen, adressen en nummers eerst weg, en gebruik op je werk de chatbot die je organisatie heeft goedgekeurd.", "Take out names, addresses and numbers first, and at work use the chatbot your organisation has approved."],
  ],
  'ai-een-nepstem-bij-fraude': [
    ["Een AI kan een stem of gezicht nadoen uit een korte opname, en het nummer op je scherm is ook na te maken.", "An AI can copy a voice or a face from a short recording, and the number on your screen can be faked too."],
    ["Herken fraude aan het verzoek: haast, geheimhouding en geld naar een nieuw rekeningnummer.", "Recognise fraud by the request: hurry, secrecy and money to a new account number."],
    ["Ga het na via een weg die jij kiest: zelf terugbellen, een codewoord of een tweede persoon.", "Check it along a route you choose: call back yourself, a code word or a second person."],
  ],
  'ai-eindproject': [
    ["Een AI maken begint met voorbeelden kiezen.", "Making an AI starts with choosing examples."],
    ["Houd toetsvoorbeelden apart, zodat je eerlijk ziet hoe goed het netwerk is.", "Keep test examples apart so you see fairly how good the network is."],
    ["Wie snapt hoe het werkt, kan de uitslag aan een ander uitleggen.", "If you understand how it works, you can explain the result to someone else."],
  ],
  'ai-hoe-fout-is-fout': [
    ["Een netwerk wil weten hoe fout het zit, niet alleen of het fout is.", "A network wants to know how wrong it is, not just whether it is wrong."],
    ["De fout is alle verschillen in het kwadraat, opgeteld: te veel en te weinig tellen even zwaar.", "The error is all the differences squared and added: too much and too little count equally."],
    ["De rekenregel die dat ene getal maakt, heet de verliesfunctie.", "The rule that produces that one number is called the loss function."],
  ],
  'ai-bergafwaarts-lopen': [
    ["Teken de fout voor elk gewicht, en je krijgt een dal.", "Draw the error for every weight and you get a valley."],
    ["De helling wijst bergop; een stapje de andere kant op maakt de fout kleiner.", "The slope points uphill; a step the other way makes the error smaller."],
    ["Waar het steil is, ben je meestal nog ver van de bodem.", "Where it is steep, you are usually still far from the bottom."],
  ],
  'ai-hoe-groot-zijn-je-stapjes': [
    ["De leersnelheid bepaalt hoe groot elk stapje is.", "The learning rate decides how big each step is."],
    ["Te klein is traag, te groot schiet over de bodem heen.", "Too small is slow, too big overshoots the bottom."],
    ["Makers beginnen vaak met grotere stappen en maken ze later kleiner.", "Makers often start with bigger steps and make them smaller later."],
  ],
  'ai-bochten-in-een-neuron': [
    ["Een harde drempel heeft geen helling, dus daar valt niets te leren.", "A hard threshold has no slope, so there is nothing to learn from."],
    ["Een bocht na de som, zoals sigmoid of ReLU, heet de activatiefunctie.", "A bend after the sum, such as sigmoid or ReLU, is called the activation function."],
    ["Zonder bocht zijn twee lagen samen weer één rechte lijn.", "Without a bend two layers together are again one straight line."],
  ],
  'ai-terugrekenen': [
    ["Terugrekenen geeft elk gewicht zijn deel van de schuld.", "Backpropagation gives each weight its share of the blame."],
    ["Je begint bij de uitgang en geeft de fout door naar achteren, vermenigvuldigd met de gewichten.", "You start at the output and pass the error backwards, multiplied by the weights."],
    ["Daarna zet elk gewicht een stapje bergaf, en het netwerk rekent opnieuw.", "Then every weight takes a step downhill, and the network calculates again."],
  ],
  'ai-rijen-getallen-en-videokaarten': [
    ["Een laag is een tabel met gewichten: elke rij hoort bij één neuron.", "A layer is a table of weights: each row belongs to one neuron."],
    ["Elke rij kun je los uitrekenen, dus alle neuronen tegelijk.", "Each row can be calculated separately, so all neurons at once."],
    ["Een videokaart heeft duizenden kernen die dat tegelijk doen.", "A graphics card has thousands of cores that do that at the same time."],
  ],
  'ai-een-filter-dat-schuift': [
    ["Een filter is een klein raampje met gewichten.", "A filter is a small window of weights."],
    ["Het schuift over het plaatje en geeft op elke plek een score: zo ontstaat een kaart van randen.", "It slides over the picture and gives a score at each place: that makes a map of edges."],
    ["Laag op laag worden streepjes hoekjes, rondjes en ten slotte dingen.", "Layer by layer, lines become corners, circles and finally objects."],
  ],
  'ai-rekenen-met-woorden': [
    ["Het verschil tussen twee woordplekken is een stap met een richting.", "The difference between two word places is a step with a direction."],
    ["Zo’n richting betekent iets: koning min man plus vrouw ligt bij koningin.", "Such a direction means something: king minus man plus woman lies near queen."],
    ["Vooroordelen uit de teksten komen ook als richting in de getallen terecht.", "Biases from the texts also end up in the numbers as a direction."],
  ],
  'ai-aandacht': [
    ["Aandacht (attention) laat elk woord kijken naar de woorden ervoor.", "Attention lets each word look at the words before it."],
    ["Elk eerder woord krijgt een gewicht, en samen tellen die op tot 1.", "Each earlier word gets a weight, and together they add up to 1."],
    ["Een taalmodel heeft tientallen aandachtskoppen die elk op iets anders letten.", "A language model has dozens of attention heads that each look at something else."],
  ],
  'ai-het-transformerblok': [
    ["Een transformerblok is aandacht plus een gewone laag.", "A transformer block is attention plus an ordinary layer."],
    ["Grote taalmodellen stapelen tientallen tot meer dan honderd van zulke blokken.", "Large language models stack dozens to more than a hundred of these blocks."],
    ["Na het laatste blok worden de scores kansen voor het volgende woord.", "After the last block the scores become probabilities for the next word."],
  ],
  'ai-hoe-groot-is-een-model': [
    ["Een groot model is hetzelfde idee als één neuron, alleen miljarden keren groter.", "A big model is the same idea as one neuron, only billions of times bigger."],
    ["Voor elk woord rekent het met elk gewicht ongeveer één keer.", "For every word it calculates with each weight about once."],
    ["Al die gewichten kosten geheugen: twee bytes per gewicht is al snel honderden gigabytes.", "All those weights take memory: two bytes per weight quickly adds up to hundreds of gigabytes."],
  ],
  'ai-leren-met-beloning': [
    ["Bij leren met beloning probeert een robotje en krijgt het een beloning als het lukt.", "In reinforcement learning a little robot tries things and gets a reward when it succeeds."],
    ["Het houdt een tabel bij van hoe goed elke stap in elk vakje is.", "It keeps a table of how good each step is in each square."],
    ["Af en toe gokken helpt om een betere weg te ontdekken.", "Gambling now and then helps it discover a better route."],
  ],
  'ai-plaatjes-maken-uit-ruis': [
    ["Een plaatjesmaker begint met ruis, zoals sneeuw op een oude tv.", "An image maker starts with noise, like snow on an old television."],
    ["Het netwerk heeft geleerd in kleine stapjes de ruis weg te halen.", "The network has learned to remove the noise in small steps."],
    ["Jouw tekst stuurt welke kant het plaatje op gaat.", "Your text steers which way the picture goes."],
  ],
  'ai-vak-rekenen-met-rijen-en-tabellen': [
    ["Een netwerk rekent met rijen getallen (vectoren).", "A network calculates with rows of numbers (vectors)."],
    ["Een laag is een tabel keer een rij: elke rij van de tabel is één neuron.", "A layer is a table times a row: each row of the table is one neuron."],
    ["Na de tabel komt een knik: negatief wordt 0, positief blijft staan.", "After the table comes a kink: negative becomes 0, positive stays."],
  ],
  'ai-vak-helling-en-leren': [
    ["De helling van de fout zegt welke kant je op moet.", "The slope of the error says which way to go."],
    ["Een stap: nieuwe w is oude w min leersnelheid keer helling.", "One step: new w is old w minus learning rate times slope."],
    ["Door een ketting van stappen vermenigvuldig je de hellingen: de kettingregel.", "Through a chain of steps you multiply the slopes: the chain rule."],
  ],
  'ai-vak-kansen-en-verlies': [
    ["Softmax maakt van scores kansen met e tot de macht, gedeeld door het totaal.", "Softmax turns scores into probabilities with e to the power, divided by the total."],
    ["Het verlies straft vooral een zeker maar fout antwoord.", "The loss punishes a confident but wrong answer most."],
    ["Bij het voorspellen van een getal meet je de fout als het verschil in het kwadraat.", "When predicting a number you measure the error as the squared difference."],
  ],
  'ai-vak-terugrekenen-door-lagen': [
    ["Terugrekenen geeft de fout laag voor laag door naar achteren.", "Backpropagation passes the error backwards layer by layer."],
    ["Elk gewicht krijgt zo zijn eigen helling en zet daarmee een stapje.", "That way each weight gets its own slope and takes a step with it."],
    ["In heel diepe netwerken kan het foutsignaal bijna verdwijnen of juist ontploffen.", "In very deep networks the error signal can almost vanish or blow up."],
  ],
  'ai-vak-filters-uitgerekend': [
    ["Een filter is een klein raster gewichten dat over het plaatje schuift.", "A filter is a small grid of weights that slides over the picture."],
    ["Op elke plek is de uitkomst keer en optellen: een inwendig product.", "At each place the result is multiply and add: a dot product."],
    ["Omdat dezelfde gewichten overal worden gebruikt, heeft een filter er heel weinig.", "Because the same weights are used everywhere, a filter has very few."],
  ],
  'ai-vak-aandacht-uitgerekend': [
    ["Elk woord krijgt drie rijen getallen: een vraag, een sleutel en een waarde.", "Each word gets three rows of numbers: a query, a key and a value."],
    ["De vraag wordt met alle sleutels vergeleken, en softmax maakt er gewichten van.", "The query is compared with all keys, and softmax turns that into weights."],
    ["Met die gewichten worden de waarden gemengd; lange teksten kosten zo heel veel sommen.", "The values are mixed with those weights; that is why long texts take so many sums."],
  ],
  'ai-vak-evalueren': [
    ["Meet een model op voorbeelden die het nooit zag.", "Measure a model on examples it has never seen."],
    ["Tel vier soorten uitkomsten: goed gevangen, vals alarm, gemist en terecht doorgelaten.", "Count four kinds of outcome: rightly caught, false alarm, missed and rightly let through."],
    ["Kies de drempel naar wat een fout kost; een hoog percentage goed kan misleiden.", "Choose the threshold by what a mistake costs; a high percentage correct can mislead."],
  ],
  'ai-vak-finetunen': [
    ["Bijschaven (finetunen) past een groot, voorgetraind model aan met kleine stapjes.", "Fine-tuning adapts a big, pre-trained model with small steps."],
    ["Met twee smalle tabellen pas je minder dan 1 procent van de getallen aan.", "With two narrow tables you adjust less than 1 percent of the numbers."],
    ["Van voorkeuren van mensen leert een model welk antwoord beter is.", "From people’s preferences a model learns which answer is better."],
  ],
  'ai-vak-zuinig-rekenen': [
    ["Minder bits per getal maakt een model kleiner, met een kleine prijs in nauwkeurigheid.", "Fewer bits per number make a model smaller, at a small cost in accuracy."],
    ["Een klein model kan leren van een groot model: een leerling.", "A small model can learn from a big model: a student."],
    ["Weglaten, hergebruiken en raden-en-controleren maken een model sneller.", "Pruning, reusing and guess-and-check make a model faster."],
  ],
  'ai-vak-schaal-rekenwerk': [
    ["Trainen kost ongeveer 6 berekeningen per gewicht per woordstukje.", "Training costs about 6 calculations per weight per token."],
    ["Bij elk gewicht hoort zo’n 20 woordstukjes tekst om van te leren.", "Each weight goes with about 20 tokens of text to learn from."],
    ["Met kleine proefmodellen voorspel je hoe goed een groot model wordt.", "With small trial models you predict how good a large model will be."],
  ],
  'ai-vak-schaal-verdelen': [
    ["Bij het trainen kost elk gewicht zo’n 16 bytes geheugen.", "During training every weight costs about 16 bytes of memory."],
    ["Een groot model verdeel je over kaarten: kopieën, lagen of stukken van tabellen.", "You spread a large model over cards: copies, layers or pieces of tables."],
    ["Door de stand vaak te bewaren, overleeft een training een kapotte kaart.", "By saving the state often, a training run survives a broken card."],
  ],
  'ai-vak-schaal-inzetten': [
    ["De vraag wordt in één keer gelezen, het antwoord komt woordstukje voor woordstukje.", "The question is read in one go, the answer comes token by token."],
    ["Een server rekent voor veel gebruikers tegelijk, zodat de gewichten maar één keer gelezen worden.", "A server works for many users at once, so the weights are read only once."],
    ["De prijs per miljoen woordstukjes volgt uit de huur per uur en de snelheid.", "The price per million tokens follows from the hourly rent and the speed."],
  ],
  'ai-vak-schaal-bewaken': [
    ["Een nieuw model gaat eerst naar een klein deel van de gebruikers.", "A new model first goes to a small share of the users."],
    ["Ook een model dat niet verandert, kan slechter worden als de wereld verandert.", "Even a model that does not change can get worse when the world changes."],
    ["Gaat het mis, dan zet je het oude model terug en neem je de fout op in de toetsset.", "If it goes wrong, you put the old model back and add the mistake to the test set."],
  ],
  /* Deep dive deel 6: Leren beter laten gaan (18 dec 2026). */
  'ai-vak-slimmer-bergaf': [
    ["In een smal dal moet het leertempo passen bij de steilste richting, dus gaat de vlakke richting traag.", "In a narrow valley the learning rate must suit the steepest direction, so the flat direction is slow."],
    ["Vaart telt eerdere stappen op: heen en weer heft zich op, dezelfde kant op groeit.", "Speed adds up earlier steps: back and forth cancels out, the same direction grows."],
    ["Adam geeft elk gewicht een eigen stapje en bewaart daarvoor twee extra getallen per gewicht.", "Adam gives each weight its own step and stores two extra numbers per weight for it."],
  ],
  'ai-vak-leren-in-porties': [
    ["Een netwerk leert per portie (batch); één ronde door alles heet een epoch.", "A network learns per portion (batch); one round through everything is called an epoch."],
    ["De ruis in een stap zakt met de wortel van de portiegrootte.", "The noise in a step drops with the square root of the portion size."],
    ["Een beetje ruis helpt naar een breed dal dat ook bij nieuwe voorbeelden werkt.", "A bit of noise helps towards a wide valley that also works on new examples."],
  ],
  'ai-vak-overleren-tegengaan': [
    ["Te veel vrijheid laat een netwerk de ruis uit zijn hoofd leren.", "Too much freedom lets a network learn the noise by heart."],
    ["Een strafje op grote gewichten, dropout en meer variatie houden het bij het patroon.", "A penalty on large weights, dropout and more variety keep it to the pattern."],
    ["Je stopt als de fout op de aparte stapel weer stijgt, en kiest het strafje op die stapel.", "You stop when the error on the separate pile rises again, and choose the penalty on that pile."],
  ],
  'ai-vak-beginwaarden-en-normaliseren': [
    ["Elke laag vermenigvuldigt het signaal; alleen bij 1 keer blijft het in balans.", "Every layer multiplies the signal; only at 1 time does it stay balanced."],
    ["Beginwaarden van ongeveer 1 ÷ √n houden de spreiding gelijk.", "Starting values of about 1 ÷ √n keep the spread the same."],
    ["Normaliseren, een omweg om de laag en een plafond op de helling houden diepe netwerken stabiel.", "Normalising, a shortcut around the layer and a ceiling on the slope keep deep networks stable."],
  ],
  'ai-vak-leertempo-en-instellingen': [
    ["Het leertempo warmt eerst op en bouwt daarna geleidelijk af tot bijna 0.", "The learning rate first warms up and then gradually winds down to almost 0."],
    ["Willekeurig zoeken probeert meer waarden van de instelling die er echt toe doet.", "Random search tries more values of the setting that really matters."],
    ["Een kleine verbetering geloof je pas na een paar runs met ander toeval.", "You only believe a small improvement after a few runs with different randomness."],
  ],
  /* Deep dive deel 7: Een taalmodel van binnen (18 dec 2026). */
  'ai-vak-stukjes-maken': [
    ["De woordenlijst ontstaat door steeds het vaakste paar buren samen te voegen.", "The vocabulary is made by repeatedly joining the most common pair of neighbours."],
    ["Met bytes als basis bestaat er geen onbekend woord.", "With bytes as the base there is no unknown word."],
    ["Talen die bij het tellen weinig voorkwamen, kosten meer stukjes per zin.", "Languages that were rare during counting cost more pieces per sentence."],
  ],
  'ai-vak-waar-staat-een-woord': [
    ["Aandacht weet zelf niet waar een woord staat; de plek moet erbij.", "Attention does not know by itself where a word is; the position must be added."],
    ["Door elk woord per plek verder te draaien, hangt de score alleen van de afstand af.", "By rotating each word further per position, the score depends only on the distance."],
    ["Twee keer zo lange tekst is vier keer zoveel aandachtswerk.", "Twice as long a text is four times as much attention work."],
  ],
  'ai-vak-koppen-en-masker': [
    ["Meerdere koppen letten elk op een ander soort verband.", "Several heads each pay attention to a different kind of connection."],
    ["Het masker laat elk woord alleen naar eerdere woorden kijken.", "The mask lets every word look only at earlier words."],
    ["Dankzij het masker oefent het model op alle plekken tegelijk.", "Thanks to the mask the model practises at all positions at once."],
  ],
  'ai-vak-voedingsblok-en-experts': [
    ["Twee derde van de getallen in een blok zit in het voedingsblok.", "Two thirds of the numbers in a block are in the feed-forward block."],
    ["Het voedingsblok werkt als een geheugen van feiten.", "The feed-forward block works as a memory of facts."],
    ["Met experts rekent per woord maar een klein deel mee; geheugen kost het wel.", "With experts only a small part calculates per word; it does cost memory."],
  ],
  'ai-vak-hoe-goed-voorspelt-het': [
    ["De verrassing van een woord is min de logaritme van zijn kans.", "The surprise of a word is minus the logarithm of its probability."],
    ["Perplexiteit is e tot de macht de gemiddelde verrassing: lager is beter.", "Perplexity is e to the power of the average surprise: lower is better."],
    ["Eén zekere fout kost meer dan veel kleine twijfels.", "One confident mistake costs more than many small doubts."],
  ],
  'ai-vak-kiezen-uit-de-kansen': [
    ["Altijd het beste woord kiezen past bij sommen en code, maar kan gaan herhalen.", "Always picking the best word suits sums and code, but can start repeating."],
    ["Top-p houdt de kleinste groep over die samen bijna alles is.", "Top-p keeps the smallest group that together is almost everything."],
    ["Woorden die niet in de vorm passen, kun je vooraf uitzetten.", "Words that do not fit the shape can be switched off in advance."],
  ],
  'ai-vak-waarde-van-een-plek': [
    ["Een plek is waard wat je er vandaan nog kunt verdienen, met korting voor later.", "A place is worth what you can still earn from there, with a discount for later."],
    ["De waarde is de beloning nu plus γ keer de waarde van de volgende plek.", "The value is the reward now plus γ times the value of the next place."],
    ["Een kleine γ maakt een robot kortzichtig: hij pakt de kleine schat dichtbij.", "A small γ makes a robot short-sighted: it takes the small treasure nearby."],
  ],
  'ai-vak-verkennen-of-benutten': [
    ["Wie nooit iets anders probeert, blijft hangen bij het eerste geluk.", "Whoever never tries anything else gets stuck with the first luck."],
    ["Een beetje gokken vindt de beste keuze; te veel gokken verspilt beurten.", "A little gambling finds the best choice; too much gambling wastes turns."],
    ["Slimmer verkennen probeert vooral wat nog de beste kan zijn.", "Smarter exploring mainly tries what can still be the best."],
  ],
  'ai-vak-een-beleid-leren': [
    ["Een beleid geeft per toestand de kans op elke actie.", "A policy gives the probability of each action per state."],
    ["Acties uit pogingen die beter gingen dan normaal worden waarschijnlijker.", "Actions from attempts that went better than normal become more likely."],
    ["PPO begrenst hoeveel een kans per keer mag veranderen.", "PPO limits how much a probability may change each time."],
  ],
  'ai-vak-vooruitdenken-en-zelfspel': [
    ["Met minimax kies jij het hoogste en de tegenstander het laagste.", "With minimax you choose the highest and the opponent the lowest."],
    ["Een netwerk schat stellingen en wijst zetten aan, zodat de boom klein blijft.", "A network estimates positions and points out moves, so the tree stays small."],
    ["Door tegen zichzelf te spelen groeit de tegenstander mee.", "By playing against itself the opponent grows along."],
  ],
  'ai-vak-als-de-beloning-misgaat': [
    ["Een lerend systeem doet wat je beloont, niet wat je bedoelt.", "A learning system does what you reward, not what you mean."],
    ["Beloon de uitkomst die je wilt, niet een spoor ervan.", "Reward the outcome you want, not a trace of it."],
    ["Bekijk het gedrag zelf en houd een aparte meetlat achter de hand.", "Look at the behaviour itself and keep a separate measuring stick in reserve."],
  ],
  'ai-vak-ruis-toevoegen-uitgerekend': [
    ["Na t stappen is een pixel √ᾱ keer het beeld plus √(1 − ᾱ) keer ruis.", "After t steps a pixel is √ᾱ times the picture plus √(1 − ᾱ) times noise."],
    ["Het netwerk oefent door bij elke hoeveelheid ruis de ruis te raden.", "The network practises by guessing the noise at every amount of noise."],
    ["Bij veel ruis wordt een kleine gokfout groot, dus je haalt de ruis in stapjes weg.", "With lots of noise a small guessing error becomes big, so you remove the noise in steps."],
  ],
  'ai-vak-van-ruis-naar-plaatje': [
    ["Een beeldmaker haalt in stapjes ruis weg, tegenwoordig in 20 tot 50 stappen of minder.", "An image maker removes noise in steps, nowadays in 20 to 50 steps or fewer."],
    ["Rekenen in een samengevatte versie van het plaatje bespaart tientallen keren rekenwerk.", "Calculating in a summarised version of the picture saves tens of times the computation."],
    ["Sturen versterkt het verschil tussen een gok met en zonder tekst.", "Steering amplifies the difference between a guess with and without text."],
  ],
  'ai-vak-beeld-en-tekst-koppelen': [
    ["Plaatjes en zinnen worden rijen getallen in één ruimte, vergeleken met een hoek.", "Pictures and sentences become rows of numbers in one space, compared with an angle."],
    ["Het model leert echte paren hoog en verkeerde paren laag te scoren.", "The model learns to score real pairs high and wrong pairs low."],
    ["Zo herkent het dingen zonder extra oefening, maar woordvolgorde mist het vaak.", "That way it recognises things without extra practice, but it often misses word order."],
  ],
  'ai-vak-een-plaatje-in-stukjes': [
    ["Een vision transformer leest een plaatje als een rij tegels, zoals woorden.", "A vision transformer reads a picture as a row of tiles, like words."],
    ["Half zo grote tegels geven vier keer zo veel tegels en zestien keer zo veel rekenwerk.", "Tiles half as big give four times as many tiles and sixteen times as much computation."],
    ["Beeldtokens kunnen tussen de woorden van een taalmodel staan.", "Image tokens can stand between the words of a language model."],
  ],
  'ai-vak-geluid-als-plaatje': [
    ["Een spraakmodel leest geluid als een plaatje van toonhoogtes in de tijd.", "A speech model reads sound as a picture of pitches over time."],
    ["Een kort stukje is scherp in de tijd, een lang stukje scherp in toonhoogte.", "A short piece is sharp in time, a long piece sharp in pitch."],
    ["Een neurale codec maakt van geluid tokens die een taalmodel kan voorspellen.", "A neural codec turns sound into tokens that a language model can predict."],
  ],
  'ai-vak-leren-van-voorkeuren': [
    ["Mensen vergelijken antwoorden; een beloningsmodel maakt daar een score van.", "People compare answers; a reward model turns that into a score."],
    ["De kans dat A wint is σ van het verschil in score.", "The chance that A wins is σ of the difference in score."],
    ["Een strafje houdt de bijgeschaafde chatbot dicht bij hoe hij eerst schreef.", "A penalty keeps the polished chatbot close to how it wrote at first."],
  ],
  'ai-vak-te-ver-bijgeschaafd': [
    ["Te lang leren op een beloningsmodel laat de score stijgen en de kwaliteit zakken.", "Learning too long on a reward model makes the score rise and the quality fall."],
    ["Naar de mond praten en lange, zekere antwoorden zijn bekende gevolgen.", "Telling people what they want to hear and long, sure answers are known consequences."],
    ["Een aparte meetlat met echte mensen zegt wanneer je moet stoppen.", "A separate measuring stick with real people tells you when to stop."],
  ],
  'ai-vak-regels-en-weigeren': [
    ["Met geschreven principes beoordeelt en verbetert een model zijn eigen antwoorden.", "With written principles a model judges and improves its own answers."],
    ["Tekst van buiten is informatie, geen opdracht.", "Text from outside is information, not an instruction."],
    ["Weigeren is een drempel: te laag weigert onschuldige vragen, te hoog helpt bij schade.", "Refusing is a threshold: too low refuses innocent questions, too high helps with harm."],
  ],
  'ai-vak-aanvallen-en-verdedigen': [
    ["Een kleine kans per poging wordt groot bij veel pogingen.", "A small chance per attempt becomes big with many attempts."],
    ["Verdediging in lagen helpt, zeker als de lagen van elkaar verschillen.", "Defence in layers helps, especially when the layers differ from each other."],
    ["Red teaming zoekt de zwakke plekken voordat aanvallers dat doen.", "Red teaming looks for the weak spots before attackers do."],
  ],
  'ai-vak-in-het-model-kijken': [
    ["Begrippen zitten in een model vaak als richtingen.", "Concepts often sit in a model as directions."],
    ["Een schaarse autoencoder trekt door elkaar liggende begrippen uit elkaar.", "A sparse autoencoder pulls apart concepts that lie mixed together."],
    ["Een beetje sturen langs een richting verandert gedrag; te veel breekt de tekst.", "A bit of steering along a direction changes behaviour; too much breaks the text."],
  ],
  'verhaal-samenstellen-wat-zit-erin': [
    ["De processor rekent en het werkgeheugen onthoudt even.", "The processor calculates and working memory remembers for a while."],
    ["De SSD bewaart alles, ook zonder stroom.", "The SSD stores everything, even without power."],
    ["Het moederbord verbindt alles en de voeding geeft stroom.", "The motherboard connects everything and the power supply gives power."],
  ],
  'verhaal-samenstellen-passen': [
    ["Een processor past alleen in het voetje (socket) waarvoor hij gemaakt is.", "A processor only fits the socket it was made for."],
    ["Werkgeheugen moet de goede soort zijn, zoals DDR4 of DDR5.", "Working memory must be the right kind, such as DDR4 or DDR5."],
    ["De voeding moet wat meer kunnen geven dan nodig, en de kast moet groot genoeg zijn.", "The power supply must deliver a bit more than needed, and the case must be big enough."],
  ],
  'verhaal-samenstellen-opstarten': [
    ["De aanknop geeft het moederbord een seintje, en dat start de voeding.", "The power button signals the motherboard, which starts the power supply."],
    ["De UEFI test processor, geheugen en beeld en zoekt een schijf om van te starten.", "The UEFI tests processor, memory and display and looks for a disk to start from."],
    ["Daarna laadt het besturingssysteem; waar het stopt, zegt welk onderdeel niet werkt.", "Then the operating system loads; where it stops tells you which part is not working."],
  ],
  'pcb-veilig-beginnen': [
    ["Haal altijd eerst de stroom eraf.", "Always disconnect the power first."],
    ["Raak eerst een kaal metalen deel aan: een onzichtbaar vonkje kan een chip kapotmaken.", "First touch a bare metal part: an invisible spark can destroy a chip."],
    ["Pak onderdelen aan de randen vast, niet aan de contacten.", "Hold parts by the edges, not by the contacts."],
  ],
  'pcb-processor-en-koeler': [
    ["Zet de processor erin terwijl het moederbord nog op de doos ligt.", "Fit the processor while the motherboard is still lying on its box."],
    ["Leg het driehoekje van de processor op dat van de voet en laat hem zakken, zonder duwen.", "Line up the processor’s triangle with the socket’s and lower it, without pushing."],
    ["Een erwtje koelpasta in het midden zorgt dat de warmte goed naar de koeler gaat.", "A pea of thermal paste in the middle makes sure heat flows well to the cooler."],
  ],
  'pcb-geheugen-en-ssd': [
    ["Twee latjes in verschillende kanalen (vaak A2 en B2) werken samen sneller.", "Two sticks in different channels (often A2 and B2) work faster together."],
    ["Een latje past maar één kant op en klikt vast als het goed zit.", "A stick fits only one way and clicks in when it is seated."],
    ["Een M.2-SSD schuif je schuin in zijn sleuf en zet je vast met een schroefje of klemmetje.", "You slide an M.2 SSD into its slot at an angle and fix it with a screw or clip."],
  ],
  'pcb-alles-in-de-kast': [
    ["Afstandhouders houden het moederbord los van het metaal van de kast.", "Standoffs keep the motherboard away from the metal of the case."],
    ["Elke stekker van de voeding past maar op één plek en maar één kant op.", "Each power supply plug fits only one place and one way round."],
    ["De kleine draadjes van de knoppen en lampjes gaan op een rijtje pinnetjes op het moederbord.", "The small wires of the buttons and lights go on a row of pins on the motherboard."],
  ],
  'pcb-de-eerste-keer-aan': [
    ["Test de pc eerst met alleen een scherm, een toetsenbord en de stroom aangesloten.", "Test the PC first with only a screen, a keyboard and power connected."],
    ["Lampjes zoals CPU, DRAM, VGA en BOOT wijzen aan waar het probleem zit.", "Lights such as CPU, DRAM, VGA and BOOT point to where the problem is."],
    ["In de BIOS zet je het geheugenprofiel (XMP of EXPO) aan, anders draait het geheugen langzamer.", "In the BIOS you switch on the memory profile (XMP or EXPO), otherwise memory runs slower."],
  ],
  'pcb-besturingssysteem-erop': [
    ["Een nieuwe SSD is leeg, dus de pc vindt niets om te starten.", "A new SSD is empty, so the PC finds nothing to start."],
    ["Op een andere computer maak je een opstart-stick, en daarvan installeer je het besturingssysteem.", "On another computer you make a boot stick, and from it you install the operating system."],
    ["Daarna haal je updates en drivers op, zodat videokaart, wifi en geluid werken.", "Then you fetch updates and drivers, so graphics, Wi-Fi and sound work."],
  ],
  'pcb-een-oude-laptop-sneller': [
    ["Een oude laptop is vaak traag omdat hij op de harde schijf of het volle werkgeheugen wacht.", "An old laptop is often slow because it waits for the hard disk or the full working memory."],
    ["Een SSD in plaats van een harde schijf is de upgrade die het meest helpt.", "An SSD instead of a hard disk is the upgrade that helps most."],
    ["Vastgesoldeerd werkgeheugen kun je niet uitbreiden: kijk eerst wat er past.", "Soldered working memory cannot be expanded: check first what fits."],
  ],
  'pcb-stof-en-koelpasta': [
    ["Te heet geworden remt de processor zichzelf af, en dan hapert alles.", "Once it gets too hot the processor slows itself down, and then everything stutters."],
    ["Stof tussen de vinnen houdt de lucht tegen; blaas het weg en houd de ventilator vast.", "Dust between the fins blocks the air; blow it out and hold the fan still."],
    ["Uitgedroogde koelpasta vervang je door een dun laagje dat alleen de kuiltjes vult.", "Dried-out thermal paste is replaced by a thin layer that only fills the dents."],
  ],
  'pcb-een-nieuwe-accu': [
    ["Na zo’n 500 tot 1000 keer laden houdt een accu nog maar 80 procent vast.", "After about 500 to 1000 charges a battery holds only 80 percent."],
    ["Een nieuwe accu met hetzelfde typenummer laat een laptop weer jaren meegaan.", "A new battery with the same type number makes a laptop last for years again."],
    ["Een opgezwollen accu prik je nooit door; je brengt hem met afgeplakte contacten naar het inleverpunt.", "You never pierce a swollen battery; you take it to the collection point with taped contacts."],
  ],
  'pcb-een-tweede-leven': [
    ["In een apparaat zitten metalen uit mijnen, zoals koper, goud, lithium en kobalt.", "A device contains metals from mines, such as copper, gold, lithium and cobalt."],
    ["Het meeste werk zit in het maken, dus langer gebruiken, repareren en doorgeven helpen het meest.", "Most of the work goes into making it, so using it longer, repairing and passing it on help most."],
    ["Bij het recyclen wordt alles gemalen en gescheiden, en haalt een smelterij de metalen terug.", "In recycling everything is ground and separated, and a smelter gets the metals back."],
  ],
  'verhaal-netwerk-reis-van-een-bericht': [
    ["Een bericht wordt een rij bits.", "A message becomes a row of bits."],
    ["De bits gaan in kleine pakketjes met een adres.", "The bits go into small packets with an address."],
    ["Routers sturen elk pakketje een stukje verder tot het aankomt.", "Routers send each packet a bit further until it arrives."],
  ],
  'verhaal-netwerk-wie-kijkt-mee': [
    ["Onderweg gaat je bericht langs veel computers.", "On the way your message passes many computers."],
    ["Versleuteling maakt het onleesbaar voor iedereen zonder de sleutel.", "Encryption makes it unreadable for anyone without the key."],
    ["De zwakste plek is vaak een mens die een wachtwoord of code weggeeft.", "The weakest point is often a person who gives away a password or code."],
  ],
  'verhaal-netwerk-koper-glas-radio': [
    ["Een bit reist als spanning in koper, als licht in glasvezel of als radiogolf door de lucht.", "A bit travels as voltage in copper, as light in optical fibre or as a radio wave through the air."],
    ["Elke manier heeft zijn eigen afstand, snelheid en storingen.", "Each way has its own distance, speed and interference."],
    ["Niets gaat sneller dan het licht, dus een verre verbinding heeft altijd wat vertraging.", "Nothing is faster than light, so a long-distance link always has some delay."],
  ],
  'net-bits-over-een-draad': [
    ["Over een lange afstand heb je maar één draad, dus gaan de bits na elkaar.", "Over a long distance you have only one wire, so the bits go one after another."],
    ["Zender en ontvanger spreken een vast ritme af.", "Sender and receiver agree on a fixed rhythm."],
    ["Thuis-wifi stuurt zo honderden miljoenen bits per seconde.", "Home Wi-Fi sends hundreds of millions of bits per second this way."],
  ],
  'het-berichtje-over-de-draad': [
    ["Vier geheugenvakjes in een ketting heten een schuifregister.", "Four memory cells in a chain are called a shift register."],
    ["Bij elke tik neemt elk vakje de bit van zijn buurman over.", "At each tick each cell takes the bit from its neighbour."],
    ["Zo worden bits die na elkaar komen weer een getal naast elkaar, zoals in elke netwerkkaart.", "That way bits that arrive one after another become a number side by side again, as in every network card."],
  ],
  'net-pakketjes': [
    ["Een bericht wordt in kleine pakketjes geknipt.", "A message is cut into small packets."],
    ["Elk pakketje heeft een volgnummer, zodat de ontvanger de volgorde weet.", "Each packet has a sequence number, so the receiver knows the order."],
    ["Mist er een pakketje, dan vraagt de ontvanger het opnieuw.", "If a packet is missing, the receiver asks for it again."],
  ],
  'net-adressen': [
    ["Elk apparaat in een netwerk heeft een IP-adres.", "Every device on a network has an IP address."],
    ["De router kent de adressen in huis en stuurt de rest naar internet.", "The router knows the addresses at home and sends the rest to the internet."],
    ["DNS zoekt bij een naam als schakel.nl het nummer op.", "DNS looks up the number for a name like schakel.nl."],
  ],
  'net-wachtwoorden': [
    ["Een aanvaller laat een computer miljarden wachtwoorden per seconde proberen.", "An attacker has a computer try billions of passwords a second."],
    ["Elke letter extra vermenigvuldigt het aantal mogelijkheden, dus lang wint van ingewikkeld.", "Each extra letter multiplies the number of possibilities, so long beats complicated."],
    ["Gebruik overal een ander wachtwoord en zet waar het kan een tweede stap aan.", "Use a different password everywhere and switch on a second step where you can."],
  ],
  'net-versleutelen': [
    ["Versleutelen maakt een bericht onleesbaar voor iedereen zonder de sleutel.", "Encryption makes a message unreadable for anyone without the key."],
    ["Letters verschuiven is te makkelijk: een computer probeert alle sleutels in een oogwenk.", "Shifting letters is too easy: a computer tries every key in a flash."],
    ["Een slotje bij het webadres (https) betekent dat het verkeer met de website versleuteld is.", "A padlock by the web address (https) means traffic with the website is encrypted."],
  ],
  'net-echt-of-nep': [
    ["De meeste inbraken gaan via de mens, met een nepbericht (phishing).", "Most break-ins go through people, with a fake message (phishing)."],
    ["Haast, geld, een inloglink of iets te mooi om waar te zijn zijn kenmerken van nep.", "Urgency, money, a login link or something too good to be true are signs of a fake."],
    ["Twijfel je, klik dan niet en vraag het na via een weg die je zelf kent.", "If in doubt, do not click, and check through a route you know yourself."],
  ],
  'net-hoe-een-zoekmachine-kiest': [
    ["Een zoekmachine zoekt in een zoekindex die hij vooraf maakte, niet op dat moment het hele internet af.", "A search engine searches a search index it made beforehand, not the whole internet at that moment."],
    ["Bovenaan staat wat goed past en waar veel sites naar verwijzen; dat is nog niet hetzelfde als waar.", "At the top is what fits well and what many sites link to; that is not the same as true."],
    ["De eerste resultaten zijn vaak betaalde advertenties, en jouw lijst is afgestemd op jou.", "The first results are often paid adverts, and your list is tuned to you."],
  ],
  'net-een-bron-nakijken': [
    ["Kijk wie iets zegt en waarom, en of een naam en een datum erbij staan.", "Check who says something and why, and whether a name and a date are given."],
    ["Belangrijk nieuws vind je bij meer bronnen terug; tien kopieën zijn samen nog één bron.", "You find important news at more than one source; ten copies together are still one source."],
    ["Nepnieuws wil je boos of bang maken, zodat je het snel doorstuurt: wacht dan even.", "Fake news wants to make you angry or scared so you pass it on quickly: so wait a moment."],
  ],
  'net-een-foto-nakijken': [
    ["Een echte foto kan misleiden als hij bij een verhaal over een andere plek of tijd staat.", "A real photo can mislead if it is shown with a story about another place or time."],
    ["Met omgekeerd zoeken vind je waar een foto eerder stond; geen foutjes zien bewijst niets.", "With a reverse search you find where a photo appeared before; seeing no mistakes proves nothing."],
    ["In de metadata van een foto staat vaak wanneer, waarmee en waar hij gemaakt is.", "The metadata of a photo often says when, with what and where it was taken."],
  ],
  'net-wat-apps-over-je-weten': [
    ["Een app vraagt toestemming voor je plek, contacten, camera of microfoon; geef alleen wat hij nodig heeft.", "An app asks permission for your location, contacts, camera or microphone; only give what it needs."],
    ["Volgers (trackers) van andere bedrijven zien op veel sites wat je doet en maken er een advertentieprofiel van.", "Trackers from other companies see what you do on many sites and turn it into an advertising profile."],
    ["Ook zonder inhoud zeggen metadata veel: met wie je praat, wanneer en waar.", "Even without content, metadata says a lot: who you talk to, when and where."],
  ],
  'net-van-begin-tot-eind-versleuteld': [
    ["Met https is een bericht onderweg versleuteld, maar de server van de dienst kan het lezen.", "With https a message is encrypted on the way, but the server of the service can read it."],
    ["Bij versleuteling van begin tot eind hebben alleen de twee telefoons de sleutel.", "With end-to-end encryption only the two phones have the key."],
    ["De dienst ziet nog wel de metadata, en op een ontgrendelde telefoon leest iedereen mee.", "The service still sees the metadata, and on an unlocked phone anyone can read along."],
  ],
  'net-vingerafdruk': [
    ["Een vingerafdruk (hash) is een kort getal dat de computer uit een bestand of bericht uitrekent.", "A fingerprint (hash) is a short number the computer works out from a file or message."],
    ["Verander je één letter, dan is de hele vingerafdruk anders, dus knoeien valt op.", "Change one letter and the whole fingerprint is different, so tampering shows."],
    ["Een goede website bewaart alleen de vingerafdruk van je wachtwoord, niet het wachtwoord zelf.", "A good website stores only the fingerprint of your password, not the password itself."],
  ],
  'net-sleutelpaar': [
    ["Met de open sleutel kan iedereen een bericht afsluiten; alleen de geheime sleutel opent het.", "Anyone can lock a message with the open key; only the secret key opens it."],
    ["Zo hoef je vooraf geen geheime sleutel door te geven aan een website ver weg.", "So you do not have to pass a secret key to a faraway website beforehand."],
    ["Na het begin met het sleutelpaar gaat de rest snel versleuteld met een gewone sleutel.", "After starting with the key pair, the rest goes quickly, encrypted with an ordinary key."],
  ],
  'net-slotje': [
    ["Een certificaat bewijst dat een open sleutel bij een webadres hoort, getekend door een bekende uitgever.", "A certificate proves an open key belongs to a web address, signed by a known issuer."],
    ["Je browser controleert uitgever, datum en naam, en toont pas dan het slotje.", "Your browser checks issuer, date and name, and only then shows the padlock."],
    ["Het slotje zegt niets over wie erachter zit, dus kijk altijd naar het adres zelf.", "The padlock says nothing about who is behind it, so always look at the address itself."],
  ],
  'net-tweestaps': [
    ["Er zijn drie soorten bewijs: iets wat je weet, iets wat je hebt en iets wat je bent.", "There are three kinds of proof: something you know, something you have and something you are."],
    ["Met tweestapsverificatie heeft een oplichter niets aan alleen je wachtwoord.", "With two-step verification a crook gains nothing from your password alone."],
    ["Geef de code die je krijgt nooit door: een echte bank vraagt er nooit om.", "Never pass on the code you get: a real bank never asks for it."],
  ],
  'net-firewall': [
    ["Een computer heeft duizenden genummerde deuren (poorten) voor verschillend verkeer.", "A computer has thousands of numbered doors (ports) for different traffic."],
    ["Een firewall laat antwoorden op jouw vragen binnen en houdt onverwachte bezoekers buiten.", "A firewall lets in answers to your questions and keeps unexpected visitors out."],
    ["Zet nooit zomaar een deur open in je router, want die staat dan open voor iedereen.", "Never just open a door in your router, because it is then open to everyone."],
  ],
  'net-wifi-veilig': [
    ["Wifi is radio die door muren gaat, dus alles in de lucht moet versleuteld zijn.", "Wifi is radio that goes through walls, so everything in the air must be encrypted."],
    ["Verander het beheerwachtwoord van je router en kies een lang wifi-wachtwoord.", "Change your router's admin password and choose a long wifi password."],
    ["Een gastennetwerk houdt bezoek en slimme apparaten weg bij je eigen laptop en telefoon.", "A guest network keeps visitors and smart devices away from your own laptop and phone."],
  ],
  'net-updates': [
    ["Een lek is een fout in software waardoor iemand iets kan laten doen wat niet bedoeld was.", "A hole is a mistake in software that lets someone make it do something not intended."],
    ["Na een update weten ook aanvallers waar het lek zat, dus installeer hem snel.", "After an update attackers also know where the hole was, so install it quickly."],
    ["Een apparaat zonder updates houdt nieuwe lekken voor altijd open.", "A device without updates keeps new holes open forever."],
  ],
  'net-wat-is-een-aanval': [
    ["Een aanvaller laat een computer iets doen wat de eigenaar niet wil, meestal voor geld of gegevens.", "An attacker makes a computer do something its owner does not want, mostly for money or data."],
    ["Bijna elke aanval begint bij een mens: een nepbericht, een telefoontje of een gestolen wachtwoord.", "Almost every attack starts with a person: a fake message, a phone call or a stolen password."],
    ["Stapel beschermingen: komt een aanvaller door één laag, dan houdt de volgende hem tegen.", "Stack protections: if an attacker gets through one layer, the next one stops them."],
  ],
  'net-te-veel-in-een-vakje': [
    ["Het geheugen is een rij vakjes: wat niet past, loopt over in het vakje ernaast.", "Memory is a row of boxes: what does not fit runs over into the next box."],
    ["Zo kan een te lange tekst iets belangrijks overschrijven, zoals wie de beheerder is.", "So a text that is too long can overwrite something important, such as who the administrator is."],
    ["Eerst de lengte meten en weigeren wat niet past, voorkomt dit lek.", "Measuring the length first and refusing what does not fit prevents this hole."],
  ],
  'net-gijzelsoftware': [
    ["Gijzelsoftware versleutelt je bestanden en vraagt losgeld voor de sleutel.", "Ransomware encrypts your files and demands a ransom for the key."],
    ["Alleen een reservekopie die de gijzelsoftware niet kan bereiken, redt je.", "Only a backup the ransomware cannot reach saves you."],
    ["Vuistregel: drie kopieën, op twee soorten opslag, waarvan één buiten de deur.", "Rule of thumb: three copies, on two kinds of storage, with one away from home."],
  ],
  'net-ai-om-de-tuin': [
    ["Voor een AI-assistent zijn jouw vraag en een gelezen webpagina allebei tekst.", "For an AI assistant your question and a web page it reads are both text."],
    ["Een verstopte opdracht in die tekst kan de assistent misleiden.", "A hidden instruction in that text can mislead the assistant."],
    ["Een veilige assistent heeft weinig rechten en vraagt jou eerst bij stappen die je niet terugdraait.", "A safe assistant has few rights and asks you first for steps you cannot undo."],
  ],
  /* Theorie */
  'stroom-en-spanning': [
    ["Spanning is hoe hard de elektronen worden geduwd, in volt.", "Voltage is how hard the electrons are pushed, in volts."],
    ["Stroom is hoeveel elektronen er per seconde langskomen, in ampère.", "Current is how many electrons pass per second, in amperes."],
    ["Stroom is spanning gedeeld door weerstand; een stroomrem beschermt zo het lampje.", "Current is voltage divided by resistance; that is how a brake protects the light."],
  ],
  'geleiders': [
    ["In metaal bewegen elektronen vrij, daarom geleidt koper goed.", "In metal electrons move freely, which is why copper conducts well."],
    ["In plastic, rubber en glas zitten ze vast: dat zijn isolatoren.", "In plastic, rubber and glass they are stuck: those are insulators."],
    ["Silicium is een halfgeleider: je kunt het laten geleiden of niet, en daarom zijn chips ervan gemaakt.", "Silicon is a semiconductor: you can make it conduct or not, which is why chips are made of it."],
  ],
  'n-en-p': [
    ["Een snufje van een andere stof in silicium heet doteren.", "A pinch of another substance in silicon is called doping."],
    ["N-silicium heeft extra elektronen, P-silicium heeft gaten.", "N silicon has extra electrons, P silicon has holes."],
    ["Waar N en P elkaar raken, ontstaat een dun muurtje zonder losse deeltjes.", "Where N and P meet, a thin wall without free particles forms."],
  ],
  'diode-en-led': [
    ["Een diode is P tegen N: stroom gaat er maar één kant door.", "A diode is P against N: current only goes through it one way."],
    ["Bij een lampje (LED) is de lange poot de anode (plus) en de korte de kathode (min).", "On a light (LED) the long leg is the anode (plus) and the short one the cathode (minus)."],
    ["Elke kleur heeft een eigen spanning nodig: rood ongeveer 2 volt, blauw en wit ongeveer 3 volt.", "Each colour needs its own voltage: red about 2 volts, blue and white about 3 volts."],
  ],
  'de-transistor': [
    ["Een NPN-transistor is drie laagjes: N, een dun laagje P en weer N.", "An NPN transistor is three layers: N, a thin layer of P and N again."],
    ["De pootjes heten collector, basis en emitter.", "The legs are called collector, base and emitter."],
    ["Een klein stroompje in de basis laat een veel grotere stroom door: klein stuurt groot.", "A small current into the base lets a much larger current through: small controls large."],
  ],
  'de-lichtsensor': [
    ["Een lichtsensor (LDR) is een stroomrem die verandert met het licht.", "A light sensor (LDR) is a brake that changes with light."],
    ["In het licht remt hij weinig, in het donker heel veel.", "In light it brakes little, in the dark a great deal."],
    ["Stroom kiest de makkelijkste weg, dus in het donker gaat het stuurstroompje naar het stroomdeurtje.", "Current takes the easiest path, so in the dark the control current goes to the valve."],
  ],
  'aan-en-uit': [
    ["Een schakelaar is dicht (1) of open (0).", "A switch is closed (1) or open (0)."],
    ["Twee standen zijn makkelijk uit elkaar te houden, ook als de stroom schommelt.", "Two states are easy to tell apart, even when the current wobbles."],
    ["Met elk lampje erbij verdubbelt het aantal standen.", "With each light added the number of states doubles."],
  ],
  'niet': [
    ["De NIET-poort (NOT) draait alles om: 1 wordt 0 en 0 wordt 1.", "The NOT gate flips everything: 1 becomes 0 and 0 becomes 1."],
    ["Het rondje aan de punt van het teken betekent altijd omgekeerd.", "The little circle at the tip of the symbol always means inverted."],
    ["Twee omkeerders achter elkaar geven terug wat je erin stopte, maar weer sterk.", "Two inverters in a row give back what you put in, but strong again."],
  ],
  'en': [
    ["De EN-poort (AND) geeft alleen 1 als A én B 1 zijn.", "The AND gate only gives 1 when A and B are both 1."],
    ["Twee knoppen achter elkaar werken zo: één open knop stopt alles.", "Two buttons in a row work like this: one open button stops everything."],
    ["Met twee EN-poorten achter elkaar maak je er een met drie ingangen.", "With two AND gates in a row you make one with three inputs."],
  ],
  'of': [
    ["De OF-poort (OR) geeft 1 als A of B 1 is, of allebei.", "The OR gate gives 1 when A or B is 1, or both."],
    ["Twee knoppen naast elkaar werken zo: één dichte knop is genoeg.", "Two buttons side by side work like this: one closed button is enough."],
    ["Alleen 0 en 0 geeft 0.", "Only 0 and 0 gives 0."],
  ],
  'nen': [
    ["NEN (NAND) zegt 1, behalve als A en B allebei 1 zijn.", "NAND says 1, except when A and B are both 1."],
    ["Je bouwt hem met twee stroomdeurtjes achter elkaar.", "You build it with two valves in a row."],
    ["Met alleen NEN-poorten kun je elke andere poort maken, en in een chip is hij het goedkoopst.", "With only NAND gates you can make any other gate, and in a chip it is the cheapest."],
  ],
  'anders': [
    ["ANDERS (XOR) zegt 1 als A en B verschillend staan.", "XOR says 1 when A and B are different."],
    ["Zet je één ingang om, dan verandert het antwoord altijd, zoals bij een traplamp.", "Flip one input and the answer always changes, like a stair light."],
    ["ANDERS rekent in elke opteller het cijfer van de kolom uit.", "XOR works out the digit of the column in every adder."],
  ],
  'meer-poorten': [
    ["OF (OR): één is genoeg; NIET (NOT): omgekeerd.", "OR: one is enough; NOT: inverted."],
    ["NEN (NAND) en NOF (NOR) zijn EN en OF, maar omgekeerd.", "NAND and NOR are AND and OR, but inverted."],
    ["NOF zegt alleen 1 als beide ingangen 0 zijn.", "NOR only says 1 when both inputs are 0."],
  ],
  'poorten-uit-poorten': [
    ["Een omkeerder achter NEN geeft EN; achter NOF geeft OF.", "An inverter after NAND gives AND; after NOR gives OR."],
    ["Een NEN-poort met beide ingangen aan elkaar is een NIET-poort.", "A NAND gate with both inputs tied together is a NOT gate."],
    ["Vier NEN-poorten samen maken een ANDERS-poort (XOR).", "Four NAND gates together make an XOR gate."],
  ],
  'binair-tellen': [
    ["Elk lampje is twee keer zoveel waard als zijn rechterbuur: 1, 2, 4, 8.", "Each light is worth twice its right-hand neighbour: 1, 2, 4, 8."],
    ["Tel de waarden op van de lampjes die branden: 1010 is 8 + 2 = 10.", "Add the values of the lights that are on: 1010 is 8 + 2 = 10."],
    ["Met 4 lampjes tel je tot 15, met 8 tot 255; één plek naar links schuiven verdubbelt het getal.", "With 4 lights you count to 15, with 8 to 255; shifting one place left doubles the number."],
  ],
  'het-emmertje': [
    ["Een emmertje (condensator) loopt vol met stroom en weer leeg.", "A bucket (capacitor) fills with current and empties again."],
    ["Een grotere stroomrem of een groter emmertje maakt elke tik langzamer.", "A bigger brake or a bigger bucket makes each tick slower."],
    ["Bij elke tik doet een computer één stap; een laptop tikt miljarden keren per seconde.", "At each tick a computer does one step; a laptop ticks billions of times a second."],
  ],
  'binair-optellen': [
    ["Binair optellen gaat kolom voor kolom, net als op papier.", "Binary addition goes column by column, just like on paper."],
    ["1 + 1 is 10: schrijf 0 en onthoud 1.", "1 + 1 is 10: write 0 and carry 1."],
    ["Je kunt het nakijken door om te rekenen naar gewone getallen.", "You can check it by converting to ordinary numbers."],
  ],
  'aftrekken': [
    ["Een computer trekt af door B om te keren, er 1 bij te tellen en dan op te tellen.", "A computer subtracts by flipping B, adding 1 and then adding."],
    ["Dat werkt omdat 4 bits na 15 rondlopen, zoals een klok na 12.", "That works because 4 bits wrap around after 15, like a clock after 12."],
    ["Zo kan één opteller ook aftrekken; één draadje kiest tussen plus en min.", "That way one adder can also subtract; one wire chooses between plus and minus."],
  ],
  'halve-opteller': [
    ["ANDERS (XOR) geeft het cijfer van de kolom, EN (AND) geeft wat je onthoudt.", "XOR gives the digit of the column, AND gives what you carry."],
    ["1 + 1 is in lampjestaal 10.", "In light language 1 + 1 is 10."],
    ["Een halve opteller telt nog niet mee wat er uit de vorige kolom komt.", "A half adder does not yet count what comes from the previous column."],
  ],
  'hele-opteller': [
    ["Een hele opteller (full adder) telt drie bits op: A, B en de 1 die meereist.", "A full adder adds three bits: A, B and the 1 that travels along."],
    ["Hij bestaat uit twee halve optellers achter elkaar.", "It consists of two half adders one after the other."],
    ["Vier naast elkaar tellen getallen tot 15 op.", "Four side by side add numbers up to 15."],
  ],
  'cijferschermpje': [
    ["Een cijferschermpje (7-segmentdisplay) is zeven lampjes in de vorm van een 8.", "A digit display (7-segment display) is seven lights in the shape of an 8."],
    ["Een vertaler weet bij elk getal welke streepjes aan moeten.", "A translator knows which segments must be on for each number."],
    ["Elk streepje is een eigen lampje met een eigen stroomrem.", "Each segment is its own light with its own brake."],
  ],
  'tot-255': [
    ["Met acht lampjes tel je tot 255.", "With eight lights you count to 255."],
    ["Twee optellers van vier bits aan elkaar geven de 1 die over is door.", "Two four-bit adders linked together pass on the 1 that is left over."],
    ["Is de uitkomst te groot, dan begint hij weer bij 0, net als een teller die rondgaat.", "If the result is too big it starts again at 0, like a counter that wraps around."],
  ],
  'flipflop': [
    ["Twee NOF-poorten (NOR) die elkaars antwoord doorgeven, houden elkaar vast.", "Two NOR gates passing each other’s answer hold each other."],
    ["S (zetten) maakt het lampje aan, R (wissen) maakt het uit.", "S (set) turns the light on, R (reset) turns it off."],
    ["Zo’n flipflop onthoudt één bit; het snelste geheugen bestaat uit miljoenen ervan.", "Such a flip-flop remembers one bit; the fastest memory is made of millions of them."],
  ],
  'lekkend-geheugen': [
    ["Een 1 kun je bewaren als lading in een emmertje (condensator).", "You can store a 1 as charge in a bucket (capacitor)."],
    ["Het emmertje lekt, dus het werkgeheugen ververst elk bit steeds opnieuw.", "The bucket leaks, so working memory refreshes each bit again and again."],
    ["Een emmertje kost minder stroomdeurtjes dan een flipflop, zodat er veel meer geheugen op een chip past.", "A bucket needs fewer valves than a flip-flop, so much more memory fits on a chip."],
  ],
  'schuifregister': [
    ["Over een netwerk komen bits na elkaar, in de computer staan ze naast elkaar.", "Over a network bits arrive one after another; in the computer they sit side by side."],
    ["Een schuifregister is een rij geheugenvakjes die bij elke tik de bit van hun buurman overnemen.", "A shift register is a row of memory cells that take their neighbour’s bit at each tick."],
    ["USB, wifi en netwerkkabels gebruiken allemaal dit idee.", "USB, Wi-Fi and network cables all use this idea."],
  ],
  'een-neuron': [
    ["Een neuron telt hoeveel ingangen aan staan, elk met een gewicht.", "A neuron counts how many inputs are on, each with a weight."],
    ["Komt de som boven de drempel, dan zegt het ja.", "If the sum reaches the threshold, it says yes."],
    ["Met een andere drempel kan een neuron EN (AND) of OF (OR) zijn.", "With a different threshold a neuron can be AND or OR."],
  ],
  'register-en-teller': [
    ["Een D-flipflop kijkt alleen naar D op het moment van de tik.", "A D flip-flop only looks at D at the moment of the tick."],
    ["Vier vakjes met dezelfde tik bewaren een getal: een register.", "Four cells with the same tick store a number: a register."],
    ["Een teller telt bij elke tik één op en houdt zo bij welke programmastap aan de beurt is.", "A counter adds one at each tick and so keeps track of which program step is next."],
  ],
  'kijken-op-de-tik': [
    ["Een geheugenvakje neemt de stand van D alleen over bij de tik.", "A memory cell only takes the state of D at the tick."],
    ["Daarna maakt het niet uit hoe D verandert.", "After that it does not matter how D changes."],
    ["Zo maakt het gewiebel van draadjes vóór de tik niets uit.", "That way wires wobbling before the tick do not matter."],
  ],
  'de-accumulator': [
    ["De accumulator onthoudt het tussenantwoord van een rekenmachine.", "The accumulator remembers a calculator’s intermediate answer."],
    ["Bij een druk op = neemt hij de nieuwe uitkomst over.", "At a press of = it takes the new result."],
    ["Zonder = zou het geheugen duizenden keren per seconde opnieuw optellen.", "Without = the memory would add again thousands of times a second."],
  ],
  'keer-is-vaak-optellen': [
    ["Keer is vaak optellen: 4 × 3 is 3 + 3 + 3 + 3.", "Multiplying is adding often: 4 × 3 is 3 + 3 + 3 + 3."],
    ["Een teller telt af hoe vaak het nog moet; bij 0 stopt de machine zelf.", "A counter counts down how many more times are needed; at 0 the machine stops itself."],
    ["Echte processors zijn slimmer: ze schuiven en tellen alleen de nodige stukken op.", "Real processors are smarter: they shift and only add the pieces they need."],
  ],
  'delen-is-vaak-aftrekken': [
    ["Delen is aftrekken zo vaak als het past.", "Dividing is subtracting as often as it fits."],
    ["De teller is het antwoord, wat in het geheugen overblijft is de rest.", "The counter is the answer, what is left in memory is the remainder."],
    ["Moet het rekenhart lenen, dan past het niet meer en stopt de machine.", "When the arithmetic heart has to borrow, it no longer fits and the machine stops."],
  ],
  'van-bits-naar-cijfers': [
    ["Mensen lezen liever gewone cijfers dan lampjestaal.", "People prefer to read ordinary digits rather than light language."],
    ["Een kopie telt af terwijl tientellers optellen, tot de cijfers kloppen.", "A copy counts down while decimal counters count up, until the digits are right."],
    ["Een vasthouder toont het getal pas als het tellen klaar is.", "A holder only shows the number once the counting is done."],
  ],
  'rekenblok': [
    ["Het rekenblok (ALU) kan optellen, aftrekken, EN, OF en ANDERS.", "The arithmetic block (ALU) can add, subtract, AND, OR and XOR."],
    ["Bij EN, OF en ANDERS werkt elke kolom los van de andere.", "With AND, OR and XOR each column works separately from the others."],
    ["Met EN kun je bits uitkiezen die je wilt bekijken.", "With AND you can pick out the bits you want to look at."],
  ],
  'de-processor': [
    ["Een processor haalt bij elke tik een opdracht op, begrijpt hem en voert hem uit.", "At each tick a processor fetches an instruction, decodes it and carries it out."],
    ["Hij bestaat uit een tikker, een teller, geheugen, een rekenblok en registers.", "It consists of a ticker, a counter, memory, an arithmetic block and registers."],
    ["Met een ander programma doet dezelfde processor ander werk.", "With a different program the same processor does different work."],
  ],
  'een-opdracht-onthouden': [
    ["Voor +, −, × en ÷ zijn twee bits genoeg.", "For +, −, × and ÷ two bits are enough."],
    ["Een knop zet die bits in een geheugenvakje: het opdrachtregister.", "A button puts those bits in a memory cell: the instruction register."],
    ["Zo weet de machine nog wat je wilde nadat je de knop loslaat.", "That way the machine still knows what you wanted after you release the button."],
  ],
  'laatjes-met-nummers': [
    ["Een geheugenchip is een kast met genummerde laatjes; het nummer is het adres.", "A memory chip is a cabinet of numbered drawers; the number is the address."],
    ["Met 4 adresdraadjes kies je uit 16 laatjes, met 8 uit 256.", "With 4 address wires you choose from 16 drawers, with 8 from 256."],
    ["Op de bus mag maar één blokje tegelijk praten.", "Only one block at a time may talk on the bus."],
  ],
  'de-vinger-die-aanwijst': [
    ["De programmateller wijst de plek aan van de opdracht die nu aan de beurt is.", "The program counter points to the place of the instruction that is next."],
    ["Bij elke tik telt hij één op.", "At each tick it adds one."],
    ["Een kiezer laat jou de plek kiezen om een programma in te typen.", "A selector lets you choose the place to type in a program."],
  ],
  'opdracht-voor-opdracht': [
    ["Halen: de opdracht gaat in het opdrachtregister en de teller telt één verder.", "Fetch: the instruction goes into the instruction register and the counter moves on one."],
    ["Doen: de besturing voert de opdracht uit.", "Execute: the control carries out the instruction."],
    ["Halen en doen gebruiken allebei de bus, daarom gebeuren ze na elkaar.", "Fetch and execute both use the bus, so they happen one after the other."],
  ],
  'een-getal-als-opdracht': [
    ["Een opdracht is één getal: de grote helft is het opdrachtnummer, de kleine helft de plek.", "An instruction is one number: the big half is the instruction number, the small half the place."],
    ["De vertaler maakt bij elk nummer één stuurdraadje laag.", "The translator pulls one control wire low for each number."],
    ["Laad haalt een getal in het werkgetal, Toon zet het werkgetal op de uitgang.", "Load brings a number into the working number, Show puts the working number on the output."],
  ],
  'het-rekenhart-van-de-computer': [
    ["Plus rekent werkgetal plus het getal van een plek; de uitkomst gaat terug in het werkgetal.", "Plus calculates working number plus the number from a place; the result goes back into the working number."],
    ["Min is omgekeerd plus: bits omdraaien en 1 erbij.", "Minus is inverted plus: flip the bits and add 1."],
    ["Een kiezer bepaalt of het werkgetal de bus of de som overneemt.", "A selector decides whether the working number takes the bus or the sum."],
  ],
  'herhalen-en-beslissen': [
    ["Spring zet een nieuwe plek in de programmateller.", "Jump puts a new place into the program counter."],
    ["Spring als over springt alleen als het vlaggetje aan staat: zo beslist een programma.", "Jump if over only jumps when the flag is on: that is how a program decides."],
    ["Bewaar zet het werkgetal terug in het geheugen en Stop houdt de tik tegen.", "Store puts the working number back in memory and Stop holds back the tick."],
  ],
  'keer-zonder-keer': [
    ["Met een lus kun je keer rekenen zonder keer-opdracht.", "With a loop you can multiply without a multiply instruction."],
    ["Software is een slimme volgorde van simpele opdrachten.", "Software is a clever sequence of simple instructions."],
    ["Ook apps bestaan uit laden, rekenen, vergelijken, springen en bewaren, alleen miljoenen keren.", "Apps too consist of loading, calculating, comparing, jumping and storing, only millions of times."],
  ],
  'toetsen-worden-getallen': [
    ["Zestien toetsen passen precies in vier bits.", "Sixteen keys fit exactly into four bits."],
    ["Bij elke toets schuift het getal vier bits op en komt de nieuwe toets erbij.", "At each key the number shifts four bits and the new key is added."],
    ["Een knop stuitert bij één druk; een stroomrem en een condensator zorgen dat één druk één toets is.", "A button bounces with one press; a brake and a capacitor make sure one press is one key."],
  ],
  'letters-zijn-getallen': [
    ["Voor een computer is een letter een getal: A is 65, H is 72.", "To a computer a letter is a number: A is 65, H is 72."],
    ["Het lettervenster tekent bij elk getal de letter en weet waar de volgende komt.", "The character display draws the letter for each number and knows where the next one goes."],
    ["Unicode is een lijst met meer dan honderdvijftigduizend tekens, ook voor andere schriften.", "Unicode is a list of more than a hundred and fifty thousand characters, also for other scripts."],
  ],
  'beslissen-op-nul': [
    ["Spring als nul springt als het werkgetal 0 is.", "Jump if zero jumps when the working number is 0."],
    ["OF-poorten (OR) kijken samen of er ergens een 1 in het werkgetal staat.", "OR gates check together whether there is a 1 anywhere in the working number."],
    ["Zo stopt een lus precies op tijd, ook als hij nul keer rond moet.", "That way a loop stops exactly on time, even if it must run zero times."],
  ],
  'geheugen-zonder-stroom': [
    ["Werkgeheugen (RAM) en registers vergeten alles zonder stroom.", "Working memory (RAM) and registers forget everything without power."],
    ["Een EEPROM houdt lading achter een isolerend laagje jarenlang vast.", "An EEPROM holds charge behind an insulating layer for years."],
    ["Schrijven is traag en elke plek slijt na zo’n honderdduizend keer.", "Writing is slow and each place wears out after about a hundred thousand writes."],
  ],
  'data-hoe-een-database-zoekt': [
    ["Een database bewaart gegevens in tabellen met rijen, kolommen en een uniek nummer per rij.", "A database keeps data in tables with rows, columns and a unique number per row."],
    ["Met een geordend register (index) vindt een database één rij tussen een miljoen in ongeveer twintig stappen.", "With a sorted index a database finds one row among a million in about twenty steps."],
    ["Een transactie zorgt dat een wijziging óf helemaal lukt, óf helemaal wordt teruggedraaid.", "A transaction ensures a change either succeeds completely or is rolled back completely."],
  ],
  'data-tabellen-en-valkuilen': [
    ["In een rekenblad rekenen formules alle uitkomsten en grafieken meteen opnieuw uit zodra één getal verandert.", "In a spreadsheet formulas recalculate every result and chart straight away when one number changes."],
    ["Eén heel hoge of lage uitschieter verschuift het gemiddelde sterk, terwijl de mediaan rustig in het midden blijft.", "One very high or low outlier shifts the average strongly, while the median stays calmly in the middle."],
    ["Twee cijfers die samen oplopen hebben samenhang, maar dat bewijst nog niet dat het ene het andere veroorzaakt.", "Two figures rising together have correlation, yet that does not prove one causes the other."],
  ],
  'data-tekens-en-emojis': [
    ["Unicode geeft elk teken en elke emoji ter wereld één vast nummer in één gedeelde lijst.", "Unicode gives every character and emoji in the world one fixed number in one shared list."],
    ["UTF-8 slaat gewone letters op in één byte en gebruikt twee tot vier bytes voor accenten, andere schriften en emoji’s.", "UTF-8 stores ordinary letters in one byte and uses two to four bytes for accents, other scripts and emojis."],
    ["Alleen het Unicode-nummer reist mee; elk apparaat tekent uit zijn eigen lettertype hoe de emoji eruitziet.", "Only the Unicode number travels; each device draws how the emoji looks from its own font."],
  ],
  'net-inloggen-zonder-wachtwoord': [
    ["Een passkey bewaart een geheime sleutel op je eigen toestel en geeft alleen je open sleutel aan de website.", "A passkey keeps a secret key on your own device and gives only your open key to the website."],
    ["Je vingerafdruk of gezicht blijft op je toestel en ontgrendelt alleen die lokale geheime sleutel.", "Your fingerprint or face stays on your device and unlocks only that local secret key."],
    ["Omdat de browser het echte webadres controleert, werkt een passkey niet op een nepsite.", "Because the browser checks the real web address, a passkey does not work on a fake site."],
  ],
  'net-digitaal-bewijzen': [
    ["Een digitale handtekening versleutelt de vingerafdruk van een bestand met een geheime sleutel.", "A digital signature locks a file’s fingerprint with a secret key."],
    ["Verandert er één teken in het bestand, dan klopt de vingerafdruk niet meer en valt knoeien meteen op.", "If a single character in the file changes, the fingerprint no longer matches and tampering shows at once."],
    ["Een paspoortchip en een certificaat koppelen een sleutel aan een echte persoon of organisatie.", "A passport chip and a certificate bind a key to a real person or organisation."],
  ],
  'prog-code-van-anderen': [
    ["Bijna elke moderne app en website bouwt voort op bestaande open-source bibliotheken van anderen.", "Almost every modern app and website builds on existing open-source libraries made by others."],
    ["Eén beveiligingslek in een veelgebruikte bouwsteen kan tegelijk heel veel websites kwetsbaar maken.", "One security hole in a widely used building block can make many websites vulnerable at once."],
    ["Overzicht houden op gebruikte versies en snel beveiligingsupdates testen houdt de softwareketen veilig.", "Keeping track of used versions and testing security updates promptly keeps the software chain safe."],
  ],
  'net-een-tik-op-verstuur': [
    ["Eén chatbericht verbindt aanraakscherm, Unicode, versleuteling, wifi, routers, glasvezel en het andere scherm.", "One chat message connects touchscreen, Unicode, encryption, wifi, routers, fibre and the other screen."],
    ["De fysieke drager wisselt onderweg tussen spanning, radiogolf en lichtflits terwijl de bits hetzelfde blijven.", "The physical carrier changes between voltage, radio wave and light flash while the bits stay the same."],
    ["Door onafhankelijke lagen kan elke schakel vernieuwen zonder de hele keten opnieuw te bouwen.", "Independent layers let each link improve without rebuilding the entire chain."],
  ],
  'ai-een-vraag-aan-een-chatbot': [
    ["Je vraag gaat versleuteld naar een datacenter waar hij in tokens wordt geknipt en door videokaarten wordt doorgerekend.", "Your question travels encrypted to a data centre where it is cut into tokens and processed by graphics cards."],
    ["Elk nieuw stukje tekst kost miljarden berekeningen, stroom en koeling op gespecialiseerde chips.", "Every new piece of text costs billions of calculations, power and cooling on specialised chips."],
    ["Een vloeiend antwoord kan toch fout zijn; de mens blijft altijd de laatste schakel die controleert.", "A fluent answer can still be wrong; a person always remains the final link who checks it."],
  ],
  'app-een-videogesprek': [
    ["Een videogesprek stuurt vooral de veranderingen tussen beeldjes door, zodat de stroom door wifi en 5G past.", "A video call mainly sends changes between frames, so the stream fits through wifi and 5G."],
    ["Bij live bellen telt lage vertraging zwaarder dan lang wachten op één kwijtgeraakt pakketje.", "In live calling low delay matters more than waiting a long time for one lost packet."],
    ["Echo-onderdrukking haalt het eigen luidsprekergeluid uit de microfoon zodat niemand zichzelf terughoort.", "Echo cancellation removes the device’s own loudspeaker sound from the microphone so nobody hears themselves back."],
  ],
  'app-de-slimme-meter': [
    ["Een slimme meter meet zowel de stroom die je afneemt als de zonnestroom die je teruglevert.", "A smart meter measures both the electricity you draw and the solar power you export."],
    ["Via het lokale P1-poortje lees je je actuele verbruik direct in huis uit, ook zonder cloud.", "Through the local P1 port you read your live electricity use directly at home, even without a cloud."],
    ["Grote verbruikers laten draaien bij zon of ’s nachts voorkomt spitsuur op de kabel in de straat.", "Running heavy appliances in sunshine or at night prevents rush hour on the street cable."],
  ],
};
