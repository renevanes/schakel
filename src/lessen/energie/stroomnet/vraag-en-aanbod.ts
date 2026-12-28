import { les } from '../../les.ts';

export default les({
  slug: "app-vraag-en-aanbod",
  titel: ["Vraag en aanbod gelijk houden", "Keeping supply and demand equal"],
  doel: ["Ontdek waarom het net elke seconde precies zoveel stroom moet maken als iedereen gebruikt, en hoe de frequentie dat verraadt.", "Discover why the grid must make exactly as much electricity every second as everyone uses, and how the frequency gives it away."],
  leer: ["Het net heeft bijna geen voorraad: wat er gebruikt wordt, moet op hetzelfde moment gemaakt worden. Komt er te veel, dan gaan alle generatoren iets sneller draaien en stijgt de frequentie boven 50 hertz. Te weinig, en hij zakt. Aan de frequentie zie je dus of het klopt.", "The grid has almost no stock: what is used must be made at the same moment. If there is too much, all generators turn a little faster and the frequency rises above 50 hertz. Too little, and it drops. So the frequency tells you whether it is right."],
  kaarten: [
    {
      kop: ["Altijd in balans", "Always in balance"],
      tekst: ["Elke keer dat iemand een waterkoker aanzet, moet er ergens iets meer stroom gemaakt worden. Elke keer dat er een wolk voor de zon schuift, moet iets anders het overnemen. Het net moet elke seconde in balans zijn. Denk aan een fiets op een heuvelachtige weg waarop je precies even hard wilt blijven rijden. Wordt het steiler, dan trap je harder, en gaat het omlaag, dan houd je in. Zo gaat het hier de hele dag door.", "Every time someone switches on a kettle, something somewhere must make a little more electricity. Every time a cloud moves in front of the sun, something else must take over. The grid must be in balance every second. Think of a bike on a hilly road on which you want to keep exactly the same speed. When it gets steeper you pedal harder, and when it goes down you hold back. That is how it goes here all day long."],
      bouwer: ["Nederland gebruikt op een gewoon moment zo’n 10 tot 18 gigawatt: miljard watt. De verhouding tussen wat er gemaakt en gebruikt wordt, zie je aan de frequentie. Meer gebruik dan aanbod remt alle generatoren een beetje af; meer aanbod dan gebruik laat ze versnellen.", "The Netherlands uses about 10 to 18 gigawatts at an ordinary moment: billion watts. You see the ratio between what is made and what is used in the frequency. More use than supply slows all generators down a little; more supply than use makes them speed up."],
      maker: ["De zware draaiende generatoren werken als een vliegwiel: ze vangen kleine schokken op met hun eigen draaivaart. Met minder draaiende centrales en meer zon en wind wordt dat vliegwiel kleiner, en moet elektronica sneller ingrijpen.", "The heavy turning generators act as a flywheel: they absorb small jolts with their own spin. With fewer turning power stations and more sun and wind, that flywheel gets smaller, and electronics have to step in faster."]
    },
    {
      kop: ["50 hertz als meter", "50 hertz as a meter"],
      tekst: ["De frequentie is als een wijzer die laat zien of alles klopt. Staat hij precies op 50, dan is alles in balans. Een paar honderdste eronder of erboven is normaal. Zakt hij verder, dan springen er reserves bij. Je kunt dat getal gewoon op internet volgen. Het beweegt de hele tijd een beetje, net als een koorddanser die nooit helemaal stilstaat maar wel overeind blijft.", "The frequency is like a needle that shows whether everything is right. If it is exactly at 50, everything is in balance. A few hundredths below or above is normal. If it drops further, reserves jump in. You can follow that number online. It moves a little all the time, like a tightrope walker who never stands quite still but does stay upright."],
      bouwer: ["De netbeheerder van het hoogspanningsnet kijkt elke seconde naar de frequentie. Bij een afwijking krijgen centrales en accuparken automatisch het signaal om meer of minder te geven.", "The operator of the high-voltage grid watches the frequency every second. When it deviates, power stations and battery parks automatically get the signal to give more or less."],
      maker: ["Zakt de frequentie onder 49 hertz, dan schakelt het net automatisch stukken gebruikers af, om te voorkomen dat alles uitvalt. Dat gebeurt heel zelden.", "If the frequency drops below 49 hertz, the grid automatically switches off parts of the users, to prevent everything from failing. That happens very rarely."]
    },
    {
      kop: ["Een dag op het net", "A day on the grid"],
      tekst: ["’s Ochtends staat iedereen op en gaat het verbruik omhoog. ’s Middags geeft de zon veel stroom. Rond etenstijd koken veel mensen en is de zon weg: dan is de vraag het grootst. ’s Nachts is het rustig. Elke dag lijkt op de vorige, dus veel is te voorspellen. Wie het net regelt, kijkt daarom vooral naar het weer van morgen, en zelfs naar grote voetbalwedstrijden op tv.", "In the morning everyone gets up and usage goes up. In the afternoon the sun gives lots of electricity. Around dinner time many people cook and the sun is gone: then demand is highest. At night it is quiet. Every day looks like the last, so a lot can be predicted. That is why those who run the grid mainly look at tomorrow’s weather, and even at big football matches on TV."],
      bouwer: ["Op zonnige middagen is er soms zoveel stroom dat de prijs onder nul zakt: dan krijg je geld om stroom te gebruiken. Op koude windstille avonden is stroom juist duur.", "On sunny afternoons there is sometimes so much electricity that the price drops below zero: then you get paid to use electricity. On cold windless evenings electricity is expensive instead."],
      maker: ["De prijs wordt per uur, en steeds vaker per kwartier, vastgesteld op een beurs. Die prijs is het signaal voor iedereen om meer of minder te maken of te gebruiken.", "The price is set per hour, and increasingly per quarter of an hour, on an exchange. That price is the signal for everyone to make or use more or less."]
    },
    {
      kop: ["Gebruik verschuiven", "Shifting use"],
      tekst: ["Je kunt het net helpen door stroom te gebruiken als er veel is: de wasmachine draaien op een zonnige middag, de auto laden ’s nachts. Slimme apparaten kunnen dat zelf doen. Voor jou maakt het vaak niets uit: de was is schoon voor het avondeten, en de auto is vol als je weg moet. Voor het net maakt het veel uit, want elke piek die niet komt, hoeft ook niet opgevangen te worden.", "You can help the grid by using electricity when there is lots: running the washing machine on a sunny afternoon, charging the car at night. Smart devices can do that themselves. It often makes no difference to you: the washing is clean before dinner, and the car is full when you need to leave. For the grid it matters a lot, because a peak that never comes does not have to be dealt with."],
      bouwer: ["Een laadpaal of warmtepomp kan afspreken met het net: laad nu langzaam, of wacht een uurtje. Duizenden van die apparaten samen werken als een grote knop.", "A charging point or heat pump can agree with the grid: charge slowly now, or wait an hour. Thousands of those devices together work as one big knob."],
      maker: ["Met een dynamisch contract betaal je per uur de beursprijs. Een thuisaccu kan dan laden bij een lage prijs en ontladen bij een hoge, en zo het net ontlasten.", "With a dynamic contract you pay the exchange price per hour. A home battery can then charge at a low price and discharge at a high one, relieving the grid."]
    },
    {
      kop: ["Als het misgaat", "When it goes wrong"],
      tekst: ["Valt er ergens een grote centrale of kabel uit, dan zakt de frequentie in één klap. Binnen seconden springen reserves bij. Lukt dat niet, dan kan een groot gebied zonder stroom komen te zitten. Gelukkig gebeurt dat bijna nooit. Het net is zo gemaakt dat er altijd één groot onderdeel mag wegvallen zonder dat jij het merkt. Pas als er meer tegelijk misgaat, wordt het spannend.", "If a big power station or cable fails somewhere, the frequency drops in one go. Within seconds reserves jump in. If that fails, a large area can end up without electricity. Fortunately that hardly ever happens. The grid is built so that one big part can always drop out without you noticing. Only when more goes wrong at once does it get tense."],
      bouwer: ["Omdat heel continentaal Europa één net is, helpen alle landen mee als er ergens iets uitvalt. Maar een storing kan zich daardoor ook verspreiden, als beveiligingen na elkaar uitschakelen.", "Because all of continental Europe is one grid, all countries help when something fails somewhere. But a fault can also spread that way, when protections switch off one after another."],
      maker: ["Na een grote stroomuitval moet het net stap voor stap opnieuw worden opgestart, beginnend bij centrales die zonder net kunnen starten. Dat kan uren duren.", "After a big blackout the grid has to be restarted step by step, beginning with power stations that can start without the grid. That can take hours."]
    },
    {
      kop: ["Geld toe krijgen voor stroom", "Getting paid to take power"],
      tekst: ["Op een zonnige, winderige zondag maken alle zonnepanelen en windmolens samen soms meer stroom dan iedereen gebruikt. Dan kan de prijs op de markt onder nul zakken. Wie dan stroom afneemt, krijgt er geld bij. Dat klinkt raar, maar voor sommige centrales is stilzetten duurder dan doordraaien, en het net moet in balans blijven. Daarom loont het juist dan om veel stroom te gebruiken of op te slaan.", "On a sunny, windy Sunday all solar panels and wind turbines together sometimes make more power than everyone uses. Then the price on the market can drop below zero. Whoever takes power then gets money for it. That sounds strange, but for some power stations stopping is more expensive than running on, and the grid has to stay in balance. That is exactly when it pays to use or store a lot of power."],
      bouwer: ["Steeds meer zonneparken zetten zichzelf bij een negatieve prijs uit. Ook thuisbatterijen en elektrische auto’s kunnen dan laden. Zo verdwijnen de extreme prijzen langzaam doordat mensen erop reageren.", "More and more solar parks switch themselves off at a negative price. Home batteries and electric cars can also charge then. That way the extreme prices slowly disappear because people respond to them."],
      maker: ["Negatieve prijzen ontstaan door inflexibele opwekking (kerncentrales, warmtekrachtkoppeling) en subsidies per opgewekte kilowattuur, waardoor sommige producenten ook bij een negatieve prijs blijven leveren. In 2024 en 2025 telde Nederland honderden uren met een negatieve day-aheadprijs. Batterijen verdienen aan het prijsverschil tussen die uren en de avondpiek.", "Negative prices arise from inflexible generation (nuclear plants, combined heat and power) and subsidies per generated kilowatt-hour, which make some producers keep delivering even at a negative price. In 2024 and 2025 the Netherlands had hundreds of hours with a negative day-ahead price. Batteries earn on the price difference between those hours and the evening peak."]
    },
    {
      kop: ["Een markt die vooruit kijkt", "A market that looks ahead"],
      tekst: ["Stroom wordt grotendeels een dag van tevoren verhandeld. Leveranciers schatten hoeveel hun klanten morgen per kwartier gebruiken, en zonne- en windparken schatten hoeveel ze maken, met een weersverwachting. Daarna wordt de prijs voor elk kwartier van morgen vastgesteld. Klopt de schatting toch niet, dan kun je tot vlak van tevoren nog bijkopen of verkopen.", "Most electricity is traded a day in advance. Suppliers estimate how much their customers will use per quarter hour tomorrow, and solar and wind farms estimate how much they will make, using a weather forecast. Then the price for every quarter hour of tomorrow is set. If the estimate turns out wrong, you can still buy or sell until shortly beforehand."],
      bouwer: ["De markt voor morgen heet de day-aheadmarkt, die voor vandaag de intradaymarkt. Wat dan nog misgaat, vangt de landelijke netbeheerder op met reserves, en wie het verschil veroorzaakte, betaalt de rekening.", "The market for tomorrow is called the day-ahead market, the one for today the intraday market. Whatever still goes wrong is absorbed by the national grid operator with reserves, and whoever caused the difference pays the bill."],
      maker: ["De Europese day-aheadmarkt sluit om 12 uur de dag vooraf; een algoritme (Euphemia) koppelt de biedingen van alle landen en houdt rekening met de capaciteit van grensverbindingen. Sinds oktober 2025 is de eenheid een kwartier. Onbalans wordt afgerekend tegen de onbalansprijs, die bij grote tekorten sterk kan pieken.", "The European day-ahead market closes at 12 noon the day before; an algorithm (Euphemia) couples the bids of all countries and takes the capacity of cross-border links into account. Since October 2025 the unit is a quarter hour. Imbalance is settled at the imbalance price, which can spike sharply with large shortages."]
    },
    {
      kop: ["Klokken die zes minuten achterliepen", "Clocks that ran six minutes slow"],
      tekst: ["Begin 2018 liepen in heel Europa wekkers en ovenklokken achter, tot wel zes minuten. Zulke klokken tellen hoe vaak de stroom heen en weer gaat: vijftig keer is één seconde. Door een ruzie tussen Kosovo en Servië werd er daar wekenlang net te weinig stroom gemaakt. Het hele net trilde daardoor een heel klein beetje te langzaam, en elke klok die meetelde liep mee.", "In early 2018 alarm clocks and oven clocks all over Europe ran slow, by as much as six minutes. Such clocks count how often the current goes back and forth: fifty times is one second. Because of a dispute between Kosovo and Serbia, slightly too little electricity was made there for weeks. The whole grid therefore vibrated a tiny bit too slowly, and every clock that was counting went along with it."],
      bouwer: ["Gemiddeld stond de frequentie op 49,996 hertz in plaats van 50. Zo’n klok loopt dan ongeveer 7 seconden per dag achter. Dat merk je niet, maar na vijftig dagen is het bijna zes minuten.", "On average the frequency was 49.996 hertz instead of 50. Such a clock then runs about 7 seconds slow per day. You do not notice that, but after fifty days it is almost six minutes."],
      maker: ["Er ontbrak in totaal 113 gigawattuur. Netbeheerders houden bij hoeveel zo’n klok afwijkt van de echte tijd. Loopt hij te ver achter, dan laten ze het net een tijd iets boven 50 hertz draaien, zoals op 50,01 hertz, tot de achterstand is ingehaald. Klokken met een eigen kristal of een tijdsignaal hadden nergens last van.", "In total 113 gigawatt-hours were missing. Grid operators keep track of how far the grid clock deviates from real time. If it falls too far behind, they let the grid run slightly above 50 hertz for a while, such as at 50.01 hertz, until it has caught up. Clocks with their own crystal or a time signal were not affected."]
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
