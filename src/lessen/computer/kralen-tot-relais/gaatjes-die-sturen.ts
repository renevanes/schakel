import { les } from '../../les.ts';

export default les({
  slug: "geschiedenis-gaatjes-die-sturen",
  titel: ["Gaatjes die een machine sturen", "Holes that steer a machine"],
  doel: ["Ontdek hoe een kaart met gaatjes een weefgetouw stuurde, en hoe dat idee een rekenmachine met een programma opleverde.", "Discover how a card with holes steered a loom, and how that idea led to a calculating machine with a program."],
  leer: ["Een gaatje of geen gaatje is een 1 of een 0. Met een rij kaarten vertel je een machine wat hij moet doen, zonder hem om te bouwen. Zo ontstond het idee van een programma.", "A hole or no hole is a 1 or a 0. With a row of cards you tell a machine what to do, without rebuilding it. That is how the idea of a program came about."],
  kaarten: [
    {
      kop: ["Een weefgetouw dat patronen leest", "A loom that reads patterns"],
      tekst: ["Een stof met een patroon weven was eindeloos werk: bij elke rij moest iemand de goede draden optillen. In 1804 maakte de Franse wever Joseph-Marie Jacquard een getouw dat dat zelf deed. Per rij las het een kaart met gaatjes. Waar een gaatje zat, ging een draad omhoog. Een ingewikkeld patroon kon wel duizenden kaarten nodig hebben, aan elkaar geregen als een lange ketting.", "Weaving cloth with a pattern was endless work: for every row someone had to lift the right threads. In 1804 the French weaver Joseph-Marie Jacquard made a loom that did that by itself. For every row it read a card with holes. Where there was a hole, a thread went up. A complicated pattern could need thousands of cards, strung together like a long chain."],
      bouwer: ["Elke kaart is één rij van het patroon. Een naald die door een gaatje kan, tilt zijn draad op; een naald die tegen karton stuit, blijft liggen. Een gaatje is dus een 1 en geen gaatje een 0.", "Every card is one row of the pattern. A needle that can pass through a hole lifts its thread; a needle that hits cardboard stays down. So a hole is a 1 and no hole is a 0."],
      maker: ["Een Jacquardkaart is een woord van bits met een bit per haak in het getouw; de ketting van kaarten is een programma zonder sprongen, dat van begin tot eind wordt afgelopen. Voor een portret van zijde gebruikte men tienduizenden kaarten.", "A Jacquard card is a word of bits with one bit per hook in the loom; the chain of cards is a program without jumps, run from start to finish. A silk portrait took tens of thousands of cards."]
    },
    {
      kop: ["Een andere stof zonder om te bouwen", "Another cloth without rebuilding"],
      tekst: ["Het slimme was dat het getouw zelf hetzelfde bleef. Wilde je een ander patroon, dan legde je er een andere stapel kaarten in. De machine en wat ze moest doen waren voor het eerst los van elkaar. Dat is precies wat een programma is. Niet iedereen was er blij mee. Wevers in Lyon waren bang voor hun werk en sloegen getouwen kapot. Ook die vraag, wat een machine overneemt en wat er voor mensen overblijft, is sindsdien nooit meer weggegaan.", "The clever part was that the loom itself stayed the same. If you wanted another pattern, you put in another stack of cards. For the first time the machine and what it had to do were separate. That is exactly what a program is. Not everyone was happy with it. Weavers in Lyon feared for their work and smashed looms. That question too, what a machine takes over and what is left for people, has never gone away since."],
      bouwer: ["Bij een speeldoos zit de melodie vast in de rol. Bij Jacquard zit het patroon in een los programma op kaarten. Hardware en software waren gescheiden: dezelfde machine, steeds ander werk.", "In a music box the tune is fixed in the drum. With Jacquard the pattern lives in a separate program on cards. Hardware and software were separated: the same machine, different work every time."],
      maker: ["Het scheiden van mechaniek en besturing maakte de machine algemeen bruikbaar. Het opslagmedium (karton) was goedkoop te kopiëren en te bewaren, wat ook nu nog de kracht van software is.", "Separating mechanism and control made the machine general-purpose. The storage medium (cardboard) was cheap to copy and keep, which is still the strength of software today."]
    },
    {
      kop: ["Een rekenmachine met een plan", "A calculating machine with a plan"],
      tekst: ["Rond 1820 waren rekentabellen vol fouten, en schepen voeren daarmee. De Engelse Charles Babbage ontwierp een machine die tabellen foutloos uitrekende en zelf afdrukte. Ze werd in zijn tijd nooit af. In 1991 bouwde een museum in Londen er een na volgens zijn tekeningen, en die werkte. Aan het ontwerp lag het dus niet: het was gewoon duur en lastig om duizenden precieze onderdelen te maken.", "Around 1820 tables of numbers were full of mistakes, and ships navigated with them. The Englishman Charles Babbage designed a machine that worked out tables without mistakes and printed them itself. It was never finished in his time. In 1991 a museum in London built one from his drawings, and it worked. So the design was not the problem: it was simply expensive and hard to make thousands of precise parts."],
      bouwer: ["Die eerste machine heette de verschilmachine (Difference Engine). Ze rekende een tabel uit met alleen optellen, door steeds de verschillen tussen opeenvolgende getallen op te tellen. Geen keersommen nodig.", "That first machine was called the Difference Engine. It worked out a table with only adding, by repeatedly adding the differences between successive numbers. No times sums needed."],
      maker: ["De methode van eindige verschillen maakt een veelterm met alleen optellingen: bij een kwadraat is het tweede verschil constant (1, 4, 9, 16 heeft verschillen 3, 5, 7 en daarvan 2, 2). Het Science Museum bouwde Difference Engine No. 2 met ongeveer 8000 onderdelen.", "The method of finite differences builds a polynomial with additions only: for a square the second difference is constant (1, 4, 9, 16 has differences 3, 5, 7 and then 2, 2). The Science Museum built Difference Engine No. 2 with about 8,000 parts."]
    },
    {
      kop: ["Een molen en een magazijn", "A mill and a store"],
      tekst: ["Daarna bedacht Babbage een nog grotere machine, de Analytical Engine. Ze had een deel om te rekenen, dat hij de molen noemde, en een deel om getallen te bewaren, het magazijn. Wat ze moest doen kwam van kaarten met gaatjes, zoals bij Jacquard. Zo is elke computer nog steeds opgebouwd: hij rekent, onthoudt en volgt een programma. Ada Lovelace schreef er een stappenplan voor, lang voor er een computer was.", "Then Babbage came up with an even bigger machine, the Analytical Engine. It had a part to calculate, which he called the mill, and a part to keep numbers, the store. What it had to do came from cards with holes, like Jacquard’s. Every computer is still built that way: it calculates, remembers and follows a program. Ada Lovelace wrote a plan of steps for it, long before there was a computer."],
      bouwer: ["De molen is wat we nu de rekeneenheid (ALU) noemen en het magazijn het geheugen. De machine kon ook kiezen: afhankelijk van een uitkomst sprong ze naar andere kaarten. Ze is nooit gebouwd; het ontwerp bestaat uit duizenden tekeningen.", "The mill is what we now call the arithmetic unit (ALU) and the store is the memory. The machine could also choose: depending on a result it jumped to other cards. It was never built; the design consists of thousands of drawings."],
      maker: ["Het ontwerp had alles van een moderne processor behalve elektronica: een geheugen van duizend getallen van vijftig cijfers, een rekeneenheid, voorwaardelijke sprongen en lussen. Daarmee was de Analytical Engine op papier al Turingvolledig.", "The design had everything of a modern processor except electronics: a memory of a thousand fifty-digit numbers, an arithmetic unit, conditional jumps and loops. On paper the Analytical Engine was already Turing complete."]
    },
    {
      kop: ["Ada Lovelace zag verder", "Ada Lovelace saw further"],
      tekst: ["In 1843 schreef Ada Lovelace lange aantekeningen over de Analytical Engine. Ze legde er stap voor stap in uit hoe de machine een lastige rij getallen kon uitrekenen. Dat wordt vaak het eerste computerprogramma genoemd. Ze zag ook dat de machine niet alleen getallen aankon: als je muziek of letters in getallen omzet, kan ze daar ook mee werken.", "In 1843 Ada Lovelace wrote long notes on the Analytical Engine. In them she explained step by step how the machine could work out a difficult series of numbers. That is often called the first computer program. She also saw that the machine could handle more than numbers: if you turn music or letters into numbers, it can work with those too."],
      bouwer: ["Haar programma rekende de getallen van Bernoulli uit, met een lus die dezelfde kaarten steeds opnieuw gebruikt. Haar grootste idee: getallen kunnen voor iets anders staan, zoals noten of letters. Zo staan bij jou letters als getallen in het geheugen.", "Her program worked out the Bernoulli numbers, with a loop that reuses the same cards again and again. Her biggest idea: numbers can stand for something else, like notes or letters. That is also how letters are stored as numbers in your computer’s memory."],
      maker: ["Haar Note G is een tabel met bewerkingen, de variabelen die ze gebruiken en wat ze opleveren, met herhaling van een groep bewerkingen. Ze schreef ook dat de machine niets kan bedenken wat je haar niet opdraagt, een gedachte waar Turing honderd jaar later op terugkwam.", "Her Note G is a table of operations, the variables they use and what they produce, with a group of operations repeated. She also wrote that the machine cannot originate anything you do not order it to do, a thought Turing returned to a hundred years later."]
    },
    {
      kop: ["Tellen met gaatjes en stroom", "Counting with holes and current"],
      tekst: ["In Amerika duurde het tellen van alle inwoners in 1880 jaren. Voor de telling van 1890 bedacht Herman Hollerith een kaart per persoon, met gaatjes voor bijvoorbeeld leeftijd en woonplaats. Een machine drukte pinnetjes op de kaart. Viel een pin door een gaatje, dan sloot hij een stroomkring en sprong een teller één verder. Zijn bedrijf werd later een deel van IBM.", "In America counting all the inhabitants in 1880 took years. For the 1890 census Herman Hollerith came up with a card per person, with holes for things like age and place of residence. A machine pressed little pins onto the card. If a pin fell through a hole, it closed a circuit and a counter moved on by one. His company later became part of IBM."],
      bouwer: ["Hier werd het gaatje voor het eerst elektrisch gelezen: een gaatje sluit de kring en dat is een 1. De ponskaart bleef tot in de jaren zeventig de manier om gegevens en programma’s in een computer te stoppen.", "Here the hole was read electrically for the first time: a hole closes the circuit and that is a 1. The punched card remained the way to put data and programs into a computer until the 1970s."],
      maker: ["De tabulator van Hollerith had elektromechanische tellers en een sorteerkast die per gaatje een klepje opende. De latere IBM-kaart had 80 kolommen met 12 rijen; daarom waren regels op oude beeldschermen 80 tekens breed.", "Hollerith’s tabulator had electromechanical counters and a sorting box that opened a lid per hole. The later IBM card had 80 columns of 12 rows; that is why lines on old screens were 80 characters wide."]
    },
    {
      kop: ["Een programma in een doos kaarten", "A program in a box of cards"],
      tekst: ["Tot in de jaren zeventig schreven programmeurs hun programma op kaarten met gaatjes. Elke kaart was één regel, met plek voor 80 tekens. Een groot programma was een doos met duizenden kaarten. Liet je die doos vallen, dan moest je ze allemaal weer in de goede volgorde leggen. Slimme programmeurs trokken daarom een schuine streep over de zijkant van de stapel.", "Until the 1970s programmers wrote their programs on cards with holes. Each card was one line, with room for 80 characters. A big program was a box with thousands of cards. If you dropped that box, you had to put them all back in the right order. Clever programmers therefore drew a diagonal line across the side of the stack."],
      bouwer: ["Elk teken was een combinatie van gaatjes in één kolom. Een ponsmachine maakte de gaatjes, een lezer voelde ze met borsteltjes of licht. Kaarten bleven tot ongeveer 1980 de gewone manier om programma’s en gegevens in te voeren; daarom zijn veel schermen en regels in programma’s nog altijd 80 tekens breed.", "Each character was a combination of holes in one column. A punch machine made the holes, a reader sensed them with brushes or light. Cards remained the usual way to enter programs and data until about 1980; that is why many terminals and lines in programs are still 80 characters wide."],
      maker: ["De IBM 80-kolomskaart (187 × 83 mm) codeerde tekens in Hollerith-code met 12 ponsposities per kolom; later werd daaruit EBCDIC afgeleid. Kolommen 73 tot 80 waren vaak gereserveerd voor volgnummers, zodat een sorteermachine een gevallen stapel kon herstellen. De 80-tekenbreedte leefde voort in terminals als de VT100 en in stijlgidsen voor broncode.", "The IBM 80-column card (187 × 83 mm) encoded characters in Hollerith code with 12 punch positions per column; EBCDIC was later derived from it. Columns 73 to 80 were often reserved for sequence numbers, so a sorting machine could restore a dropped stack. The 80-character width lived on in terminals such as the VT100 and in style guides for source code."]
    }
  ],
  proef: {
    w: "ponskaart",
    kop: ["Pons een kaart voor het weefgetouw", "Punch a card for the loom"],
    tekst: ["Tik op een plek in de kaart om een gaatje te ponsen of weer dicht te maken. Ernaast zie je wat het getouw weeft: waar een gaatje zit, gaat de draad omhoog.", "Tap a spot in the card to punch a hole or close it again. Next to it you see what the loom weaves: where there is a hole, the thread goes up."],
    opdracht: ["Pons de kaarten zo dat het getouw het ruitje weeft.", "Punch the cards so that the loom weaves the diamond."]
  },
  vragen: [
    {
      q: ["Wat deed een gaatje in een kaart van het getouw van Jacquard?", "What did a hole in a card of Jacquard’s loom do?"],
      opts: [
        ["Er ging een draad omhoog, zodat het patroon ontstond", "A thread went up, so the pattern appeared"],
        ["Er viel een kraal door, die in het weefsel werd vastgezet", "A bead fell through and was fixed into the cloth"],
        ["Het getouw stopte, zodat je een andere kaart kon pakken", "The loom stopped, so you could take another card"],
        ["Er kwam een andere kleur garen", "A different colour of yarn came in"]
      ],
      a: 0,
      why: ["Een naald die door het gaatje kon, tilde zijn draad op. Geen gaatje betekende dat de draad bleef liggen: een 1 of een 0.", "A needle that could pass through the hole lifted its thread. No hole meant the thread stayed down: a 1 or a 0."]
    },
    {
      q: ["Welke twee delen van de Analytical Engine heeft elke computer nog?", "Which two parts of the Analytical Engine does every computer still have?"],
      opts: [
        ["Een deel om te rekenen en een geheugen", "A part to calculate and a memory"],
        ["Een weefgetouw en een drukpers", "A loom and a printing press"],
        ["Een scherm en een toetsenbord", "A screen and a keyboard"],
        ["Een batterij en een lampje", "A battery and a light"]
      ],
      a: 0,
      why: ["Babbage noemde ze de molen en het magazijn. Nu heten ze de rekeneenheid en het geheugen.", "Babbage called them the mill and the store. Now they are called the arithmetic unit and the memory."]
    },
    {
      q: ["Wat zag Ada Lovelace dat verder ging dan rekenen?", "What did Ada Lovelace see that went beyond calculating?"],
      opts: [
        ["Dat de machine ook muziek of letters aankan als je die in getallen omzet", "That the machine can also handle music or letters if you turn them into numbers"],
        ["Dat de machine met stoom veel sneller kon rekenen dan een mens", "That the machine could calculate much faster than a person with steam"],
        ["Dat je geen ponskaarten meer nodig had als de machine alles onthield", "That you no longer needed punched cards if the machine remembered everything"],
        ["Dat de machine zelf nieuwe ideeën kon bedenken, net als een mens", "That the machine could come up with new ideas by itself, just like a person"]
      ],
      a: 0,
      why: ["Getallen kunnen voor iets anders staan. Zo bewaart een computer ook letters, kleuren en geluid.", "Numbers can stand for something else. That is how a computer also stores letters, colours and sound."]
    },
    {
      q: ["Hoe las de machine van Hollerith een gaatje?", "How did Hollerith’s machine read a hole?"],
      opts: [
        ["Een pinnetje viel door het gaatje en sloot een stroomkring", "A little pin fell through the hole and closed a circuit"],
        ["Iemand keek naar elk gaatje en schreef het getal op", "Someone looked at every hole and wrote down the number"],
        ["Een lampje scheen door het gaatje op een stuk papier eronder", "A light shone through the hole onto a sheet of paper below"],
        ["De kaart werd gewogen, want elk gaatje maakt hem lichter", "The card was weighed, because every hole makes it lighter"]
      ],
      a: 0,
      why: ["Waar een gaatje zat, maakte het pinnetje contact en liep er stroom. Zo werd een gaatje een elektrische 1.", "Where there was a hole, the pin made contact and current flowed. That made a hole an electrical 1."]
    }
  ],
  kern: [
    ["Bij het getouw van Jacquard was een gaatje een 1 en geen gaatje een 0.", "On Jacquard’s loom a hole was a 1 and no hole a 0."],
    ["Met andere kaarten doet dezelfde machine ander werk: dat is een programma.", "With other cards the same machine does other work: that is a program."],
    ["Babbage ontwierp al een rekendeel en een geheugen, gestuurd door kaarten.", "Babbage already designed a calculating part and a memory, steered by cards."]
  ],
  gebouwd: {
    slug: "jouw-programma",
    wat: ["Bij Jouw programma zette je opdrachten als rijen bits in de geheugenchip. Dat is hetzelfde idee als de rij kaarten van Jacquard: de machine blijft gelijk, het programma verandert.", "In Your program you put instructions as rows of bits in the memory chip. That is the same idea as Jacquard’s row of cards: the machine stays the same, the program changes."]
  }
});
