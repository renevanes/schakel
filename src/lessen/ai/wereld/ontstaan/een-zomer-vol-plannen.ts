import { les } from '../../../les.ts';

export default les({
  slug: "ai-hist-een-zomer-vol-plannen",
  titel: ["Een zomer vol plannen", "A summer full of plans"],
  doel: ["Ontdek hoe AI in 1956 zijn naam kreeg, hoe een programma leerde dammen en waarom het eerste grote succes mooier klonk dan het was.", "Discover how AI got its name in 1956, how a program learned to play draughts and why the first big success sounded better than it was."],
  leer: ["In 1956 kreeg het vak een naam en een groot plan. De eerste programma’s bewezen stellingen en leerden dammen. Dat was echt knap, maar de verwachtingen groeiden sneller dan wat de machines konden.", "In 1956 the field got a name and a big plan. The first programs proved theorems and learned to play draughts. That was truly clever, but expectations grew faster than what the machines could do."],
  kaarten: [
    {
      kop: ["Een brief met een nieuwe naam", "A letter with a new name"],
      tekst: ["In 1955 schreven vier onderzoekers een brief om geld te vragen. John McCarthy, Marvin Minsky, Nathaniel Rochester en Claude Shannon wilden een zomer lang met tien mensen werken aan machines die denken. Voor dat onderwerp was nog geen naam, dus verzon McCarthy er een: kunstmatige intelligentie. Ze schreven dat een goed gekozen groep in één zomer een flinke stap kon zetten. In 1956 kwamen ze bij elkaar op Dartmouth, een Amerikaanse universiteit.", "In 1955 four researchers wrote a letter asking for money. John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon wanted to spend a summer with ten people working on machines that think. There was no name for that subject yet, so McCarthy made one up: artificial intelligence. They wrote that a well-chosen group could take a big step in one summer. In 1956 they came together at Dartmouth, an American university."],
      bouwer: ["De kern van de brief was een gok: elk stukje van leren en denken kun je zo precies beschrijven dat een machine het kan nadoen. Het hele vak rust nog steeds op die gok. Bewezen is hij nooit.", "The core of the letter was a guess: every part of learning and thinking can be described so precisely that a machine can imitate it. The whole field still rests on that guess. It has never been proven."],
      maker: ["Het voorstel noemde zeven onderwerpen, waaronder taal, neurale netwerken, zichzelf verbeteren en toeval bij creativiteit. Die lijst past nog opvallend goed bij het onderzoek van nu. Alleen de tijd was fout geschat: geen zomer, maar zeventig jaar.", "The proposal named seven topics, including language, neural networks, self-improvement and randomness in creativity. That list still fits today’s research remarkably well. Only the time was estimated wrongly: not a summer, but seventy years."]
    },
    {
      kop: ["Een programma dat bewijst", "A program that proves"],
      tekst: ["De meeste gasten hadden ideeën bij zich. Allen Newell en Herbert Simon hadden al een programma: de Logic Theorist. Het zocht zelf naar bewijzen in de wiskunde, zoals jij een weg door een doolhof zoekt. Het probeerde niet alles, maar volgde vuistregels die vaak werken, heuristieken. Van de eerste 52 stellingen uit een beroemd wiskundeboek bewees het er 38. Eén bewijs was zelfs korter dan dat van de schrijvers van het boek.", "Most guests brought ideas. Allen Newell and Herbert Simon already had a program: the Logic Theorist. It searched for proofs in mathematics by itself, the way you look for a way through a maze. It did not try everything, but followed rules of thumb that often work, heuristics. Of the first 52 theorems in a famous maths book it proved 38. One proof was even shorter than that of the authors of the book."],
      bouwer: ["Met zo’n vuistregel bespaar je veel zoekwerk, maar je hebt geen garantie. Een navigatie-app gebruikt ook zoiets: hij kijkt eerst naar wegen die ongeveer de goede kant op gaan.", "Such a rule of thumb saves a lot of searching, but gives no guarantee. A navigation app uses something similar: it first looks at roads that go roughly in the right direction."],
      maker: ["Voor de computer klaar was, speelden Simons familie en studenten het programma na met kaartjes: ieder was één onderdeel. Het korte bewijs stuurden ze naar een tijdschrift, met het programma als medeschrijver. Dat werd geweigerd.", "Before the computer was ready, Simon’s family and students acted out the program with cards: each was one component. They sent the short proof to a journal, with the program as a co-author. It was rejected."]
    },
    {
      kop: ["Dammen tegen jezelf", "Draughts against yourself"],
      tekst: ["Bij IBM werkte Arthur Samuel aan een programma dat kon dammen. Zelf was hij geen sterke speler, en dat was juist het punt: hij wilde dat het programma beter werd dan de maker. Het bekeek partijen van kampioenen en speelde duizenden keren tegen zichzelf. Na elke partij schoof het een beetje aan de getallen waarmee het een stelling beoordeelde. In 1959 schreef Samuel erover en maakte hij een naam bekend: machine learning, een machine die zelf leert.", "At IBM Arthur Samuel worked on a program that could play draughts. He was not a strong player himself, and that was exactly the point: he wanted the program to become better than its maker. It looked at games by champions and played against itself thousands of times. After each game it shifted the numbers it used to judge a position a little. In 1959 Samuel wrote about it and made a name well known: machine learning, a machine that learns by itself."],
      bouwer: ["Het programma telde punten voor dingen als het aantal stenen, het aantal dammen en wie het midden had. Hoeveel elk punt meetelde, stelde het zelf bij. Dat zijn in feite gewichten, net als in een neuraal netwerk.", "The program counted points for things such as the number of pieces, the number of kings and who held the centre. It adjusted by itself how much each point counted. Those are in fact weights, just like in a neural network."],
      maker: ["Samuel vergeleek de beoordeling van een stelling met die van een paar zetten later, en stelde het verschil bij. Datzelfde idee heet nu temporal difference learning, en het werkte in 1992 voor backgammon en later voor go.", "Samuel compared the judgement of a position with that of a few moves later, and corrected the difference. The same idea is now called temporal difference learning, and it worked for backgammon in 1992 and later for go."]
    },
    {
      kop: ["Het succes dat groeide in de krant", "The success that grew in the papers"],
      tekst: ["In 1962 won het programma een partij van Robert Nealey. Kranten noemden hem een meester, en boeken namen dat jarenlang over: de computer had het dammen onder de knie. Pas veel later zochten onderzoekers het na. Nealey was een goede speler, maar geen erkende meester. Een jaar later won hij zelf, met één winst en vijf keer gelijk. En een paar jaar later verloor het programma alle acht partijen tegen twee echte toppers. Eén overwinning zegt dus weinig.", "In 1962 the program won a game against Robert Nealey. Newspapers called him a master, and books copied that for years: the computer had mastered draughts. Only much later did researchers look into it. Nealey was a good player, but not a recognised master. A year later he won himself, with one win and five draws. And a few years later the program lost all eight games against two real top players. So one victory says little."],
      bouwer: ["Dit gebeurt nog steeds. Een bericht zegt dat AI beter is dan een arts of advocaat. Vraag dan: hoeveel gevallen, tegen wie, en wie heeft het gemeten? Vaak wordt het verhaal dan kleiner, maar wel eerlijker.", "This still happens. A report says AI is better than a doctor or lawyer. Then ask: how many cases, against whom, and who measured it? Often the story then gets smaller, but more honest."],
      maker: ["Pas in 1994 werd een ander programma, Chinook, wereldkampioen checkers, het dammen op 64 velden dat Samuel ook gebruikte. In 2007 was dat spel zelfs helemaal doorgerekend: spelen beide kanten foutloos, dan wordt het altijd gelijk. Dat kostte bijna twintig jaar rekenen.", "Only in 1994 did another program, Chinook, become world champion at checkers, the draughts on 64 squares that Samuel used too. In 2007 that game was even solved completely: if both sides play perfectly, it is always a draw. That took almost twenty years of computing."]
    },
    {
      kop: ["Twee manieren om slim te zijn", "Two ways to be smart"],
      tekst: ["Al snel ontstonden twee groepen. De ene groep zei: denken is werken met tekens en regels, dus schrijf die regels op. De andere groep zei: hersenen hebben geen regelboek, dus bouw een net van neuronen en laat het leren. In 1958 kreeg die tweede groep een ster, de perceptron van Frank Rosenblatt. Een krant schreef dat zo’n machine later zou lopen, praten en zichzelf bewust zou zijn. In het echt leerde hij links en rechts uit elkaar houden.", "Two groups soon formed. One group said: thinking is working with symbols and rules, so write those rules down. The other group said: brains have no rulebook, so build a net of neurons and let it learn. In 1958 that second group got a star, Frank Rosenblatt’s perceptron. A newspaper wrote that such a machine would later walk, talk and be conscious of itself. In reality it learned to tell left from right."],
      bouwer: ["De eerste groep heet symbolische AI, de tweede connectionisme. Tot ongeveer 1990 ging het meeste geld naar de regels. Nu wint het leren, maar veel systemen combineren de twee: een taalmodel dat een rekenmachine gebruikt.", "The first group is called symbolic AI, the second connectionism. Until about 1990 most money went to rules. Now learning is winning, but many systems combine the two: a language model that uses a calculator."],
      maker: ["De demonstratie van 1958 draaide op een IBM 704. Na ongeveer 50 kaarten zag het programma het verschil tussen een vierkant links en rechts. Later kwam er een losse machine, de Mark I, met 400 lichtcellen.", "The 1958 demonstration ran on an IBM 704. After about 50 cards the program could tell a square on the left from one on the right. Later came a separate machine, the Mark I, with 400 light cells."]
    }
  ],
  proef: {
    w: "ai-hist-een-zomer-vol-plannen-p",
    kop: ["Proefje: regels of leren?", "Try it: rules or learning?"],
    tekst: ["Zes manieren om iets slims te maken. Bij welke groep horen ze?", "Six ways to make something smart. Which group do they belong to?"],
    opdracht: ["Leg elk voorbeeld bij regels opschrijven of bij zelf leren.", "Put each example with writing rules or with learning by itself."]
  },
  vragen: [
    {
      q: ["Wat was de gok achter het plan van 1955?", "What was the guess behind the 1955 plan?"],
      opts: [
        ["Denken is zo precies te beschrijven dat een machine het kan nadoen", "Thinking can be described so precisely that a machine can imitate it"],
        ["Een machine kan alleen denken als hij van echte hersencellen is gemaakt", "A machine can only think if it is made of real brain cells from a living being"],
        ["Computers worden vanzelf slim als je lang wacht", "Computers become smart by themselves if you wait long enough"],
        ["Alleen wiskundigen kunnen echt goed denken", "Only mathematicians can really think well"]
      ],
      a: 0,
      why: ["Dat stond in de brief, en het vak rust er nog steeds op. Bewezen is het nooit.", "That was in the letter, and the field still rests on it. It was never proven."]
    },
    {
      q: ["Waarom was het nieuws uit 1962 over het damprogramma te mooi?", "Why was the 1962 news about the draughts program too good?"],
      opts: [
        ["Eén partij tegen een speler die geen erkende meester was", "One game against a player who was not a recognised master"],
        ["Er zat een mens verstopt in de computer van het bedrijf IBM", "A person was hidden inside the computer of the company IBM"],
        ["Het programma kon helemaal niet dammen", "The program could not play draughts at all"],
        ["De partij is nooit gespeeld", "The game was never played"]
      ],
      a: 0,
      why: ["Tegen echte toppers verloor het een paar jaar later alle acht partijen.", "Against real top players it lost all eight games a few years later."]
    },
    {
      q: ["Hoe werd het programma van Samuel beter?", "How did Samuel’s program get better?"],
      opts: [
        ["Het speelde tegen zichzelf en stelde zijn getallen bij", "It played against itself and adjusted its numbers"],
        ["Samuel typte na elke partij de beste zetten van die dag in", "Samuel typed in the best moves of the day after every game"],
        ["Het kreeg elk jaar een sneller toetsenbord", "It got a faster keyboard every year"],
        ["Het keek de zetten af bij een schaakcomputer", "It copied the moves from a chess computer"]
      ],
      a: 0,
      why: ["Zo kon het beter worden dan zijn maker. Dat noemde Samuel machine learning.", "That way it could become better than its maker. Samuel called that machine learning."]
    }
  ],
  kern: [
    ["De naam kunstmatige intelligentie komt uit een brief van 1955.", "The name artificial intelligence comes from a letter of 1955."],
    ["Het damprogramma van Samuel leerde door tegen zichzelf te spelen.", "Samuel’s draughts program learned by playing against itself."],
    ["Eén gewonnen partij bewijst nog niet dat een machine het spel beheerst.", "One game won does not prove that a machine has mastered the game."]
  ]
});
