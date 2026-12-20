import { les } from '../../les';

export default les({
  slug: "bev-de-enigma",
  titel: ["De Enigma", "The Enigma"],
  doel: ["Ontdek hoe een machine met draaiende wieltjes elke letter anders versleutelde, en welke kleine zwakte haar toch verraadde.", "Discover how a machine with turning wheels encrypted every letter differently, and which small weakness gave it away anyway."],
  leer: ["De Enigma was een typemachine met draaiende wieltjes (rotors). Na elke letter draaide er een wieltje verder, zodat dezelfde letter steeds anders werd. Er waren meer standen dan iemand kon proberen. Toch werd ze gekraakt: een letter werd nooit zichzelf, en berichten begonnen vaak met dezelfde woorden.", "The Enigma was a typewriter with turning wheels (rotors). After every letter a wheel turned on, so the same letter came out differently each time. There were more settings than anyone could try. Still it was cracked: a letter never became itself, and messages often started with the same words."],
  kaarten: [
    {
      kop: ["Een typemachine met lampjes", "A typewriter with lights"],
      tekst: ["De Enigma zag eruit als een typemachine in een houten kist. Typte je een letter, dan ging er bovenin een lampje aan bij een andere letter. Die schreef je op. De ontvanger zette zijn machine in dezelfde stand, typte de geheimtekst, en las de gewone tekst af.", "The Enigma looked like a typewriter in a wooden box. When you typed a letter, a light came on at another letter at the top. You wrote that down. The receiver set their machine to the same setting, typed the secret text, and read off the ordinary text."],
      bouwer: ["Binnenin ging de stroom van de toets door drie wieltjes met gekruiste draadjes (rotors), via een keerwals terug door dezelfde wieltjes, naar een lampje. Elk wieltje is een vaste vervanging van 26 letters.", "Inside, the current from the key went through three wheels with crossed wires (rotors), via a reflector back through the same wheels, to a light. Each wheel is a fixed swap of 26 letters."],
      maker: ["Door de keerwals is versleutelen en ontcijferen dezelfde handeling: wordt A een R, dan wordt R in dezelfde stand een A. Handig voor de bediening, maar het betekende ook dat geen letter ooit zichzelf kon worden.", "Because of the reflector, encrypting and decrypting are the same action: if A becomes R, then R becomes A in the same setting. Handy for the operator, but it also meant no letter could ever become itself."]
    },
    {
      kop: ["Elke letter een nieuwe stand", "Every letter a new setting"],
      tekst: ["Na elke letter draaide het eerste wieltje één plek verder, net als de cijfers van een kilometerteller. Zo veranderde de vervanging na elke letter. Typ je AAAA, dan krijg je bijvoorbeeld RKXB. Letters tellen helpt dan niet meer.", "After every letter the first wheel turned one place on, just like the digits of a mileage counter. So the swap changed after every letter. Type AAAA and you get, for example, RKXB. Counting letters no longer helps."],
      bouwer: ["Na 26 letters nam het eerste wieltje het tweede een plek mee, en zo verder. Pas na 26 × 26 × 26, ruim 17 000 letters, kwam dezelfde stand terug. Dat is een sleutelwoord van 17 000 letters lang.", "After 26 letters the first wheel took the second along one place, and so on. Only after 26 × 26 × 26, over 17,000 letters, did the same setting return. That is a key word 17,000 letters long."],
      maker: ["Een wiskundige noemt dit een polyalfabetisch cijfer met een heel lange periode. Elk bericht was veel korter dan 17 000 letters, dus herhalingen zoals bij een sleutelwoord kwamen niet voor.", "A mathematician calls this a polyalphabetic cipher with a very long period. Every message was much shorter than 17,000 letters, so repeats like those of a key word did not occur."]
    },
    {
      kop: ["Meer standen dan zandkorrels", "More settings than grains of sand"],
      tekst: ["De dagsleutel zei welke wieltjes in de machine kwamen, in welke volgorde, in welke beginstand, en welke letters met snoertjes op een stekkerbord werden verwisseld. Samen gaf dat meer mogelijkheden dan er zandkorrels op alle stranden van de wereld zijn.", "The daily key said which wheels went into the machine, in what order, at what starting position, and which letters were swapped with little cables on a plugboard. Together that gave more possibilities than there are grains of sand on all the beaches in the world."],
      bouwer: ["Met vijf wieltjes om uit te kiezen, drie beginstanden en tien snoertjes op het stekkerbord kom je op ongeveer 159 triljoen mogelijkheden. Elke legereenheid kreeg een lijst met een nieuwe dagsleutel voor elke dag van de maand.", "With five wheels to choose from, three starting positions and ten cables on the plugboard you get about 159 quintillion possibilities. Every army unit got a list with a new daily key for every day of the month."],
      maker: ["Het stekkerbord leverde het grootste deel: tien paren uit 26 letters zijn al zo’n 150 biljoen keuzes. Maar het stekkerbord is een vaste vervanging vóór en na de wieltjes. Wie de wieltjes kon terugvinden, kon het stekkerbord daarna met slim puzzelen oplossen.", "The plugboard supplied most of it: ten pairs out of 26 letters is already about 150 trillion choices. But the plugboard is a fixed swap before and after the wheels. Whoever could find the wheels could then solve the plugboard with clever puzzling."]
    },
    {
      kop: ["De zwakke plek: nooit zichzelf", "The weak spot: never itself"],
      tekst: ["Een letter werd door de Enigma nooit zichzelf. En veel berichten begonnen met hetzelfde, zoals het Duitse woord WETTER (weer) in het weerbericht. Leg je dat woord onder de geheimtekst, dan kan het niet op een plek staan waar een letter boven zichzelf valt.", "The Enigma never turned a letter into itself. And many messages started the same way, like the German word WETTER (weather) in the weather report. If you lay that word under the secret text, it cannot sit at a place where a letter falls under itself."],
      bouwer: ["Zo’n bekend stukje tekst heette een crib. Elke plek waar het niet kon, viel af. Voor de plek die overbleef wist je: deze letters horen bij elkaar. Daaruit volgden eisen aan de stand van de wieltjes.", "Such a known piece of text was called a crib. Every place where it could not fit dropped out. For the place that was left you knew: these letters belong together. From that came conditions on the position of the wheels."],
      maker: ["Poolse wiskundigen onder leiding van Marian Rejewski kraakten de Enigma al in 1932 en bouwden een machine die standen afliep. In Bletchley Park bouwde Alan Turing daarop een snellere machine, de Bombe, die met cribs in een paar uur de dagsleutel vond.", "Polish mathematicians led by Marian Rejewski cracked the Enigma as early as 1932 and built a machine that ran through settings. At Bletchley Park, Alan Turing built a faster machine on that, the Bombe, which found the daily key in a few hours using cribs."]
    },
    {
      kop: ["Mensen maken fouten", "People make mistakes"],
      tekst: ["Niet de machine maar de mensen eromheen waren het zwakst. Bedieners kozen een beginstand als AAA of hun initialen. Ze stuurden hetzelfde weerbericht elke ochtend. Elke gewoonte gaf de krakers een crib.", "Not the machine but the people around it were the weakest. Operators picked a starting position like AAA or their initials. They sent the same weather report every morning. Every habit gave the crackers a crib."],
      bouwer: ["Een bekende fout: een bericht twee keer sturen, de tweede keer met een kleine verbetering. Twee bijna gelijke berichten in dezelfde stand verraden veel van de stand.", "A well-known mistake: sending a message twice, the second time with a small correction. Two almost identical messages in the same setting give away a lot about the setting."],
      maker: ["Dit geldt nog steeds: aanvallen op echte versleuteling gaan zelden over de wiskunde, en vaak over hoe mensen en programma’s de sleutels gebruiken. Een sterke rekenregel met een voorspelbare sleutel is net zo zwak als die sleutel.", "This still holds: attacks on real encryption rarely go after the mathematics, and often after how people and programs use the keys. A strong rule with a predictable key is just as weak as that key."]
    }
  ],
  proef: {
    w: "crib",
    kop: ["Proefje: waar staat WETTER?", "Try it: where is WETTER?"],
    tekst: ["Het weerbericht begint met WETTER, ergens in deze geheimtekst. Schuif het woord onder de geheimtekst. Op een plek waar een letter boven zichzelf valt, kan het niet staan.", "The weather report starts with WETTER, somewhere in this secret text. Slide the word under the secret text. At a place where a letter falls under itself, it cannot be."],
    opdracht: ["Vind de enige plek waar WETTER kan staan.", "Find the only place where WETTER can be."]
  },
  vragen: [
    {
      q: ["Waarom hielp letters tellen niet tegen de Enigma?", "Why did counting letters not help against the Enigma?"],
      opts: [
        ["Na elke letter draaide een wieltje en veranderde de vervanging", "After every letter a wheel turned and the swap changed"],
        ["De Enigma gebruikte geen letters maar alleen cijfers", "The Enigma used no letters but only digits"],
        ["Alle berichten waren te kort om ook maar iets te tellen", "All messages were too short to count anything at all"],
        ["De Duitsers schreven elk bericht in een andere taal", "The Germans wrote every message in a different language"]
      ],
      a: 0,
      why: ["Dezelfde letter kwam er steeds anders uit, dus geen letter sprong eruit.", "The same letter came out differently every time, so no letter stood out."]
    },
    {
      q: ["Welke eigenschap van de Enigma gebruikten de krakers met een crib?", "Which property of the Enigma did the crackers use with a crib?"],
      opts: [
        ["Een letter werd nooit zichzelf", "A letter never became itself"],
        ["Een letter werd altijd de volgende letter", "A letter always became the next letter"],
        ["Klinkers werden nooit versleuteld", "Vowels were never encrypted"],
        ["Het eerste woord bleef altijd leesbaar", "The first word always stayed readable"]
      ],
      a: 0,
      why: ["Plekken waar een letter boven zichzelf zou vallen, vielen af.", "Places where a letter would fall under itself dropped out."]
    },
    {
      q: ["Welke gewoontes van bedieners hielpen de krakers?", "Which habits of operators helped the crackers?"],
      opts: [
        ["Elke ochtend hetzelfde weerbericht sturen", "Sending the same weather report every morning"],
        ["Een beginstand kiezen als AAA", "Choosing a starting position like AAA"],
        ["Een bericht twee keer sturen met een kleine verbetering", "Sending a message twice with a small correction"],
        ["Elke dag een nieuwe dagsleutel van de lijst gebruiken", "Using a new daily key from the list every day"]
      ],
      a: [0, 1, 2],
      why: ["Voorspelbare tekst en standen gaven cribs. Een nieuwe dagsleutel elke dag was juist goed.", "Predictable text and settings gave cribs. A new daily key every day was actually good."],
      kind: "multiple"
    }
  ],
  kern: [
    ["De Enigma veranderde na elke letter van stand, dus dezelfde letter werd steeds iets anders.", "The Enigma changed its setting after every letter, so the same letter kept becoming something else."],
    ["Een letter werd nooit zichzelf, en daardoor kon je een bekend woord op veel plekken uitsluiten.", "A letter never became itself, so you could rule out a known word in many places."],
    ["De krakers wonnen vooral door de gewoontes en fouten van de mensen die de machine bedienden.", "The crackers won mostly through the habits and mistakes of the people who operated the machine."]
  ]
});
