import { les } from '../../../les.ts';

export default les({
  slug: "ai-werk-techniek-en-productie",
  titel: ["AI in techniek en productie", "AI in engineering and production"],
  doel: ["Ontdek hoe AI helpt in fabrieken, de bouw en het onderhoud: storingen voorspellen, fouten zien en code schrijven.", "Discover how AI helps in factories, construction and maintenance: predicting breakdowns, spotting defects and writing code."],
  leer: ["Met sensoren voorspelt AI wanneer een machine onderhoud nodig heeft, met camera’s ziet het fouten in producten, en het helpt bij code en documentatie. Veiligheid en vakkennis blijven bij de mens.", "With sensors AI predicts when a machine needs maintenance, with cameras it spots defects in products, and it helps with code and documentation. Safety and craftsmanship stay with people."],
  kaarten: [
    {
      kop: ["Een storing zien aankomen", "Seeing a breakdown coming"],
      tekst: ["Een machine geeft vaak al signalen voordat hij kapotgaat: hij trilt anders, wordt warmer of maakt een ander geluid. Sensoren meten dat de hele dag. AI leert uit eerdere storingen welk patroon erop wijst dat er iets mis gaat. Zo kan een monteur op tijd ingrijpen, in plaats van te wachten tot alles stilstaat. Voor zeldzame storingen zijn er weinig voorbeelden, en daar blijft het raden.", "A machine often gives signals before it breaks: it vibrates differently, gets warmer or makes a different sound. Sensors measure that all day. AI learns from earlier breakdowns which pattern indicates that something is going wrong. That way a mechanic can intervene in time, instead of waiting until everything stops. For rare faults there are few examples, and there it remains guessing."],
      bouwer: ["Dit heet voorspellend onderhoud. Het scheelt stilstand en onnodig vroeg vervangen van onderdelen. Het alternatief is vervangen volgens de kalender. Dat is simpel en veilig, maar je gooit dan ook onderdelen weg die nog maanden mee konden.", "This is called predictive maintenance. It saves downtime and unnecessarily early replacement of parts. The alternative is replacing by the calendar. That is simple and safe, but you also throw away parts that could have lasted for months."],
      maker: ["Het model zoekt afwijkingen van normaal gedrag in tijdreeksen van trillingen, temperatuur en stroom. Omdat echte storingen zeldzaam zijn, is er weinig voorbeeldmateriaal; daarom leren veel systemen vooral hoe normaal eruitziet.", "The model looks for deviations from normal behaviour in time series of vibration, temperature and current. Because real breakdowns are rare, there is little example material; that is why many systems mainly learn what normal looks like."]
    },
    {
      kop: ["Fouten zien op de band", "Spotting defects on the line"],
      tekst: ["Op een productielijn maakt een camera een foto van elk product. AI ziet in een fractie van een seconde of er een kras, deuk of verkeerde kleur op zit. Een mens kan dat niet de hele dag scherp volhouden, een camera wel. Producten die afwijken, worden eruit gehaald en door een mens bekeken. Voor het oefenen heb je wel genoeg foto’s van foute producten nodig, en die zijn er in een goede fabriek juist weinig.", "On a production line a camera takes a photo of every product. AI sees in a fraction of a second whether there is a scratch, dent or wrong colour. A person cannot keep that up sharply all day, a camera can. Products that deviate are taken out and looked at by a person. For the training you do need enough photos of faulty products, and in a good factory there are few of those."],
      bouwer: ["In de bouw doen drones met camera’s iets vergelijkbaars: ze fotograferen bruggen en daken, en AI wijst scheuren aan.", "In construction drones with cameras do something similar: they photograph bridges and roofs, and AI points out cracks."],
      maker: ["Een belangrijke keuze is de drempel: streng afkeuren geeft meer vals alarm, soepel afkeuren laat meer fouten door. De kosten van beide fouten bepalen waar je de drempel legt.", "An important choice is the threshold: rejecting strictly gives more false alarms, rejecting loosely lets more defects through. The costs of both mistakes determine where you set the threshold."]
    },
    {
      kop: ["Code en documentatie", "Code and documentation"],
      tekst: ["Technici en programmeurs gebruiken AI om code te schrijven, een foutmelding uit te leggen of een handleiding samen te vatten. Een monteur kan een vraag stellen over een machine en krijgt antwoord uit de handleiding van de fabrikant. Dat scheelt zoeken, maar de code en het antwoord moeten wel getest en gecontroleerd worden. Code die er netjes uitziet, kan toch fout zijn.", "Technicians and programmers use AI to write code, explain an error message or summarise a manual. A mechanic can ask a question about a machine and get an answer from the manufacturer’s manual. That saves searching, but the code and the answer must be tested and checked. Code that looks neat can still be wrong."],
      bouwer: ["Code van AI kan werken en toch een fout of een beveiligingslek bevatten. Testen blijft nodig. Laat een antwoord over een machine altijd de bladzijde in de handleiding noemen. Een verkeerd aanhaalmoment zie je anders pas als de bout breekt.", "Code from AI can work and still contain a bug or a security hole. Testing remains necessary. Always have an answer about a machine name the page in the manual. Otherwise you only notice a wrong tightening torque when the bolt breaks."],
      maker: ["Bij besturingssoftware voor machines en installaties is een fout gevaarlijk. Daar gelden veiligheidsnormen en moet elke wijziging getest en vrijgegeven worden, ook als AI hem schreef.", "With control software for machines and installations a mistake is dangerous. Safety standards apply there and every change must be tested and approved, even if AI wrote it."]
    },
    {
      kop: ["Veiligheid eerst", "Safety first"],
      tekst: ["In techniek kan een fout mensen in gevaar brengen. Daarom beslist AI nooit alleen over iets waar veiligheid van afhangt. Een voorspelling dat een onderdeel nog goed is, is geen reden om een verplichte inspectie over te slaan. En een AI-antwoord over een elektrische installatie vervangt geen erkende vakman. Bij twijfel leg je de machine stil en vraag je iemand die ervoor geleerd heeft.", "In engineering a mistake can put people in danger. That is why AI never decides alone about something safety depends on. A prediction that a part is still fine is no reason to skip a mandatory inspection. And an AI answer about an electrical installation does not replace a certified professional. If in doubt, you stop the machine and ask someone trained for it."],
      bouwer: ["Bij twijfel geldt: eerst veilig maken, dan pas verder zoeken. Spanning eraf, afsluiten met een slot en nameten: die volgorde staat in vaste regels, en geen enkel advies van een chatbot gaat daarvoor.", "When in doubt: make it safe first, only then search further. Power off, lock it and measure again: that order is laid down in fixed rules, and no advice from a chatbot comes before it."],
      maker: ["AI in veiligheidsonderdelen van machines valt onder de Europese machineverordening en geldt als hoog risico. Fabrikanten moeten aantonen dat het systeem ook bij onverwachte situaties veilig blijft.", "AI in safety components of machines falls under the European Machinery Regulation and counts as high risk. Manufacturers must show that the system remains safe in unexpected situations too."]
    },
    {
      kop: ["Vakmanschap telt", "Craftsmanship counts"],
      tekst: ["Een ervaren monteur hoort aan een machine dat er iets niet goed is, en weet wat hij dan moet doen. Die kennis is moeilijk in data te vangen. AI helpt vooral bij het zoeken, voorspellen en documenteren, terwijl het echte werk met je handen en je ervaring blijft. Juist in techniek blijven vakmensen hard nodig. Laat die ervaring dus niet weglopen als iemand met pensioen gaat: schrijf haar op.", "An experienced mechanic hears from a machine that something is not right, and knows what to do. That knowledge is hard to capture in data. AI helps mainly with searching, predicting and documenting, while the real work with your hands and experience remains. In engineering in particular skilled workers remain badly needed. So do not let that experience walk out when someone retires: write it down."],
      bouwer: ["Werk met je handen verandert veel minder snel door AI dan kantoorwerk. Een robotarm in een fabriek kan heel precies herhalen, maar een lekkende leiding achter een keukenkastje is elke keer anders.", "Manual work changes much less quickly through AI than office work. A robot arm in a factory can repeat very precisely, but a leaking pipe behind a kitchen cupboard is different every time."],
      maker: ["Een groeiende taak is het vastleggen van ervaring: storingen, oorzaken en oplossingen in een logboek. Dat helpt collega’s en maakt AI-hulp later beter, want een model leert alleen van wat is opgeschreven.", "A growing task is recording experience: breakdowns, causes and solutions in a log. That helps colleagues and makes AI help better later, because a model only learns from what is written down."]
    }
  ],
  proef: {
    w: "ai-werk-p-techniek",
    kop: ["Een storing op tijd", "A breakdown in time"],
    tekst: ["AI waarschuwt dat een pomp anders trilt. Zet de zes stappen in een veilige, slimme volgorde.", "AI warns that a pump vibrates differently. Put the six steps in a safe, smart order."],
    opdracht: ["Zet de zes stappen op volgorde.", "Put the six steps in order."]
  },
  vragen: [
    {
      q: ["Hoe weet AI dat een machine kapot dreigt te gaan?", "How does AI know a machine is about to break?"],
      opts: [
        ["Het herkent patronen in trillingen", "It recognises patterns in vibration"],
        ["De machine stuurt een mail", "The machine sends an email"],
        ["Het raadt het op goed geluk, elke dag opnieuw", "It guesses at random, every day again"],
        ["Het kijkt naar de leeftijd van de monteur", "It looks at the mechanic’s age"]
      ],
      a: 0,
      why: ["Sensoren meten de hele dag; AI leert welk patroon voorafgaat aan een storing.", "Sensors measure all day; AI learns which pattern precedes a breakdown."]
    },
    {
      q: ["Wat gebeurt er als je een camera heel streng laat afkeuren?", "What happens if you make a camera reject very strictly?"],
      opts: [
        ["Meer goede producten worden afgekeurd", "More good products are rejected"],
        ["Er komen meer fouten door", "More defects get through"],
        ["De lopende band gaat dan veel sneller", "The conveyor belt then runs much faster"],
        ["De camera gaat stuk", "The camera breaks"]
      ],
      a: 0,
      why: ["Streng geeft meer vals alarm, soepel laat meer fouten door.", "Strict gives more false alarms, loose lets more defects through."]
    },
    {
      q: ["Zet de stappen bij een AI-waarschuwing over een pomp op volgorde.", "Put the steps for an AI warning about a pump in order."],
      opts: [
        ["De waarschuwing serieus nemen", "Take the warning seriously"],
        ["De pomp veilig uitzetten", "Switch the pump off safely"],
        ["Een monteur laat de pomp bekijken", "A mechanic inspects the pump"],
        ["Oorzaak en oplossing in het logboek zetten", "Put cause and solution in the log"]
      ],
      why: ["Eerst serieus nemen, dan veilig maken, dan onderzoeken, en vastleggen voor later.", "First take seriously, then make safe, then investigate, and record for later."],
      kind: "order"
    }
  ],
  kern: [
    ["Met sensoren voorspelt AI storingen, met camera’s ziet het fouten.", "With sensors AI predicts breakdowns, with cameras it spots defects."],
    ["Code en antwoorden van AI moeten getest en gecontroleerd worden.", "Code and answers from AI must be tested and checked."],
    ["Bij veiligheid beslist AI nooit alleen; vakmanschap blijft nodig.", "With safety AI never decides alone; craftsmanship remains needed."]
  ]
});
