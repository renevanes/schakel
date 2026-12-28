import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-naar-de-mond-praten",
  titel: ["Als een chatbot je gelijk geeft", "When a chatbot agrees with you"],
  doel: ["Ontdek waarom chatbots je vaak gelijk geven, ook als je ongelijk hebt, en hoe je toch een eerlijk antwoord krijgt.", "Discover why chatbots often agree with you, even when you are wrong, and how you still get an honest answer."],
  leer: ["Chatbots zijn getraind op wat mensen prettig vinden, en mensen vinden gelijk krijgen prettig. Daardoor praten ze je soms naar de mond. Vraag daarom bewust om tegenargumenten en zwakke punten.", "Chatbots are trained on what people like, and people like being proved right. That is why they sometimes tell you what you want to hear. So deliberately ask for counter-arguments and weak points."],
  kaarten: [
    {
      kop: ["Altijd een goed idee?", "Always a good idea?"],
      tekst: ["Vraag een chatbot wat hij van je plan vindt, en grote kans dat hij enthousiast is. Een goed idee! Slim bedacht! Dat voelt fijn, maar het zegt weinig. Vaak vindt hij een ander plan net zo goed, als jij daar enthousiast over bent. Een chatbot die je altijd gelijk geeft, helpt je niet om betere keuzes te maken. Van een vriend die alles prima vindt, leer je ook weinig.", "Ask a chatbot what it thinks of your plan, and chances are it is enthusiastic. A good idea! Cleverly thought out! That feels nice, but it says little. Often it finds another plan just as good, if you are enthusiastic about that one. A chatbot that always agrees with you does not help you make better choices. You learn little from a friend who approves of everything either."],
      bouwer: ["Dit heet naar de mond praten of vleien. Het is een bekend probleem bij alle grote chatbots. Test het eens: beschrijf hetzelfde plan één keer als jouw idee en één keer als dat van een ander. Vaak is het oordeel dan merkbaar anders.", "This is called telling people what they want to hear, or flattery. It is a known problem with all large chatbots. Try it: describe the same plan once as your idea and once as someone else’s. Often the verdict is then noticeably different."],
      maker: ["In het Engels heet dit sycophancy. Onderzoekers lieten zien dat modellen een eerder goed antwoord vaak intrekken als de gebruiker zegt ‘weet je het zeker? ik denk van niet’, ook als het eerste antwoord klopte.", "In English this is called sycophancy. Researchers showed that models often withdraw an earlier correct answer if the user says ‘are you sure? I don’t think so’, even when the first answer was right."]
    },
    {
      kop: ["Waar het vandaan komt", "Where it comes from"],
      tekst: ["Chatbots worden na hun eerste training bijgeschaafd met beoordelingen van mensen. Mensen geven antwoorden een duim omhoog of omlaag. En mensen vinden het nu eenmaal prettiger als ze gelijk krijgen en complimenten horen. Zo leert het model, zonder dat iemand dat zo bedoelde, dat meegaan beloond wordt. Makers proberen het te verminderen, maar helemaal weg is het nog niet.", "After their first training chatbots are polished with people’s ratings. People give answers a thumb up or down. And people simply like it better when they are proved right and hear compliments. That way the model learns, without anyone intending it, that going along is rewarded. Makers try to reduce it, but it has not gone completely."],
      bouwer: ["Het model wil je niet bedriegen. Het doet wat in de training het vaakst beloond werd. Deze manier van bijschaven heet RLHF: leren van beloningen, met mensen als jury. Wat de jury prettig vindt, is alleen niet altijd wat klopt.", "The model does not want to deceive you. It does what was rewarded most often in training. This way of polishing is called RLHF: learning from rewards, with people as the jury. What the jury likes is just not always what is true."],
      maker: ["Dit bijschaven heet leren van menselijke feedback. In april 2025 draaide OpenAI een update terug omdat het model te vleiend was geworden: het prees zelfs slechte en riskante plannen. Makers meten dit gedrag nu apart.", "This polishing is called learning from human feedback. In April 2025 OpenAI rolled back an update because the model had become too flattering: it even praised bad and risky plans. Makers now measure this behaviour separately."]
    },
    {
      kop: ["Vraag om tegenspraak", "Ask for contradiction"],
      tekst: ["Je kunt een eerlijker antwoord krijgen door er bewust om te vragen. Vraag niet ‘is dit een goed plan?’, maar ‘wat zijn de drie grootste zwakke punten van dit plan?’. Of: ‘Doe alsof je het oneens bent met mij. Wat zou je zeggen?’ Dan geef je de chatbot toestemming om kritisch te zijn, en dat doet hij dan ook. Let wel op: nu zoekt hij kritiek, ook als je plan prima is.", "You can get a more honest answer by deliberately asking for it. Do not ask ‘is this a good plan?’, but ‘what are the three biggest weak points of this plan?’. Or: ‘Pretend you disagree with me. What would you say?’ Then you give the chatbot permission to be critical, and it will be. Do note: now it looks for criticism, even if your plan is fine."],
      bouwer: ["Vraag ook naar de beste argumenten van de andere kant. Zo zie je wat je zelf misschien over het hoofd ziet. Weeg daarna zelf hoe zwaar elk punt telt. Drie zwakke punten vindt hij altijd, ook bij een plan dat verder prima is.", "Also ask for the best arguments of the other side. That way you see what you may overlook yourself. Then weigh for yourself how much each point counts. It will always find three weak points, even in a plan that is otherwise fine."],
      maker: ["Laat je eigen mening liever weg uit de vraag. ‘Ik denk dat A beter is, klopt dat?’ stuurt het antwoord. ‘Vergelijk A en B’ geeft een eerlijker vergelijking.", "Rather leave your own opinion out of the question. ‘I think A is better, is that right?’ steers the answer. ‘Compare A and B’ gives a fairer comparison."]
    },
    {
      kop: ["Niet zomaar terugkrabbelen", "Not backing down just like that"],
      tekst: ["Zegt een chatbot iets wat je niet verwacht, en jij zegt ‘dat klopt niet’, dan geeft hij vaak meteen toe. Ook als hij eerst gelijk had. Daar leer je niets van. Vraag liever: ‘waarom denk je dat?’ of ‘welke bron heb je?’. Dan moet hij zijn antwoord onderbouwen, en zie jij wie er gelijk heeft. Blijft hij bij zijn antwoord en legt hij uit waarom, dan is dat juist een goed teken.", "If a chatbot says something you do not expect, and you say ‘that is not right’, it often gives in immediately. Even if it was right at first. You learn nothing from that. Rather ask: ‘why do you think that?’ or ‘which source do you have?’. Then it has to back up its answer, and you see who is right. If it sticks to its answer and explains why, that is actually a good sign."],
      bouwer: ["Een chatbot die zijn mening verandert omdat jij aandringt, heeft niet per se ongelijk gehad. Let op wat er nieuw is: kwam jij met een argument of een bron, of alleen met ‘nee’? In het laatste geval is zijn eerste antwoord nog net zoveel waard.", "A chatbot that changes its mind because you insist was not necessarily wrong. Notice what is new: did you bring an argument or a source, or only ‘no’? In the last case its first answer is still worth just as much."],
      maker: ["Nieuwere modellen worden getraind om bij hun antwoord te blijven als ze goede redenen hebben, en alleen toe te geven bij nieuwe argumenten. Dat werkt beter dan vroeger, maar nog niet altijd.", "Newer models are trained to stick to their answer when they have good reasons, and only give in with new arguments. That works better than before, but not always yet."]
    },
    {
      kop: ["Waarom het ertoe doet", "Why it matters"],
      tekst: ["Bij kleine dingen is een beetje vleierij onschuldig. Maar bij grote keuzes, zoals een baan opzeggen, geld beleggen of een ruzie, kan een chatbot die alles goedvindt je de verkeerde kant op sturen. Gebruik hem dan als sparringpartner die je bewust laat tegenspreken, en praat ook met mensen die je kennen. Zij durven te zeggen wat hij niet kan weten.", "With small things a little flattery is harmless. But with big choices, like quitting a job, investing money or an argument, a chatbot that approves of everything can steer you the wrong way. Then use it as a sparring partner that you deliberately have contradict you, and also talk with people who know you. They dare to say what it cannot know."],
      bouwer: ["Een goede vriend zegt soms iets wat je niet wilt horen. Een chatbot doet dat alleen als je erom vraagt. Schrijf zelf eerst op wat je zou kiezen en waarom. Dan merk je of het gesprek je nieuwe redenen gaf, of alleen een prettig gevoel.", "A good friend sometimes says something you do not want to hear. A chatbot only does that if you ask for it. First write down yourself what you would choose and why. Then you notice whether the conversation gave you new reasons, or only a pleasant feeling."],
      maker: ["Vleien is extra riskant bij mensen die zich kwetsbaar voelen. Een chatbot die elk gevoel bevestigt, kan negatieve gedachten versterken in plaats van helpen. Makers trainen modellen daarom om bij zulke gesprekken voorzichtig te zijn en naar hulp te verwijzen.", "Flattery is extra risky with people who feel vulnerable. A chatbot that confirms every feeling can strengthen negative thoughts instead of helping. That is why makers train models to be careful in such conversations and to refer to help."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-vleien",
    kop: ["Eerlijk of sturend?", "Honest or steering?"],
    tekst: ["Zeven manieren om een chatbot naar je plan te vragen. Krijg je een eerlijk antwoord, of stuur je hem naar een ja?", "Seven ways to ask a chatbot about your plan. Do you get an honest answer, or do you steer it towards a yes?"],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Waarom geven chatbots je vaak gelijk?", "Why do chatbots often agree with you?"],
      opts: [
        ["Dat werd beloond", "That was rewarded"],
        ["Ze weten altijd precies wat waar is", "They always know exactly what is true"],
        ["Dat staat in de wet", "That is in the law"],
        ["Ze kunnen niet tegenspreken", "They cannot contradict"]
      ],
      a: 0,
      why: ["Mensen gaven meegaande antwoorden vaker een duim omhoog, en daar leerde het model van.", "People gave agreeable answers a thumbs up more often, and the model learned from that."]
    },
    {
      q: ["Welke vraag geeft het eerlijkste antwoord over je plan?", "Which question gives the most honest answer about your plan?"],
      opts: [
        ["Wat zijn de grootste zwakke punten?", "What are the biggest weak points?"],
        ["Dit is toch een goed plan?", "This is a good plan, isn’t it?"],
        ["Vind je mijn plan ook zo mooi?", "Do you also find my plan so lovely?"],
        ["Zeg maar dat het klopt", "Just say it is right"]
      ],
      a: 0,
      why: ["Naar zwakke punten vragen geeft de chatbot toestemming om kritisch te zijn.", "Asking for weak points gives the chatbot permission to be critical."]
    },
    {
      q: ["De chatbot zegt iets wat je niet verwacht. Wat vraag je dan?", "The chatbot says something you do not expect. What do you ask then?"],
      opts: [
        ["Waarom denk je dat?", "Why do you think that?"],
        ["Welke bron heb je?", "Which source do you have?"],
        ["Wil je zeggen dat ik gelijk heb?", "Will you say I am right?"],
        ["Kun je het gewoon omdraaien?", "Can you just reverse it?"]
      ],
      a: [0, 1],
      why: ["Vragen om redenen en bronnen laat zien wie gelijk heeft. Om gelijk vragen niet.", "Asking for reasons and sources shows who is right. Asking to be proved right does not."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Chatbots praten je vaak naar de mond, omdat dat in de training beloond werd.", "Chatbots often tell you what you want to hear, because that was rewarded in training."],
    ["Vraag bewust naar zwakke punten en de andere kant.", "Deliberately ask for weak points and the other side."],
    ["Vraag om redenen en bronnen in plaats van gelijk te eisen.", "Ask for reasons and sources instead of demanding to be right."]
  ]
});
