import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-duidelijk-vragen",
  titel: ["Duidelijk vragen", "Asking clearly"],
  doel: ["Ontdek waarom een korte vraag een vaag antwoord geeft, en welke vier dingen je vraag veel beter maken.", "Discover why a short question gives a vague answer, and which four things make your question much better."],
  leer: ["Een chatbot weet alleen wat in je vraag staat. Zeg wat je wilt, voor wie, waarvoor en in welke vorm, dan krijg je een antwoord dat past.", "A chatbot only knows what is in your question. Say what you want, for whom, what for and in what form, and you get an answer that fits."],
  kaarten: [
    {
      kop: ["Hij kan niet in je hoofd kijken", "It cannot look inside your head"],
      tekst: ["Vraag je: ‘schrijf iets over honden’, dan krijg je een algemeen stukje dat bij niemand echt past. De chatbot weet niet of het voor een spreekbeurt is, voor een advertentie of voor een vriend die een hond wil. Alles wat jij weet maar niet typt, moet hij raden. En raden doet hij met het meest gewone antwoord. Hoe minder je zegt, hoe gewoner het antwoord.", "If you ask: ‘write something about dogs’, you get a general piece that does not really suit anyone. The chatbot does not know whether it is for a talk, an advert or a friend who wants a dog. Everything you know but do not type, it has to guess. And it guesses with the most ordinary answer. The less you say, the more ordinary the answer."],
      bouwer: ["Wat je de chatbot geeft heet de prompt: je vraag plus alles wat je erbij vertelt. Hoe beter de prompt, hoe beter het antwoord past.", "What you give the chatbot is called the prompt: your question plus everything you tell it. The better the prompt, the better the answer fits."],
      maker: ["Een taalmodel vult aan wat statistisch het meest waarschijnlijk volgt. Zonder details is dat het gemiddelde van alles wat het las. Elk detail dat je toevoegt, verschuift die kansen naar wat jij nodig hebt.", "A language model fills in what statistically most likely follows. Without details that is the average of everything it read. Every detail you add shifts those chances towards what you need."]
    },
    {
      kop: ["Wat wil je precies?", "What exactly do you want?"],
      tekst: ["Begin met de klus zelf, zo precies mogelijk. Niet: ‘help met mijn mail’, maar: ‘maak deze mail aan mijn verhuurder over de kapotte verwarming beleefder, en houd het kort’. Een werkwoord als uitleggen, samenvatten, vergelijken of herschrijven zegt meteen wat voor antwoord je verwacht. Twijfel je zelf nog wat je wilt, schrijf dat dan ook op: ‘ik zoek een manier om nee te zeggen zonder ruzie’.", "Start with the job itself, as precisely as possible. Not: ‘help with my email’, but: ‘make this email to my landlord about the broken heating more polite, and keep it short’. A verb like explain, summarise, compare or rewrite immediately says what kind of answer you expect. If you are still unsure what you want, write that down too: ‘I am looking for a way to say no without a quarrel’."],
      bouwer: ["Een duidelijke opdracht heeft één doel. Heb je er meer, zet ze dan los onder elkaar, of vraag ze na elkaar.", "A clear instruction has one goal. If you have more, put them separately below each other, or ask them one after another."],
      maker: ["Zet de opdracht bovenaan en de tekst waar het om gaat eronder, gescheiden met een witregel of aanhalingstekens. Zo haalt het model jouw opdracht niet door elkaar met de tekst die het moet bewerken.", "Put the instruction at the top and the text it is about below, separated by a blank line or quotation marks. That way the model does not mix up your instruction with the text it has to work on."]
    },
    {
      kop: ["Voor wie en waarvoor", "For whom and what for"],
      tekst: ["Zeg voor wie het antwoord is. Uitleg over de maan voor iemand die net begint, klinkt anders dan voor iemand die sterrenkunde studeert. Zeg ook waarvoor je het nodig hebt: om te begrijpen, om voor te lezen of om op te hangen. Dan kiest de chatbot de goede woorden en de goede lengte. Eén zin is vaak genoeg: ‘dit is voor mijn vader van tachtig, die nog nooit een computer had’.", "Say who the answer is for. An explanation of the moon for someone just starting sounds different from one for someone studying astronomy. Also say what you need it for: to understand, to read aloud or to put up on the wall. Then the chatbot picks the right words and the right length. One sentence is often enough: ‘this is for my father of eighty, who has never had a computer’."],
      bouwer: ["Dit heet de context geven: de situatie rond je vraag. Een zin als ‘ik ben vrijwilliger bij de voedselbank en wil...’ maakt een antwoord meteen bruikbaarder.", "This is called giving the context: the situation around your question. A sentence like ‘I volunteer at the food bank and want...’ immediately makes an answer more useful."],
      maker: ["Context werkt omdat het model zijn antwoord afstemt op alles in het venster. Doelgroep, doel en beperkingen (tijd, budget, regels) zijn de drie soorten context die het vaakst het verschil maken.", "Context works because the model tunes its answer to everything in the window. Audience, purpose and limits (time, budget, rules) are the three kinds of context that most often make the difference."]
    },
    {
      kop: ["In welke vorm", "In what form"],
      tekst: ["Zeg hoe het antwoord eruit moet zien. Een lijstje van vijf punten, een tabel, drie zinnen, een stappenplan of een mail die je zo kunt versturen. Wil je het kort, zeg dan hoe kort. Zonder vorm krijg je vaak een lang verhaal met kopjes dat je daarna zelf weer moet inkorten. Bij de bakker zeg je ook of je het brood gesneden wilt. Achteraf kan het nog, maar vooraf is het makkelijker.", "Say what the answer should look like. A list of five points, a table, three sentences, a step-by-step plan or an email you can send straight away. If you want it short, say how short. Without a form you often get a long story with headings that you then have to shorten yourself. At the baker’s you also say whether you want the bread sliced. It is still possible afterwards, but beforehand is easier."],
      bouwer: ["Een gevraagde vorm is ook makkelijker na te kijken: in een tabel zie je sneller of er een vak leeg is of iets niet klopt.", "A requested form is also easier to check: in a table you see faster whether a cell is empty or something is wrong."],
      maker: ["Lengte in woorden halen modellen niet precies, omdat ze in stukjes tekst rekenen in plaats van woorden. Vraag liever om een aantal zinnen of punten; dat lukt veel beter.", "Models do not hit a length in words exactly, because they calculate in pieces of text rather than words. Better ask for a number of sentences or points; that works much better."]
    },
    {
      kop: ["Alles samen", "Everything together"],
      tekst: ["Een goede vraag heeft dus vier delen: wat je wilt, voor wie, waarvoor en in welke vorm. Bijvoorbeeld: ‘leg in vijf korte zinnen uit hoe een zonnepaneel werkt, voor mijn oma die er een wil kopen, zodat ze weet waar ze op moet letten’. Dat typt in een halve minuut en scheelt drie keer opnieuw vragen. Bij een klein vraagje hoeft dit allemaal niet, bij een belangrijke tekst wel.", "So a good question has four parts: what you want, for whom, what for and in what form. For example: ‘explain in five short sentences how a solar panel works, for my grandmother who wants to buy one, so she knows what to watch out for’. That takes half a minute to type and saves asking again three times. For a small question none of this is needed, for an important text it is."],
      bouwer: ["Je hoeft niet alles in één keer goed te hebben. Mist er iets in het antwoord, zeg dan precies wat, en vraag het opnieuw.", "You do not need to get everything right at once. If something is missing in the answer, say exactly what, and ask again."],
      maker: ["Moderne modellen hebben minder last van slordige vragen dan vroeger, maar ontbrekende informatie kunnen ze niet zelf bedenken. Daarom blijven doel, doelgroep en vorm het meeste opleveren, meer dan trucs met speciale woorden.", "Modern models suffer less from sloppy questions than they used to, but they cannot invent missing information themselves. That is why purpose, audience and form keep paying off most, more than tricks with special words."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-vragen",
    kop: ["Wat mist er?", "What is missing?"],
    tekst: ["Zeven stukjes uit vragen aan een chatbot. Zet elk stukje bij wat het vertelt: wat je wilt, voor wie of de vorm.", "Seven bits from questions to a chatbot. Put each bit with what it tells: what you want, for whom or the form."],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom geeft een heel korte vraag vaak een algemeen antwoord?", "Why does a very short question often give a general answer?"],
      opts: [
        ["De chatbot moet raden wat je bedoelt", "The chatbot has to guess what you mean"],
        ["Korte vragen worden minder goed gelezen", "Short questions are read less carefully"],
        ["De chatbot wil niet te veel moeite doen", "The chatbot does not want to make an effort"],
        ["Korte vragen kosten meer stroom", "Short questions use more electricity"]
      ],
      a: 0,
      why: ["Wat je niet typt, moet hij raden, en dan kiest hij het meest gewone antwoord.", "What you do not type, it has to guess, and then it picks the most ordinary answer."]
    },
    {
      q: ["Welke vraag geeft waarschijnlijk het beste antwoord?", "Which question probably gives the best answer?"],
      opts: [
        ["Leg in vijf zinnen een warmtepomp uit, voor een beginner", "Explain a heat pump in five sentences, for a beginner"],
        ["Warmtepomp?", "Heat pump?"],
        ["Vertel echt alles wat je weet over warmtepompen", "Tell really everything you know about heat pumps"],
        ["Is een warmtepomp nou goed of slecht, ja of nee?", "Is a heat pump good or bad then, yes or no?"]
      ],
      a: 0,
      why: ["Die vraag zegt wat je wilt, voor wie en in welke vorm.", "That question says what you want, for whom and in what form."]
    },
    {
      q: ["Welke dingen maken een vraag aan een chatbot duidelijker?", "Which things make a question to a chatbot clearer?"],
      opts: [
        ["Zeggen voor wie het antwoord is", "Saying who the answer is for"],
        ["Zeggen hoe het antwoord eruit moet zien", "Saying what the answer should look like"],
        ["De vraag in hoofdletters typen", "Typing the question in capitals"],
        ["Er alstublieft drie keer bij zetten", "Adding please three times"]
      ],
      a: [0, 1],
      why: ["Doelgroep en vorm geven de chatbot informatie die hij anders moet raden. Hoofdletters en extra beleefdheid voegen niets toe.", "Audience and form give the chatbot information it would otherwise have to guess. Capitals and extra politeness add nothing."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een chatbot weet alleen wat in je vraag staat; de rest moet hij raden.", "A chatbot only knows what is in your question; the rest it has to guess."],
    ["Zeg wat je wilt, voor wie, waarvoor en in welke vorm.", "Say what you want, for whom, what for and in what form."],
    ["Mist er iets in het antwoord, zeg dan precies wat en vraag opnieuw.", "If something is missing in the answer, say exactly what and ask again."]
  ]
});
