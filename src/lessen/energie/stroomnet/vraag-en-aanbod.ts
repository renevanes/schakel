import { les } from '../../les';

export default les({
  slug: "app-vraag-en-aanbod",
  titel: ["Vraag en aanbod gelijk houden", "Keeping supply and demand equal"],
  doel: ["Ontdek waarom het net elke seconde precies zoveel stroom moet maken als iedereen gebruikt, en hoe de frequentie dat verraadt.", "Discover why the grid must make exactly as much electricity every second as everyone uses, and how the frequency gives it away."],
  leer: ["Het net heeft bijna geen voorraad: wat er gebruikt wordt, moet op hetzelfde moment gemaakt worden. Komt er te veel, dan gaan alle generatoren iets sneller draaien en stijgt de frequentie boven 50 hertz. Te weinig, en hij zakt. Aan de frequentie zie je dus of het klopt.", "The grid has almost no stock: what is used must be made at the same moment. If there is too much, all generators turn a little faster and the frequency rises above 50 hertz. Too little, and it drops. So the frequency tells you whether it is right."],
  kaarten: [
    {
      kop: ["Altijd in balans", "Always in balance"],
      tekst: ["Elke keer dat iemand een waterkoker aanzet, moet er ergens iets meer stroom gemaakt worden. Elke keer dat er een wolk voor de zon schuift, moet iets anders het overnemen. Het net moet elke seconde in balans zijn.", "Every time someone switches on a kettle, something somewhere must make a little more electricity. Every time a cloud moves in front of the sun, something else must take over. The grid must be in balance every second."],
      bouwer: ["Nederland gebruikt op een gewoon moment zo’n 10 tot 18 gigawatt: miljard watt. De verhouding tussen wat er gemaakt en gebruikt wordt, zie je aan de frequentie. Meer gebruik dan aanbod remt alle generatoren een beetje af; meer aanbod dan gebruik laat ze versnellen.", "The Netherlands uses about 10 to 18 gigawatts at an ordinary moment: billion watts. You see the ratio between what is made and what is used in the frequency. More use than supply slows all generators down a little; more supply than use makes them speed up."],
      maker: ["De zware draaiende generatoren werken als een vliegwiel: ze vangen kleine schokken op met hun eigen draaivaart. Met minder draaiende centrales en meer zon en wind wordt dat vliegwiel kleiner, en moet elektronica sneller ingrijpen.", "The heavy turning generators act as a flywheel: they absorb small jolts with their own spin. With fewer turning power stations and more sun and wind, that flywheel gets smaller, and electronics have to step in faster."]
    },
    {
      kop: ["50 hertz als meter", "50 hertz as a meter"],
      tekst: ["De frequentie is als een wijzer die laat zien of alles klopt. Staat hij precies op 50, dan is alles in balans. Een paar honderdste eronder of erboven is normaal. Zakt hij verder, dan springen er reserves bij.", "The frequency is like a needle that shows whether everything is right. If it is exactly at 50, everything is in balance. A few hundredths below or above is normal. If it drops further, reserves jump in."],
      bouwer: ["De netbeheerder van het hoogspanningsnet kijkt elke seconde naar de frequentie. Bij een afwijking krijgen centrales en accuparken automatisch het signaal om meer of minder te geven.", "The operator of the high-voltage grid watches the frequency every second. When it deviates, power stations and battery parks automatically get the signal to give more or less."],
      maker: ["Zakt de frequentie onder 49 hertz, dan schakelt het net automatisch stukken gebruikers af, om te voorkomen dat alles uitvalt. Dat gebeurt heel zelden.", "If the frequency drops below 49 hertz, the grid automatically switches off parts of the users, to prevent everything from failing. That happens very rarely."]
    },
    {
      kop: ["Een dag op het net", "A day on the grid"],
      tekst: ["’s Ochtends staat iedereen op en gaat het verbruik omhoog. ’s Middags geeft de zon veel stroom. Rond etenstijd koken veel mensen en is de zon weg: dan is de vraag het grootst. ’s Nachts is het rustig.", "In the morning everyone gets up and usage goes up. In the afternoon the sun gives lots of electricity. Around dinner time many people cook and the sun is gone: then demand is highest. At night it is quiet."],
      bouwer: ["Op zonnige middagen is er soms zoveel stroom dat de prijs onder nul zakt: dan krijg je geld om stroom te gebruiken. Op koude windstille avonden is stroom juist duur.", "On sunny afternoons there is sometimes so much electricity that the price drops below zero: then you get paid to use electricity. On cold windless evenings electricity is expensive instead."],
      maker: ["De prijs wordt per uur, en steeds vaker per kwartier, vastgesteld op een beurs. Die prijs is het signaal voor iedereen om meer of minder te maken of te gebruiken.", "The price is set per hour, and increasingly per quarter of an hour, on an exchange. That price is the signal for everyone to make or use more or less."]
    },
    {
      kop: ["Gebruik verschuiven", "Shifting use"],
      tekst: ["Je kunt het net helpen door stroom te gebruiken als er veel is: de wasmachine draaien op een zonnige middag, de auto laden ’s nachts. Slimme apparaten kunnen dat zelf doen.", "You can help the grid by using electricity when there is lots: running the washing machine on a sunny afternoon, charging the car at night. Smart devices can do that themselves."],
      bouwer: ["Een laadpaal of warmtepomp kan afspreken met het net: laad nu langzaam, of wacht een uurtje. Duizenden van die apparaten samen werken als een grote knop.", "A charging point or heat pump can agree with the grid: charge slowly now, or wait an hour. Thousands of those devices together work as one big knob."],
      maker: ["Met een dynamisch contract betaal je per uur de beursprijs. Een thuisaccu kan dan laden bij een lage prijs en ontladen bij een hoge, en zo het net ontlasten.", "With a dynamic contract you pay the exchange price per hour. A home battery can then charge at a low price and discharge at a high one, relieving the grid."]
    },
    {
      kop: ["Als het misgaat", "When it goes wrong"],
      tekst: ["Valt er ergens een grote centrale of kabel uit, dan zakt de frequentie in één klap. Binnen seconden springen reserves bij. Lukt dat niet, dan kan een groot gebied zonder stroom komen te zitten.", "If a big power station or cable fails somewhere, the frequency drops in one go. Within seconds reserves jump in. If that fails, a large area can end up without electricity."],
      bouwer: ["Omdat heel continentaal Europa één net is, helpen alle landen mee als er ergens iets uitvalt. Maar een storing kan zich daardoor ook verspreiden, als beveiligingen na elkaar uitschakelen.", "Because all of continental Europe is one grid, all countries help when something fails somewhere. But a fault can also spread that way, when protections switch off one after another."],
      maker: ["Na een grote stroomuitval moet het net stap voor stap opnieuw worden opgestart, beginnend bij centrales die zonder net kunnen starten. Dat kan uren duren.", "After a big blackout the grid has to be restarted step by step, beginning with power stations that can start without the grid. That can take hours."]
    }
  ],
  proef: {
    w: "netBalans",
    kop: ["Houd het net op 50 hertz", "Keep the grid at 50 hertz"],
    tekst: ["Zon en wind geven wat ze geven. Zet de gascentrale zo dat het aanbod precies gelijk is aan de vraag.", "Sun and wind give what they give. Set the gas power station so that supply exactly equals demand."],
    opdracht: ["Houd het net vier keer op precies 50 hertz.", "Keep the grid at exactly 50 hertz four times."]
  },
  vragen: [
    {
      q: ["Wat gebeurt er met de frequentie als er meer gebruikt dan gemaakt wordt?", "What happens to the frequency when more is used than made?"],
      opts: [
        ["Hij zakt onder 50 hertz", "It drops below 50 hertz"],
        ["Hij stijgt boven 50 hertz", "It rises above 50 hertz"],
        ["Hij blijft gelijk", "It stays the same"],
        ["De spanning wordt 0", "The voltage becomes 0"]
      ],
      a: 0,
      why: ["Alle generatoren worden een beetje afgeremd.", "All generators are slowed down a little."]
    },
    {
      q: ["Waarom kan stroom op een zonnige middag bijna niets kosten?", "Why can electricity cost almost nothing on a sunny afternoon?"],
      opts: [
        ["Er wordt dan meer gemaakt dan er gebruikt wordt", "More is being made than is being used"],
        ["Zonnestroom is gratis, want de zon stuurt geen rekening", "Solar power is free, because the sun sends no bill"],
        ["De centrales draaien dan op gas dat gratis is", "The power stations run on gas that is free then"],
        ["Het net staat dan even uit voor onderhoud", "The grid is switched off for maintenance then"]
      ],
      a: 0,
      why: ["De prijs laat zien of er veel of weinig stroom is.", "The price shows whether there is a lot or little electricity."]
    },
    {
      q: ["Hoe kun je het net helpen?", "How can you help the grid?"],
      opts: [
        ["Stroom gebruiken op momenten dat er veel is", "Using electricity at moments when there is a lot"],
        ["Alles tegelijk aanzetten, dan is het snel klaar", "Switching everything on at once, so it is done quickly"],
        ["Alleen ’s avonds koken, als de zon weg is", "Only cooking in the evening, when the sun is gone"],
        ["Geen stroom meer gebruiken als het zonnig is", "Not using electricity any more when it is sunny"]
      ],
      a: 0,
      why: ["Zo vlakt de piek af zonder nieuwe kabels.", "That flattens the peak without new cables."]
    }
  ],
  kern: [
    ["Het net moet elke seconde evenveel maken als er gebruikt wordt.", "The grid must make as much as is used every second."],
    ["Aan de frequentie zie je of vraag en aanbod in balans zijn.", "The frequency shows whether supply and demand are in balance."],
    ["Gebruik verschuiven naar momenten met veel stroom helpt het net.", "Shifting use to moments with lots of electricity helps the grid."]
  ]
});
