import { les } from '../../les.ts';

export default les({
  slug: "app-de-3d-printer",
  titel: ["De 3D-printer", "The 3D printer"],
  doel: ["Ontdek hoe een printer een echt voorwerp opbouwt, en waar het misgaat als je niet oplet.", "Discover how a printer builds a real object, and where it goes wrong if you do not pay attention."],
  leer: ["Een 3D-printer smelt een plastic draad (filament) en legt er dunne lijntjes van neer. Laagje op laagje groeit een voorwerp. Elke laag heeft iets onder zich nodig. En tussen de lagen is een print het zwakst, dus hoe je hem neerlegt maakt veel uit.", "A 3D printer melts a plastic wire (filament) and lays down thin lines of it. Layer by layer an object grows. Every layer needs something beneath it. And a print is weakest between the layers, so how you lay it down matters a lot."],
  kaarten: [
    {
      kop: ["Een lijmpistool dat zelf rijdt", "A glue gun that drives itself"],
      tekst: ["Een lijmpistool smelt een staaf en laat er een sliert uit komen. Een 3D-printer doet dat ook, maar met een plastic draad en een gaatje van minder dan een halve millimeter. Motoren bewegen de punt precies langs de lijnen. Is een laag klaar, dan gaat de punt een heel klein stukje omhoog. Zo groeit het voorwerp van onder naar boven, soms wel urenlang.", "A glue gun melts a stick and lets a string come out. A 3D printer does that too, but with a plastic wire and a hole of less than half a millimetre. Motors move the tip precisely along the lines. When a layer is done, the tip goes up a tiny bit. That way the object grows from bottom to top, sometimes for hours."],
      bouwer: ["De plastic draad heet filament en zit op een klos. Een tandwieltje duwt hem de warme spuitmond in. Er zijn motoren voor links en rechts, voor voor en achter, voor hoogte en voor de draad. Samen kunnen ze elke plek in de bouwruimte bereiken.", "The plastic wire is called filament and comes on a spool. A small gear pushes it into the hot nozzle. There are motors for left and right, for front and back, for height and for the wire. Together they can reach every spot in the build space."],
      maker: ["De draad is meestal 1,75 millimeter dik: een doorsnede van 2,4 vierkante millimeter. Een lijntje van 0,45 breed en 0,2 hoog heeft er 0,09. Uit 1 millimeter draad komt dus bijna 27 millimeter lijn. Een klos van 1 kilo PLA (plastic uit planten, zoals maïs) bevat ongeveer 335 meter draad, goed voor bijna 9 kilometer lijn.", "The wire is usually 1.75 millimetres thick: a cross-section of 2.4 square millimetres. A line 0.45 wide and 0.2 high has 0.09. So 1 millimetre of wire gives almost 27 millimetres of line. A spool of 1 kilo of PLA (plastic from plants, such as maize) holds about 335 metres of wire, good for almost 9 kilometres of line."]
    },
    {
      kop: ["De eerste laag is de belangrijkste", "The first layer matters most"],
      tekst: ["Alles staat op de eerste laag. Plakt die niet goed, dan schuift het voorwerp weg en maakt de printer een bord spaghetti. Daarom is de bodem warm en schoon. De punt drukt het eerste laagje een beetje plat. Blijf bij de eerste minuten kijken, dan scheelt dat uren. Zie je dat er een hoekje omhoog krult, stop dan gerust en begin opnieuw. Een mislukt eerste laagje kost bijna niets, een mislukte nacht wel.", "Everything stands on the first layer. If it does not stick well, the object slides away and the printer makes a plate of spaghetti. That is why the bed is warm and clean. The tip presses the first layer a little flat. Watch the first few minutes, and you save hours. If you see a corner curling up, feel free to stop and start again. A failed first layer costs almost nothing, a failed night does."],
      bouwer: ["Plastic krimpt als het afkoelt. Bij een groot plat ding trekken de hoeken dan omhoog. Een warme bodem houdt het onderste deel zacht en remt dat. Ook helpt een extra randje om het voorwerp heen (brim), dat je er later afbreekt. Vingervet is een veelvoorkomende boosdoener.", "Plastic shrinks as it cools. With a large flat object the corners then pull up. A warm bed keeps the bottom part soft and slows that. An extra edge around the object (brim) helps too; you break it off later. Grease from fingers is a common culprit."],
      maker: ["PLA krimpt ongeveer 0,3 procent en ABS rond 0,8. Op een plaat van 200 millimeter is dat 0,6 tegen 1,6 millimeter. Vandaar dat ABS, het taaie plastic van speelgoedblokjes, een warme bodem van rond 100 graden en een dichte kast nodig heeft, terwijl PLA genoeg heeft aan zo’n 60 graden. De spuitmond staat voor PLA op 190 tot 220 graden.", "PLA shrinks about 0.3 percent and ABS around 0.8. On a plate of 200 millimetres that is 0.6 against 1.6 millimetres. That is why ABS, the tough plastic of toy bricks, needs a warm bed of around 100 degrees and a closed box, while PLA is fine with about 60 degrees. The nozzle is set to 190 to 220 degrees for PLA."]
    },
    {
      kop: ["In de lucht kun je niet bouwen", "You cannot build on air"],
      tekst: ["Een laagje heeft iets nodig om op te liggen. Print je de letter T rechtop, dan hangen de armen in de lucht en zakt het plastic naar beneden. De printer kan er dunne steunen onder bouwen, die je later weghaalt. Of je draait de T om: dan is er niets nodig. Een schuine wand gaat meestal wel, want daar steunt elk laagje nog grotendeels op het vorige. Wie dat weet, tekent zijn voorwerp meteen zo dat er geen steunen nodig zijn.", "A layer needs something to lie on. If you print the letter T upright, its arms hang in the air and the plastic sags down. The printer can build thin supports underneath, which you remove later. Or you turn the T upside down: then nothing is needed. A sloping wall usually works, because there each layer still rests mostly on the one before. If you know that, you draw your object so that no supports are needed."],
      bouwer: ["Een schuine wand gaat wel goed, zolang elke laag maar een klein beetje uitsteekt. Als vuistregel lukt het tot ongeveer 45 graden, zoals bij de letter Y. Een rechte brug tussen twee pilaren kan ook, als hij niet te lang is: het draadje hangt dan even strak.", "A slanted wall does work, as long as every layer sticks out only a little. As a rule of thumb it works up to about 45 degrees, as in the letter Y. A straight bridge between two pillars is possible too, if it is not too long: the string then hangs tight for a moment."],
      maker: ["Bij 45 graden schuift elke laag precies één laaghoogte op: 0,2 millimeter op een lijn van 0,45 breed. Meer dan de helft ligt dan nog op de laag eronder. Bij 65 graden uit het lood is het verschuiven al 0,43 millimeter en hangt de lijn bijna los. Dunnere lagen verschuiven minder per stap en halen dus steilere uitsteeksels.", "At 45 degrees every layer shifts by exactly one layer height: 0.2 millimetres on a line 0.45 wide. More than half then still lies on the layer beneath. At 65 degrees from vertical the shift is already 0.43 millimetres and the line almost hangs free. Thinner layers shift less per step and so manage steeper overhangs."]
    },
    {
      kop: ["Sterk in de ene richting", "Strong in one direction"],
      tekst: ["Een print is als een stapel plakken kaas. Druk je erop, dan is hij sterk. Trek je de plakken uit elkaar, dan laat hij los. Een haakje dat rechtop is geprint, breekt daarom precies tussen twee lagen. Leg je het plat neer, dan lopen de lijnen met het haakje mee en houdt het veel meer. Bedenk dus voor het printen waar de kracht op komt, en leg het voorwerp daarop.", "A print is like a stack of cheese slices. Press on it and it is strong. Pull the slices apart and it lets go. So a hook printed upright breaks exactly between two layers. If you lay it flat, the lines run along with the hook and it holds much more. So before printing, think about where the force will come, and lay the object accordingly."],
      bouwer: ["Dat komt doordat een nieuw laagje op een laag valt die al is afgekoeld. Het smelt er maar een beetje aan vast. Warmer printen en minder koelen geeft een betere hechting, maar ook meer doorzakken. Bedenk dus eerst waar de kracht komt, en draai het voorwerp daarna.", "That is because a new layer lands on a layer that has already cooled. It melts onto it only a little. Printing hotter and cooling less gives better bonding, but also more sagging. So first think about where the force comes, and then turn the object."],
      maker: ["Trekproeven laten zien dat een print tussen de lagen vaak maar ongeveer de helft tot driekwart houdt van wat hij in de richting van de lijnen haalt. Zo’n materiaal heet anisotroop: de sterkte hangt af van de richting. Hout heeft dat ook, langs of dwars op de nerf.", "Pull tests show that a print often holds only about half to three quarters between the layers of what it manages along the lines. Such a material is called anisotropic: the strength depends on the direction. Wood has that too, along or across the grain."]
    },
    {
      kop: ["Ook met licht en met poeder", "Also with light and with powder"],
      tekst: ["Er bestaan ook andere 3D-printers. Eén soort heeft een bak met vloeistof die hard wordt van licht. Een andere legt steeds een laagje poeder neer en smelt met een laser precies de goede plekken vast. Zo maken fabrieken zelfs onderdelen van metaal, bijvoorbeeld voor vliegtuigen. Het idee is bij allemaal hetzelfde: niet weghalen wat je niet wilt, maar toevoegen wat je wel wilt, laagje voor laagje.", "There are other 3D printers too. One kind has a tank of liquid that hardens in light. Another keeps laying down a layer of powder and uses a laser to melt exactly the right spots together. Factories even make metal parts this way, for example for aircraft. The idea is the same with all of them: do not remove what you do not want, but add what you do want, layer by layer."],
      bouwer: ["De vloeistof heet hars (resin) en geeft heel fijne details, zoals bij kunstgebitten. Onuitgeharde hars is slecht voor je huid: draag handschoenen. Bij poeder is geen steun nodig, want het losse poeder eromheen houdt het voorwerp vast.", "The liquid is called resin and gives very fine details, as in dentures. Uncured resin is bad for your skin: wear gloves. With powder no support is needed, because the loose powder around it holds the object."],
      maker: ["Smeltend plastic geeft dampen en ultrafijne deeltjes af, bij ABS duidelijk meer dan bij PLA. Het RIVM raadt aan om goed te ventileren. Zet de printer dus niet in een slaapkamer. Een print is ook niet vanzelf geschikt voor eten: in de groefjes tussen de lagen blijven resten zitten die je niet wegspoelt.", "Melting plastic gives off fumes and ultrafine particles, clearly more with ABS than with PLA. The Dutch health institute RIVM advises good ventilation. So do not put the printer in a bedroom. A print is not automatically suitable for food either: residue stays in the grooves between the layers that you cannot rinse away."]
    }
  ],
  proef: {
    w: "app-de-3d-printer-p",
    kop: ["Proefje: steun of niet?", "Try it: support or not?"],
    tekst: ["Je print deze vormen rechtop. Welke heeft steun nodig?", "You print these shapes upright. Which one needs support?"],
    opdracht: ["Zet elke vorm in de goede bak.", "Put each shape in the right bin."]
  },
  vragen: [
    {
      q: ["Een geprint haakje breekt steeds tussen twee lagen. Wat helpt het meest?", "A printed hook keeps breaking between two layers. What helps most?"],
      opts: [
        ["Het haakje plat op de bodem printen", "Printing the hook flat on the bed"],
        ["Het haakje een vrolijke andere kleur geven", "Giving the hook a cheerful different colour"],
        ["De eerste laag een stuk sneller printen", "Printing the first layer a lot faster"],
        ["De printer in een koudere kamer zetten", "Putting the printer in a colder room"]
      ],
      a: 0,
      why: ["Dan lopen de lijnen met de kracht mee, in plaats van dat je lagen uit elkaar trekt.", "Then the lines run along with the force, instead of pulling layers apart."]
    },
    {
      q: ["Welke twee dingen helpen de eerste laag om goed te blijven zitten?", "Which two things help the first layer to stay in place?"],
      opts: [
        ["Een warme bodem", "A warm bed"],
        ["Een bodem zonder vingervet", "A bed without finger grease"],
        ["Een open raam vlak naast de printer", "An open window right beside the printer"],
        ["Een steviger klos voor de draad", "A sturdier spool for the wire"]
      ],
      a: [0, 1],
      why: ["Tocht koelt het plastic juist ongelijk af, en dan trekken de hoeken omhoog.", "A draught cools the plastic unevenly, and then the corners pull up."],
      kind: "multiple"
    },
    {
      q: ["Waarom lukt een letter Y vaak zonder steun en een letter T niet?", "Why does a letter Y often work without support and a letter T not?"],
      opts: [
        ["Bij de Y steekt elke laag maar een beetje uit", "In the Y every layer sticks out only a little"],
        ["De Y heeft veel minder plastic nodig dan de T", "The Y needs far less plastic than the T"],
        ["De Y wordt door de printer liggend gemaakt", "The Y is made lying down by the printer"],
        ["De T is voor de meeste printers te hoog", "The T is too tall for most printers"]
      ],
      a: 0,
      why: ["De laag eronder draagt dan nog het grootste deel. Bij de T hangt een hele arm ineens in de lucht.", "The layer beneath then still carries most of it. In the T a whole arm suddenly hangs in the air."]
    }
  ],
  kern: [
    ["Een 3D-printer legt gesmolten plastic draad laagje voor laagje neer.", "A 3D printer lays down melted plastic wire layer by layer."],
    ["Elke laag heeft iets onder zich nodig; anders bouw je steunen.", "Every layer needs something beneath it; otherwise you build supports."],
    ["Tussen de lagen is een print het zwakst.", "A print is weakest between the layers."]
  ]
});
