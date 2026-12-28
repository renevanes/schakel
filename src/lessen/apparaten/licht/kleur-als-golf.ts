import { les } from '../../les.ts';

export default les({
  slug: "app-kleur-als-golf",
  titel: ["Kleur is een golflengte", "Colour is a wavelength"],
  doel: ["Ontdek waarom rood en blauw licht maar één getal verschillen, en wat dat met zonnepanelen, leds en chips te maken heeft.", "Discover why red and blue light differ by only one number, and what that has to do with solar panels, LEDs and chips."],
  leer: ["Licht is een golf, en de lengte van die golf is de kleur. Wifi, warmte en röntgen zijn dezelfde soort golf met een andere lengte. Hoe korter de golf, hoe meer energie elk deeltje licht heeft, en hoe kleiner de dingen die je ermee kunt lezen of maken.", "Light is a wave, and the length of that wave is the colour. Wifi, heat and X-rays are the same kind of wave with a different length. The shorter the wave, the more energy each particle of light has, and the smaller the things you can read or make with it."],
  kaarten: [
    {
      kop: ["Eén getal per kleur", "One number per colour"],
      tekst: ["Een golf in water kun je meten: van de ene top tot de volgende. Bij licht kan dat ook, alleen zijn de golven onvoorstelbaar kort. Bij rood passen er ongeveer 1.500 in één millimeter, bij violet 2.500. De lengte van zo’n golf heet de golflengte, en die bepaalt welke kleur je ziet. Alles ertussen vind je in de regenboog, netjes op volgorde. Je oog meet dus eigenlijk een lengte, zonder dat je er iets van merkt.", "You can measure a wave in water: from one crest to the next. You can do that with light too, only the waves are incredibly short. For red about 1,500 of them fit into one millimetre, for violet 2,500. The length of such a wave is called the wavelength, and it decides which colour you see. Everything in between is found in the rainbow, neatly in order. So your eye is really measuring a length, without you noticing."],
      bouwer: ["Je oog heeft maar drie soorten kegeltjes, voor rood, groen en blauw. Geel licht prikkelt rood en groen samen. Een scherm maakt daar gebruik van: het mengt rood en groen, en jij ziet geel, terwijl er geen geel licht bij is.", "Your eye has only three kinds of cones, for red, green and blue. Yellow light triggers red and green together. A screen makes use of that: it mixes red and green, and you see yellow, although there is no yellow light at all."],
      maker: ["Zichtbaar licht loopt van ongeveer 400 tot 700 nanometer. Golflengte en frequentie horen bij elkaar: c = λ × f. Groen licht van 540 nanometer trilt 3 × 10⁸ ÷ 5,4 × 10⁻⁷ = 5,6 × 10¹⁴ keer per seconde.", "Visible light runs from about 400 to 700 nanometres. Wavelength and frequency belong together: c = λ × f. Green light of 540 nanometres vibrates 3 × 10⁸ ÷ 5.4 × 10⁻⁷ = 5.6 × 10¹⁴ times a second."]
    },
    {
      kop: ["Licht dat je niet ziet", "Light you cannot see"],
      tekst: ["Zichtbaar licht is maar een klein stukje van een enorme reeks. Net iets langer dan rood is infrarood, dat je voelt als warmte. Je afstandsbediening knippert ermee. Nog langer zijn de golven van een magnetron en van wifi, en de langste gebruikt de radio. Aan de andere kant zit ultraviolet, waar je huid van verbrandt, en daarna röntgen. Het is allemaal hetzelfde soort golf, met dezelfde snelheid. Alleen de lengte verschilt.", "Visible light is only a small part of an enormous range. Just longer than red is infrared, which you feel as warmth. Your remote control blinks with it. Longer still are the waves of a microwave oven and of wifi, and the longest are used by radio. On the other side is ultraviolet, which burns your skin, and after that X-rays. It is all the same kind of wave, with the same speed. Only the length differs."],
      bouwer: ["Dit heet het elektromagnetisch spectrum. Welke stof een golf doorlaat, hangt af van de lengte: glas laat zichtbaar licht door maar houdt veel warmtestraling tegen, en jij laat röntgen door maar geen licht.", "This is called the electromagnetic spectrum. Which material lets a wave through depends on the length: glass lets visible light through but stops much heat radiation, and you let X-rays through but not light."],
      maker: ["Wifi op 2,4 gigahertz heeft een golflengte van 3 × 10⁸ ÷ 2,4 × 10⁹ = 0,125 meter. Een afstandsbediening zit op 940 nanometer, röntgen rond 0,1 nanometer. Van radio tot röntgen scheelt dat meer dan een factor miljard.", "Wifi at 2.4 gigahertz has a wavelength of 3 × 10⁸ ÷ 2.4 × 10⁹ = 0.125 metres. A remote control is at 940 nanometres, X-rays around 0.1 nanometres. From radio to X-rays that is more than a factor of a billion."]
    },
    {
      kop: ["Licht komt in deeltjes", "Light comes in particles"],
      tekst: ["Licht gedraagt zich ook als een regen van heel kleine deeltjes. Elk deeltje heeft een vaste hoeveelheid energie, en die hangt alleen van de kleur af. Blauw heeft er meer dan rood, en ultraviolet nog meer. Dat verklaart iets raars: van een felle rode lamp word je nooit bruin, terwijl een beetje ultraviolet je huid al verbrandt. Het gaat er niet om hoeveel deeltjes er komen, maar of elk deeltje genoeg heeft om iets kapot te maken.", "Light also behaves like a rain of very small particles. Every particle has a fixed amount of energy, and it depends only on the colour. Blue has more than red, and ultraviolet more still. That explains something odd: a bright red lamp never gives you a tan, while a little ultraviolet already burns your skin. It is not about how many particles arrive, but whether each particle has enough to break something."],
      bouwer: ["Zo’n deeltje heet een foton. Albert Einstein kreeg de Nobelprijs voor dit idee, en niet voor zijn relativiteitstheorie. Een lampje van 1 watt stuurt er elke seconde miljarden keren miljarden de kamer in.", "Such a particle is called a photon. Albert Einstein won the Nobel Prize for this idea, and not for his theory of relativity. A 1-watt lamp sends out billions times billions of them into the room every second."],
      maker: ["De energie is E = h × c ÷ λ, en dat is handig te onthouden als 1.240 gedeeld door de golflengte in nanometer, in elektronvolt. Rood van 650 heeft 1,9, blauw van 450 heeft 2,8 en ultraviolet van 300 heeft 4,1. Voor het breken van een binding in je huid is ongeveer 4 nodig.", "The energy is E = h × c ÷ λ, and that is easy to remember as 1,240 divided by the wavelength in nanometres, in electronvolts. Red of 650 has 1.9, blue of 450 has 2.8 and ultraviolet of 300 has 4.1. Breaking a bond in your skin takes about 4."]
    },
    {
      kop: ["Van licht naar stroom en terug", "From light to electricity and back"],
      tekst: ["In een zonnepaneel stoot een deeltje licht een elektron los, en zo gaat er stroom lopen. Dat lukt alleen als het deeltje genoeg energie heeft. Is het te zwak, dan gaat het er dwars doorheen. Heeft het te veel, dan wordt de rest warmte. Daarom haalt een gewoon paneel nooit alles uit zonlicht. Een led doet het omgekeerde: daar valt een elektron terug en komt er een deeltje licht uit. Hoe groter die val, hoe blauwer het licht.", "In a solar panel a particle of light knocks an electron loose, and that makes a current flow. This only works if the particle has enough energy. If it is too weak, it passes straight through. If it has too much, the rest becomes heat. That is why an ordinary panel never gets everything out of sunlight. An LED does the reverse: there an electron falls back and a particle of light comes out. The bigger that fall, the bluer the light."],
      bouwer: ["De grootte van die val heet de bandkloof, en hij hoort bij het materiaal. Voor blauw licht was lang geen goed materiaal bekend. Toen het er was, in de jaren negentig, werd de witte ledlamp mogelijk: een blauwe led met een gele laag erop.", "The size of that fall is called the band gap, and it belongs to the material. For a long time no good material was known for blue light. Once there was one, in the nineties, the white LED lamp became possible: a blue LED with a yellow layer on it."],
      maker: ["Silicium heeft een bandkloof van 1,1 elektronvolt. Alles met een golflengte boven 1.240 ÷ 1,1 = 1.127 nanometer gaat dus verloren. Reken je dat voor al het zonlicht door, dan is ongeveer 33 procent het maximum voor één laag.", "Silicon has a band gap of 1.1 electronvolts. So everything with a wavelength above 1,240 ÷ 1.1 = 1,127 nanometres is lost. If you work that out for all sunlight, about 33 percent is the maximum for one layer."]
    },
    {
      kop: ["Hoe klein kun je kijken?", "How small can you see?"],
      tekst: ["Met een kwast van tien centimeter schrijf je geen briefje. Met licht is het net zo: je kunt er niets mee zien of maken dat veel kleiner is dan de golf zelf. Een gewone microscoop laat daarom wel cellen zien, maar geen losse atomen. Wil je kleiner, dan heb je een kortere golf nodig. Op een blu-ray passen meer films dan op een dvd omdat hij met blauw licht gelezen wordt. En chips worden getekend met ultraviolet licht dat je niet ziet.", "You cannot write a note with a brush ten centimetres wide. It is the same with light: you cannot see or make anything with it that is much smaller than the wave itself. That is why an ordinary microscope shows cells, but not single atoms. If you want smaller, you need a shorter wave. A Blu-ray holds more films than a DVD because it is read with blue light. And chips are drawn with ultraviolet light that you cannot see."],
      bouwer: ["Dit komt doordat licht achter een smalle opening uitwaaiert, net als golven achter een havenmond. Dat heet buiging (diffractie). Een grotere lens helpt ook, en daarom is een telescoop zo breed.", "This is because light fans out behind a narrow opening, just like waves behind a harbour entrance. That is called diffraction. A larger lens helps too, and that is why a telescope is so wide."],
      maker: ["Het kleinste puntje is ongeveer λ ÷ (2 × opening), met een getal dat zegt hoe wijd de lens het licht opvangt. Voor een dvd is dat 650 ÷ 1,2 = 542 nanometer, voor blu-ray 405 ÷ 1,7 = 238. De fijnste chipmachines werken met 13,5 nanometer.", "The smallest spot is about λ ÷ (2 × opening), with a number that says how widely the lens catches the light. For a DVD that is 650 ÷ 1.2 = 542 nanometres, for Blu-ray 405 ÷ 1.7 = 238. The finest chip machines work with 13.5 nanometres."]
    }
  ],
  proef: {
    w: "app-kleur-als-golf-p",
    kop: ["Proefje: langer of korter dan licht?", "Try it: longer or shorter than light?"],
    tekst: ["Vergelijk de golf met zichtbaar licht.", "Compare the wave with visible light."],
    opdracht: ["Kies of de golf langer of korter is dan zichtbaar licht.", "Choose whether the wave is longer or shorter than visible light."]
  },
  vragen: [
    {
      q: ["Wat is het verschil tussen rood en blauw licht?", "What is the difference between red and blue light?"],
      opts: [
        ["De lengte van de golf", "The length of the wave"],
        ["De snelheid in de lege ruimte", "The speed in empty space"],
        ["De hoeveelheid lampen die je ervoor nodig hebt", "The number of lamps you need for it"],
        ["De richting waarin het trilt", "The direction in which it vibrates"]
      ],
      a: 0,
      why: ["In de lege ruimte zijn ze even snel. Blauw heeft een kortere golf.", "In empty space they are equally fast. Blue has a shorter wave."]
    },
    {
      q: ["Waarom verbrandt ultraviolet je huid wel en rood licht niet?", "Why does ultraviolet burn your skin and red light not?"],
      opts: [
        ["Elk deeltje ultraviolet heeft meer energie", "Each particle of ultraviolet has more energy"],
        ["Ultraviolet licht komt sneller bij je aan", "Ultraviolet light reaches you faster"],
        ["Er komen altijd meer deeltjes ultraviolet dan rood", "There are always more particles of ultraviolet than of red"],
        ["Rood licht kaatst helemaal van je huid terug", "Red light bounces off your skin completely"]
      ],
      a: 0,
      why: ["Hoe korter de golf, hoe meer energie per deeltje.", "The shorter the wave, the more energy per particle."]
    },
    {
      q: ["Waarom past er meer op een blu-ray dan op een dvd?", "Why does more fit on a Blu-ray than on a DVD?"],
      opts: [
        ["Blauw licht kan kleinere putjes lezen", "Blue light can read smaller pits"],
        ["Een blu-ray is een stuk groter dan een dvd", "A Blu-ray is quite a bit larger than a DVD"],
        ["Een blu-ray draait langzamer", "A Blu-ray spins more slowly"],
        ["Rood licht wist de putjes langzaam uit", "Red light slowly wipes out the pits"]
      ],
      a: 0,
      why: ["Met een kortere golf maak je een kleiner puntje licht.", "With a shorter wave you make a smaller spot of light."]
    }
  ],
  kern: [
    ["De kleur van licht is de lengte van de golf.", "The colour of light is the length of the wave."],
    ["Wifi, warmte, licht en röntgen zijn dezelfde soort golf.", "Wifi, heat, light and X-rays are the same kind of wave."],
    ["Hoe korter de golf, hoe meer energie en hoe fijner het detail.", "The shorter the wave, the more energy and the finer the detail."]
  ]
});
