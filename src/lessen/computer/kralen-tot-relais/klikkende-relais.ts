import { les } from '../../les';

export default les({
  slug: "geschiedenis-klikkende-relais",
  titel: ["Klikkende relais en de eerste computers", "Clicking relays and the first computers"],
  doel: ["Ontdek hoe de eerste computers met relais en buizen werkten, en welk idee van Alan Turing zei wat een computer allemaal kan.", "Discover how the first computers worked with relays and tubes, and which idea of Alan Turing said what a computer can do."],
  leer: ["Een computer hoeft weinig te kunnen: lezen, schrijven, een stap opschuiven en een regel kiezen is genoeg. Relais deden dat langzaam, buizen sneller, en jouw stroomdeurtjes nog veel sneller.", "A computer does not need to do much: reading, writing, moving one step and choosing a rule is enough. Relays did that slowly, tubes faster, and your valves much faster still."],
  kaarten: [
    {
      kop: ["Een machine op papier", "A machine on paper"],
      tekst: ["In 1936 bedacht de Engelse wiskundige Alan Turing een machine die alleen in gedachten bestond. Ze heeft een lange strook met vakjes en een kop die één vakje tegelijk leest. Volgens een tabel met regels schrijft de kop iets in het vakje, schuift één vakje op en kiest de volgende regel. Hij wilde niet iets bouwen, maar een vraag beantwoorden: wat betekent het eigenlijk om iets stap voor stap uit te rekenen?", "In 1936 the English mathematician Alan Turing came up with a machine that existed only in thought. It has a long strip of squares and a head that reads one square at a time. Following a table of rules, the head writes something in the square, moves one square and chooses the next rule. The aim was not to build something, but to answer a question: what does it really mean to work something out step by step?"],
      bouwer: ["Dit heet een Turingmachine. De tabel zegt per toestand en per gelezen teken: wat schrijf je, welke kant schuif je op en wat is de volgende toestand. Meer is er niet.", "This is called a Turing machine. The table says for every state and every symbol read: what do you write, which way do you move and what is the next state. There is nothing more."],
      maker: ["Formeel: een eindige verzameling toestanden, een alfabet en een overgangsfunctie δ(toestand, teken) = (nieuw teken, richting, nieuwe toestand). Turing gebruikte het model om te bewijzen dat sommige vragen door geen enkele machine te beantwoorden zijn.", "Formally: a finite set of states, an alphabet and a transition function δ(state, symbol) = (new symbol, direction, new state). Turing used the model to prove that some questions cannot be answered by any machine."]
    },
    {
      kop: ["Eén machine voor elk werk", "One machine for every job"],
      tekst: ["Turing liet zien dat zo’n eenvoudige machine alles kan uitrekenen wat uit te rekenen valt, als ze genoeg strook en tijd heeft. En nog sterker: één machine kan de regels van een andere machine van de strook lezen en die nadoen. Het programma is dan ook maar gegevens. Dat is het idee achter elke computer. Zo kan jouw telefoon ook een rekenmachine, een piano of een kaart zijn.", "Turing showed that such a simple machine can work out anything that can be worked out, given enough strip and time. And stronger still: one machine can read the rules of another machine from the strip and imitate it. The program is then just data too. That is the idea behind every computer. That is how your phone can also be a calculator, a piano or a map."],
      heel: ['bouwer'], bouwer: ["Die ene machine heet de universele Turingmachine. Een computer die met genoeg geheugen alles kan wat zo’n machine kan, heet Turingvolledig. Jouw 8-bit computer is dat ook, alleen met heel weinig geheugen.", "That one machine is called the universal Turing machine. A computer that, with enough memory, can do everything such a machine can is called Turing complete. Your 8-bit computer is too, only with very little memory."],
      maker: ["De universele machine leest een codering van een machine M en een invoer w, en gedraagt zich als M op w. Het idee dat programma en gegevens in hetzelfde geheugen staan, kwam zo uit de wiskunde voordat er hardware voor bestond.", "The universal machine reads an encoding of a machine M and an input w, and behaves like M on w. The idea that program and data live in the same memory thus came from mathematics before any hardware existed for it."]
    },
    {
      kop: ["Een rekenmachine van relais", "A calculating machine of relays"],
      tekst: ["In 1941 maakte de Duitse ingenieur Konrad Zuse in Berlijn de Z3. Hij rekende met binaire getallen en had ongeveer 2600 relais. Zijn programma las hij van een strook oude filmrol met gaatjes erin. Hij klikte en ratelde, en deed een optelling in iets minder dan een seconde. Zuse was eigenlijk bouwkundige en had genoeg van eindeloze sommen met de hand. De Z3 ging in de oorlog verloren bij een bombardement; later is hij nagebouwd voor een museum.", "In 1941 the German engineer Konrad Zuse built the Z3 in Berlin. It calculated with binary numbers and had about 2,600 relays. It read its program from a strip of old film with holes punched in it. It clicked and rattled, and did an addition in a little under a second. Zuse was really a structural engineer who was tired of endless sums by hand. The Z3 was lost in a wartime bombing; later it was rebuilt for a museum."],
      bouwer: ["De Z3 had een geheugen van 64 getallen en rekende met drijvende komma: een getal met een komma die kan verschuiven, zodat zeer grote en zeer kleine getallen passen. Hij werd in 1943 bij een bombardement verwoest.", "The Z3 had a memory of 64 numbers and calculated with floating point: a number with a point that can move, so very large and very small numbers fit. It was destroyed in a bombing raid in 1943."],
      maker: ["De Z3 werkte met getallen van 22 bits, waarvan zeven bits zeggen waar de komma staat, en met een klok van ongeveer 5 tot 10 hertz. Sprongen kende hij niet; lussen maakte je door de filmstrook tot een ring te plakken.", "The Z3 worked with 22-bit numbers, seven bits of which say where the point is, and with a clock of about 5 to 10 hertz. It had no jumps; you made loops by gluing the film strip into a ring."]
    },
    {
      kop: ["Codes kraken met buizen", "Breaking codes with tubes"],
      tekst: ["In de Tweede Wereldoorlog werkten in Bletchley Park in Engeland duizenden mensen aan het kraken van geheime Duitse berichten. Turing hielp er een machine van draaiende rollen ontwerpen. Voor een nog lastigere code bouwde Tommy Flowers in 1944 de Colossus, met ruim 1500 radiobuizen. Die schakelden veel sneller dan relais. Colossus bleef tot in de jaren zeventig geheim.", "In the Second World War thousands of people at Bletchley Park in England worked on breaking secret German messages. Turing helped design a machine of rotating drums there. For an even harder code Tommy Flowers built the Colossus in 1944, with over 1,500 radio tubes. Those switched much faster than relays. Colossus stayed secret until the 1970s."],
      bouwer: ["Een radiobuis (elektronenbuis) schakelt zonder bewegende delen: een gloeiende draad stuurt elektronen naar een plaatje, en een rooster ertussen laat ze door of houdt ze tegen. Dat gaat duizenden keren sneller dan een relais, maar de gloeidraad brandt soms door.", "A radio tube (vacuum tube) switches without moving parts: a glowing wire sends electrons to a plate, and a grid in between lets them through or stops them. That is thousands of times faster than a relay, but the glowing wire sometimes burns out."],
      maker: ["Colossus las een ponsband met 5000 tekens per seconde en vergeleek die met patronen uit zijn eigen buizen. Hij was programmeerbaar met schakelaars en stekkers, maar niet algemeen bruikbaar en had geen programma in het geheugen. De Bombe van Turing was elektromechanisch.", "Colossus read a paper tape at 5,000 characters per second and compared it with patterns from its own tubes. It was programmable with switches and plugs, but not general-purpose and had no stored program. Turing’s Bombe was electromechanical."]
    },
    {
      kop: ["Waarom de kop zo weinig hoeft te kunnen", "Why the head needs to do so little"],
      tekst: ["Een Turingmachine telt één bij een getal op met twee regels. Staat er een 1, schrijf een 0 en schuif naar links. Staat er een 0, schrijf een 1 en stop. Meer is het niet. Zo doet ook jouw opteller het: alleen het doorschuiven van de 1 loopt van plek naar plek. Probeer het op papier met 1011: je begint rechts en komt uit op 1100. Zo’n klein rijtje regels is dus al een echt programma, en uit genoeg van zulke rijtjes kun je alles opbouwen.", "A Turing machine adds one to a number with two rules. If there is a 1, write a 0 and move left. If there is a 0, write a 1 and stop. That is all. Your adder does it the same way: only the carrying of the 1 runs from place to place. Try it on paper with 1011: you start on the right and end up with 1100. So such a short list of rules is already a real program, and from enough of such lists you can build everything."],
      bouwer: ["De kop begint rechts, bij het laagste bit. Bij 0111 maakt hij drie keer van een 1 een 0 en schuift door, en schrijft dan een 1: 1000. Dat is zeven plus één is acht, met drie overdrachten achter elkaar.", "The head starts on the right, at the lowest bit. With 0111 it turns a 1 into a 0 three times and moves on, then writes a 1: 1000. That is seven plus one is eight, with three carries in a row."],
      maker: ["Dezelfde machine in een chip is een ketting van halve optellers: elk bit wordt A ANDERS overdracht, de nieuwe overdracht A EN overdracht. Het aantal stappen van de Turingmachine is de lengte van de overdrachtsketen, net als de vertraging van een ripple-carry-opteller.", "The same machine in a chip is a chain of half adders: each bit becomes A XOR carry, the new carry A AND carry. The number of Turing machine steps is the length of the carry chain, just like the delay of a ripple-carry adder."]
    },
    {
      kop: ["Van klikken naar stil schakelen", "From clicking to silent switching"],
      tekst: ["Een relais schakelt een paar honderd keer per seconde en slijt. Een buis schakelt duizenden keren sneller, maar wordt heet en gaat kapot. Jouw stroomdeurtje (transistor) heeft geen bewegende delen en geen gloeidraad. Het doet hetzelfde als de relais van Zuse, maar stil, koel en miljoenen keren per seconde. In een meterkast klikt er trouwens nog altijd wel eens een.", "A relay switches a few hundred times per second and wears out. A tube switches thousands of times faster, but gets hot and breaks. Your valve (transistor) has no moving parts and no glowing wire. It does the same as Zuse’s relays, but silently, coolly and millions of times per second. In a fuse box, by the way, one still clicks now and then."],
      bouwer: ["De volgorde van schakelaars in de geschiedenis is relais, buis, losse transistor, chip. Het idee bleef steeds hetzelfde: stroom bedient stroom. Alleen de snelheid, de grootte en het stroomverbruik veranderden.", "The order of switches in history is relay, tube, separate transistor, chip. The idea always stayed the same: current controls current. Only the speed, the size and the power use changed."],
      maker: ["Schakeltijden ruwweg: relais enkele milliseconden, buis een microseconde, losse transistor tientallen nanoseconden, transistor in een moderne chip enkele picoseconden. Daardoor gingen klokfrequenties van hertz naar gigahertz.", "Switching times roughly: relay a few milliseconds, tube a microsecond, separate transistor tens of nanoseconds, transistor in a modern chip a few picoseconds. That is why clock frequencies went from hertz to gigahertz."]
    },
    {
      kop: ["De eerste bug", "The first bug"],
      tekst: ["In september 1947 werkte een team aan de Mark II, een grote relaiscomputer aan de universiteit Harvard in Amerika. De machine deed iets raars. Ze zochten en vonden een mot, vastgeklemd tussen de contacten van een relais. Ze plakten het beestje in hun logboek, met de grap: het eerste echte geval van een bug. Een fout in een programma heet nog steeds een bug, Engels voor beestje.", "In September 1947 a team was working on the Mark II, a big relay computer at Harvard University in America. The machine did something odd. They searched and found a moth, stuck between the contacts of a relay. They taped the creature into their logbook, with the joke: the first actual case of a bug. A mistake in a program is still called a bug."],
      bouwer: ["Het woord bug voor een storing in een machine bestond al, onder meer bij Edison. Maar de mot uit de Mark II maakte het beroemd. Grace Hopper, die in het team zat, vertelde het verhaal later vaak. Het logboek met de mot ligt nu in een museum in Washington. Een fout opsporen heet sindsdien debuggen: de beestjes eruit halen.", "The word bug for a fault in a machine already existed, for example with Edison. But the moth from the Mark II made it famous. Grace Hopper, who was on the team, often told the story later. The logbook with the moth is now in a museum in Washington. Tracking down a mistake has since been called debugging: getting the bugs out."],
      maker: ["Op 9 september 1947 noteerden de operators van de Harvard Mark II om 15:45 een mot in relais 70 van paneel F, met de tekst ‘First actual case of bug being found’. De term werd al in de negentiende eeuw door Edison gebruikt voor technische storingen. Het logboek is in het Smithsonian National Museum of American History. Hopper ontwikkelde later de eerste compiler (A-0, 1952).", "On 9 September 1947 at 15:45 the operators of the Harvard Mark II logged a moth in relay 70 of panel F, with the text ‘First actual case of bug being found’. The term was already used in the nineteenth century by Edison for technical faults. The logbook is in the Smithsonian National Museum of American History. Hopper later developed the first compiler (A-0, 1952)."]
    }
  ],
  proef: {
    w: "turing",
    kop: ["Laat een Turingmachine tellen", "Let a Turing machine count"],
    tekst: ["Op de strook staat 0111, dat is zeven. De kop staat rechts. Tik op Doe een stap en kijk wat de kop leest, schrijft en doet. Tik op een vakje om een ander getal te maken.", "The strip holds 0111, which is seven. The head is on the right. Tap Do a step and watch what the head reads, writes and does. Tap a square to make a different number."],
    opdracht: ["Laat de machine een getal met minstens twee doorschuivingen tellen tot hij stopt.", "Let the machine count a number with at least two carries until it stops."]
  },
  vragen: [
    {
      q: ["Waarmee rekenden mensen voordat er chips waren?", "What did people calculate with before there were chips?"],
      opts: [
        ["Kralen op een telraam", "Beads on an abacus"],
        ["Tandwielen in een rekenmachine", "Gears in a calculating machine"],
        ["Relais die klikkend aan en uit gaan", "Relays that click on and off"],
        ["Flashgeheugen in een usb-stick", "Flash memory in a USB stick"],
        ["Een processor op één chip", "A processor on one chip"]
      ],
      a: [0, 1, 2],
      why: ["Kralen, tandwielen en relais kwamen allemaal vóór de chip. Flash en de processor op één chip kwamen pas veel later.", "Beads, gears and relays all came before the chip. Flash and the processor on one chip came much later."],
      kind: "multiple"
    },
    {
      q: ["Wat doet een relais?", "What does a relay do?"],
      opts: [
        ["Een stroompje maakt een magneet die een schakelaar omzet", "A small current makes a magnet that flips a switch"],
        ["Het maakt zelf stroom, zodat de lampjes kunnen branden", "It makes current itself, so the lights can be on"],
        ["Het onthoudt een getal, ook als de stroom eraf is", "It remembers a number, even when the power is off"],
        ["Het geeft licht als een lampje, zodat je ziet of het aan staat", "It gives light like a lamp, so you can see whether it is on"]
      ],
      a: 0,
      why: ["Stroom door de spoel trekt het contact dicht. Zo bedient de ene kring de andere, net als een stroomdeurtje.", "Current through the coil pulls the contact closed. That way one circuit controls the other, just like a valve."]
    },
    {
      q: ["Wat kan de kop van een Turingmachine?", "What can the head of a Turing machine do?"],
      opts: [
        ["Eén vakje lezen, er iets in schrijven en een vakje opschuiven", "Read one square, write something in it and move one square"],
        ["Alle vakjes tegelijk lezen en dan het antwoord opschrijven", "Read all squares at once and then write down the answer"],
        ["Zelf nieuwe regels bedenken als het niet verder weet", "Come up with new rules by itself when it gets stuck"],
        ["Alleen optellen en aftrekken, net als een rekenmachine", "Only add and subtract, just like a calculator"]
      ],
      a: 0,
      why: ["Meer hoeft niet. Met genoeg strook en tijd rekent zo’n machine alles uit wat uit te rekenen valt.", "Nothing more is needed. Given enough strip and time such a machine works out anything that can be worked out."]
    },
    {
      q: ["Waarom is de universele machine van Turing zo’n belangrijk idee?", "Why is Turing’s universal machine such an important idea?"],
      opts: [
        ["Eén machine kan elk programma uitvoeren dat als gegevens op de strook staat", "One machine can run any program that is stored as data on the strip"],
        ["Hij was de eerste machine met een scherm waarop je het programma kon zien", "It was the first machine with a screen on which you could see the program"],
        ["Hij werkte zonder stroom, dus hij kon overal en altijd gebruikt worden", "It worked without current, so it could be used anywhere at any time"],
        ["Hij kon codes kraken zonder dat iemand hem regels gaf", "It could break codes without anyone giving it rules"]
      ],
      a: 0,
      why: ["Een programma is ook maar gegevens. Daarom kun je op één computer steeds andere programma’s zetten.", "A program is just data too. That is why you can keep putting different programs on one computer."]
    },
    {
      q: ["Waarom vervingen buizen en later stroomdeurtjes de relais?", "Why did tubes and later valves replace relays?"],
      opts: [
        ["Ze hebben geen bewegende delen en schakelen duizenden keren sneller", "They have no moving parts and switch thousands of times faster"],
        ["Ze klikken harder, zodat je beter hoort dat ze goed werken", "They click louder, so you can hear better that they work properly"],
        ["Ze kunnen meer standen dan aan en uit, dus ze rekenen met tien cijfers", "They can do more positions than on and off, so they calculate with ten digits"],
        ["Ze gebruiken helemaal geen stroom, dus ze worden nooit warm", "They use no current at all, so they never get warm"]
      ],
      a: 0,
      why: ["Een relais moet een contact bewegen. Een buis en een stroomdeurtje sturen alleen elektronen, en dat gaat veel sneller.", "A relay has to move a contact. A tube and a valve only steer electrons, and that is much faster."]
    }
  ],
  kern: [
    ["Een Turingmachine leest, schrijft en schuift een vakje, en kan daarmee alles uitrekenen.", "A Turing machine reads, writes and moves one square, and with that it can work out anything."],
    ["Eén machine kan elk programma uitvoeren, omdat een programma ook gegevens is.", "One machine can run any program, because a program is data too."],
    ["Een relais, een buis en een stroomdeurtje doen hetzelfde: stroom stuurt stroom, elke keer sneller.", "A relay, a tube and a valve all do the same thing: current controls current, faster each time."]
  ],
  gebouwd: {
    slug: "de-onzichtbare-vinger",
    wat: ["De onzichtbare vinger was een stroomdeurtje: een stroompje bedient een schakelaar. Een relais doet hetzelfde met een magneet, maar klikt en is duizenden keren langzamer.", "The invisible finger was a valve: a small current works a switch. A relay does the same with a magnet, but it clicks and is thousands of times slower."]
  }
});
