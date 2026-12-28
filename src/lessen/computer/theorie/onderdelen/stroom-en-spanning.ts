import { theorie } from '../../../theorie.ts';

export default theorie({
  slug: "stroom-en-spanning",
  titel: ["Stroom en spanning", "Current and voltage"],
  sub: ["Wat er door een draadje gaat", "What goes through a wire"],
  icoon: "flow",
  les: "je-eerste-lampje",
  kaarten: [
    {
      kop: ["Piepkleine deeltjes", "Tiny particles"],
      tekst: ["In een koperen draadje zitten ontelbaar veel elektronen: deeltjes die veel te klein zijn om te zien. Ze kunnen door het metaal bewegen, zoals knikkers door een buis. Ze zitten er al in voordat je iets aansluit, net als water in een volle tuinslang. Draai je de kraan open, dan komt er aan het eind meteen water, zonder dat het de hele slang door hoeft.", "A copper wire holds countless electrons: particles far too small to see. They can move through the metal, like marbles through a tube. They are already there before you connect anything, just like water in a full garden hose. Turn on the tap, and water comes out of the end at once, without having to travel the whole hose."],
      proef: { t: "electrons" },
      opdracht: ["Sluit de kring en kijk hoe de elektronen gaan lopen.", "Close the circuit and watch the electrons start to move."]
    },
    {
      kop: ["Spanning: duwen", "Voltage: pushing"],
      tekst: ["Een batterij duwt de elektronen rond. Hoe hard hij duwt heet spanning, en dat meet je in volt. Net als bij water: hoe hoger de watertoren, hoe harder het uit de kraan spuit. Een penlite duwt met 1,5 volt, je telefoonlader met 5 volt en een stopcontact met 230 volt. Vandaar dat je van het stopcontact afblijft en van het batterijtje niet.", "A battery pushes the electrons around. How hard it pushes is called voltage, measured in volts. Just like water: the higher the water tower, the harder it sprays from the tap. A small battery pushes with 1.5 volts, your phone charger with 5 volts and a wall socket with 230 volts. That is why you keep away from the socket and not from the battery."]
    },
    {
      kop: ["Stroom: hoeveel er langskomt", "Current: how much passes"],
      tekst: ["Stroom is hoeveel elektronen er per seconde langskomen. Je meet het in ampère. Een lampje heeft maar een klein beetje nodig: een paar duizendste ampère, milliampère. Een waterkoker vraagt er bijna tien ampère, dus honderden keren meer. Spanning is hoe hard er geduwd wordt, stroom is wat er daardoor echt loopt.", "Current is how many electrons pass by per second. You measure it in amperes. A light only needs a little: a few thousandths of an ampere, milliamperes. A kettle asks for nearly ten amps, so hundreds of times more. Voltage is how hard the push is, current is what really flows because of it."]
    },
    {
      kop: ["De stroomrem", "The brake"],
      tekst: ["Een stroomrem (weerstand) maakt de weg smaller. Meer remmen geeft minder stroom. Kies de spanning en de stroomrem en kijk hoe fel het lampje wordt. Hoeveel hij remt meet je in ohm, en je leest het af aan de gekleurde ringetjes. Knijp maar eens in een tuinslang: er komt minder water uit, ook al staat de kraan even ver open.", "A brake (resistor) makes the path narrower. More braking gives less current. Choose the voltage and the brake and watch how bright the light gets. How much it slows is measured in ohms, and you read it from the coloured bands. Just squeeze a garden hose: less water comes out, even though the tap is open just as far."],
      proef: { t: "ohm" },
      opdracht: ["Laat het lampje branden op 9 volt, zonder dat het stukgaat.", "Make the light glow on 9 volts without breaking it."]
    },
    {
      kop: ["De rekenregel", "The rule"],
      tekst: ["Stroom is spanning gedeeld door weerstand. Met 5 volt en een stroomrem van 220 ohm: 5 / 220 is ongeveer 0,02 ampère, dus 20 milliampère. Het lampje gebruikt zelf ook wat spanning, dus echt is het iets minder. Deze regel heet de wet van Ohm, en je kunt er bijna elke simpele schakeling mee narekenen.", "Current is voltage divided by resistance. With 5 volts and a 220 ohm brake: 5 / 220 is about 0.02 amperes, so 20 milliamperes. The light itself also uses some voltage, so really it is a bit less. This rule is called Ohm’s law, and you can check nearly every simple circuit with it."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Reken mee: welke stroomrem?", "Work it out: which brake?"],
      tekst: ["Een lampje wil ongeveer 15 milliampère en gebruikt zelf 2 volt. Van de 5 volt blijft 3 volt over voor de stroomrem. 3 / 0,015 = 200 ohm. Daarom gebruik je 220 ohm: de eerste maat die groter is. Een grotere mag ook: met 470 ohm brandt het lampje iets zachter, en het gaat langer mee op een batterij.", "A light wants about 15 milliamperes and uses 2 volts itself. Of the 5 volts, 3 volts are left for the brake. 3 / 0.015 = 200 ohms. That is why you use 220 ohms: the first size that is bigger. A larger one is fine too: with 470 ohms the light is a bit softer, and it lasts longer on a battery."]
    },
    {
      kop: ["Zonder stroomrem", "Without a brake"],
      tekst: ["Prik je een lampje zonder stroomrem op 5 volt, dan remt bijna niets de stroom. Er loopt veel te veel, het lampje wordt heet en gaat kapot. Een stroomrem hoort er dus altijd bij. Soms zie je nog een felle flits en ruik je iets, en daarna doet het lampje niets meer. Prik de stroomrem er dus in vóór je de stroom aanzet.", "Put a light on 5 volts without a brake and almost nothing slows the current. Far too much flows, the light gets hot and breaks. So a brake always belongs with it. Sometimes you see a bright flash and smell something, and after that the light does nothing any more. So put the brake in before you switch on the power."]
    }
  ],
  vragen: [
    {
      q: ["Wat is spanning?", "What is voltage?"],
      opts: [
        ["Hoe hard de elektronen worden geduwd", "How hard the electrons are pushed"],
        ["Hoeveel elektronen er langskomen", "How many electrons pass by"],
        ["Hoe warm een draadje wordt", "How warm a wire gets"],
        ["Hoeveel de draad de stroom afremt", "How much the wire resists the current"]
      ],
      a: 0,
      why: ["Spanning is het duwen, in volt. Stroom is hoeveel er langskomt.", "Voltage is the pushing, in volts. Current is how much passes."]
    },
    {
      q: ["Je kiest een grotere stroomrem. Wat gebeurt er met de stroom?", "You choose a bigger brake. What happens to the current?"],
      opts: [
        ["Er loopt minder stroom", "Less current flows"],
        ["Er loopt meer stroom", "More current flows"],
        ["Er verandert niets", "Nothing changes"],
        ["Er kan pas stroom lopen als je de batterij omdraait", "Current can flow only if you reverse the battery"]
      ],
      a: 0,
      why: ["Meer remmen: minder stroom.", "More braking: less current."]
    },
    {
      q: ["5 volt en een stroomrem van 1000 ohm. Hoeveel stroom loopt er?", "5 volts and a 1000 ohm brake. How much current flows?"],
      opts: [
        ["5 milliampère", "5 milliamperes"],
        ["50 milliampère", "50 milliamperes"],
        ["0,5 milliampère", "0.5 milliamperes"],
        ["0,05 milliampère", "0.05 milliamperes"]
      ],
      a: 0,
      why: ["5 / 1000 = 0,005 ampère, dat is 5 milliampère.", "5 / 1000 = 0.005 amperes, which is 5 milliamperes."]
    }
  ],
  kern: [
    ["Spanning is hoe hard de elektronen worden geduwd, in volt.", "Voltage is how hard the electrons are pushed, in volts."],
    ["Stroom is hoeveel elektronen er per seconde langskomen, in ampère.", "Current is how many electrons pass per second, in amperes."],
    ["Stroom is spanning gedeeld door weerstand; een stroomrem beschermt zo het lampje.", "Current is voltage divided by resistance; that is how a brake protects the light."]
  ]
});
