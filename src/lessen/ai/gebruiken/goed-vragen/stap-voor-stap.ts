import { les } from '../../../les.ts';

export default les({
  slug: "ai-gebruik-stap-voor-stap",
  titel: ["Stap voor stap werken", "Working step by step"],
  doel: ["Ontdek waarom een grote klus beter lukt in kleine stappen, en hoe je met een chatbot een gesprek voert in plaats van één vraag.", "Discover why a big job works better in small steps, and how to have a conversation with a chatbot instead of asking one question."],
  leer: ["Een grote klus in één vraag geeft een rommelig antwoord. Knip hem in stukken, laat de chatbot eerst vragen stellen of een plan maken, en stuur na elk stuk bij.", "A big job in one question gives a messy answer. Cut it into pieces, let the chatbot first ask questions or make a plan, and steer after each piece."],
  kaarten: [
    {
      kop: ["Een grote klus in stukken", "A big job in pieces"],
      tekst: ["Vraag je in één keer: ‘plan mijn verhuizing’, dan krijg je een algemeen lijstje. Beter is het in stukken: eerst samen opschrijven wat er moet gebeuren, dan een planning per week, dan een lijst met wie je moet bellen. Elk stuk kun je nakijken voordat je verdergaat. Klopt de eerste stap niet, dan merk je dat meteen, en niet pas als er een heel plan op gebouwd is. Je loopt zo ook minder kans dat er iets vergeten wordt.", "If you ask all at once: ‘plan my move’, you get a general list. Better is in pieces: first write down together what needs to happen, then a plan per week, then a list of who you need to call. You can check each piece before you go on. If the first step is wrong, you notice at once, and not only when a whole plan has been built on it. That way there is also less chance of something being forgotten."],
      bouwer: ["Een klus opknippen in kleinere taken heet ook wel ketenen: het antwoord van de ene stap is de invoer van de volgende.", "Cutting a job into smaller tasks is also called chaining: the answer of one step is the input of the next."],
      maker: ["Bij lange taken stapelen fouten zich op: een klein foutje in stap één werkt door in alles daarna. Tussendoor nakijken vangt dat op, en elke stap kan zijn eigen duidelijke vraag krijgen.", "In long tasks mistakes pile up: a small error in step one carries through to everything after it. Checking in between catches that, and each step can get its own clear question."]
    },
    {
      kop: ["Laat hem eerst vragen stellen", "Let it ask questions first"],
      tekst: ["Weet je zelf nog niet precies wat je nodig hebt, vraag dan: ‘stel me eerst vijf vragen voordat je een plan maakt’. De chatbot vraagt dan naar je budget, je tijd en je wensen. Jouw antwoorden maken het plan daarna veel beter, en je denkt zelf ook scherper na. Een goede kapper doet hetzelfde: eerst vragen hoe je het wilt, dan pas knippen. Weet je op een vraag geen antwoord, zeg dat dan gewoon.", "If you do not know exactly what you need yet, ask: ‘first ask me five questions before you make a plan’. The chatbot then asks about your budget, your time and your wishes. Your answers make the plan much better afterwards, and you think more sharply yourself too. A good hairdresser does the same: first ask how you want it, only then cut. If you have no answer to a question, simply say so."],
      bouwer: ["Zo draai je de rollen om: de chatbot interviewt jou. Handig bij reizen plannen, een cadeau kiezen of een brief waarvan je de inhoud nog niet scherp hebt.", "That way you swap roles: the chatbot interviews you. Handy for planning trips, choosing a present or a letter whose content is not yet clear to you."],
      maker: ["Laat het model ontbrekende informatie eerst ophalen in plaats van aannames te doen. Aannames die het model stilletjes maakt, zijn een grote bron van antwoorden die er goed uitzien maar niet passen.", "Let the model gather missing information first instead of making assumptions. Assumptions the model makes silently are a big source of answers that look good but do not fit."]
    },
    {
      kop: ["Vraag om denkstappen", "Ask for thinking steps"],
      tekst: ["Bij een rekensom of een lastige afweging helpt het als de chatbot zijn stappen laat zien. Vraag: ‘reken het stap voor stap uit’, of ‘zet eerst de voor- en nadelen onder elkaar en kies dan’. Je ziet dan waar hij een fout maakt, in plaats van alleen een eindantwoord dat je moet geloven. Zie je een stap die niet klopt, zeg dan precies welke, en laat hem vanaf daar verdergaan.", "With a sum or a tricky trade-off it helps if the chatbot shows its steps. Ask: ‘work it out step by step’, or ‘first list the pros and cons and then choose’. You then see where it makes a mistake, instead of only a final answer you have to believe. If you see a step that is wrong, say exactly which one, and have it carry on from there."],
      bouwer: ["Nieuwere chatbots denken vaak al zelf eerst na voordat ze antwoorden. Ook dan helpt het om de stappen te laten tonen, zodat jij ze kunt volgen.", "Newer chatbots often already think first by themselves before they answer. Even then it helps to have the steps shown, so you can follow them."],
      maker: ["Bij denkmodellen gebeurt het tussenrekenen in een verborgen gedachtegang. De uitleg die je te zien krijgt, is een samenvatting; reken belangrijke uitkomsten daarom zelf of met een rekenmachine na.", "With reasoning models the intermediate working happens in a hidden chain of thought. The explanation you see is a summary; so recalculate important results yourself or with a calculator."]
    },
    {
      kop: ["Bijsturen in plaats van opnieuw", "Steering instead of starting over"],
      tekst: ["Is een antwoord bijna goed, begin dan niet opnieuw. Zeg wat goed is en wat anders moet: ‘het tweede punt is goed, maak de rest korter en laat de prijzen weg’. De chatbot heeft het gesprek nog, dus hij kan precies dat stuk aanpassen. Na twee of drie rondes heb je meestal wat je zocht. Wordt het juist steeds slechter, dan helpt een nieuw gesprek met een betere vraag meer.", "If an answer is almost right, do not start over. Say what is good and what should change: ‘the second point is good, make the rest shorter and leave out the prices’. The chatbot still has the conversation, so it can adjust exactly that part. After two or three rounds you usually have what you were looking for. If it keeps getting worse instead, a new conversation with a better question helps more."],
      bouwer: ["Raakt een gesprek helemaal in de war, begin dan juist wel opnieuw, met een betere eerste vraag. Een vol gesprek met foute stukken kan het model blijven afleiden.", "If a conversation gets completely muddled, then do start again, with a better first question. A full conversation with wrong parts can keep distracting the model."],
      maker: ["In een lang gesprek staan oude, afgekeurde versies nog in het venster en die blijven meewegen. Een nieuw gesprek met een samenvatting van wat je wilt, werkt dan vaak beter dan nog een correctie.", "In a long conversation old, rejected versions are still in the window and they keep weighing in. A new conversation with a summary of what you want then often works better than yet another correction."]
    },
    {
      kop: ["Laat hem zichzelf nakijken", "Let it check itself"],
      tekst: ["Een handige laatste stap: vraag de chatbot om zijn eigen antwoord na te lopen. ‘Wat kan hier fout zijn? Mis ik iets belangrijks? Klopt elke som?’ Hij vindt zo soms zijn eigen fouten. Het vervangt je eigen controle niet, maar het vangt wel slordigheden op. Vraag er wel iets bepaalds bij, zoals ‘noem drie zwakke plekken’. Vraag je alleen ‘is dit goed?’, dan zegt hij bijna altijd ja.", "A handy last step: ask the chatbot to go over its own answer. ‘What could be wrong here? Am I missing something important? Is every sum right?’ It sometimes finds its own mistakes this way. It does not replace your own check, but it does catch sloppiness. Do ask for something specific, such as ‘name three weak points’. If you only ask ‘is this good?’, it nearly always says yes."],
      bouwer: ["Vraag ook naar tegenargumenten: ‘wat zou iemand die het oneens is zeggen?’ Zo voorkom je dat je alleen hoort wat je wilt horen.", "Also ask for counter-arguments: ‘what would someone who disagrees say?’ That way you avoid only hearing what you want to hear."],
      maker: ["Zelfcontrole helpt vooral bij fouten die het model kan zien als het opnieuw leest, zoals rekenslordigheden of een vergeten eis. Feiten die het niet weet, vindt het zo niet: daarvoor heb je een andere bron nodig.", "Self-checking mainly helps with mistakes the model can see when it rereads, such as careless arithmetic or a forgotten requirement. Facts it does not know, it will not find this way: for that you need another source."]
    }
  ],
  proef: {
    w: "ai-gebruik-p-stappen",
    kop: ["Een uitje plannen", "Planning an outing"],
    tekst: ["Je plant met een chatbot een dagje uit met je familie. Zet de stappen in een slimme volgorde.", "You plan a day out with your family using a chatbot. Put the steps in a smart order."],
    opdracht: ["Zet alle zes op de goede plek.", "Put all six in the right place."]
  },
  vragen: [
    {
      q: ["Waarom werkt een grote klus beter in stukken?", "Why does a big job work better in pieces?"],
      opts: [
        ["Je kunt elk stuk nakijken voor je verdergaat", "You can check each piece before going on"],
        ["De chatbot wordt moe van lange vragen", "The chatbot gets tired of long questions"],
        ["Korte vragen zijn gratis en lange niet", "Short questions are free and long ones are not"],
        ["De chatbot kan maar één zin lezen", "The chatbot can only read one sentence"]
      ],
      a: 0,
      why: ["In stukken zie je een fout meteen, voordat hij doorwerkt in de rest.", "In pieces you see a mistake straight away, before it carries through to the rest."]
    },
    {
      q: ["Een antwoord is bijna goed. Wat doe je het best?", "An answer is almost right. What do you best do?"],
      opts: [
        ["Zeggen wat goed is en wat anders moet", "Saying what is good and what should change"],
        ["Precies dezelfde vraag nog eens typen", "Typing exactly the same question again"],
        ["Een nieuwe chatbot proberen", "Trying a new chatbot"],
        ["Het antwoord gebruiken zoals het is", "Using the answer as it is"]
      ],
      a: 0,
      why: ["De chatbot heeft het gesprek nog. Met gerichte aanwijzingen past hij precies het stuk aan dat anders moet.", "The chatbot still has the conversation. With targeted pointers it adjusts exactly the part that should change."]
    },
    {
      q: ["Je vraagt een chatbot om zijn eigen antwoord na te kijken. Welke fouten vindt hij dan waarschijnlijk wel?", "You ask a chatbot to check its own answer. Which mistakes is it likely to find?"],
      opts: [
        ["Een rekenslordigheid", "A careless arithmetic error"],
        ["Een vergeten eis uit je vraag", "A forgotten requirement from your question"],
        ["Een feit dat het model nooit gelezen heeft", "A fact the model has never read"],
        ["Nieuws van vanochtend zonder te zoeken", "News from this morning without searching"]
      ],
      a: [0, 1],
      why: ["Bij opnieuw lezen ziet het model slordigheden en vergeten eisen. Wat het niet weet, vindt het zo niet.", "When rereading, the model sees sloppiness and forgotten requirements. What it does not know, it will not find this way."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Knip een grote klus in stukken en kijk elk stuk na.", "Cut a big job into pieces and check each piece."],
    ["Laat de chatbot eerst vragen stellen of zijn stappen tonen.", "Let the chatbot ask questions first or show its steps."],
    ["Stuur bij met wat goed is en wat anders moet; begin opnieuw als het gesprek vastloopt.", "Steer with what is good and what should change; start again if the conversation gets stuck."]
  ]
});
