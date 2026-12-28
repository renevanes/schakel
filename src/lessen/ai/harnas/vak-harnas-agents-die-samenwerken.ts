import { les } from '../../les.ts';

export default les({
  slug: "ai-vak-harnas-agents-die-samenwerken",
  titel: ["Agents die samenwerken", "Agents that work together"],
  doel: ["Ontdek wanneer meerdere agents samen beter werken dan één, en wat dat kost.", "Discover when several agents work better together than one, and what that costs."],
  leer: ["Een agent kan hulpagenten op pad sturen, elk met een schoon contextvenster. Die zoeken iets uit en geven alleen een samenvatting terug. Ze kunnen tegelijk werken, en een aparte nakijker ziet meer fouten. Dat is sneller en vaak beter, maar kost veel meer woordstukjes.", "An agent can send helper agents out, each with a clean context window. They find something out and only give a summary back. They can work at the same time, and a separate checker sees more mistakes. That is faster and often better, but costs many more tokens."],
  kaarten: [
    {
      kop: ["Een hulpagent met een schoon venster", "A helper agent with a clean window"],
      tekst: ["Moet een agent iets uitzoeken waarvoor hij veel moet lezen, dan kan hij een hulpagent sturen. Die begint met een leeg venster, leest alles en geeft alleen een korte samenvatting terug. Zo blijft het venster van de hoofdagent leeg genoeg. Het is als iemand die voor jou tien rapporten leest en met één blaadje terugkomt. Vraag wel precies wat je wilt weten, want wat niet in dat ene blaadje staat, hoort de hoofdagent nooit.", "If an agent has to find out something that requires a lot of reading, it can send a helper agent. That one starts with an empty window, reads everything and only gives back a short summary. That way the main agent’s window stays empty enough. It is like someone who reads ten reports for you and comes back with one sheet of paper. Do ask exactly what you want to know, because what is not on that sheet the main agent never hears."],
      bouwer: ["Zo’n hulpagent (subagent) is hetzelfde soort model met een eigen gesprek en vaak minder gereedschap. Voor de hoofdagent is hij gewoon een hulpmiddel: taak erin, samenvatting eruit.", "Such a helper agent (subagent) is the same kind of model with its own conversation and often fewer tools. For the main agent it is just a tool: task in, summary out."],
      maker: ["De winst zit in het venster: de hulpagent leest misschien 50.000 tokens, de hoofdagent krijgt er 1.000 terug. Het nadeel is dat details in die samenvatting verloren gaan, en dat de hulpagent niet weet wat de hoofdagent al wist. Een goede opdracht aan een hulpagent is dus volledig en zegt wat er terug moet komen.", "The gain is in the window: the helper agent reads perhaps 50,000 tokens, the main agent gets 1,000 back. The downside is that details get lost in that summary, and that the helper agent does not know what the main agent already knew. A good task for a helper agent is therefore complete and says what has to come back."]
    },
    {
      kop: ["Naast elkaar werken", "Working side by side"],
      tekst: ["Hulpagenten kunnen tegelijk werken. Moet je vijf bronnen bekijken, dan stuur je er vijf op pad in plaats van alles na elkaar te doen. Het geheel is sneller klaar, maar je betaalt voor alle vijf. Dat werkt alleen als de delen los van elkaar staan. Laat je er vijf aan hetzelfde bestand werken, dan schrijven ze elkaars werk over, net als vijf mensen die samen één brief typen.", "Helper agents can work at the same time. If you have to look at five sources, you send five out instead of doing everything one after another. The whole is done faster, but you pay for all five. That only works if the parts are independent. If you let five work on the same file, they overwrite each other’s work, just like five people typing one letter together."],
      bouwer: ["Bij onderzoek, met veel losse vragen, werkt dit goed. Bij programmeren, waar alles met alles samenhangt, minder: twee agents die tegelijk hetzelfde bestand veranderen, zitten elkaar in de weg.", "With research, with many separate questions, this works well. With programming, where everything is connected to everything, less so: two agents changing the same file at the same time get in each other’s way."],
      maker: ["Een opzet met meerdere agents verbruikte in metingen van één maker ongeveer vijftien keer zoveel tokens als één gesprek, en scoorde bij brede onderzoeksvragen duidelijk beter. Werk dat op elkaar wacht, wint er weinig mee. Voor programmeren tegelijk krijgt elke agent een eigen kopie van het project, en worden de wijzigingen later samengevoegd.", "A setup with several agents used about fifteen times as many tokens as one conversation in measurements by one maker, and scored clearly better on broad research questions. Work that waits on each other gains little. For programming at the same time every agent gets its own copy of the project, and the changes are merged later."]
    },
    {
      kop: ["Een die plant, een die nakijkt", "One that plans, one that checks"],
      tekst: ["Je kunt agents ook verschillende rollen geven. Eén maakt een plan en verdeelt het werk, anderen voeren het uit, en een aparte agent kijkt het resultaat na zonder het werk zelf gedaan te hebben. Een frisse blik ziet meer fouten. Je herkent het van een tekst die je zelf tien keer las, en waarin een ander meteen een fout ziet. Geef de nakijker daarom de opdracht en het resultaat, maar niet het hele verhaal erachter.", "You can also give agents different roles. One makes a plan and divides the work, others carry it out, and a separate agent checks the result without having done the work itself. Fresh eyes see more mistakes. You know it from a text you read ten times yourself, and in which someone else sees a mistake at once. So give the checker the task and the result, but not the whole story behind it."],
      bouwer: ["Een nakijker die niet meeschreef, wordt niet meegesleept door het verhaal van de maker. Hij krijgt alleen de opdracht en het resultaat. Dat werkt net als bij mensen die elkaars werk nakijken.", "A checker that did not help write is not carried along by the maker’s story. It only gets the task and the result. That works just like people checking each other’s work."],
      maker: ["Rollen zijn vaak alleen andere systeeminstructies en gereedschapslijsten bij hetzelfde model. Meer rollen is niet vanzelf beter, want elke overdracht verliest informatie. Begin met één agent, en voeg pas een rol toe als de logboeken laten zien waar het misgaat.", "Roles are often just different system instructions and tool lists with the same model. More roles is not automatically better, because every handover loses information. Start with one agent, and only add a role when the logs show where it goes wrong."]
    },
    {
      kop: ["Een agent die een scherm bedient", "An agent that operates a screen"],
      tekst: ["Niet elke app heeft een hulpmiddel of een server. Sommige agents bedienen daarom een computer zoals jij: ze krijgen een schermafbeelding, zien waar de knop zit en sturen een klik of wat tekst. Dan kijken ze op een nieuwe schermafbeelding wat er veranderde. Dat gaat trager en mislukt vaker dan een echte aansluiting: één pop-up op de verkeerde plek en de klik gaat mis. Laat het daarom niet alleen met je bankzaken.", "Not every app has a tool or a server. Some agents therefore operate a computer like you do: they get a screenshot, see where the button is and send a click or some text. Then they look at a new screenshot to see what changed. That is slower and fails more often than a proper connection: one pop-up in the wrong place and the click goes wrong. So do not leave it alone with your banking."],
      bouwer: ["Dat werkt met elk programma, maar is traag en foutgevoelig: één klik ernaast en de agent zit in het verkeerde menu. Een echt hulpmiddel is daarom bijna altijd beter, en een scherm bedienen het laatste redmiddel.", "That works with any program, but is slow and error-prone: one click off and the agent is in the wrong menu. A real tool is therefore almost always better, and operating a screen the last resort."],
      maker: ["Het model krijgt een plaatje en antwoordt met acties als klik op een plek, typ een tekst of scroll naar beneden. Het moet dus nauwkeurig een plek op het scherm kunnen aanwijzen. Webpagina’s kunnen verstopte opdrachten bevatten, dus zulke agents draaien bij voorkeur in een aparte browser of computer zonder je echte accounts.", "The model gets a picture and answers with actions like click on a spot, type a text or scroll down. So it has to be able to point at a spot on the screen accurately. Web pages can contain hidden instructions, so such agents preferably run in a separate browser or computer without your real accounts."]
    },
    {
      kop: ["Lange klussen", "Long jobs"],
      tekst: ["Een klus van een paar dagen past in geen enkel venster. Agents die zo lang werken, verdelen het werk in stukken, schrijven hun voortgang op en beginnen elke sessie met het teruglezen van die aantekeningen. Zo werken ze stap voor stap door, als een team in ploegen. Hoe beter de overdracht, hoe minder dubbel werk. In een ziekenhuis gaat het net zo: de nachtdienst leest eerst wat de dagdienst opschreef.", "A job of a few days fits in no window at all. Agents that work that long divide the work into pieces, write down their progress and start every session by reading those notes back. That way they work on step by step, like a team in shifts. The better the handover, the less double work. In a hospital it goes just the same: the night shift first reads what the day shift wrote."],
      bouwer: ["Belangrijk is dat elke ploeg het werk in een nette staat achterlaat: de tests slagen, de voortgang is bijgewerkt en de wijziging staat vast. Laat een sessie half werk achter, dan raakt de volgende de draad kwijt.", "What matters is that every shift leaves the work in a tidy state: the tests pass, the progress is updated and the change is recorded. If a session leaves half-finished work, the next one loses the thread."],
      maker: ["Metingen laten zien dat de lengte van taken die agents zelfstandig afmaken snel groeit, maar dat de kans van slagen afneemt met de lengte. Harnassen voor lange klussen zetten daarom in op tussenstappen die je kunt controleren: een takenlijst, tests per stap en een mens die op vaste momenten meekijkt.", "Measurements show that the length of tasks agents finish independently grows fast, but that the chance of success decreases with length. Harnesses for long jobs therefore focus on intermediate steps you can check: a task list, tests per step and a person who watches at fixed moments."]
    },
    {
      kop: ["Samenwerken kost stukjes", "Working together costs pieces"],
      tekst: ["Hulpagenten zijn handig, maar niet gratis. Elke hulpagent leest zelf bronnen, en dat kost stukjes. Eén maker meldde dat een groep onderzoeksagents samen ongeveer 15 keer zoveel stukjes gebruikte als een gewoon gesprek. Bij een grote, brede vraag is dat het waard: het antwoord wordt veel beter. Bij een kleine vraag ben je met één agent sneller en goedkoper klaar.", "Helper agents are handy, but not free. Each helper agent reads sources itself, and that costs pieces. One maker reported that a group of research agents together used about 15 times as many pieces as an ordinary chat. For a big, broad question that is worth it: the answer gets much better. For a small question you are done faster and cheaper with one agent."],
      bouwer: ["Samenwerkende agents winnen vooral bij taken die je in losse stukken kunt verdelen, zoals veel bronnen tegelijk bekijken. Het grootste deel van het verschil in kwaliteit kwam bij dat onderzoek uit het aantal gebruikte stukjes. Bij taken die steeds op elkaar wachten, zoals code in één bestand, helpt het weinig.", "Cooperating agents win mostly on tasks you can split into separate pieces, such as looking at many sources at once. In that study most of the difference in quality came from the number of pieces used. For tasks that keep waiting on each other, such as code in one file, it helps little."],
      maker: ["Anthropic (2025) rapporteerde voor zijn multi-agentonderzoekssysteem ongeveer 15 keer het tokengebruik van chat, en ongeveer 4 keer voor één agent. Tokengebruik verklaarde een groot deel van de prestatievariantie. Paralleliseerbare, brede zoektaken profiteren; sterk gekoppelde taken minder.", "Anthropic (2025) reported about 15 times the token use of chat for its multi-agent research system, and about 4 times for a single agent. Token use explained a large part of the performance variance. Parallelisable, broad search tasks benefit; tightly coupled tasks less so."]
    }
  ],
  proef: {
    w: "harnasSamen",
    kop: ["Samen een vraag uitzoeken", "Researching a question together"],
    tekst: ["Zet op volgorde hoe een hoofdagent met hulpagenten een grote vraag uitzoekt.", "Put in order how a main agent researches a big question with helper agents."],
    opdracht: ["Zet alle vijf op hun plek.", "Put all five in place."]
  },
  vragen: [
    {
      q: ["Wat is het grootste voordeel van een hulpagent met een eigen venster?", "What is the biggest advantage of a helper agent with its own window?"],
      opts: [
        ["Het venster van de hoofdagent blijft klein", "The main agent’s window stays small"],
        ["Hulpagenten kosten niets", "Helper agents cost nothing"],
        ["Hulpagenten maken nooit fouten", "Helper agents never make mistakes"],
        ["De hoofdagent hoeft niets meer te doen", "The main agent no longer has to do anything"]
      ],
      a: 0,
      why: ["Veel lezen in een apart venster, alleen de samenvatting terug.", "Lots of reading in a separate window, only the summary back."]
    },
    {
      q: ["Bij welk werk helpen agents die tegelijk werken het meest?", "With which work do agents working at the same time help most?"],
      opts: [
        ["Onderzoek met veel losse deelvragen", "Research with many separate sub-questions"],
        ["Eén bestand dat stap voor stap verandert", "One file that changes step by step"],
        ["Werk waarbij elke stap op de vorige wacht", "Work where every step waits for the previous one"],
        ["Een korte vraag met één antwoord", "A short question with one answer"]
      ],
      a: 0,
      why: ["Losse vragen kun je naast elkaar uitzoeken.", "Separate questions can be researched side by side."]
    },
    {
      q: ["Waarom is een agent die een scherm bedient het laatste redmiddel?", "Why is an agent that operates a screen the last resort?"],
      opts: [
        ["Het is traag en één klik ernaast brengt hem op het verkeerde spoor", "It is slow and one click off puts it on the wrong track"],
        ["Omdat schermafbeeldingen maken op de meeste computers verboden is", "Because taking screenshots is forbidden on most computers"],
        ["Omdat een taalmodel helemaal geen plaatjes kan bekijken", "Because a language model cannot look at pictures at all"],
        ["Omdat het alleen werkt op telefoons met een groot scherm", "Because it only works on phones with a large screen"]
      ],
      a: 0,
      why: ["Een echt hulpmiddel is sneller en betrouwbaarder.", "A real tool is faster and more reliable."]
    }
  ],
  kern: [
    ["Een hulpagent leest in een eigen venster en geeft alleen een samenvatting terug.", "A helper agent reads in its own window and only gives a summary back."],
    ["Agents tegelijk laten werken is sneller, maar kost veel meer woordstukjes.", "Letting agents work at the same time is faster, but costs many more tokens."],
    ["Lange klussen lukken met een takenlijst, tests per stap en aantekeningen.", "Long jobs succeed with a task list, tests per step and notes."]
  ]
});
