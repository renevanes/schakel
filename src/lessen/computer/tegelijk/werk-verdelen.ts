import { les } from '../../les.ts';

export default les({
  slug: "pc-werk-verdelen",
  titel: ["Werk verdelen over kernen", "Dividing work over cores"],
  doel: ["Ontdek welk werk je kunt verdelen, en waarom twee kernen die samen één getal bijhouden in de war raken.", "Discover which work you can divide, and why two cores that keep one number together get mixed up."],
  leer: ["Kernen helpen alleen als het werk te verdelen is in stukken die niet op elkaar wachten. Een programma maakt daar aparte draden voor. Komen twee draden aan hetzelfde getal, dan kan er een telling verdwijnen. Met een slot gaat het goed, maar dan moet je elkaar wel laten wachten.", "Cores only help if the work can be divided into pieces that do not wait for each other. A program makes separate threads for that. If two threads touch the same number, a count can get lost. With a lock it goes well, but then you must make each other wait."],
  kaarten: [
    {
      kop: ["Samen aan de afwas", "Doing the dishes together"],
      tekst: ["Vier mensen doen de afwas sneller dan één, als er vier borstels en genoeg borden zijn. Zo gaat het ook met kernen. Wil je een film kleiner maken, dan krijgt elke kern een eigen stuk van de film. Daarna worden de stukken weer aan elkaar gezet. Dat verdelen en plakken kost ook tijd. Bij drie kopjes is het zonde om eerst een plan te maken, en bij een klein bestand laat een programma het daarom gewoon door één kern doen.", "Four people do the dishes faster than one, if there are four brushes and enough plates. It is the same with cores. If you want to make a film smaller, each core gets its own piece of the film. Then the pieces are joined together again. That sharing out and gluing also takes time. With three cups it is a waste to make a plan first, and for a small file a program therefore simply lets one core do it."],
      bouwer: ["Dat werkt goed omdat minuut één niets hoeft te weten van minuut twintig. Zulk werk is onafhankelijk. Foto’s verkleinen, bestanden doorzoeken en beelden uitrekenen horen daar ook bij. Je computer doet dit vaak zonder dat je het merkt.", "That works well because minute one does not need to know anything about minute twenty. Such work is independent. Making photos smaller, searching files and calculating images are also like that. Your computer often does this without you noticing."],
      maker: ["Dit heet gegevensparallellisme: dezelfde bewerking op verschillende stukken. Daarnaast is er taakparallellisme: verschillende taken tegelijk, zoals geluid, beeld en netwerk in een videogesprek. Werk dat vanzelf in losse stukken valt, heet in het Engels embarrassingly parallel.", "This is called data parallelism: the same operation on different pieces. There is also task parallelism: different tasks at once, such as sound, picture and network in a video call. Work that falls apart into separate pieces by itself is called embarrassingly parallel."]
    },
    {
      kop: ["Wat je niet kunt verdelen", "What you cannot divide"],
      tekst: ["Een taart bakken gaat niet vier keer zo snel met vier mensen. Het deeg moet klaar zijn voor de oven aan kan, en de oven doet er een uur over. Sommige stappen moeten na elkaar. Ook in een programma zijn er zulke stukken. Wie een wachtwoord controleert, kan niet alvast de volgende pagina laten zien. Een maker zoekt daarom eerst uit welke stappen op elkaar wachten, en verdeelt alleen de rest.", "Baking a cake does not go four times as fast with four people. The dough must be ready before it goes into the oven, and the oven takes an hour. Some steps have to come one after the other. A program has such parts too. If you are checking a password, you cannot already show the next page. So a maker first works out which steps depend on each other, and only shares out the rest."],
      bouwer: ["Teken de stappen als vakjes met pijlen: een pijl betekent eerst dit, dan dat. De langste ketting pijlen bepaalt de kortste tijd, hoeveel kernen je ook hebt. Alles wat niet in die ketting zit, kan ernaast gebeuren.", "Draw the steps as boxes with arrows: an arrow means first this, then that. The longest chain of arrows sets the shortest time, however many cores you have. Everything that is not in that chain can happen alongside."],
      maker: ["Die langste ketting heet het kritieke pad. Is al het werk samen 60 minuten en het kritieke pad 20 minuten, dan is meer dan 60 ÷ 20 = 3 keer zo snel onmogelijk. Een som waarin elke stap de vorige uitkomst nodig heeft, is één lange ketting, en daar helpt geen kern bij.", "That longest chain is called the critical path. If all the work together is 60 minutes and the critical path is 20 minutes, more than 60 ÷ 20 = 3 times as fast is impossible. A sum in which every step needs the previous result is one long chain, and no core helps there."]
    },
    {
      kop: ["Draden in een programma", "Threads in a program"],
      tekst: ["Een programma kan zichzelf opsplitsen in draden (threads). Elke draad is een lijstje opdrachten dat apart loopt. In een app houdt één draad het scherm soepel, terwijl een andere een foto laadt. Zo blijft de knop werken als je wacht. Loopt alles in één draad, dan bevriest het scherm zodra er iets lang duurt. Je kent dat vast: je tikt, en er gebeurt een paar tellen niets.", "A program can split itself into threads. Each thread is a list of instructions that runs separately. In an app one thread keeps the screen smooth, while another loads a photo. That way the button keeps working while you wait. If everything runs in one thread, the screen freezes as soon as something takes long. You probably know it: you tap, and for a few seconds nothing happens."],
      bouwer: ["Er mogen best meer draden zijn dan kernen. Het besturingssysteem laat ze dan om de beurt op een kern, heel snel achter elkaar. Alle draden van één programma delen hetzelfde geheugen. Dat is handig, en meteen ook het gevaar.", "There may well be more threads than cores. The operating system then lets them take turns on a core, very quickly one after the other. All threads of one program share the same memory. That is handy, and at the same time the danger."],
      maker: ["Een draad heeft een eigen programmateller, registers en stapel, maar deelt de rest met het proces. Bij simultaneous multithreading toont één kern zich als twee: hij vult gaten van de ene draad met opdrachten van de andere. Dat geeft vaak zo’n 20 tot 30 procent winst, geen 100.", "A thread has its own program counter, registers and stack, but shares the rest with the process. With simultaneous multithreading one core shows itself as two: it fills gaps in one thread with instructions from the other. That often gives about 20 to 30 percent gain, not 100."]
    },
    {
      kop: ["Een telling die verdwijnt", "A count that disappears"],
      tekst: ["Twee mensen houden samen een teller bij op een bord. Er staat 10. Ze kijken allebei, denken allebei 11, en schrijven allebei 11 op. Er kwamen er twee bij, maar op het bord staat er één te weinig. Met kernen gebeurt precies hetzelfde. Lastig is dat het meestal wel goed gaat: alleen als ze precies tegelijk kijken, gaat het mis. Zulke fouten zijn berucht, omdat ze weg lijken zodra je ernaar gaat zoeken.", "Two people keep a counter on a board together. It says 10. They both look, both think 11, and both write down 11. Two were added, but the board is one short. With cores exactly the same thing happens. The tricky thing is that it usually goes well: only if they look at exactly the same time does it go wrong. Such faults are notorious, because they seem to vanish as soon as you start looking."],
      bouwer: ["Eén erbij is namelijk niet één stap, maar drie: lezen, optellen, schrijven. Komt een andere draad er precies tussen, dan gaat het mis. Het gemene is dat het meestal wél goed gaat. De fout duikt soms pas na dagen op, en bij het zoeken is hij weg.", "Adding one is not one step, but three: read, add, write. If another thread comes exactly in between, it goes wrong. The nasty thing is that it usually goes right. The mistake sometimes only shows up after days, and is gone when you look for it."],
      maker: ["Dit is een race condition: de uitkomst hangt af van wie toevallig eerst is. Processors hebben er ondeelbare (atomic) opdrachten voor, zoals fetch-and-add. Ook houdt de hardware caches gelijk: schrijft kern A in een regel, dan wordt de kopie van kern B ongeldig (cachecoherentie).", "This is a race condition: the result depends on who happens to be first. Processors have indivisible (atomic) instructions for it, such as fetch-and-add. The hardware also keeps caches equal: if core A writes in a line, the copy of core B becomes invalid (cache coherence)."]
    },
    {
      kop: ["Een slot, en op elkaar wachten", "A lock, and waiting for each other"],
      tekst: ["De oplossing is een slot, zoals op een wc-deur. Wie het getal wil veranderen, doet het slot dicht, werkt, en doet het weer open. De ander wacht even. Dat gaat goed, maar te veel sloten maken alles weer langzaam. Het kan zelfs helemaal vastlopen: jij wacht op mijn slot en ik op dat van jou, en niemand doet nog iets. Daarom spreken makers af in welke volgorde de sloten dicht mogen.", "The solution is a lock, like on a toilet door. Whoever wants to change the number closes the lock, works, and opens it again. The other waits a moment. That goes well, but too many locks make everything slow again. It can even get completely stuck: you wait for my lock and I wait for yours, and nobody does anything any more. So makers agree in which order the locks may be closed."],
      bouwer: ["Er loert nog een probleem. Draad A heeft slot 1 en wacht op slot 2. Draad B heeft slot 2 en wacht op slot 1. Nu wacht iedereen, voor altijd. Zo’n klem heet een deadlock. Je kent het van een app die blijft hangen.", "Another problem is lurking. Thread A has lock 1 and waits for lock 2. Thread B has lock 2 and waits for lock 1. Now everyone waits, forever. Such a jam is called a deadlock. You know it from an app that freezes."],
      maker: ["Een slot heet een mutex. Een bekende regel tegen deadlock: pak sloten altijd in dezelfde volgorde, dan kan er geen kring ontstaan. Nog beter is zo min mogelijk delen: geef elke draad een eigen teller en tel die aan het eind één keer op.", "A lock is called a mutex. A well-known rule against deadlock: always take locks in the same order, then no circle can arise. Even better is sharing as little as possible: give each thread its own counter and add those up once at the end."]
    }
  ],
  proef: {
    w: "pc-werk-verdelen-p",
    kop: ["Proefje: te verdelen of niet?", "Try it: divisible or not?"],
    tekst: ["Je hebt acht kernen. Welk werk wordt daar flink sneller van?", "You have eight cores. Which work gets a lot faster from that?"],
    opdracht: ["Kies of het werk te verdelen is, of na elkaar moet.", "Choose whether the work can be divided, or must go one after the other."]
  },
  vragen: [
    {
      q: ["Twee kernen tellen tegelijk één op bij hetzelfde getal. Er stond 10. Wat kan er gebeuren?", "Two cores each add one to the same number at once. It was 10. What can happen?"],
      opts: [
        ["Er staat 11 in plaats van 12", "It says 11 instead of 12"],
        ["Er staat 20 in plaats van 12", "It says 20 instead of 12"],
        ["De computer wist het getal", "The computer erases the number"],
        ["De kernen gaan langzamer tikken", "The cores start ticking more slowly"]
      ],
      a: 0,
      why: ["Als ze allebei 10 lezen voordat de ander schrijft, gaat er een telling verloren.", "If both read 10 before the other writes, one count is lost."]
    },
    {
      q: ["Draad A wacht op B, en B wacht op A. Hoe heet dat?", "Thread A waits for B, and B waits for A. What is that called?"],
      opts: [
        ["Een deadlock", "A deadlock"],
        ["Een pijplijn", "A pipeline"],
        ["Een cacheregel", "A cache line"],
        ["Een voorspelling", "A prediction"]
      ],
      a: 0,
      why: ["Niemand laat het eigen slot los, dus er gebeurt nooit meer iets.", "Nobody lets go of their own lock, so nothing ever happens again."]
    },
    {
      q: ["Al het werk samen duurt 40 minuten. De langste ketting van stappen die op elkaar wachten duurt 10 minuten. Hoe snel kan het op zijn best?", "All the work together takes 40 minutes. The longest chain of steps that wait for each other takes 10 minutes. What is the fastest possible?"],
      opts: [
        ["10 minuten", "10 minutes"],
        ["5 minuten", "5 minutes"],
        ["1 minuut", "1 minute"],
        ["40 minuten", "40 minutes"]
      ],
      a: 0,
      why: ["De ketting moet na elkaar. Alle andere stappen kunnen er met genoeg kernen naast.", "The chain must go one after the other. With enough cores all other steps fit alongside."]
    },
    {
      q: ["Welke twee regels helpen als draden samenwerken?", "Which two rules help when threads work together?"],
      opts: [
        ["Zo min mogelijk delen", "Share as little as possible"],
        ["Sloten altijd in dezelfde volgorde pakken", "Always take locks in the same order"],
        ["Elke draad alles laten veranderen", "Let every thread change everything"],
        ["Elk slot de hele dag dicht houden", "Keep every lock closed all day"]
      ],
      a: [0, 1],
      why: ["Wat je niet deelt, kan niet in de war raken. En met een vaste volgorde ontstaat er geen kring van wachters.", "What you do not share cannot get mixed up. And with a fixed order no circle of waiters can arise."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Kernen helpen alleen bij werk dat in losse stukken te verdelen is.", "Cores only help with work that can be divided into separate pieces."],
    ["Veranderen twee draden hetzelfde getal, dan kan een telling verdwijnen.", "If two threads change the same number, a count can disappear."],
    ["Een slot voorkomt dat, maar laat anderen wachten.", "A lock prevents that, but makes others wait."]
  ],
  plek: "cpu"
});
