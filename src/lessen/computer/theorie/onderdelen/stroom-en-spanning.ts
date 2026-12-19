import { theorie } from '../../../theorie';

export default theorie({
  slug: "stroom-en-spanning",
  titel: ["Stroom en spanning", "Current and voltage"],
  sub: ["Wat er door een draadje gaat", "What goes through a wire"],
  icoon: "flow",
  les: "je-eerste-lampje",
  kaarten: [
    {
      kop: ["Piepkleine deeltjes", "Tiny particles"],
      tekst: ["In een koperen draadje zitten ontelbaar veel elektronen: deeltjes die veel te klein zijn om te zien. Ze kunnen door het metaal bewegen, zoals knikkers door een buis.", "A copper wire holds countless electrons: particles far too small to see. They can move through the metal, like marbles through a tube."],
      proef: { t: "electrons" },
      opdracht: ["Sluit de kring en kijk hoe de elektronen gaan lopen.", "Close the circuit and watch the electrons start to move."]
    },
    {
      kop: ["Spanning: duwen", "Voltage: pushing"],
      tekst: ["Een batterij duwt de elektronen rond. Hoe hard hij duwt heet spanning, en dat meet je in volt. Net als bij water: hoe hoger de watertoren, hoe harder het uit de kraan spuit.", "A battery pushes the electrons around. How hard it pushes is called voltage, measured in volts. Just like water: the higher the water tower, the harder it sprays from the tap."]
    },
    {
      kop: ["Stroom: hoeveel er langskomt", "Current: how much passes"],
      tekst: ["Stroom is hoeveel elektronen er per seconde langskomen. Je meet het in ampère. Een lampje heeft maar een klein beetje nodig: een paar duizendste ampère, milliampère.", "Current is how many electrons pass by per second. You measure it in amperes. A light only needs a little: a few thousandths of an ampere, milliamperes."]
    },
    {
      kop: ["De stroomrem", "The brake"],
      tekst: ["Een stroomrem (weerstand) maakt de weg smaller. Meer remmen geeft minder stroom. Kies de spanning en de stroomrem en kijk hoe fel het lampje wordt.", "A brake (resistor) makes the path narrower. More braking gives less current. Choose the voltage and the brake and watch how bright the light gets."],
      proef: { t: "ohm" },
      opdracht: ["Laat het lampje branden op 9 volt, zonder dat het stukgaat.", "Make the light glow on 9 volts without breaking it."]
    },
    {
      kop: ["De rekenregel", "The rule"],
      tekst: ["Stroom is spanning gedeeld door weerstand. Met 5 volt en een stroomrem van 220 ohm: 5 / 220 is ongeveer 0,02 ampère, dus 20 milliampère. Het lampje gebruikt zelf ook wat spanning, dus echt is het iets minder.", "Current is voltage divided by resistance. With 5 volts and a 220 ohm brake: 5 / 220 is about 0.02 amperes, so 20 milliamperes. The light itself also uses some voltage, so really it is a bit less."]
    }
  ],
  voorbeelden: [
    {
      kop: ["Reken mee: welke stroomrem?", "Work it out: which brake?"],
      tekst: ["Een lampje wil ongeveer 15 milliampère en gebruikt zelf 2 volt. Van de 5 volt blijft 3 volt over voor de stroomrem. 3 / 0,015 = 200 ohm. Daarom gebruik je 220 ohm: de eerste maat die groter is.", "A light wants about 15 milliamperes and uses 2 volts itself. Of the 5 volts, 3 volts are left for the brake. 3 / 0.015 = 200 ohms. That is why you use 220 ohms: the first size that is bigger."]
    },
    {
      kop: ["Zonder stroomrem", "Without a brake"],
      tekst: ["Prik je een lampje zonder stroomrem op 5 volt, dan remt bijna niets de stroom. Er loopt veel te veel, het lampje wordt heet en gaat kapot. Een stroomrem hoort er dus altijd bij.", "Put a light on 5 volts without a brake and almost nothing slows the current. Far too much flows, the light gets hot and breaks. So a brake always belongs with it."]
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
