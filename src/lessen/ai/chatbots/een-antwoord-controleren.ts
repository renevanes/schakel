import { les } from '../../les.ts';

export default les({
  slug: "ai-een-antwoord-controleren",
  titel: ["Een antwoord controleren", "Checking an answer"],
  doel: ["Leer stap voor stap nagaan of een antwoord van een chatbot klopt, met een bron ernaast.", "Learn step by step to check whether a chatbot’s answer is right, with a source next to it."],
  leer: ["Een vlot antwoord kan verzonnen zijn. Leg elke bewering naast een betrouwbare bron en houd alleen wat je terugvindt.", "A smooth answer can be made up. Put every claim next to a reliable source and keep only what you find back."],
  kaarten: [
    {
      kop: ["Waarom controleren?", "Why check?"],
      tekst: ["Je weet nu hoe een chatbot schrijft: stukje voor stukje, steeds het stukje dat goed past. Een zin die goed past, hoeft niet waar te zijn. Een chatbot kan een jaartal, een getal of een naam verzinnen, en dat net zo zeker opschrijven als iets wat wel klopt. Aan de toon zie je het verschil niet. Het goede nieuws: met drie vaste stappen kom je er bijna altijd achter, en na een paar keer gaan ze vanzelf.", "You now know how a chatbot writes: piece by piece, always the piece that fits well. A sentence that fits well does not have to be true. A chatbot can make up a year, a number or a name, and write it down just as confidently as something that is right. You cannot hear the difference in the tone. The good news: with three fixed steps you nearly always find out, and after a few times they come naturally."],
      bouwer: ["Een taalmodel geeft de waarschijnlijkste tekst, niet de ware. Verzonnen feiten heten hallucinaties. Ze komen vaker voor bij weinig bekende onderwerpen, precieze getallen en bronvermeldingen.", "A language model gives the most likely text, not the true one. Made-up facts are called hallucinations. They happen more often with little-known topics, exact numbers and citations."],
      maker: ["Hallucinaties ontstaan onder andere doordat training beloont dat het model altijd een vlot antwoord geeft, ook als het het niet weet. Modellen worden steeds vaker getraind om onzekerheid te melden, maar het risico is niet weg.", "Hallucinations arise partly because training rewards the model for always giving a smooth answer, even when it does not know. Models are increasingly trained to report uncertainty, but the risk has not gone away."]
    },
    {
      kop: ["Stap 1: knip het antwoord in beweringen", "Step 1: cut the answer into claims"],
      tekst: ["Een antwoord bestaat uit losse beweringen. Neem: De Afsluitdijk is 32 kilometer lang, werd in 1932 gesloten en is de langste dijk ter wereld. Dat zijn drie beweringen: de lengte, het jaar en de langste ter wereld. Elke bewering controleer je apart. Eén ware zin maakt de andere niet waar. Onderstreep ze desnoods met een pen, dan zie je meteen hoeveel er eigenlijk beweerd wordt.", "An answer is made of separate claims. Take: The Afsluitdijk is 32 kilometres long, was closed in 1932 and is the longest dyke in the world. Those are three claims: the length, the year and the longest in the world. You check each claim separately. One true sentence does not make the others true. Underline them with a pen if need be, and you see at once how much is actually being claimed."],
      bouwer: ["Splits een antwoord in kleine, controleerbare beweringen: één feit per bewering. Let vooral op getallen, jaartallen, namen, citaten en woorden als altijd, nooit en grootste.", "Split an answer into small, checkable claims: one fact per claim. Pay special attention to numbers, years, names, quotes and words like always, never and biggest."],
      maker: ["Systemen die antwoorden automatisch nakijken doen hetzelfde: ze splitsen een tekst in atomaire beweringen en zoeken per bewering bewijs. Zo meet men ook hoe feitelijk een model is.", "Systems that check answers automatically do the same: they split a text into atomic claims and look for evidence per claim. That is also how people measure how factual a model is."]
    },
    {
      kop: ["Stap 2: zoek een goede bron", "Step 2: find a good source"],
      tekst: ["Zoek elke bewering op bij een bron die het kan weten. Voor de Afsluitdijk is dat bijvoorbeeld een museum of Rijkswaterstaat, dat de dijk beheert. Een bron is beter als je weet wie hem schreef, als hij zegt waar hij het vandaan heeft, en als hij niets aan je wil verkopen. Een andere chatbot is geen bron. Vind je er twee die los van elkaar hetzelfde zeggen, dan zit je goed.", "Look up each claim at a source that can know. For the Afsluitdijk that is for example a museum or the government agency that manages the dyke. A source is better if you know who wrote it, if it says where it got its information, and if it is not trying to sell you something. Another chatbot is not a source. If you find two that independently say the same, you are fine."],
      bouwer: ["Een primaire bron is de oorsprong van het feit: de beheerder, de onderzoeker, het officiële document. Een secundaire bron vertelt het na, zoals een nieuwsbericht of encyclopedie. Kijk wie de maker is, wanneer het geschreven is en of er bronnen bij staan.", "A primary source is the origin of the fact: the manager, the researcher, the official document. A secondary source retells it, like a news item or an encyclopedia. Check who the maker is, when it was written and whether sources are given."],
      maker: ["Zoekende chatbots geven vaak links. Controleer of de link bestaat én of de bewering er echt staat: modellen plakken soms een echte link onder een verzonnen detail. Vergelijk bij twijfel twee bronnen die niet van elkaar overschrijven.", "Search-enabled chatbots often give links. Check that the link exists and that the claim is really there: models sometimes stick a real link under a made-up detail. When in doubt, compare two sources that do not copy from each other."]
    },
    {
      kop: ["Stap 3: vergelijk precies", "Step 3: compare exactly"],
      tekst: ["Leg de bewering naast de bron, woord voor woord. Staat er 32 kilometer? Staat er 1932? Staat er dat het de langste dijk ter wereld is? Als de bron alleen de lengte en het jaar noemt, dan klopt de rest misschien wel, maar je weet het niet. Wat je niet terugvindt, gebruik je niet als feit. Zo houd je soms maar de helft over, maar op die helft kun je dan wel bouwen.", "Put the claim next to the source, word for word. Does it say 32 kilometres? Does it say 1932? Does it say it is the longest dyke in the world? If the source only mentions the length and the year, the rest may be right, but you do not know. What you cannot find back, you do not use as a fact. That way you sometimes keep only half, but on that half you can build."],
      bouwer: ["Een bewering is bevestigd als de bron precies hetzelfde zegt. Lijkt het er alleen op, of zegt de bron er niets over, dan is de bewering niet bevestigd. Niet bevestigd is iets anders dan fout, maar je gebruikt het niet.", "A claim is confirmed if the source says exactly the same. If it only looks similar, or the source says nothing about it, the claim is not confirmed. Not confirmed is different from wrong, but you do not use it."],
      maker: ["Let op kleine verschuivingen: bijna 32 wordt 32, ongeveer wordt precies, één van de langste wordt de langste. Zulke verschillen ontstaan vaak bij samenvatten, ook bij mensen. Noteer per bewering: bevestigd, tegengesproken of niet te vinden.", "Watch for small shifts: almost 32 becomes 32, about becomes exactly, one of the longest becomes the longest. Such differences often arise when summarising, also with people. Note for each claim: confirmed, contradicted or not found."]
    },
    {
      kop: ["Wanneer is het belangrijk?", "When does it matter?"],
      tekst: ["Voor een gedichtje of een idee voor een feestje hoef je niets te controleren. Voor een spreekbeurt, een werkstuk, je gezondheid, geld of een nieuwsbericht dat je wilt doorsturen wel. Hoe meer ervan afhangt, hoe beter je controleert. En wat je zelf niet kunt nagaan, vraag je aan iemand die het wel weet. Zo gaat je tijd naar waar hij echt telt.", "For a little poem or an idea for a party you do not need to check anything. For a presentation, a project, your health, money or a news item you want to pass on, you do. The more depends on it, the better you check. And what you cannot check yourself, you ask someone who does know. That way your time goes where it counts."],
      bouwer: ["Controleer naar verhouding: hoe groter de gevolgen van een fout, hoe grondiger. Bij gezondheid, recht en geld vraag je altijd ook een mens met verstand van zaken, zoals een arts of een docent.", "Check in proportion: the bigger the consequences of a mistake, the more thorough. For health, law and money always also ask a person who knows the subject, like a doctor or a teacher."],
      maker: ["Organisaties leggen dit vast in werkafspraken: welke taken een mens altijd naloopt, en wie verantwoordelijk is voor het eindresultaat. Wie AI-tekst publiceert, blijft zelf verantwoordelijk voor de inhoud, net als bij tekst van een collega.", "Organisations put this in working agreements: which tasks a person always reviews, and who is responsible for the final result. Whoever publishes AI text stays responsible for its content, just as with text from a colleague."]
    },
    {
      kop: ["Een voorbeeld: twee van de drie", "An example: two out of three"],
      tekst: ["Kijk de Afsluitdijk na. De lengte, 32 kilometer, klopt. Het jaar 1932 klopt ook: in mei dat jaar ging het laatste gat dicht. Maar de langste dijk ter wereld? Nee: in Zuid-Korea ligt sinds 2010 een zeedijk van ruim 33 kilometer. Twee ware beweringen maakten de derde geloofwaardig, maar hij klopte niet. Zo werken goede smoesjes trouwens ook.", "Check the Afsluitdijk. The length, 32 kilometres, is right. The year 1932 is right too: in May that year the last gap was closed. But the longest dam in the world? No: in South Korea there has been a sea wall of over 33 kilometres since 2010. Two true claims made the third believable, but it was not right. That is how good excuses work too."],
      bouwer: ["Dat is typisch voor een taalmodel: een bewering die vroeger waar was, of die vaak geschreven werd, blijft hangen. Controleer daarom vooral woorden als grootste, eerste, langste en altijd.", "That is typical of a language model: a claim that used to be true, or that was often written, sticks. So check especially words like biggest, first, longest and always."],
      maker: ["De dijk in Zuid-Korea is de Saemangeum-zeewering, ruim 33 kilometer, gesloten in 2006 en klaar in 2010. Overtreffende trappen veranderen in de tijd, terwijl het model ze leerde uit oudere teksten.", "The dam in South Korea is the Saemangeum Seawall, over 33 kilometres, closed in 2006 and completed in 2010. Superlatives change over time, while the model learned them from older texts."]
    },
    {
      kop: ["Kijk ook naar de bron zelf", "Also look at the source itself"],
      tekst: ["Een bron vinden is één ding, maar is die bron te vertrouwen? Een handige gewoonte: open een nieuw tabblad en zoek op wie er achter de website zit. Wat zeggen anderen over die organisatie? Een site met een deftige naam kan van een bedrijf zijn dat iets wil verkopen. Het kost een halve minuut, en mensen die voor hun werk feiten controleren beginnen er altijd mee. Pas daarna lezen ze wat er op de site zelf staat.", "Finding a source is one thing, but can that source be trusted? A handy habit: open a new tab and look up who is behind the website. What do others say about that organisation? A site with an official-sounding name can belong to a company that wants to sell something. It takes half a minute, and people who check facts for a living always start with it. Only then do they read what the site itself says."],
      bouwer: ["Feitencheckers doen dit altijd: ze lezen niet eerst de hele pagina, maar kijken eerst opzij, naar wat anderen over de bron schrijven. Dat heet zijwaarts lezen.", "Fact checkers always do this: they do not read the whole page first, but first look sideways, at what others write about the source. That is called lateral reading."],
      maker: ["Onderzoek van Stanford (2017) liet zien dat professionele feitencheckers betrouwbaarheid sneller en beter inschatten dan hoogleraren, juist door de bron snel te verlaten en elders te controleren.", "Research from Stanford (2017) showed that professional fact checkers judged reliability faster and better than professors, precisely by leaving the source quickly and checking elsewhere."]
    }
  ],
  proef: {
    w: "controleer",
    kop: ["Proefje: leg het antwoord naast de bron", "Try it: put the answer next to the source"],
    tekst: ["Een chatbot gaf vier beweringen over de Afsluitdijk. Lees de bron en kies bij elke bewering of hij erin staat.", "A chatbot gave four claims about the Afsluitdijk. Read the source and choose for each claim whether it is in there."],
    opdracht: ["Zet alle vier de beweringen goed.", "Sort all four claims correctly."]
  },
  vragen: [
    {
      q: ["Een chatbot klinkt heel zeker. Wat zegt dat over het antwoord?", "A chatbot sounds very sure. What does that say about the answer?"],
      opts: [
        ["Niets: verzonnen tekst klinkt net zo zeker", "Nothing: made-up text sounds just as sure"],
        ["Dat het zeker klopt, anders twijfelt hij wel", "That it is certainly right, or it would hesitate"],
        ["Dat het model het ergens heeft opgezocht", "That the model looked it up somewhere"],
        ["Dat een mens het heeft nagekeken", "That a person has checked it"]
      ],
      a: 0,
      why: ["Het model kiest stukjes die goed passen. De toon zegt niets over de waarheid.", "The model picks pieces that fit well. The tone says nothing about the truth."]
    },
    {
      q: ["Zet de stappen om een antwoord van een chatbot te controleren op volgorde.", "Put the steps for checking a chatbot’s answer in order."],
      opts: [
        ["Knip het antwoord in losse beweringen", "Cut the answer into separate claims"],
        ["Zoek per bewering een bron die het kan weten", "Find a source for each claim that can know it"],
        ["Leg de bewering woord voor woord naast de bron", "Put the claim next to the source word for word"],
        ["Gebruik alleen wat je terugvond als feit", "Only use what you found back as a fact"]
      ],
      why: ["Eén ware zin maakt de rest niet waar, dus controleer je elke bewering apart. Wat je niet terugvindt in een goede bron, gebruik je niet als feit.", "One true sentence does not make the rest true, so you check each claim separately. What you do not find in a good source, you do not use as a fact."],
      kind: "order"
    },
    {
      q: ["De bron noemt de lengte en het jaar, maar niets over de langste ter wereld. Wat doe je met die bewering?", "The source mentions the length and the year, but nothing about the longest in the world. What do you do with that claim?"],
      opts: [
        ["Niet als feit gebruiken, tot je het ergens terugvindt", "Not use it as a fact, until you find it somewhere"],
        ["Gewoon gebruiken, want de rest uit die bron klopte ook", "Just use it, because the rest of that source was right"],
        ["Opschrijven als fout, want het staat niet in de bron", "Write it down as wrong, since it is not in the source"],
        ["Het jaartal ook weglaten", "Leave out the year as well"]
      ],
      a: 0,
      why: ["Niet gevonden is niet hetzelfde als fout, maar je weet het niet.", "Not found is not the same as wrong, but you do not know."]
    },
    {
      q: ["Welke is géén goede bron voor een feit?", "Which is not a good source for a fact?"],
      opts: [
        ["Een andere chatbot", "Another chatbot"],
        ["De organisatie die het zelf beheert", "The organisation that manages it"],
        ["Een museum over het onderwerp", "A museum about the topic"],
        ["Een encyclopedie met bronvermelding", "An encyclopedia with references"]
      ],
      a: 0,
      why: ["Een andere chatbot kan net zo goed verzinnen.", "Another chatbot can make things up just as easily."]
    }
  ],
  kern: [
    ["Een vlot antwoord kan verzonnen zijn.", "A smooth answer can be made up."],
    ["Knip het antwoord in losse beweringen en zoek elke bewering op bij een goede bron.", "Split the answer into separate claims and look each one up in a good source."],
    ["Houd alleen wat je terugvindt, zeker bij werkstukken, gezondheid of geld.", "Keep only what you can find again, especially for school work, health or money."]
  ]
});
