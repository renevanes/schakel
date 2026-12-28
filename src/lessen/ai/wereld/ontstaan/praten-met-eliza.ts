import { les } from '../../../les.ts';

export default les({
  slug: "ai-hist-praten-met-eliza",
  titel: ["Praten met ELIZA", "Talking to ELIZA"],
  doel: ["Ontdek hoe de eerste chatbot met een simpele truc mensen raakte, en waarom programma’s in een wereld van blokken slimmer leken dan ze waren.", "Discover how the first chatbot touched people with a simple trick, and why programs in a world of blocks seemed smarter than they were."],
  leer: ["ELIZA begreep niets en toch vertelden mensen haar geheimen. Programma’s als SHRDLU en Shakey konden echt redeneren, maar alleen in een klein, netjes wereldje. Die twee lessen gelden ook voor AI van nu.", "ELIZA understood nothing and yet people told her secrets. Programs such as SHRDLU and Shakey could really reason, but only in a small, tidy world. Those two lessons also apply to today’s AI."],
  kaarten: [
    {
      kop: ["De eerste chatbot", "The first chatbot"],
      tekst: ["Rond 1965 maakte Joseph Weizenbaum aan de universiteit MIT een programma waarmee je kon typen: ELIZA. Het bekendste script deed een therapeut na die vooral vragen terug stelt. Typ je dat je moeder boos is, dan vraagt ELIZA naar je familie. Dat was slim gekozen. Een therapeut hoeft niets over de wereld te weten om door te vragen. Zo viel het niet op dat het programma geen idee had waar het gesprek over ging.", "Around 1965 Joseph Weizenbaum at the university MIT made a program you could type with: ELIZA. The best-known script imitated a therapist who mostly asks questions back. If you type that your mother is angry, ELIZA asks about your family. That was a clever choice. A therapist does not have to know anything about the world to keep asking. That way nobody noticed that the program had no idea what the conversation was about."],
      bouwer: ["De naam komt uit een toneelstuk over Eliza Doolittle, een vrouw die leert om deftig te praten. ELIZA kon met een ander script ook een andere rol spelen. Dat lijkt op een chatbot die je nu een rol geeft.", "The name comes from a play about Eliza Doolittle, a woman who learns to speak in a posh way. With a different script ELIZA could also play a different role. That is like giving a chatbot a role today."],
      maker: ["ELIZA draaide op een IBM 7094 waar meer mensen tegelijk op werkten. De oorspronkelijke code dook in 2021 op in een archief van MIT. Eind 2024 lieten onderzoekers haar weer draaien op een nagebootste 7094.", "ELIZA ran on an IBM 7094 that several people used at the same time. The original code turned up in an MIT archive in 2021. At the end of 2024 researchers got it running again on an emulated 7094."]
    },
    {
      kop: ["Hoe de truc werkte", "How the trick worked"],
      tekst: ["ELIZA zocht in je zin naar bekende woorden, zoals moeder, altijd of droom. Bij elk woord hoorden een paar zinnen met een open plek. Daar plakte ze een stuk van jouw eigen zin in, met ik en jij omgewisseld. Uit Ik ben moe wordt dan: Hoe lang ben je al moe? Vond ze geen bekend woord, dan zei ze iets als Ga verder. Meer was het niet: zoeken, omwisselen en invullen. Een geheugen met kennis was er niet.", "ELIZA searched your sentence for known words, such as mother, always or dream. Each word came with a few sentences with a gap. She pasted a piece of your own sentence into it, with I and you swapped. I am tired then becomes: How long have you been tired? If she found no known word, she said something like Please go on. That was all: search, swap and fill in. There was no memory full of knowledge."],
      bouwer: ["Dit heet patronen vergelijken (pattern matching). Elk sleutelwoord had een nummer voor hoe belangrijk het was. Stonden er meer in je zin, dan won het hoogste. Een taalmodel werkt heel anders: dat rekent met kansen uit miljarden zinnen.", "This is called pattern matching. Every keyword had a number for how important it was. If your sentence had more than one, the highest won. A language model works very differently: it calculates with probabilities from billions of sentences."],
      maker: ["Een regel bestond uit een ontleding en een opbouw. (0 IK BEN 0) knipt de zin in stukken, waarbij 0 staat voor elk aantal woorden. HOE LANG BEN JE AL 4 zet stuk 4 terug. Het script was losse data, los van het programma.", "A rule consisted of a decomposition and a reassembly. (0 I AM 0) cuts the sentence into parts, where 0 stands for any number of words. HOW LONG HAVE YOU BEEN 4 puts part 4 back. The script was separate data, apart from the program."]
    },
    {
      kop: ["Wil je even weggaan?", "Would you leave the room?"],
      tekst: ["Weizenbaum vertelde later over zijn secretaresse. Zij had maanden gezien hoe hij het programma maakte en wist dus dat het maar een computer was. Toch vroeg ze hem na een paar zinnen om de kamer uit te gaan, zodat ze alleen met ELIZA kon praten. Hij schrok ervan. Zo weinig was er dus nodig om een mens te laten geloven dat iemand luistert. Dat we begrip zien waar het niet is, heet nu het ELIZA-effect.", "Weizenbaum later told a story about his secretary. She had watched him make the program for months, so she knew it was only a computer. Yet after a few sentences she asked him to leave the room, so that she could talk to ELIZA alone. It shocked him. So little was needed to make a person believe that someone is listening. Seeing understanding where there is none is now called the ELIZA effect."],
      bouwer: ["Het gebeurt niet omdat mensen dom zijn. Onze hersenen zoeken bij taal vanzelf naar iemand die iets bedoelt. Een chatbot van nu schrijft veel beter dan ELIZA, dus het effect is alleen maar sterker geworden.", "It does not happen because people are stupid. With language our brains automatically look for someone who means something. A chatbot today writes far better than ELIZA, so the effect has only become stronger."],
      maker: ["In 1976 schreef Weizenbaum het boek Computer Power and Human Reason. Zijn punt: vraag niet alleen wat een computer kan beslissen, maar ook wat je hem niet moet laten beslissen. Rechtspraak en zorg waren zijn voorbeelden.", "In 1976 Weizenbaum wrote the book Computer Power and Human Reason. His point: do not only ask what a computer can decide, but also what you should not let it decide. Justice and care were his examples."]
    },
    {
      kop: ["Een wereld van blokken", "A world of blocks"],
      tekst: ["Rond 1970 maakte Terry Winograd SHRDLU, een programma dat wél wist waar het over praatte. Zijn wereld was een tafel op het scherm met gekleurde blokken. Je typte: pak het grote rode blok. SHRDLU keek dan of er iets bovenop lag, haalde dat eerst weg en kon daarna uitleggen waarom. Het leek op begrijpen, en op die tafel was het dat ook. Maar buiten de blokken wist het programma niets, en verder uitbreiden bleek ondoenlijk.", "Around 1970 Terry Winograd made SHRDLU, a program that did know what it was talking about. Its world was a table on the screen with coloured blocks. You typed: pick up the big red block. SHRDLU then checked whether something was on top, moved that away first and could explain why afterwards. It looked like understanding, and on that table it was. But outside the blocks the program knew nothing, and extending it further proved impossible."],
      bouwer: ["Zo’n klein, netjes wereldje heet een microwereld. Onderzoekers hoopten dat je veel van die werelden aan elkaar kon plakken. Dat lukte niet: in de echte wereld hangt alles met alles samen, en de uitzonderingen houden nooit op.", "Such a small, tidy world is called a microworld. Researchers hoped you could glue many of those worlds together. That failed: in the real world everything is connected to everything, and the exceptions never end."],
      maker: ["SHRDLU gebruikte een grammatica, een lijst feiten en een planner in één. Vraag je naar de kleinste piramide, dan loopt het de feiten na. De kennis paste in het geheugen omdat er maar een stuk of tien voorwerpen bestonden.", "SHRDLU used a grammar, a list of facts and a planner in one. If you ask for the smallest pyramid, it goes through the facts. The knowledge fitted in memory because only about ten objects existed."]
    },
    {
      kop: ["Shakey, de trage denker", "Shakey, the slow thinker"],
      tekst: ["Tussen 1966 en 1972 bouwden onderzoekers in Californië Shakey: een kar met een camera en een antenne, die trilde als hij stopte. Je gaf hem een doel, zoals duw het blok van het platform. Shakey maakte zelf een plan: eerst een helling halen, die tegen het platform zetten, dan naar boven. Dat was heel nieuw. Maar hij reed in lege kamers met geverfde blokken en goed licht, en soms dacht hij lang na over één beweging.", "Between 1966 and 1972 researchers in California built Shakey: a cart with a camera and an antenna that shook when it stopped. You gave it a goal, such as push the block off the platform. Shakey made a plan itself: first fetch a ramp, put it against the platform, then go up. That was very new. But it drove in empty rooms with painted blocks and good light, and sometimes it thought for a long time about one movement."],
      bouwer: ["Voor Shakey bedachten ze een manier om de kortste weg te zoeken die nu nog in navigatie en games zit. Zo gaat het vaker: het grote doel lukt niet, maar een onderdeel ervan gebruikt later iedereen.", "For Shakey they thought up a way to find the shortest route that is still in navigation and games today. That happens more often: the big goal fails, but one part of it is later used by everyone."],
      maker: ["Die methode is A* (1968). Hij telt de afgelegde weg op bij een schatting van de rest, en bekijkt steeds eerst de plek met de laagste som. Schat je de rest nooit te hoog, dan is de gevonden weg altijd de kortste.", "That method is A* (1968). It adds the distance covered to an estimate of the rest, and always looks first at the place with the lowest sum. If you never estimate the rest too high, the route found is always the shortest."]
    }
  ],
  proef: {
    w: "ai-hist-praten-met-eliza-p",
    kop: ["Proefje: zo maakt ELIZA een antwoord", "Try it: how ELIZA makes an answer"],
    tekst: ["Je typt: Ik ben moe. Wat doet het programma, stap voor stap?", "You type: I am tired. What does the program do, step by step?"],
    opdracht: ["Zet de stappen van ELIZA op volgorde.", "Put ELIZA’s steps in order."]
  },
  vragen: [
    {
      q: ["Waarom was een therapeut een slimme rol voor ELIZA?", "Why was a therapist a smart role for ELIZA?"],
      opts: [
        ["Die kan doorvragen zonder iets van de wereld te weten", "A therapist can keep asking without knowing about the world"],
        ["Die praat het liefst met computers in plaats van met mensen", "A therapist prefers talking to computers instead of to people"],
        ["Die geeft altijd hetzelfde korte antwoord", "A therapist always gives the same short answer"],
        ["Die mag nooit een vraag stellen", "A therapist may never ask a question"]
      ],
      a: 0,
      why: ["Zo viel het niet op dat ELIZA niets begreep van het gesprek.", "That way nobody noticed that ELIZA understood nothing of the conversation."]
    },
    {
      q: ["Wat is het ELIZA-effect?", "What is the ELIZA effect?"],
      opts: [
        ["Mensen zien begrip in een programma dat niets begrijpt", "People see understanding in a program that understands nothing"],
        ["Een programma wordt slimmer als je er langer en vriendelijk mee praat", "A program gets smarter if you talk to it for longer and in a kind way"],
        ["Een chatbot vergeet het begin van een gesprek", "A chatbot forgets the beginning of a conversation"],
        ["Een robot trilt als hij stopt", "A robot shakes when it stops"]
      ],
      a: 0,
      why: ["Zelfs iemand die wist hoe het programma werkte, wilde er alleen mee praten.", "Even someone who knew how the program worked wanted to talk to it alone."]
    },
    {
      q: ["Waarom lukte het niet om SHRDLU uit te breiden naar de echte wereld?", "Why did extending SHRDLU to the real world fail?"],
      opts: [
        ["Buiten de blokken zijn er eindeloos veel zaken en uitzonderingen", "Outside the blocks there are endless things and exceptions"],
        ["Het programma kon alleen rode en geen andere blokken herkennen", "The program could only recognise red blocks and no other colours"],
        ["De blokken op het scherm waren te zwaar", "The blocks on the screen were too heavy"],
        ["Niemand wilde met een computer praten", "Nobody wanted to talk to a computer"]
      ],
      a: 0,
      why: ["In een wereld met tien voorwerpen past alle kennis in een lijst. In een keuken al niet meer.", "In a world with ten objects all knowledge fits in a list. In a kitchen it already does not."]
    }
  ],
  kern: [
    ["ELIZA zocht bekende woorden en vulde zinnen in, zonder iets te begrijpen.", "ELIZA looked for known words and filled in sentences, without understanding anything."],
    ["Mensen zien snel begrip in een machine die goed praat.", "People quickly see understanding in a machine that talks well."],
    ["Wat werkt in een klein, netjes wereldje, werkt vaak niet in de echte wereld.", "What works in a small, tidy world often does not work in the real world."]
  ]
});
