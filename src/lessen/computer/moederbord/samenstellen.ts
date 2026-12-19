import { les } from '../../les';

export default les({
  slug: "pc-samenstellen",
  titel: ["Stel zelf een pc samen", "Put together your own PC"],
  doel: ["Kies onderdelen voor een pc en zorg dat alles past en genoeg stroom krijgt.", "Choose parts for a PC and make sure everything fits and gets enough power."],
  leer: ["Waar je op let als je onderdelen kiest: socket, soort geheugen, opslag, koeling en watt.", "What to look out for when choosing parts: socket, memory type, storage, cooling and watts."],
  kaarten: [
    {
      kop: ["Wat je nodig hebt", "What you need"],
      tekst: ["Een pc heeft altijd een processor met koeler, een moederbord, werkgeheugen, opslag, een voeding en een kast. Een videokaart is alleen nodig voor spelletjes, video of AI: voor gewoon werk heeft de processor vaak zelf beeld aan boord.", "A PC always has a processor with a cooler, a motherboard, working memory, storage, a power supply and a case. A graphics card is only needed for games, video or AI: for ordinary work the processor often has graphics on board."],
      bouwer: ["Een pc heeft altijd een processor (CPU) met koeler, een moederbord, werkgeheugen (RAM), opslag (SSD), een voeding (PSU) en een kast. Een losse videokaart (GPU) is alleen nodig voor spelletjes, video of AI.", "A PC always has a processor (CPU) with a cooler, a motherboard, working memory (RAM), storage (SSD), a power supply (PSU) and a case. A separate graphics card (GPU) is only needed for games, video or AI."],
      maker: ["Altijd: CPU, koeler, moederbord, RAM, SSD, PSU en kast. Veel CPU's hebben een ingebouwde GPU die genoeg is voor gewoon werk; een losse GPU is nodig voor 3D, video maken of AI.", "Always: CPU, cooler, motherboard, RAM, SSD, PSU and case. Many CPUs have a built-in GPU that is enough for ordinary work; a separate GPU is needed for 3D, making video or AI."]
    },
    {
      kop: ["Drie dingen moeten passen", "Three things must match"],
      tekst: ["De socket van de processor en het moederbord. De soort werkgeheugen (DDR4 of DDR5) en het moederbord. En de koeler moet de warmte van de processor aankunnen. Klopt één ervan niet, dan werkt de pc niet.", "The socket of the processor and the motherboard. The kind of working memory (DDR4 or DDR5) and the motherboard. And the cooler must handle the processor’s heat. If one of them is wrong, the PC does not work."],
      bouwer: ["De socket van de processor moet bij het moederbord passen. Het werkgeheugen (DDR4 of DDR5) moet bij het moederbord passen. En de koeler moet de warmte (in watt) van de processor aankunnen.", "The processor's socket must match the motherboard. The working memory (DDR4 or DDR5) must match the motherboard. And the cooler must handle the heat (in watts) of the processor."],
      maker: ["Controleer socket en chipset, de soort geheugen en de hoogste snelheid, en of de koeler de watt van de CPU aankan. Kijk ook of de koeler en de videokaart in de kast passen.", "Check socket and chipset, the kind of memory and the top speed, and whether the cooler can handle the CPU's watts. Also check that the cooler and the graphics card fit in the case."]
    },
    {
      kop: ["Genoeg watt, met wat over", "Enough watts, with some to spare"],
      tekst: ["Tel de watt van de processor en de videokaart op, plus ongeveer 75 watt voor de rest. Kies een voeding die daar ruim boven zit, zo’n derde meer. Dan wordt hij niet te warm en heb je ruimte voor later.", "Add up the watts of the processor and the graphics card, plus about 75 watts for the rest. Choose a power supply well above that, about a third more. Then it does not get too hot and you have room for later."],
      bouwer: ["Tel het vermogen (watt) van de processor en de videokaart op, plus ongeveer 75 watt voor de rest. Kies een voeding (PSU) die zo'n derde meer levert. Dan blijft hij koel en heb je ruimte voor later.", "Add up the power (watts) of the processor and the graphics card, plus about 75 watts for the rest. Choose a power supply (PSU) that delivers about a third more. Then it stays cool and you have room for later."],
      maker: ["Vuistregel: (watt CPU + watt GPU + circa 75 W) × 1,3. Een voeding verspilt het minst rond de helft van zijn maximum; een 80 PLUS-keurmerk zegt hoeveel hij verspilt. Een GPU kan heel even meer vragen dan er op de doos staat.", "Rule of thumb: (CPU watts + GPU watts + about 75 W) × 1.3. A power supply wastes least at around half its maximum; an 80 PLUS label tells how much it wastes. A GPU can briefly ask for more than it says on the box."]
    },
    {
      kop: ["Reken mee: genoeg watt", "Work it out: enough watts"],
      tekst: ["Processor 125 watt, videokaart 220 watt, plus 75 voor de rest: 420 watt. Een derde meer is 560 watt. Een voeding van 600 watt is dan een goede keus. Met die ruimte blijft de voeding koel en stil, en kun je later nog een sterkere videokaart plaatsen.", "Processor 125 watts, graphics card 220 watts, plus 75 for the rest: 420 watts. A third more is 560 watts. A 600 watt power supply is then a good choice. With that headroom the power supply stays cool and quiet, and you can still fit a stronger graphics card later."],
      bouwer: ["Let ook op pieken: een videokaart trekt soms heel even veel meer dan zijn opgegeven vermogen. Een goede voeding vangt dat op zonder uit te vallen.", "Also watch out for peaks: a graphics card sometimes briefly draws much more than its rated power. A good power supply handles that without shutting down."],
      maker: ["Nieuwe voedingen volgen een norm die korte pieken tot twee keer het opgegeven vermogen toestaat, en hebben een eigen dikke aansluiting voor de videokaart.", "New power supplies follow a standard that allows short peaks of up to twice the rated power, and have their own thick connector for the graphics card."]
    },
    {
      kop: ["Een voorbeeld: een pc voor werk en een beetje spelen", "An example: a PC for work and a little gaming"],
      tekst: ["Voor typen, video kijken en lichte spelletjes kies je een processor met beeld aan boord, 16 gigabyte werkgeheugen, een SSD van 1 terabyte en een voeding van 450 watt. Wil je later zware spellen spelen, kies dan een kast met ruimte voor een videokaart en een voeding van 650 watt. Dan zet je de videokaart er later gewoon bij.", "For typing, watching video and light games you choose a processor with graphics on board, 16 gigabytes of working memory, a 1 terabyte SSD and a 450 watt power supply. If you want to play heavy games later, choose a case with room for a graphics card and a 650 watt power supply. Then you simply add the graphics card later."],
      bouwer: ["Een processor met ingebouwde grafische kern bespaart een losse videokaart. Vooruit plannen betekent: een kast die lang genoeg is voor een kaart, een lange sleuf op het moederbord en een voeding met de juiste stekkers.", "A processor with a built-in graphics core saves a separate graphics card. Planning ahead means: a case long enough for a card, a long slot on the motherboard and a power supply with the right plugs."],
      maker: ["Een videokaart uit de middenklasse vraagt 200 tot 300 watt en een of twee eigen stroomstekkers. Kies een voeding volgens de nieuwste ATX-afspraak; die vangt korte stroompieken van de kaart beter op.", "A mid-range graphics card needs 200 to 300 watts and one or two power plugs of its own. Choose a power supply that follows the latest ATX agreement; it copes better with short power peaks from the card."]
    }
  ],
  proef: {
    w: "builder",
    kop: ["Stel je pc samen", "Put your PC together"],
    tekst: ["Kies per onderdeel een soort. Je ziet meteen of alles past, en hoeveel watt je nodig hebt.", "Choose a kind for each part. You see straight away whether everything fits, and how many watts you need."],
    opdracht: ["Maak een pc met een videokaart waarbij alles klopt.", "Make a PC with a graphics card where everything is right."]
  },
  vragen: [
    {
      q: ["Een processor met socket AM5 en een moederbord met socket LGA1851. Wat gebeurt er?", "A processor with socket AM5 and a motherboard with socket LGA1851. What happens?"],
      opts: [
        ["De processor past er niet in", "The processor does not fit"],
        ["Het werkt, maar langzamer", "It works, but more slowly"],
        ["Het werkt prima", "It works fine"],
        ["Het moederbord maakt de pinnen automatisch passend", "The motherboard automatically adapts the pins"]
      ],
      a: 0,
      why: ["Processor en moederbord moeten hetzelfde voetje hebben.", "Processor and motherboard must have the same socket."]
    },
    {
      q: ["Processor 125 watt, videokaart 220 watt, rest 75 watt. Welke voeding kies je?", "Processor 125 watts, graphics card 220 watts, rest 75 watts. Which power supply do you choose?"],
      opts: [
        ["650 watt", "650 watts"],
        ["450 watt", "450 watts"],
        ["300 watt", "300 watts"],
        ["400 watt", "400 watts"]
      ],
      a: 0,
      why: ["Samen 420 watt. Een derde meer is ongeveer 560, dus 650 watt.", "Together 420 watts. A third more is about 560, so 650 watts."]
    },
    {
      q: ["Je hebt DDR4-geheugen en een moederbord voor DDR5. Wat nu?", "You have DDR4 memory and a motherboard for DDR5. What now?"],
      opts: [
        ["Het past niet: kies DDR5-geheugen", "It does not fit: choose DDR5 memory"],
        ["Het werkt, alleen trager", "It works, just slower"],
        ["Dat maakt niet uit", "It does not matter"],
        ["Je kunt DDR4 passend maken via een instelling", "You can make DDR4 fit by changing a setting"]
      ],
      a: 0,
      why: ["De reepjes hebben een andere vorm en spanning. Ze passen niet in elkaars sleuven.", "The sticks have a different shape and voltage. They do not fit each other’s slots."]
    }
  ],
  kern: [
    ["Een pc heeft altijd een processor met koeler, moederbord, werkgeheugen, opslag, voeding en kast.", "A PC always has a processor with cooler, motherboard, working memory, storage, power supply and case."],
    ["De socket en de soort werkgeheugen (DDR4 of DDR5) moeten bij het moederbord passen.", "The socket and the type of working memory (DDR4 or DDR5) must match the motherboard."],
    ["Kies een voeding met ongeveer een derde meer watt dan de onderdelen samen gebruiken.", "Choose a power supply with about a third more watts than the parts use together."]
  ],
  plek: "cpu"
});
