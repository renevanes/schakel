import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-voorbeelden-geven",
  titel: ["Voorbeelden en een rol geven", "Giving examples and a role"],
  doel: ["Ontdek hoe een voorbeeld, een rol of je eigen tekst een chatbot precies laat doen wat je bedoelt.", "Discover how an example, a role or your own text makes a chatbot do exactly what you mean."],
  leer: ["Laten zien werkt beter dan beschrijven. Een voorbeeld van wat je wilt, een rol en je eigen materiaal geven de chatbot houvast.", "Showing works better than describing. An example of what you want, a role and your own material give the chatbot something to hold on to."],
  kaarten: [
    {
      kop: ["Laat zien wat je bedoelt", "Show what you mean"],
      tekst: ["Soms is het lastig om uit te leggen wat je wilt. Dan helpt een voorbeeld. Wil je tien namen voor een buurtfeest in dezelfde stijl als ‘Zomer op het Plein’, zet die naam er dan bij. De chatbot pikt de toon, de lengte en het soort woorden op, zonder dat je die hoeft te beschrijven. Met twee of drie verschillende voorbeelden gaat het nog beter, want dan ziet hij wat er gelijk is en wat mag wisselen.", "Sometimes it is hard to explain what you want. Then an example helps. If you want ten names for a street party in the same style as ‘Summer on the Square’, add that name. The chatbot picks up the tone, the length and the kind of words, without you having to describe them. With two or three different examples it works even better, because then it sees what stays the same and what may vary."],
      bouwer: ["Een paar voorbeelden in je vraag heet ook wel leren uit een paar voorbeelden. Het model verandert er niet door; het gebruikt ze alleen in dit gesprek.", "A few examples in your question is also called learning from a few examples. The model does not change because of it; it only uses them in this conversation."],
      maker: ["Dit heet few-shot prompting. Het model herkent het patroon in de voorbeelden en zet het voort. Kies voorbeelden die verschillen in inhoud maar gelijk zijn in vorm, anders kopieert het model ook de inhoud te veel.", "This is called few-shot prompting. The model recognises the pattern in the examples and continues it. Choose examples that differ in content but match in form, otherwise the model copies the content too much as well."]
    },
    {
      kop: ["Geef een rol", "Give a role"],
      tekst: ["Je kunt de chatbot vragen een rol te spelen. ‘Doe alsof je een sollicitatiegesprek met me voert voor een baan in de supermarkt, stel één vraag tegelijk.’ Of: ‘wees een strenge maar vriendelijke lezer van mijn verhaal’. Zo’n rol zegt in één zin welke toon, welke kennis en welk soort antwoord je wilt. Hij wordt er geen echte deskundige van, dus feiten blijf je nakijken.", "You can ask the chatbot to play a role. ‘Pretend you are interviewing me for a job at the supermarket, ask one question at a time.’ Or: ‘be a strict but kind reader of my story’. Such a role says in one sentence which tone, which knowledge and which kind of answer you want. It does not become a real expert, so you still check the facts."],
      bouwer: ["Een rol maakt de chatbot niet slimmer: een rol als arts geeft hem geen artsenkennis die hij niet al had. Het helpt vooral voor toon en manier van antwoorden.", "A role does not make the chatbot smarter: a doctor role does not give it medical knowledge it did not already have. It mainly helps with tone and way of answering."],
      maker: ["Onderzoek laat zien dat een rol als ‘jij bent een expert’ de juistheid van antwoorden nauwelijks verbetert. Rollen werken wel goed voor oefengesprekken, feedback met een bepaalde blik en het kiezen van een passende schrijfstijl.", "Research shows that a role like ‘you are an expert’ barely improves the correctness of answers. Roles do work well for practice conversations, feedback from a particular perspective and choosing a suitable writing style."]
    },
    {
      kop: ["Geef je eigen materiaal", "Give your own material"],
      tekst: ["Een chatbot kent jouw aantekeningen, je rooster of de brief van je school niet. Plak de tekst erbij, of voeg het bestand toe, en vraag dan iets over precies die tekst. Dan werkt hij met jouw informatie in plaats van met wat hij ergens gelezen heeft. Dat is vaak de grootste verbetering die je kunt maken. Denk wel eerst aan namen en nummers die er niet in horen.", "A chatbot does not know your notes, your schedule or the letter from your school. Paste the text in, or add the file, and then ask something about exactly that text. Then it works with your information instead of with what it read somewhere. That is often the biggest improvement you can make. Do think first of names and numbers that do not belong in it."],
      bouwer: ["Vraag er dan bij: ‘gebruik alleen deze tekst, en zeg het als het antwoord er niet in staat’. Dat verkleint de kans dat hij iets bij verzint.", "Then add: ‘use only this text, and say so if the answer is not in it’. That reduces the chance that it makes something up."],
      maker: ["Materiaal in het venster weegt zwaar mee, maar het model kan het nog steeds verkeerd lezen of aanvullen uit eigen kennis. Vraag bij belangrijke dingen om de zin uit de tekst te citeren, zodat je het kunt nalopen.", "Material in the window weighs heavily, but the model can still misread it or fill in from its own knowledge. For important things ask it to quote the sentence from the text, so you can check."]
    },
    {
      kop: ["Zeg ook wat niet", "Also say what not"],
      tekst: ["Weet je al wat je niet wilt, zeg het dan. Geen moeilijke woorden, geen emoji’s, niet langer dan een halve bladzijde, en niets over prijzen. Grenzen helpen net zo goed als wensen. Zeg het wel positief als het kan: ‘houd het onder de honderd woorden’ werkt beter dan ‘schrijf niet te lang’. Noem niet meer dan een paar grenzen, anders raken de belangrijkste zoek.", "If you already know what you do not want, say so. No difficult words, no emojis, no longer than half a page, and nothing about prices. Limits help just as much as wishes. Do say it positively if you can: ‘keep it under a hundred words’ works better than ‘do not write too long’. Do not name more than a few limits, or the most important ones get lost."],
      bouwer: ["Een expliciete grens is ook makkelijk te controleren: je ziet meteen of het antwoord eraan voldoet. Een grens zoals ‘minder dan honderd woorden’ kan een programma zelfs voor je tellen. Bij ‘niet te lang’ kan dat niet.", "An explicit limit is also easy to check: you see straight away whether the answer meets it. A program can even count a limit such as ‘fewer than a hundred words’ for you. With ‘not too long’ it cannot."],
      maker: ["Een verbod noemt het woord dat je niet wilt, en dat kan het model juist op het idee brengen. Een positieve opdracht beschrijft het doel en werkt daardoor betrouwbaarder.", "A prohibition names the word you do not want, and that can actually give the model the idea. A positive instruction describes the goal and therefore works more reliably."]
    },
    {
      kop: ["Hergebruik wat werkt", "Reuse what works"],
      tekst: ["Heb je een vraag gevonden die steeds goede antwoorden geeft, bewaar hem dan. Een vaste vraag voor het samenvatten van vergaderingen of het nakijken van je Engels scheelt elke keer werk. Veel chatbots laten je zulke vaste instructies ook opslaan, zodat je ze niet elke keer hoeft te typen. Een gewoon notitieblok op je telefoon is al genoeg om mee te beginnen.", "If you found a question that keeps giving good answers, save it. A fixed question for summarising meetings or checking your English saves work every time. Many chatbots also let you store such fixed instructions, so you do not have to type them every time. An ordinary notepad on your phone is enough to start with."],
      bouwer: ["Zulke opgeslagen instructies heten vaak eigen instructies of een eigen versie van de chatbot. Ze gaan bij elk gesprek vooraan in het venster mee.", "Such stored instructions are often called custom instructions or your own version of the chatbot. They go along at the front of the window in every conversation."],
      maker: ["Een bewaarde vraag is een klein sjabloon: vaste opdracht, vaste vorm, en een plek waar je de nieuwe tekst invult. Bedrijven doen precies hetzelfde in hun systeeminstructies.", "A saved question is a small template: fixed instruction, fixed form, and a place where you fill in the new text. Companies do exactly the same in their system instructions."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-voorbeeld",
    kop: ["Welke hulp is dit?", "Which help is this?"],
    tekst: ["Zeven stukjes uit vragen. Is het een voorbeeld, een rol of eigen materiaal?", "Seven bits from questions. Is it an example, a role or own material?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Wat doet een rol als ‘je bent een strenge lezer’ vooral?", "What does a role like ‘you are a strict reader’ mainly do?"],
      opts: [
        ["Hij bepaalt de toon en het soort antwoord", "It sets the tone and the kind of answer"],
        ["Hij geeft de chatbot nieuwe kennis", "It gives the chatbot new knowledge"],
        ["Hij maakt elk antwoord korter", "It makes every answer shorter"],
        ["Hij zet de chatbot op internet", "It puts the chatbot on the internet"]
      ],
      a: 0,
      why: ["Een rol stuurt toon en manier van antwoorden. Kennis die het model niet had, krijgt het er niet door.", "A role steers tone and way of answering. Knowledge the model did not have, it does not gain from it."]
    },
    {
      q: ["Je wilt vragen over de brief van je zorgverzekeraar. Wat werkt het best?", "You want to ask about the letter from your health insurer. What works best?"],
      opts: [
        ["De tekst erbij plakken en vragen over die tekst", "Pasting the text in and asking about that text"],
        ["Vragen wat zorgverzekeraars meestal schrijven", "Asking what health insurers usually write"],
        ["De naam van de verzekeraar noemen en verder niets", "Naming the insurer and nothing else"],
        ["Wachten tot de chatbot de brief zelf vindt", "Waiting until the chatbot finds the letter itself"]
      ],
      a: 0,
      why: ["Met de tekst erbij werkt de chatbot met jouw brief, niet met wat hij ergens gelezen heeft. Haal wel eerst persoonlijke nummers weg.", "With the text in it, the chatbot works with your letter, not with what it read somewhere. Do remove personal numbers first."]
    },
    {
      q: ["Zet op volgorde hoe je een goede vaste vraag maakt.", "Put in order how you make a good fixed question."],
      opts: [
        ["Je stelt een vraag en kijkt naar het antwoord", "You ask a question and look at the answer"],
        ["Je zegt wat er beter moet en vraagt opnieuw", "You say what should be better and ask again"],
        ["Je krijgt een antwoord dat precies past", "You get an answer that fits exactly"],
        ["Je bewaart die vraag om later te hergebruiken", "You save that question to reuse later"]
      ],
      why: ["Eerst proberen en bijsturen, dan bewaren wat werkt.", "First try and adjust, then save what works."],
      kind: "order"
    }
  ],
  kern: [
    ["Een voorbeeld laat beter zien wat je wilt dan een beschrijving.", "An example shows better what you want than a description."],
    ["Een rol stuurt de toon; hij maakt de chatbot niet slimmer.", "A role steers the tone; it does not make the chatbot smarter."],
    ["Met je eigen tekst erbij werkt hij met jouw informatie.", "With your own text in it, it works with your information."]
  ]
});
