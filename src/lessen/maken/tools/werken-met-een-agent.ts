import { les } from '../../les.ts';

export default les({
  slug: "prog-tool-werken-met-een-agent",
  titel: ["Werken met een agent", "Working with an agent"],
  doel: ["Volg hoe een programmeur een klus aan een agent geeft, van plan tot nakijken.", "Follow how a programmer gives a job to an agent, from plan to checking."],
  leer: ["Werken met een agent lijkt op werken met een nieuwe collega: geef een duidelijke klus, laat eerst een plan zien, zorg dat hij zijn werk kan testen en kijk het resultaat na.", "Working with an agent is like working with a new colleague: give a clear job, have it show a plan first, make sure it can test its work and check the result."],
  kaarten: [
    {
      kop: ["Eerst een plan", "A plan first"],
      tekst: ["Laat een agent niet meteen beginnen. Vraag eerst om een plan: welke bestanden ga je aanpassen, in welke stappen, en wat weet je nog niet? Dat lees je in een minuut. Zit er een misverstand in, dan verander je één zin in plaats van twintig bestanden. Vraag ook wat hij niet gaat doen. Juist daar blijkt vaak dat jullie iets anders in je hoofd hadden, en dan is praten nog gratis.", "Do not let an agent start straight away. First ask for a plan: which files will you change, in which steps, and what do you not know yet? You read that in a minute. If there is a misunderstanding in it, you change one sentence instead of twenty files. Also ask what it will not do. That is often where it turns out that you had different things in mind, and at that point talking is still free."],
      bouwer: ["Veel hulpmiddelen hebben daar een aparte stand voor, waarin de agent alleen mag lezen en vragen stellen. Pas als jij het plan goedkeurt, mag hij schrijven. Zo scheid je bedenken en uitvoeren, net als bij het verbouwen van een huis.", "Many tools have a separate mode for this, in which the agent may only read and ask questions. Only when you approve the plan may it write. That way you separate thinking up and carrying out, just as when rebuilding a house."],
      maker: ["Voor grotere klussen schrijft een team het plan op in een bestand bij de code: het doel, de eisen, wat er bewust niet in zit en hoe je controleert of het klaar is. Dat heet spec-gedreven werken. Zo’n bestand helpt ook als het gesprek te lang wordt en je met een nieuwe agent verder moet.", "For bigger jobs a team writes the plan in a file next to the code: the goal, the requirements, what is deliberately not included and how you check that it is done. That is called spec-driven work. Such a file also helps when the conversation gets too long and you must continue with a new agent."]
    },
    {
      kop: ["Een klus met een duidelijk einde", "A job with a clear end"],
      tekst: ["‘Maak de app beter’ is geen klus. ‘Zorg dat het zoekvak ook werkt bij een lege invoer, en maak daar een test voor’ is er wel een. Een goede klus is klein, heeft een duidelijk einde en is te controleren. Een grote wens knip je in stukken die je los van elkaar kunt nakijken. Kun jij in één zin zeggen wanneer het af is, dan kan de agent het ook controleren.", "‘Make the app better’ is not a job. ‘Make sure the search box also works with empty input, and make a test for it’ is one. A good job is small, has a clear end and can be checked. You cut a big wish into pieces you can check separately. If you can say in one sentence when it is done, the agent can check it too."],
      bouwer: ["Geef de agent een manier om zijn eigen werk te controleren: tests, een vertaler die waarschuwt of een schermafdruk. Dan herstelt hij fouten zelf voordat jij kijkt. Zonder zo’n controle weet hij alleen dat het er goed uitziet.", "Give the agent a way to check its own work: tests, a translator that warns or a screenshot. Then it fixes mistakes itself before you look. Without such a check it only knows that it looks right."],
      maker: ["De kans op een fout stapelt zich op. Lukt elke stap met 98 procent kans, dan gaat een reeks van vijftig stappen zonder controle maar in ongeveer 36 procent van de gevallen helemaal goed. Tussentijdse tests breken die keten, omdat een fout meteen hersteld wordt in plaats van mee te lopen naar de volgende stap.", "The chance of a mistake adds up. If every step succeeds with 98 per cent probability, a series of fifty steps without checks goes completely right in only about 36 per cent of cases. Tests in between break that chain, because a mistake is fixed at once instead of travelling along to the next step."]
    },
    {
      kop: ["Afspraken en gereedschap", "Agreements and tools"],
      tekst: ["Een nieuwe collega vertel je hoe jullie werken. Een agent ook. Die afspraken staan in een bestand dat hij elke keer leest: hoe je de tests start, hoe knoppen heten en wat hij nooit zelf mag doen. Je kunt hem ook gereedschap geven, zoals een browser om te kijken of een pagina er goed uitziet. Gaat er iets twee keer op dezelfde manier mis, zet er dan een regel bij.", "You tell a new colleague how you work. An agent too. Those agreements are in a file it reads every time: how to start the tests, what buttons are called and what it must never do by itself. You can also give it tools, such as a browser to see whether a page looks right. If something goes wrong twice in the same way, add a rule."],
      bouwer: ["Extra gereedschap sluit je vaak aan met MCP (model context protocol): een afspraak waarmee een agent bijvoorbeeld bij je agenda, je ontwerpen of een databank kan. Handig, maar elke aansluiting is ook een deur. Geef alleen wat nodig is.", "You often connect extra tools with MCP (model context protocol): an agreement with which an agent can, for example, reach your calendar, your designs or a database. Useful, but every connection is also a door. Only give what is needed."],
      maker: ["Houd het afsprakenbestand kort. Alles wat erin staat, leest het model bij elke klus mee, en hoe meer regels, hoe makkelijker het er een overslaat. Wat een test of een automatische controle kan bewaken, hoort daar en niet in een zin. Instructies die maar soms nodig zijn, zet je in een apart bestand dat de agent pas opent als het onderwerp langskomt.", "Keep the agreements file short. The model reads everything in it with every job, and the more rules, the easier it skips one. What a test or an automatic check can guard belongs there and not in a sentence. Instructions that are only needed sometimes go in a separate file that the agent opens only when the subject comes up."]
    },
    {
      kop: ["Meer agents tegelijk", "Several agents at once"],
      tekst: ["Een agent werkt soms een half uur aan een klus. In die tijd kun je een tweede starten, en een derde. Dat gaat goed als ze aan verschillende dingen werken, elk op een eigen zijtak. Werken ze aan dezelfde bestanden, dan zitten ze elkaar in de weg. En vergeet niet: jij moet alles nog nakijken. Drie klussen tegelijk klinkt snel, maar drie halve controles leveren vooral fouten op.", "An agent sometimes works on a job for half an hour. In that time you can start a second, and a third. That goes well if they work on different things, each on its own side branch. If they work on the same files, they get in each other’s way. And do not forget: you still have to check everything. Three jobs at once sounds fast, but three half checks mostly produce mistakes."],
      bouwer: ["Elke agent krijgt dan een eigen kopie van het project, zodat ze niet door elkaar schrijven. Soms verdeelt één agent het werk over andere en voegt hij de uitkomsten samen. Dat is sneller, maar ook duurder, want ze lezen allemaal opnieuw hetzelfde project.", "Each agent then gets its own copy of the project, so they do not write over each other. Sometimes one agent divides the work among others and combines the results. That is faster, but also more expensive, because they all read the same project again."],
      maker: ["Meer agents helpt alleen als het werk echt te splitsen is. Hangt stap twee af van stap een, dan wacht de tweede agent of hij gokt. Leg daarom eerst vast wat de stukken met elkaar delen, zoals de vorm van de gegevens. Daarna is het nakijken de smalste plek: tien voorstellen per uur leest niemand goed.", "More agents only helps if the work can really be split. If step two depends on step one, the second agent waits or guesses. So first settle what the pieces share, such as the shape of the data. After that, checking is the narrowest point: nobody reads ten proposals an hour properly."]
    },
    {
      kop: ["Nakijken is het echte werk", "Checking is the real work"],
      tekst: ["De agent zegt dat het klaar is. Is dat zo? Lees eerst of hij deed wat je vroeg en niets extra’s. Probeer het daarna zelf uit, ook met rare invoer. Kijk of de tests echt iets testen. Snap je een stuk niet, vraag dan om uitleg of om een eenvoudigere versie. Wat jij goedkeurt, is jouw verantwoordelijkheid. Neem er dus echt de tijd voor. Dat is geen wantrouwen, maar gewoon goed vakwerk.", "The agent says it is done. Is it? First read whether it did what you asked and nothing extra. Then try it out yourself, with odd input too. See whether the tests really test something. If you do not understand a piece, ask for an explanation or a simpler version. What you approve is your responsibility. So really take the time for it. That is not distrust, just good craftsmanship."],
      bouwer: ["Laat ook een tweede agent meelezen die het eerste gesprek niet kent. Die kijkt met een frisse blik en vindt andere fouten. Gebruik het als extra controle, niet in plaats van je eigen oordeel bij zaken als geld, privacy en veiligheid.", "Also have a second agent read along that does not know the first conversation. It looks with fresh eyes and finds other mistakes. Use it as an extra check, not instead of your own judgement in matters like money, privacy and security."],
      maker: ["Verdeel je aandacht naar risico. Een tekst op een knop bekijk je snel. Bij inloggen, betalen, gegevens wissen en alles wat van buiten komt lees je elke regel. Vraag jezelf af wat er in het ergste geval gebeurt en of je dat kunt terugdraaien. Hoe moeilijker terug te draaien, hoe strenger de controle.", "Divide your attention by risk. You check a text on a button quickly. With logging in, paying, deleting data and everything that comes from outside you read every line. Ask yourself what happens in the worst case and whether you can undo it. The harder to undo, the stricter the check."]
    }
  ],
  proef: {
    w: "tool-agent",
    kop: ["Proefje: een klus voor een agent", "Try it: a job for an agent"],
    tekst: ["Je laat een agent een fout in het zoekvak herstellen. Zet de stappen in een slimme volgorde.", "You have an agent fix a bug in the search box. Put the steps in a smart order."],
    opdracht: ["Zet de zes stappen op volgorde.", "Put the six steps in order."]
  },
  vragen: [
    {
      q: ["Waarom vraag je een agent eerst om een plan?", "Why do you ask an agent for a plan first?"],
      opts: [
        ["Zonder plan kan een agent niet starten", "Without a plan an agent cannot start"],
        ["Een plan maakt het taalmodel slimmer", "A plan makes the language model cleverer"],
        ["Een misverstand is dan nog snel te herstellen", "A misunderstanding is still quick to fix then"],
        ["Dan hoef je het resultaat niet na te kijken", "Then you need not check the result"]
      ],
      a: 2,
      why: ["Een zin in een plan veranderen kost een minuut. Twintig bestanden terugdraaien kost veel meer.", "Changing a sentence in a plan takes a minute. Reverting twenty files takes much more."]
    },
    {
      q: ["Welke klus is het best te controleren?", "Which job is easiest to check?"],
      opts: [
        ["Maak de app mooier en ook wat sneller", "Make the app nicer and a bit faster too"],
        ["Een lege zoekopdracht toont ‘Vul iets in’", "An empty search shows ‘Fill something in’"],
        ["Zorg dat alle gebruikers tevreden zijn", "Make sure all users are satisfied"],
        ["Verbeter overal de code waar dat kan", "Improve the code everywhere you can"]
      ],
      a: 1,
      why: ["Je kunt precies nagaan of de melding verschijnt. Bij de andere weet niemand wanneer het klaar is.", "You can check exactly whether the message appears. With the others nobody knows when it is done."]
    },
    {
      q: ["Je start vijf agents tegelijk. Wat wordt meestal het eerst te veel?", "You start five agents at once. What usually becomes too much first?"],
      opts: [
        ["Het nakijken van al hun voorstellen", "Checking all their proposals"],
        ["Het aantal letters op je toetsenbord", "The number of letters on your keyboard"],
        ["De ruimte op je scherm voor de code", "The space on your screen for the code"],
        ["Het bedenken van een naam voor elke agent", "Thinking up a name for each agent"]
      ],
      a: 0,
      why: ["Agents schrijven sneller dan een mens kan lezen. Het nakijken bepaalt hoe snel je echt gaat.", "Agents write faster than a person can read. The checking decides how fast you really go."]
    }
  ],
  kern: [
    ["Vraag eerst een plan en geef een klus met een duidelijk einde.", "Ask for a plan first and give a job with a clear end."],
    ["Zorg dat de agent zijn eigen werk kan testen.", "Make sure the agent can test its own work."],
    ["Wat jij goedkeurt, is jouw verantwoordelijkheid.", "What you approve is your responsibility."]
  ]
});
