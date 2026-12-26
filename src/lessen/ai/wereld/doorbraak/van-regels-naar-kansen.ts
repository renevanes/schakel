import { les } from '../../../les';

export default les({
  slug: "ai-hist-van-regels-naar-kansen",
  titel: ["Van regels naar kansen", "From rules to probabilities"],
  doel: ["Ontdek hoe tellen het won van uitleggen: spraak, vertalen, spam en filmtips gingen beter toen computers kansen leerden uit voorbeelden.", "Discover how counting beat explaining: speech, translation, spam and film tips got better when computers learned probabilities from examples."],
  leer: ["Tussen 1975 en 2010 verdween het woord AI uit de mode, maar het werk ging door onder een andere naam. In plaats van regels van vakmensen kwamen er kansen, geteld in grote stapels voorbeelden. Meer voorbeelden hielpen vaak beter dan slimmere regels.", "Between 1975 and 2010 the word AI went out of fashion, but the work continued under another name. Instead of rules from specialists there came probabilities, counted in large piles of examples. More examples often helped more than smarter rules."],
  kaarten: [
    {
      kop: ["Luisteren door te tellen", "Listening by counting"],
      tekst: ["Hoe laat je een computer verstaan wat iemand zegt? In de jaren zeventig schreven taalkundigen regels over klanken en grammatica. Bij IBM koos het team van Fred Jelinek een andere weg. Zij telden in een berg tekst welke woorden vaak na elkaar komen. Hoor je iets als ik eet een …, dan is appel waarschijnlijker dan kapel, ook als de klank niet duidelijk is. Dat werkte beter dan de regels, hoe slim die ook bedacht waren.", "How do you make a computer understand what someone says? In the 1970s linguists wrote rules about sounds and grammar. At IBM Fred Jelinek’s team chose another way. They counted in a mountain of text which words often follow each other. If you hear something like I eat a …, then pear is more likely than chair, even if the sound is not clear. That worked better than the rules, however cleverly those had been designed."],
      bouwer: ["De computer combineert twee kansen: hoe goed past de klank bij dit woord, en hoe goed past het woord in de zin. Een taalmodel van nu doet dat tweede deel nog steeds, alleen kijkt het veel verder terug.", "The computer combines two probabilities: how well does the sound fit this word, and how well does the word fit the sentence. A language model today still does that second part, only it looks back much further."],
      maker: ["Je zoekt het woord w met de grootste P(klank | w) × P(w). Het eerste deel kwam uit een verborgen Markovmodel, het tweede uit tellingen van woorddrietallen. Zulke modellen bleven tot ongeveer 2010 de standaard voor spraak.", "You look for the word w with the largest P(sound | w) × P(w). The first part came from a hidden Markov model, the second from counts of three words in a row. Such models remained the standard for speech until about 2010."]
    },
    {
      kop: ["Vertalen zonder Frans te kennen", "Translating without knowing French"],
      tekst: ["Rond 1988 probeerde datzelfde IBM iets geks: vertalen uit het Frans, met een team waarin niemand Frans sprak. Ze hadden wel een schat gevonden. Het parlement van Canada schrijft alles op in twee talen, zin voor zin. De computer telde welke Franse en Engelse woorden steeds samen voorkomen. Een vakgenoot vond het geen wetenschap, maar brute kracht. Toch draaiden vertaalsites als Google Translate jaren later op dit idee.", "Around 1988 the same IBM tried something odd: translating from French, with a team in which nobody spoke French. They had found a treasure though. The parliament of Canada writes everything down in two languages, sentence by sentence. The computer counted which French and English words keep occurring together. A colleague in the field called it crude force, not science. Yet years later translation sites such as Google Translate ran on this idea."],
      bouwer: ["Zo’n verzameling zinnen in twee talen heet een parallelle tekst. Ook het Europees Parlement en films met ondertitels leveren die. Voor een taal met weinig teksten, zoals Fries, werkte de methode daarom veel slechter.", "Such a collection of sentences in two languages is called parallel text. The European Parliament and films with subtitles provide it too. For a language with few texts, such as Frisian, the method therefore worked much worse."],
      maker: ["Het begin is een raadsel: weet je de woordparen, dan volgen de kansen, en omgekeerd. Het algoritme begint met een gok en verbetert de twee om en om. Google Translate stapte in 2016 over op neurale netwerken.", "The start is a puzzle: if you know the word pairs, the probabilities follow, and vice versa. The algorithm starts with a guess and improves the two in turn. Google Translate switched to neural networks in 2016."]
    },
    {
      kop: ["Een filter dat van jouw post leert", "A filter that learns from your mail"],
      tekst: ["Rond 2000 zat elke mailbox vol reclame. Met regels hield je dat niet tegen: verbied je het woord gratis, dan schrijft de afzender gra-tis. Toen kwam er een filter dat zelf telt. Elke keer dat jij op spam klikt, onthoudt het welke woorden erin stonden. Komt een nieuw bericht binnen, dan rekent het uit of die woorden vaker in spam zitten of in gewone post. Veranderen de trucs, dan verandert het filter mee. Zo gebruikte bijna iedereen al AI, zonder het zo te noemen.", "Around 2000 every mailbox was full of advertising. You could not stop that with rules: if you ban the word free, the sender writes fr-ee. Then came a filter that counts by itself. Every time you click on spam, it remembers which words were in it. When a new message arrives, it works out whether those words are more often in spam or in ordinary mail. If the tricks change, the filter changes too. So almost everyone was already using AI, without calling it that."],
      bouwer: ["Dit filter heet naar de Engelse dominee Thomas Bayes, die in de achttiende eeuw bedacht hoe je een kans bijstelt met nieuw bewijs. Elk woord schuift de kans een stukje op, naar spam of juist ervandaan.", "This filter is named after the English minister Thomas Bayes, who worked out in the eighteenth century how to adjust a probability with new evidence. Each word moves the probability a little, towards spam or away from it."],
      maker: ["Een naïef Bayes-filter doet alsof woorden los van elkaar voorkomen. Dat klopt niet, maar het werkt verrassend goed. Per woord tel je log(P(woord | spam) ÷ P(woord | gewoon)) op, en boven een drempel gaat het bericht weg.", "A naive Bayes filter pretends that words occur independently. That is not true, but it works surprisingly well. For each word you add log(P(word | spam) ÷ P(word | normal)), and above a threshold the message goes away."]
    },
    {
      kop: ["Wat vinden mensen zoals jij leuk?", "What do people like you enjoy?"],
      tekst: ["In 2006 loofde filmbedrijf Netflix een miljoen dollar uit. Wie kon voorspellen hoeveel sterren iemand aan een film geeft, en wel 10 procent beter dan hun eigen systeem? Iedereen kreeg 100 miljoen beoordelingen om mee te oefenen. Duizenden teams deden mee, en pas na drie jaar was er een winnaar. Die gebruikte geen kennis over films. Hij zocht alleen patronen: mensen die dit goed vonden, vonden dat vaak ook goed.", "In 2006 film company Netflix offered a million dollars. Who could predict how many stars someone gives a film, and do it 10 percent better than their own system? Everyone got 100 million ratings to practise with. Thousands of teams took part, and only after three years was there a winner. It used no knowledge about films. It only looked for patterns: people who liked this often liked that too."],
      bouwer: ["Zo’n open wedstrijd met vaste data bleek een goede manier om vooruit te komen. Iedereen werkt aan hetzelfde en je kunt eerlijk vergelijken. Een paar jaar later liet een wedstrijd met foto’s dat nog duidelijker zien.", "Such an open contest with fixed data turned out to be a good way to make progress. Everyone works on the same thing and you can compare fairly. A few years later a contest with photos showed that even more clearly."],
      maker: ["De winnaar mengde honderden modellen. Eén daarvan geeft elke kijker en elke film een rijtje getallen; hun product voorspelt de sterren. In 2007 bleek ook dat anonieme beoordelingen soms toch bij een persoon te herleiden waren.", "The winner blended hundreds of models. One of them gives every viewer and every film a row of numbers; their product predicts the stars. In 2007 it also turned out that anonymous ratings could sometimes be traced back to a person."]
    },
    {
      kop: ["De bittere les", "The bitter lesson"],
      tekst: ["In 2019 keek onderzoeker Rich Sutton terug op zeventig jaar AI. Steeds zag hij hetzelfde gebeuren. Onderzoekers stoppen hun eigen kennis in een programma, en dat helpt even. Daarna wint een simpelere methode die met meer rekenkracht en meer voorbeelden gewoon blijft groeien. Bij schaken, go, spraak en foto’s ging het zo. Hij noemde het een bittere les, want niemand hoort graag dat zijn jarenlange vakkennis minder telt dan een snellere computer.", "In 2019 researcher Rich Sutton looked back on seventy years of AI. Again and again he saw the same thing happen. Researchers put their own knowledge into a program, and that helps for a while. Then a simpler method wins that just keeps growing with more computing power and more examples. That is how it went with chess, go, speech and photos. He called it a bitter lesson, because nobody likes to hear that years of expertise count for less than a faster computer."],
      bouwer: ["Niet iedereen is het ermee eens. Slimme bouw telt ook: zonder kijken in stukjes of aandacht had al die rekenkracht minder opgeleverd. En meer rekenen kost stroom en geld, dus voor een klein apparaat blijft kennis handig.", "Not everyone agrees. Clever design counts too: without looking in small pieces or attention, all that computing power would have led to less. And more computing costs electricity and money, so for a small device knowledge remains useful."],
      maker: ["Sutton noemt twee methoden die met rekenkracht meegroeien: zoeken en leren. Schaken won door zoeken, spraak door leren, go door allebei. Modellen die eerst nadenken voegen aan leren weer zoeken tijdens het antwoorden toe.", "Sutton names two methods that grow with computing power: search and learning. Chess was won by search, speech by learning, go by both. Models that think first add search during answering to learning again."]
    }
  ],
  proef: {
    w: "ai-hist-van-regels-naar-kansen-p",
    kop: ["Proefje: spam of niet?", "Try it: spam or not?"],
    tekst: ["Het filter heeft geteld welke woorden vaak in spam zitten. Welke kant schuift elk stukje op?", "The filter has counted which words are often in spam. Which way does each piece move?"],
    opdracht: ["Leg elk stukje tekst bij spam of bij gewone post.", "Put each piece of text with spam or with ordinary mail."]
  },
  vragen: [
    {
      q: ["Hoe kon het team van IBM uit het Frans vertalen zonder Frans te kennen?", "How could the IBM team translate from French without knowing French?"],
      opts: [
        ["Het telde woorden in teksten die in twee talen bestonden", "It counted words in texts that existed in two languages"],
        ["Het liet elke zin eerst controleren door het parlement van Canada", "It first had every sentence checked by the parliament of Canada"],
        ["Het gebruikte een woordenboek met plaatjes", "It used a dictionary with pictures"],
        ["Het vertaalde alleen namen en getallen", "It only translated names and numbers"]
      ],
      a: 0,
      why: ["Woorden die steeds in dezelfde zinnenparen opduiken, horen waarschijnlijk bij elkaar.", "Words that keep turning up in the same pairs of sentences probably belong together."]
    },
    {
      q: ["Waarom werkt een lerend spamfilter beter dan een lijst verboden woorden?", "Why does a learning spam filter work better than a list of banned words?"],
      opts: [
        ["Het verandert mee als de afzenders nieuwe trucs bedenken", "It changes along when the senders think up new tricks"],
        ["Het leest elk bericht hardop voor aan een medewerker van de mailbox", "It reads every message aloud to someone who works for the mailbox"],
        ["Het gooit gewoon alle post weg", "It simply throws away all mail"],
        ["Het kent alle afzenders van de wereld", "It knows all senders in the world"]
      ],
      a: 0,
      why: ["Jouw klik op spam is een nieuw voorbeeld. Een vaste lijst blijft zoals hij is.", "Your click on spam is a new example. A fixed list stays as it is."]
    },
    {
      q: ["Wat bedoelt Sutton met de bittere les?", "What does Sutton mean by the bitter lesson?"],
      opts: [
        ["Methoden die met rekenkracht meegroeien winnen op de lange duur", "Methods that grow with computing power win in the long run"],
        ["AI werkt pas goed als er heel veel regels van vakmensen in zitten", "AI only works well once it contains a great many rules from specialists"],
        ["Computers zijn te duur voor onderzoek", "Computers are too expensive for research"],
        ["Onderzoek naar AI heeft geen zin", "Research into AI is pointless"]
      ],
      a: 0,
      why: ["Bij schaken, go, spraak en foto’s ging het telkens zo.", "With chess, go, speech and photos it went that way every time."]
    }
  ],
  kern: [
    ["Vanaf de jaren zeventig verving tellen in voorbeelden de regels van vakmensen.", "From the 1970s counting in examples replaced the rules of specialists."],
    ["Spamfilters en filmtips waren al lerende AI, lang voor de chatbot.", "Spam filters and film tips were learning AI, long before the chatbot."],
    ["Methoden die met meer rekenkracht meegroeien, winnen vaak.", "Methods that grow with more computing power often win."]
  ]
});
