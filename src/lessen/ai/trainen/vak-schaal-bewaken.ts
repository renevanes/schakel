import { les } from '../../les';

export default les({
  slug: "ai-vak-schaal-bewaken",
  titel: ["Een model bewaken", "Keeping watch over a model"],
  doel: ["Ontdek hoe makers een nieuw model voorzichtig uitrollen, in de gaten houden en snel terugdraaien als er iets misgaat.", "Discover how makers roll out a new model carefully, keep an eye on it and quickly roll it back if something goes wrong."],
  leer: ["Een nieuw model gaat eerst naar een klein deel van de gebruikers. Makers meten fouten, klachten en snelheid zonder mee te lezen, merken op als de wereld verandert, en zetten het oude model terug als het nieuwe slechter doet.", "A new model first goes to a small share of the users. Makers measure errors, complaints and speed without reading along, notice when the world changes, and put the old model back if the new one does worse."],
  kaarten: [
    {
      kop: ["Eerst klein uitproberen", "Trying it small first"],
      tekst: ["Een nieuw model gaat niet in één keer naar iedereen. Eerst meten makers het op een vaste toetsset. Daarna krijgt een klein deel van de gebruikers het, bijvoorbeeld 1 procent. Gaat dat goed, dan schuiven ze het stap voor stap naar iedereen. Gaat het mis, dan merkt maar een klein groepje het. Zo’n voorzichtige start heet een proefuitrol. De oude blijft klaarstaan.", "A new model does not go to everyone at once. First makers measure it on a fixed test set. Then a small share of the users gets it, for example 1 percent. If that goes well, they move it to everyone step by step. If it goes wrong, only a small group notices. Such a careful start is called a canary release. The old one stays ready."],
      bouwer: ["In het Engels heet dat een canary release, naar de kanarie die mijnwerkers meenamen als waarschuwing. Je vergelijkt de groep met het nieuwe model met de groep met het oude: zijn er meer fouten, klachten of trage antwoorden?", "It is named after the canary miners took along as a warning. You compare the group with the new model with the group with the old one: are there more errors, complaints or slow answers?"],
      maker: ["Het verschil tussen de twee groepen moet groter zijn dan toeval; met 1 procent van miljoenen gebruikers heb je snel genoeg voorbeelden. Let op: een nieuw model kan op de toetsset beter scoren en toch slechter zijn voor gebruikers, bijvoorbeeld omdat het langer of stelliger antwoordt.", "The difference between the two groups has to be bigger than chance; with 1 percent of millions of users you quickly have enough examples. Watch out: a new model can score better on the test set and still be worse for users, for example because it answers at greater length or more assertively."]
    },
    {
      kop: ["De wereld verandert", "The world changes"],
      tekst: ["Een model leerde van voorbeelden tot een bepaalde datum. Daarna verandert de wereld: er komen nieuwe woorden, nieuwe producten en nieuwe soorten vragen. Een model dat eerst goed werkte, kan zo langzaam slechter worden zonder dat er iets aan veranderd is. Daarom blijven makers meten, ook als er niets nieuws is uitgerold. Veranderen de vragen, dan heet dat invoerdrift; verandert het goede antwoord, dan conceptdrift.", "A model learned from examples up to a certain date. After that the world changes: new words, new products and new kinds of questions appear. A model that first worked well can slowly get worse that way without anything about it having changed. That is why makers keep measuring, even when nothing new has been rolled out. If the questions change, that is called input drift; if the right answer changes, concept drift."],
      bouwer: ["Bij invoerdrift veranderen de vragen zelf, bijvoorbeeld meer vragen over een nieuw onderwerp. Bij conceptdrift verandert wat het goede antwoord is, zoals bij een nieuwe wet of prijs.", "With input drift the questions themselves change, for example more questions about a new topic. With concept drift what the right answer is changes, as with a new law or price."],
      maker: ["Invoerdrift kun je meten zonder antwoorden te kennen: vergelijk de verdeling van onderwerpen, talen of lengtes van deze week met die van de trainingstijd. Conceptdrift zie je pas met nieuwe, nagekeken voorbeelden; daarom laten makers steeds een kleine steekproef door mensen beoordelen.", "Input drift can be measured without knowing the answers: compare the distribution of topics, languages or lengths this week with that of the training period. Concept drift only shows up with new, checked examples; that is why makers keep having a small sample judged by people."]
    },
    {
      kop: ["Meten zonder mee te lezen", "Measuring without reading along"],
      tekst: ["Om te zien of een model goed werkt, hoef je niet alle gesprekken te lezen. Je kunt tellen: hoe vaak drukt iemand op duim omlaag, hoe vaak stelt iemand dezelfde vraag opnieuw, hoe lang duurt een antwoord. Gesprekken zelf lees je alleen als iemand dat goedvindt, en dan zonder namen of andere persoonsgegevens. Eén boze duim zegt niets, duizend meer dan gisteren wel.", "To see whether a model works well, you do not need to read all the conversations. You can count: how often someone presses thumbs down, how often someone asks the same question again, how long an answer takes. You only read conversations themselves if someone agrees, and then without names or other personal data. One angry thumb says nothing, a thousand more than yesterday does."],
      bouwer: ["Zulke tellers heten metrieken. Een goed dashboard toont ze per uur en per groep, zodat je een verandering snel ziet. Wat je wel bewaart, bewaar je kort en zonder persoonsgegevens; zo vraagt de privacywet (AVG) het ook.", "Such counters are called metrics. A good dashboard shows them per hour and per group, so you quickly see a change. What you do keep, you keep briefly and without personal data; that is also what the privacy law (GDPR) asks."],
      maker: ["Signalen zonder inhoud zijn er genoeg: weigerpercentage, gemiddelde lengte, hoe vaak een veiligheidsfilter afgaat, hoe vaak een tool faalt. Een tweede, klein model kan gesprekken automatisch indelen in onderwerpen of problemen, zodat een mens alleen samenvattingen hoeft te zien.", "There are plenty of signals without content: refusal rate, average length, how often a safety filter fires, how often a tool fails. A second, small model can sort conversations automatically into topics or problems, so a person only needs to see summaries."]
    },
    {
      kop: ["Vangrails eromheen", "Guard rails around it"],
      tekst: ["Een model alleen is niet genoeg. Eromheen zetten makers extra controles. Een filter houdt gevaarlijke vragen en antwoorden tegen, en er is een grens aan hoeveel iemand per minuut mag vragen. Een assistent die zelf dingen doet, krijgt een lijst met wat hij wel en niet mag. Voor de uitrol proberen testers het model expres om de tuin te leiden.", "A model alone is not enough. Around it makers put extra checks. A filter stops dangerous questions and answers, and there is a limit on how much someone may ask per minute. An assistant that does things itself gets a list of what it may and may not do. Before the rollout testers deliberately try to trick the model."],
      bouwer: ["Dat expres om de tuin leiden heet red teaming. Wat de testers vinden, komt in de toetsset, zodat elk volgend model er ook op getest wordt. Een assistent krijgt alleen de rechten die hij voor zijn taak nodig heeft.", "Deliberately trying to trick it is called red teaming. What the testers find goes into the test set, so every following model is tested on it too. An assistant only gets the rights it needs for its task."],
      maker: ["Vangrails zijn lagen: geen enkele is waterdicht, maar samen vangen ze het meeste. Een filter heeft zelf ook fouten in beide richtingen: te streng weigert gewone vragen, te los laat schadelijke door. Makers meten daarom beide soorten fouten, net als bij een spamfilter.", "Guard rails are layers: none is watertight, but together they catch most things. A filter also has errors in both directions itself: too strict refuses ordinary questions, too loose lets harmful ones through. That is why makers measure both kinds of error, just like with a spam filter."]
    },
    {
      kop: ["Als het misgaat", "When it goes wrong"],
      tekst: ["Soms gaat het toch mis: een nieuw model geeft ineens rare antwoorden, of iemand vindt een manier om de vangrails te omzeilen. Dan telt snelheid. Een alarm waarschuwt de makers, ze zetten het oude model terug, en daarna zoeken ze rustig uit wat er gebeurde. Het voorbeeld dat misging, komt in de toetsset, zodat dezelfde fout niet terugkomt.", "Sometimes it goes wrong anyway: a new model suddenly gives strange answers, or someone finds a way around the guard rails. Then speed counts. An alarm warns the makers, they put the old model back, and afterwards they calmly work out what happened. The example that went wrong goes into the test set, so the same mistake does not come back."],
      bouwer: ["Terugzetten heet een rollback; dat kan alleen als het oude model nog klaarstaat. Na afloop schrijven makers een verslag zonder schuldige aan te wijzen: wat ging er mis, waarom zag niemand het eerder, en wat verandert er.", "Putting it back is called a rollback; that only works if the old model is still ready. Afterwards makers write a report without blaming anyone: what went wrong, why did nobody see it earlier, and what changes."],
      maker: ["Een goed alarm gaat af op een verandering, niet op een vaste grens: tien keer zoveel weigeringen als gisteren om dit uur is verdacht, ook als het aantal nog klein is. Te veel alarmen maken mensen doof, dus makers kiezen een paar signalen die echt iets zeggen.", "A good alarm goes off on a change, not on a fixed limit: ten times as many refusals as yesterday at this hour is suspicious, even if the number is still small. Too many alarms make people deaf, so makers pick a few signals that really say something."]
    },
    {
      kop: ["Reken het na: is het echt slechter?", "Work it out: is it really worse?"],
      tekst: ["Het oude model krijgt bij 4,0 procent van de gesprekken een duim omlaag, het nieuwe bij 4,6 procent. Is dat toeval? Bij 100.000 gesprekken per model is de foutmarge de wortel van 0,04 × 0,96 ÷ 100.000: ongeveer 0,06 procentpunt. Het verschil is 0,6 procentpunt, tien keer zo groot. Dat is geen toeval. Het nieuwe model gaat terug. Zo beslis je op cijfers.", "The old model gets a thumbs down in 4.0 per cent of conversations, the new one in 4.6 per cent. Is that chance? With 100,000 conversations per model the margin of error is the square root of 0.04 × 0.96 ÷ 100,000: about 0.06 percentage points. The difference is 0.6 percentage points, ten times as large. That is not chance. The new model is rolled back. That way you decide on figures."],
      heel: ['bouwer'], bouwer: ["Dit is een vergelijking tussen twee groepen die willekeurig zijn ingedeeld. De marge per groep is de wortel van p × (1 − p) ÷ n. Bij 100.000 gesprekken is dat 0,06 procentpunt. Een verschil van 0,6 ligt ver buiten twee keer de marge van het verschil.", "This is a comparison between two randomly assigned groups. The margin per group is the square root of p × (1 − p) ÷ n. At 100,000 conversations that is 0.06 percentage points. A difference of 0.6 lies far outside twice the margin of the difference."],
      maker: ["Een A/B-test met een z-toets voor twee proporties: standaardfout = √(p₁(1−p₁)/n₁ + p₂(1−p₂)/n₂) ≈ 0,09 procentpunt, z ≈ 6,7. Vooraf leg je de maat, de steekproefgrootte en de stopregel vast, om te voorkomen dat je net zo lang kijkt tot het verschil past.", "An A/B test with a two-proportion z-test: standard error = √(p₁(1−p₁)/n₁ + p₂(1−p₂)/n₂) ≈ 0.09 percentage points, z ≈ 6.7. Beforehand you fix the metric, the sample size and the stopping rule, to avoid looking until the difference fits."]
    }
  ],
  proef: {
    w: "schaalUitrol",
    kop: ["Proefje: rol een nieuw model uit", "Try it: roll out a new model"],
    tekst: ["Zet de stappen in de goede volgorde, van de eerste meting tot het blijvend bewaken.", "Put the steps in the right order, from the first measurement to keeping watch for good."],
    opdracht: ["Zet alle vijf de stappen goed.", "Put all five steps right."]
  },
  vragen: [
    {
      q: ["Waarom krijgt eerst maar 1 procent van de gebruikers het nieuwe model?", "Why does only 1 percent of the users get the new model first?"],
      opts: [
        ["Als het misgaat, merkt maar een klein groepje het", "If it goes wrong, only a small group notices"],
        ["Het nieuwe model is te duur voor meer mensen", "The new model is too expensive for more people"],
        ["De rest heeft geen nieuwe telefoon", "The rest does not have a new phone"],
        ["Meer mensen zou het model in de war brengen", "More people would confuse the model"]
      ],
      a: 0,
      why: ["Je vergelijkt eerst op kleine schaal, en schuift pas door als het beter is.", "You compare on a small scale first, and only move on if it is better."]
    },
    {
      q: ["Een model wordt slechter terwijl niemand het veranderde. Wat is de waarschijnlijkste reden?", "A model gets worse while nobody changed it. What is the most likely reason?"],
      opts: [
        ["De wereld en de vragen zijn veranderd", "The world and the questions have changed"],
        ["De gewichten slijten door gebruik", "The weights wear out from use"],
        ["De kaart vergeet langzaam getallen", "The card slowly forgets numbers"],
        ["Gebruikers typen trager", "Users type more slowly"]
      ],
      a: 0,
      why: ["Dat heet drift: nieuwe woorden, producten en vragen die het model niet kende.", "That is called drift: new words, products and questions the model did not know."]
    },
    {
      q: ["Hoe meet je of een model goed werkt zonder gesprekken te lezen?", "How do you measure whether a model works well without reading conversations?"],
      opts: [
        ["Tellen hoe vaak iets misgaat", "Count how often something goes wrong"],
        ["Vraag het model of het goed werkt", "Ask the model whether it works well"],
        ["Lees toch alles, maar stiekem", "Read everything anyway, but secretly"],
        ["Dat kan niet zonder alles te lezen", "That is impossible without reading everything"]
      ],
      a: 0,
      why: ["Zulke tellers zeggen veel en bevatten geen inhoud van gesprekken.", "Such counters say a lot and contain no content of conversations."]
    },
    {
      q: ["Wat doen makers als een nieuw model misgaat?", "What do makers do when a new model goes wrong?"],
      opts: [
        ["Het oude model terugzetten", "Put the old model back"],
        ["Uitzoeken wat er gebeurde, zonder schuldige aan te wijzen", "Work out what happened, without blaming anyone"],
        ["Het foute voorbeeld in de toetsset zetten", "Put the wrong example into the test set"],
        ["Alle metingen uitzetten tot het over is", "Switch off all measurements until it is over"]
      ],
      a: [0, 1, 2],
      why: ["Eerst snel terug, dan rustig leren, en zorgen dat dezelfde fout niet terugkomt.", "First back quickly, then learn calmly, and make sure the same mistake does not come back."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een nieuw model gaat eerst naar een klein deel van de gebruikers.", "A new model first goes to a small share of the users."],
    ["Ook een model dat niet verandert, kan slechter worden als de wereld verandert.", "Even a model that does not change can get worse when the world changes."],
    ["Gaat het mis, dan zet je het oude model terug en neem je de fout op in de toetsset.", "If it goes wrong, you put the old model back and add the mistake to the test set."]
  ]
});
