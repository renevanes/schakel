import { les } from '../../les.ts';

export default les({
  slug: "app-echo-sonar-en-radar",
  titel: ["Echo: sonar en radar", "Echo: sonar and radar"],
  doel: ["Ontdek hoe een schip, een vliegveld en een auto afstanden meten met een echo.", "Discover how a ship, an airport and a car measure distances with an echo."],
  leer: ["Roep je in een tunnel, dan hoor je je stem terug: een echo. Hoe langer het duurt, hoe verder de muur. Schepen doen dat met geluid onder water (sonar), vliegvelden met radiogolven (radar) en auto’s met geluid dat je niet hoort. De afstand is snelheid maal tijd, gedeeld door twee, want het signaal gaat heen en terug.", "Shout in a tunnel, and you hear your voice come back: an echo. The longer it takes, the further the wall. Ships do that with sound under water (sonar), airports with radio waves (radar) and cars with sound you cannot hear. The distance is speed times time, divided by two, because the signal goes there and back."],
  kaarten: [
    {
      kop: ["Heen en terug", "There and back"],
      tekst: ["Een echo is een signaal dat ergens tegenaan kaatst en terugkomt. Meet je hoe lang dat duurt, en weet je hoe snel het signaal gaat, dan weet je hoe ver het ding is. Vergeet niet te delen door twee: het signaal ging heen én terug. Roep maar eens hard naar een hoge muur of een bosrand: hoor je jezelf na één tel terug, dan is die ongeveer 170 meter ver, want geluid gaat zo’n 340 meter per seconde.", "An echo is a signal that bounces off something and comes back. If you measure how long that takes, and know how fast the signal goes, you know how far away the thing is. Do not forget to divide by two: the signal went there and back. Try shouting at a high wall or the edge of a wood: if you hear yourself after one second, it is about 170 metres away, because sound travels some 340 metres per second."],
      bouwer: ["Geluid gaat door lucht met zo’n 340 meter per seconde. Hoor je de echo van een rotswand na twee seconden, dan ging het geluid 680 meter. De wand staat dus 340 meter weg.", "Sound travels through air at about 340 metres per second. If you hear the echo from a rock face after two seconds, the sound went 680 metres. So the wall is 340 metres away."],
      maker: ["Vleermuizen en dolfijnen doen dit al miljoenen jaren. Een vleermuis roept tot tweehonderd keer per seconde, en hoort aan de echo niet alleen hoe ver een mug is, maar ook welke kant hij op vliegt.", "Bats and dolphins have done this for millions of years. A bat calls up to two hundred times a second, and hears from the echo not only how far away a mosquito is, but also which way it is flying."]
    },
    {
      kop: ["Sonar onder water", "Sonar under water"],
      tekst: ["Onder water komt licht niet ver en radio nog minder, maar geluid wel. Een schip stuurt een tik naar beneden en luistert naar de echo van de bodem. Zo weet het hoe diep het water is, en ziet een visser waar de vissen zwemmen. Geluid gaat in water ruim vier keer zo snel als in de lucht. Op die manier zijn ook kaarten van de zeebodem gemaakt, en wrakken van gezonken schepen gevonden.", "Under water light does not get far and radio even less, but sound does. A ship sends a click downwards and listens for the echo from the bottom. That way it knows how deep the water is, and a fisherman sees where the fish swim. Sound travels more than four times as fast in water as in air. This is also how maps of the sea floor were made, and wrecks of sunken ships were found."],
      bouwer: ["In water gaat geluid zo’n 1500 meter per seconde, ruim vier keer zo snel als in lucht. Komt de echo na twee seconden terug, dan is het 1500 meter diep.", "In water sound travels about 1500 metres per second, over four times as fast as in air. If the echo comes back after two seconds, it is 1500 metres deep."],
      maker: ["Een moderne sonar stuurt een waaier van honderden bundels tegelijk, en tekent zo in één keer een strook van de zeebodem. Zo zijn de meeste zeekaarten gemaakt.", "A modern sonar sends a fan of hundreds of beams at once, and so draws a strip of the seabed in one go. That is how most sea charts were made."]
    },
    {
      kop: ["Radar met radiogolven", "Radar with radio waves"],
      tekst: ["Radar doet hetzelfde met radiogolven. Een draaiende antenne zendt korte pulsjes uit en luistert naar wat terugkaatst van vliegtuigen, schepen of regenbuien. Omdat radio met de snelheid van licht gaat, is de echo er heel snel. Voor een vliegtuig op 150 kilometer duurt heen en terug maar een duizendste seconde. Van een grote bui komt meer terug dan van een kleine, en zo weet je op je telefoon of het straks gaat regenen.", "Radar does the same with radio waves. A rotating antenna sends out short pulses and listens for what bounces back from planes, ships or rain showers. Because radio travels at the speed of light, the echo is there very quickly. For an aircraft 150 kilometres away, there and back takes only a thousandth of a second. A big shower sends back more than a small one, and that is how your phone knows whether it will rain soon."],
      bouwer: ["Een vliegtuig 150 kilometer verderop geeft een echo na een duizendste seconde. Uit de richting van de antenne en de tijd tekent de radar een stip op het scherm.", "A plane 150 kilometres away gives an echo after a thousandth of a second. From the direction of the antenna and the time, the radar draws a dot on the screen."],
      maker: ["Kaatst een golf terug van iets dat naar je toe komt, dan komt hij iets hoger terug. Aan dat verschil ziet een flitspaal hoe hard je rijdt, en een buienradar hoe snel de regen beweegt. Dat heet het dopplereffect.", "When a wave bounces off something coming towards you, it comes back slightly higher. From that difference a speed camera sees how fast you are driving, and a rain radar how fast the rain is moving. That is called the Doppler effect."]
    },
    {
      kop: ["Parkeersensoren", "Parking sensors"],
      tekst: ["In de bumper van een auto zitten ronde knopjes. Dat zijn kleine luidsprekers en microfoons in één. Ze piepen te hoog om te horen, en luisteren naar de echo. Hoe sneller die terugkomt, hoe sneller het piepen in de auto. Bij een aanhoudende toon is het tijd om te stoppen. Zit er modder of sneeuw op zo’n knopje, dan hoort het zijn eigen echo niet goed, en piept de auto soms zomaar.", "In the bumper of a car are round buttons. Those are small loudspeakers and microphones in one. They beep too high to hear, and listen for the echo. The faster it comes back, the faster the beeping in the car. When the tone becomes continuous, it is time to stop. If there is mud or snow on such a button, it does not hear its own echo well, and the car sometimes beeps for no reason."],
      bouwer: ["Een paal op 1,7 meter geeft een echo na een honderdste seconde. Een chip telt de tijd en rekent die om naar centimeters.", "A post at 1.7 metres gives an echo after a hundredth of a second. A chip counts the time and turns it into centimetres."],
      maker: ["Het knopje is een plaatje dat vervormt onder spanning, en andersom spanning geeft als het trilt. Zo is hetzelfde plaatje eerst luidspreker en daarna microfoon. Zulke sensoren heten ultrasoon.", "The button is a plate that deforms under voltage, and the other way round gives a voltage when it vibrates. That way the same plate is first loudspeaker and then microphone. Such sensors are called ultrasonic."]
    },
    {
      kop: ["Met licht", "With light"],
      tekst: ["Het kan ook met licht. Een laser stuurt een flitsje en meet hoe lang het duurt voor het terug is. Zo meet een bouwvakker een kamer, en zien sommige telefoons en zelfrijdende auto’s alles om zich heen in drie dimensies. Licht gaat zo snel dat de klok daarin ongelooflijk fijn moet tellen: voor één meter heen en terug is het maar zeven miljardste seconde. Door glas of een spiegel raakt zo’n meter wel eens in de war.", "It can be done with light too. A laser sends a flash and measures how long it takes to come back. That is how a builder measures a room, and how some phones and self-driving cars see everything around them in three dimensions. Light is so fast that the clock inside has to count incredibly finely: one metre there and back takes only seven billionths of a second. Glass or a mirror sometimes confuses such a meter."],
      bouwer: ["Licht gaat zo snel dat een meter heen en terug maar zeven miljardste seconde duurt. Daarvoor zijn snelle klokken in de chip nodig.", "Light is so fast that a metre there and back takes only seven billionths of a second. That needs fast clocks in the chip."],
      maker: ["Een draaiende laserscanner meet zo honderdduizenden punten per seconde. Samen vormen ze een wolk van punten waarin een auto voetgangers, paaltjes en stoepranden herkent.", "A rotating laser scanner measures hundreds of thousands of points per second this way. Together they form a cloud of points in which a car recognises pedestrians, posts and kerbs."]
    },
    {
      kop: ["Zien met je oren", "Seeing with your ears"],
      tekst: ["Vleermuizen jagen in het donker op muggen met echo’s. Ze roepen heel hoog, zo hoog dat je het niet hoort, tot tweehonderd keer per seconde. Uit de echo’s horen ze hoe ver een mug is, hoe groot hij is en welke kant hij op vliegt. Komen ze dichterbij, dan roepen ze sneller, zodat ze vaker een nieuwe meting hebben. Dolfijnen doen hetzelfde onder water.", "Bats hunt mosquitoes in the dark with echoes. They call very high, so high that you cannot hear it, up to two hundred times per second. From the echoes they hear how far away a mosquito is, how big it is and which way it is flying. When they come closer, they call faster, so they get a new measurement more often. Dolphins do the same under water."],
      bouwer: ["Dolfijnen doen hetzelfde onder water, met klikjes. Ze kunnen zo zelfs vissen vinden die in het zand verstopt zitten. Sommige blinde mensen hebben het ook geleerd: ze klakken met hun tong en horen aan de echo waar een muur, een auto of een paal staat. Hun hersenen gebruiken daarvoor de delen die anders voor zien zijn.", "Dolphins do the same under water, with clicks. They can even find fish hidden in the sand this way. Some blind people have learned it too: they click their tongue and hear from the echo where a wall, a car or a post is. Their brain uses the parts that are otherwise for seeing."],
      maker: ["Vleermuizen gebruiken FM-sweeps (circa 20 tot 120 kHz) en/of constante-frequentiesignalen met dopplercompensatie; in de eindfase (feeding buzz) loopt de pulsfrequentie op tot circa 200 Hz. Odontoceten zenden breedbandige kliks uit vanuit de melon. Menselijke echolocatie met tongkliks activeert de visuele cortex (fMRI-studies).", "Bats use FM sweeps (about 20 to 120 kHz) and/or constant-frequency calls with Doppler compensation; in the final phase (feeding buzz) the pulse rate rises to about 200 Hz. Toothed whales emit broadband clicks from the melon. Human echolocation with tongue clicks activates the visual cortex (fMRI studies)."]
    },
    {
      kop: ["Radar die door wolken kijkt", "Radar that looks through clouds"],
      tekst: ["Satellieten maken ook foto’s met radar. Radiogolven gaan door wolken en werken ’s nachts, dus zo’n satelliet ziet de aarde altijd. Hij zendt pulsjes schuin naar beneden en vangt de echo’s op terwijl hij verder vliegt. Uit alle echo’s samen rekent een computer een scherp beeld, alsof de satelliet een kilometers lange antenne had. Zo ziet men ook ’s nachts waar een rivier overstroomt.", "Satellites also take pictures with radar. Radio waves pass through clouds and work at night, so such a satellite always sees the earth. It sends pulses down at an angle and catches the echoes while it flies on. From all the echoes together a computer calculates a sharp picture, as if the satellite had an antenna kilometres long. That way people can see even at night where a river is flooding."],
      bouwer: ["Vergelijk je twee van zulke beelden van dezelfde plek, gemaakt met maanden ertussen, dan zie je zelfs of de grond een paar millimeter gezakt is. Zo zie je in Nederland welke wijken, dijken of gasvelden langzaam dalen. En na een overstroming zie je dwars door de regenwolken heen welk land onder water staat.", "If you compare two such pictures of the same place, taken months apart, you even see whether the ground has sunk a few millimetres. That is how you see in the Netherlands which neighbourhoods, dykes or gas fields are slowly sinking. And after a flood you see right through the rain clouds which land is under water."],
      maker: ["Synthetic aperture radar (SAR) combineert echo’s langs het vliegpad coherent tot een virtuele lange apertuur, met azimutresolutie onafhankelijk van afstand (circa de halve antennelengte). Sentinel-1 werkt in C-band (5,4 GHz). Interferometrische SAR (InSAR) vergelijkt fases van herhaalde opnames voor bodembeweging met mm-nauwkeurigheid.", "Synthetic aperture radar (SAR) coherently combines echoes along the flight path into a virtual long aperture, with azimuth resolution independent of range (about half the antenna length). Sentinel-1 works in C band (5.4 GHz). Interferometric SAR (InSAR) compares phases of repeated acquisitions for ground motion with mm accuracy."]
    }
  ],
  proef: {
    w: "echoAfstand",
    kop: ["Hoe ver is het?", "How far is it?"],
    tekst: ["Kies de afstand bij elke echo. Het signaal ging heen en terug.", "Choose the distance for each echo. The signal went there and back."],
    opdracht: ["Reken alle drie de echo’s goed uit.", "Work out all three echoes correctly."]
  },
  vragen: [
    {
      q: ["Waarom deel je bij een echo door twee?", "Why do you divide by two with an echo?"],
      opts: [
        ["Het signaal ging heen én terug", "The signal went there and back"],
        ["De helft van het signaal gaat verloren", "Half the signal is lost"],
        ["Je hoort de echo twee keer", "You hear the echo twice"],
        ["Geluid gaat half zo snel terug", "Sound comes back half as fast"]
      ],
      a: 0,
      why: ["De gemeten tijd is voor de hele reis.", "The measured time is for the whole trip."]
    },
    {
      q: ["Waarom gebruikt een schip geluid en geen radio om de diepte te meten?", "Why does a ship use sound and not radio to measure the depth?"],
      opts: [
        ["Onder water komt geluid ver en radio bijna niet", "Under water sound gets far and radio hardly at all"],
        ["Onder water gaat geluid sneller dan radiogolven", "Under water sound travels faster than radio waves"],
        ["Radio is te duur om op een schip mee te nemen", "Radio equipment is too expensive to carry on a ship"],
        ["Vissen houden van geluid en komen er dan op af", "Fish like the sound and come swimming towards it"]
      ],
      a: 0,
      why: ["Water houdt radiogolven snel tegen.", "Water quickly stops radio waves."]
    },
    {
      q: ["Hoe ziet een flitspaal met radar hoe hard je rijdt?", "How does a radar speed camera see how fast you drive?"],
      opts: [
        ["De golf komt iets hoger terug van een auto die nadert", "The wave comes back slightly higher from an approaching car"],
        ["Hij maakt twee foto’s en meet hoe ver je bent gereden", "It takes two photos and measures how far you have moved"],
        ["Hij meet hoe hard je motor klinkt als je langsrijdt", "It measures how loud your engine sounds as you pass"],
        ["Hij vangt het signaal op van je snelheidsmeter", "It picks up the signal from your speedometer"]
      ],
      a: 0,
      why: ["Dat is het dopplereffect.", "That is the Doppler effect."]
    }
  ],
  kern: [
    ["Een echo is een signaal dat terugkaatst.", "An echo is a signal that bounces back."],
    ["De afstand is snelheid maal tijd, gedeeld door twee.", "The distance is speed times time, divided by two."],
    ["Sonar gebruikt geluid, radar radiogolven, een laser licht.", "Sonar uses sound, radar radio waves, a laser light."]
  ]
});
