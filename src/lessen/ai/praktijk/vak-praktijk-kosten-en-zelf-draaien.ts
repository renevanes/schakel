import { les } from '../../les';

export default les({
  slug: "ai-vak-praktijk-kosten-en-zelf-draaien",
  titel: ["Kosten en zelf draaien", "Costs and running it yourself"],
  doel: ["Ontdek wat een AI-toepassing kost, en wanneer je een model op je eigen laptop kunt draaien.", "Discover what an AI application costs, and when you can run a model on your own laptop."],
  leer: ["Bij een aanbieder betaal je per miljoen woordstukjes, voor wat erin en wat eruit gaat. Een kleiner model is vaak goed genoeg en veel goedkoper. Zelf draaien kan ook: dan heb je geheugen nodig voor alle gewichten, en met minder bits per gewicht past er meer.", "With a provider you pay per million tokens, for what goes in and what comes out. A smaller model is often good enough and much cheaper. Running it yourself is also possible: then you need memory for all the weights, and with fewer bits per weight more fits."],
  kaarten: [
    {
      kop: ["Betalen per woordstukje", "Paying per token"],
      tekst: ["Een aanbieder rekent per miljoen woordstukjes, apart voor invoer en uitvoer. Uitvoer is duurder, vaak vijf keer zo duur, omdat het model elk woordstukje apart moet uitrekenen. Zo kost een vraag een fractie van een cent, maar duizenden vragen per dag tellen op. Omdat je het hele gesprek steeds meestuurt, wordt elk volgend bericht ook duurder dan het vorige. Houd dus de lengte in de gaten, en zet een maximum per maand.", "A provider charges per million tokens, separately for input and output. Output is more expensive, often five times as much, because the model has to work out every token separately. So a question costs a fraction of a cent, but thousands of questions a day add up. Because you send the whole conversation along each time, every next message also costs more than the one before. So watch the length, and set a maximum per month."],
      bouwer: ["Reken het vooraf uit: aantal vragen keer woordstukjes per vraag keer de prijs. Met 1000 vragen van 1000 woordstukjes in en 200 uit, bij 3 euro per miljoen in en 15 euro per miljoen uit, kost dat 3 plus 3 is 6 euro.", "Work it out in advance: number of questions times tokens per question times the price. With 1000 questions of 1000 tokens in and 200 out, at 3 euros per million in and 15 euros per million out, that costs 3 plus 3 is 6 euros."],
      maker: ["Bij opzoeken en agents is de invoer veel groter dan de vraag: opgezochte stukken, beschrijvingen van hulpmiddelen en eerdere stappen gaan elke keer mee. Een agent van twintig stappen kan zo honderd keer zoveel kosten als één vraag. Het tussengeheugen voor een vast begin scheelt dan veel.", "With looking things up and agents the input is much larger than the question: looked-up pieces, tool descriptions and earlier steps go along every time. An agent of twenty steps can cost a hundred times as much as one question. The cache for a fixed start then saves a lot."]
    },
    {
      kop: ["Groot of klein model", "Large or small model"],
      tekst: ["Aanbieders hebben grote, slimme modellen en kleine, snelle modellen. Een klein model kost soms een tiende en is twee keer zo snel. Voor eenvoudige klussen, zoals een mail in een vakje sorteren, is het vaak net zo goed. Vaak werkt een mix het best: het kleine doet het gewone werk en stuurt door wat het niet snapt. Zo betaal je alleen de hoofdprijs voor de paar vragen waar dat iets uitmaakt.", "Providers have large, clever models and small, fast models. A small model sometimes costs a tenth and is twice as fast. For simple jobs, like sorting an email into a box, it is often just as good. A mix often works best: the small one does the ordinary work and passes on what it does not understand. That way you only pay top price for the few questions where it matters."],
      bouwer: ["Met je testset kun je het gewoon uitproberen: draai hem met het kleine model. Scoort het bijna even goed, dan kies je het kleine.", "With your test set you can simply try it out: run it with the small model. If it scores almost as well, you choose the small one."],
      maker: ["Een veelgebruikte aanpak is doorsturen: een klein model handelt alles af en stuurt alleen moeilijke vragen naar een groot model. Vragen die niet meteen af hoeven, kun je in een bundel ’s nachts laten doen, vaak voor de halve prijs.", "A common approach is routing: a small model handles everything and only sends difficult questions to a large model. Questions that do not have to be done immediately can be run in a batch overnight, often at half the price."]
    },
    {
      kop: ["Zelf draaien", "Running it yourself"],
      tekst: ["Er zijn ook modellen waarvan je de gewichten mag downloaden. Die kun je op je eigen laptop of server draaien. Je gegevens gaan dan nergens heen en je betaalt niet per vraag, wel voor de computer en de stroom. Dat is fijn voor medische of geheime stukken, en het werkt ook zonder internet. Daar staat tegenover dat jij nu degene bent die het moet bijwerken en repareren, en dat de allergrootste modellen niet op een gewone computer passen.", "There are also models whose weights you may download. You can run those on your own laptop or server. Your data then goes nowhere and you do not pay per question, but you do pay for the computer and the power. That is good for medical or secret documents, and it also works without internet. On the other hand, you are now the one who has to update and repair it, and the very largest models do not fit on an ordinary computer."],
      bouwer: ["Zulke open modellen zijn er van een paar miljard tot honderden miljarden gewichten. De kleine draaien op een laptop of zelfs een telefoon, de grote alleen op dure servers.", "Such open models range from a few billion to hundreds of billions of weights. The small ones run on a laptop or even a phone, the large ones only on expensive servers."],
      maker: ["Zelf draaien loont bij gevoelige gegevens, zonder internet, of bij heel veel vragen. Reken wel alles mee: een server met een rekenkaart kost duizenden euro’s, en die staat ’s nachts vaak stil. Bij weinig vragen is een aanbieder bijna altijd goedkoper.", "Running it yourself pays off with sensitive data, without internet, or with very many questions. Do count everything: a server with an accelerator card costs thousands of euros, and it often stands idle at night. With few questions a provider is almost always cheaper."]
    },
    {
      kop: ["Past het in je geheugen?", "Does it fit in your memory?"],
      tekst: ["Om een model te draaien moeten alle gewichten in het geheugen van de videokaart of de computer passen. Elk gewicht kost een paar bits. Een model van 8 miljard gewichten met 16 bits per gewicht kost 16 gigabyte. Rond je elk gewicht af tot 4 bits, dan is het nog maar 4 gigabyte, en dat past op veel laptops. Het model wordt er iets slordiger van, maar vaak merk je dat nauwelijks.", "To run a model, all weights have to fit in the memory of the graphics card or the computer. Each weight costs a few bits. A model of 8 billion weights with 16 bits per weight takes 16 gigabytes. If you round each weight to 4 bits, it is only 4 gigabytes, and that fits on many laptops. The model gets a little sloppier, but you often hardly notice."],
      heel: ['bouwer'], bouwer: ["De regel: miljard gewichten keer bits per gewicht, gedeeld door 8, geeft gigabyte. Met 4 bits per gewicht past hetzelfde model in 4 gigabyte. Dat korter maken heet kwantiseren.", "The rule: billions of weights times bits per weight, divided by 8, gives gigabytes. With 4 bits per weight the same model fits in 4 gigabytes. Making it shorter like that is called quantising."],
      maker: ["Reken er nog wat bij voor het geheugen van het gesprek zelf, dat groeit met de lengte van het contextvenster. Met 4 bits verliest een model meestal een paar procent op tests; met 2 bits wordt het merkbaar slechter. Snelheid hangt vooral af van hoe snel het geheugen is, niet van de rekenkracht.", "Add some for the memory of the conversation itself, which grows with the length of the context window. With 4 bits a model usually loses a few percent on tests; with 2 bits it gets noticeably worse. Speed depends mostly on how fast the memory is, not on the computing power."]
    },
    {
      kop: ["Een keuze maken", "Making a choice"],
      tekst: ["Welke weg kies je? Begin bij een aanbieder met een groot model, zodat je weet wat er mogelijk is. Maak een testset. Probeer dan een kleiner of open model en kijk of de score genoeg overeind blijft. Zo betaal je niet meer dan nodig. Leg die keuze niet voor altijd vast. Prijzen dalen en modellen worden beter, dus met je testset klaar kun je over een half jaar in een middag opnieuw kijken.", "Which way do you choose? Start with a provider and a large model, so you know what is possible. Make a test set. Then try a smaller or open model and see whether the score holds up well enough. That way you do not pay more than necessary. Do not fix that choice forever. Prices fall and models improve, so with your test set ready you can look again in one afternoon six months from now."],
      bouwer: ["Kijk naast prijs ook naar waar je gegevens heen gaan, of de aanbieder ermee traint, en wat je doet als de dienst een dag plat ligt.", "Besides price, also look at where your data goes, whether the provider trains on it, and what you do if the service is down for a day."],
      maker: ["Houd je code los van één aanbieder: zet de aanroep achter een eigen laagje, zodat je met een instelling van model of aanbieder kunt wisselen. Prijzen dalen snel, vaak met een factor tien in een jaar voor dezelfde kwaliteit, dus een keuze van nu is over een jaar weer open.", "Keep your code independent of one provider: put the call behind your own thin layer, so you can switch model or provider with a setting. Prices fall fast, often by a factor of ten in a year for the same quality, so a choice made now is open again in a year."]
    },
    {
      kop: ["Reken het na: een maand chatbot", "Work it out: a month of chatbot"],
      tekst: ["Stel dat je klantenchatbot 1000 vragen per dag krijgt. Elke vraag stuurt 1500 stukjes mee en krijgt een antwoord van 300 stukjes. Invoer kost € 3 per miljoen stukjes, uitvoer € 15. Per dag is dat 1,5 miljoen stukjes invoer (€ 4,50) en 0,3 miljoen uitvoer (€ 4,50). Samen € 9 per dag, ongeveer € 270 per maand. Halveer je de meegestuurde tekst, dan scheelt dat een kwart van de rekening.", "Suppose your customer chatbot gets 1000 questions a day. Each question sends 1500 pieces along and gets an answer of 300 pieces. Input costs € 3 per million pieces, output € 15. Per day that is 1.5 million pieces of input (€ 4.50) and 0.3 million of output (€ 4.50). Together € 9 a day, about € 270 a month. If you halve the text sent along, that saves a quarter of the bill."],
      heel: ['bouwer'], bouwer: ["1000 × 1500 = 1,5 miljoen invoerstukjes, keer € 3 per miljoen is € 4,50. 1000 × 300 = 0,3 miljoen uitvoerstukjes, keer € 15 is € 4,50. Uitvoer is per stukje vaak vijf keer zo duur, omdat het model elk stukje apart maakt. Korter antwoorden scheelt dus veel.", "1000 × 1500 = 1.5 million input pieces, times € 3 per million is € 4.50. 1000 × 300 = 0.3 million output pieces, times € 15 is € 4.50. Output is often five times as expensive per piece, because the model makes each piece separately. So shorter answers save a lot."],
      maker: ["Kosten = Σ (invoertokens × prijs_in + uitvoertokens × prijs_uit). Hier 1,5 M × € 3 + 0,3 M × € 15 = € 9 per dag. Prefill is parallel en goedkoop per token, decode sequentieel en duur. Caching van de vaste systeeminstructie kan het invoerdeel sterk verlagen.", "Cost = Σ (input tokens × price_in + output tokens × price_out). Here 1.5 M × € 3 + 0.3 M × € 15 = € 9 per day. Prefill is parallel and cheap per token, decode sequential and expensive. Caching the fixed system instruction can sharply lower the input part."]
    }
  ],
  proef: {
    w: "praktijkGeheugen",
    kop: ["Hoeveel geheugen?", "How much memory?"],
    tekst: ["Kies hoeveel gigabyte de gewichten van het model innemen.", "Choose how many gigabytes the model’s weights take up."],
    opdracht: ["Kies alle vier goed.", "Choose all four correctly."]
  },
  vragen: [
    {
      q: ["Waarom is uitvoer bij een aanbieder duurder dan invoer?", "Why is output more expensive than input with a provider?"],
      opts: [
        ["Elk uitvoerstukje wordt apart uitgerekend", "Every output token is worked out separately"],
        ["Uitvoer moet over een langzamere kabel terug", "Output has to go back over a slower cable"],
        ["De aanbieder wil dat je korte vragen stelt", "The provider wants you to ask short questions"],
        ["Invoer is gratis omdat jij hem zelf typt", "Input is free because you type it yourself"]
      ],
      a: 0,
      why: ["Invoer leest het model in één keer; uitvoer stukje voor stukje.", "The model reads input in one go; output piece by piece."]
    },
    {
      q: ["Een model van 70 miljard gewichten met 4 bits per gewicht. Hoeveel geheugen kosten de gewichten?", "A model of 70 billion weights with 4 bits per weight. How much memory do the weights take?"],
      opts: [
        ["35 gigabyte", "35 gigabytes"],
        ["280 gigabyte", "280 gigabytes"],
        ["70 gigabyte", "70 gigabytes"],
        ["4 gigabyte", "4 gigabytes"]
      ],
      a: 0,
      why: ["70 × 4 / 8 = 35.", "70 × 4 / 8 = 35."]
    },
    {
      q: ["Wanneer loont zelf draaien het meest?", "When does running it yourself pay off most?"],
      opts: [
        ["Bij gevoelige gegevens of heel veel vragen", "With sensitive data or very many questions"],
        ["Bij een paar vragen per week voor de lol", "With a few questions a week for fun"],
        ["Als je het grootste model van de wereld wilt", "If you want the largest model in the world"],
        ["Als je computer geen videokaart en weinig geheugen heeft", "If your computer has no graphics card and little memory"]
      ],
      a: 0,
      why: ["Dan wegen privacy of volume op tegen de kosten van de computer.", "Then privacy or volume outweigh the cost of the computer."]
    }
  ],
  kern: [
    ["Je betaalt per miljoen woordstukjes, en uitvoer is duurder dan invoer.", "You pay per million tokens, and output costs more than input."],
    ["Probeer met je testset of een kleiner model goed genoeg is.", "Try with your test set whether a smaller model is good enough."],
    ["Miljard gewichten keer bits gedeeld door 8 geeft de gigabytes die je nodig hebt.", "Billions of weights times bits divided by 8 gives the gigabytes you need."]
  ]
});
