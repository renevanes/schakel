import { les } from '../../les.ts';

export default les({
  slug: "verhaal-ai-bouwen-hulpjes-overal",
  titel: ["AI-hulpjes om je heen", "AI helpers around you"],
  doel: ["Ontdek hoeveel apps en websites een AI-hulpje hebben ingebouwd, en wat die hulpjes vooral doen: schrijven, kijken of iets voor je regelen.", "Discover how many apps and websites have an AI helper built in, and what those helpers mainly do: write, look or arrange something for you."],
  leer: ["Achter de chatknop van een webwinkel, de samenvatting in je mail en de knop die een foto opknapt zit vaak hetzelfde soort model. Iemand heeft er een hulpje omheen gebouwd voor één klus.", "Behind the chat button of a web shop, the summary in your email and the button that touches up a photo there is often the same kind of model. Someone built a helper around it for one job."],
  kaarten: [
    {
      kop: ["Overal een knopje", "A button everywhere"],
      tekst: ["Je mailprogramma vat een lange draad samen. De webwinkel heeft een chat die je pakketje opzoekt. Je fotoapp haalt met één tik een voorbijganger weg. Een vertaalknop zet een bericht om in een andere taal. Het zijn allemaal kleine AI-hulpjes, ingebouwd in iets wat je al gebruikte. Vaak staat er een sterretje of toverstafje bij. Je kiest er niet bewust voor om AI te gebruiken: het zat er na een update ineens in.", "Your email app summarises a long thread. The web shop has a chat that looks up your parcel. Your photo app removes a passer-by with one tap. A translate button turns a message into another language. They are all small AI helpers, built into something you already used. There is often a little star or magic wand beside it. You do not consciously choose to use AI: after an update it was suddenly there."],
      bouwer: ["Zo’n ingebouwde functie heet vaak een AI-assistent. Bijna altijd stuurt de app je tekst of foto naar een model in een rekencentrum en zet het antwoord terug in beeld.", "Such a built-in feature is often called an AI assistant. Almost always the app sends your text or photo to a model in a data centre and puts the answer back on screen."],
      maker: ["De app stuurt het model via internet een verzoek met instructies en jouw invoer, en een antwoord terug. Kleine taken draaien steeds vaker op het toestel zelf, met een klein model.", "The app sends the model a request over the internet, with instructions and your input, and an answer back. Small tasks increasingly run on the device itself, with a small model."]
    },
    {
      kop: ["Schrijven, kijken, regelen", "Writing, looking, arranging"],
      tekst: ["De meeste hulpjes doen een van drie dingen. Ze schrijven: samenvatten, vertalen, een antwoord voorstellen. Ze kijken: een foto beschrijven, tekst in beeld lezen, een vlek op een röntgenfoto aanwijzen. Of ze regelen iets: een afspraak in je agenda zetten, een pakketje opzoeken, een formulier invullen. Die laatste soort vraagt de meeste aandacht, want daar verandert er echt iets buiten het scherm.", "Most helpers do one of three things. They write: summarise, translate, suggest a reply. They look: describe a photo, read text in an image, point out a spot on an X-ray. Or they arrange something: put an appointment in your calendar, look up a parcel, fill in a form. That last kind needs the most attention, because there something really changes outside the screen."],
      bouwer: ["Schrijven en kijken doet het model zelf. Voor regelen krijgt het model gereedschap: het mag de app vragen een agenda te openen of een bestelling op te zoeken. Zo’n hulpje dat zelf stappen zet, heet een agent.", "Writing and looking the model does itself. For arranging, the model gets tools: it may ask the app to open a calendar or look up an order. A helper like that, which takes steps itself, is called an agent."],
      maker: ["Een agent draait in een lus: het model kiest een gereedschap, het programma voert het uit en zet de uitkomst terug in het venster, tot de klus klaar is of een mens moet beslissen.", "An agent runs in a loop: the model picks a tool, the program carries it out and puts the result back in the window, until the job is done or a person has to decide."]
    },
    {
      kop: ["Eén model, veel hulpjes", "One model, many helpers"],
      tekst: ["Het bijzondere is dat al die hulpjes vaak op hetzelfde soort model draaien. Het verschil zit in wat eromheen is gebouwd: welke instructies het meekrijgt, welke gegevens het mag zien en wat het mag doen. Een bedrijf hoeft dus geen eigen AI uit te vinden om een hulpje te maken. Het bouwt er een omheen. Het is als een motor die in een boot, een maaier en een pomp zit: hetzelfde ding, een andere klus.", "The remarkable thing is that all those helpers often run on the same kind of model. The difference is in what is built around it: which instructions it gets, which data it may see and what it may do. So a company does not need to invent its own AI to make a helper. It builds one around a model. It is like an engine that sits in a boat, a mower and a pump: the same thing, a different job."],
      bouwer: ["Grote taalmodellen zijn algemeen: ze kunnen veel soorten taken. Met instructies, eigen documenten en gereedschap maak je er een hulpje voor één taak van.", "Large language models are general: they can do many kinds of tasks. With instructions, your own documents and tools you turn one into a helper for one task."],
      maker: ["Zo’n algemeen model heet een basismodel of foundation model. Bijschaven (fine-tuning) met eigen voorbeelden kan ook, maar is voor veel taken niet nodig: instructies en opzoeken zijn goedkoper en makkelijker bij te werken.", "Such a general model is called a base model or foundation model. Fine-tuning with your own examples is also possible, but for many tasks it is not needed: instructions and retrieval are cheaper and easier to update."]
    },
    {
      kop: ["Als een hulpje zich vergist", "When a helper gets it wrong"],
      tekst: ["Een hulpje kan zich vergissen, en dan is de vraag wie verantwoordelijk is. In 2024 beloofde de chatbot van een Canadese luchtvaartmaatschappij een klant korting op een ticket, volgens regels die niet bestonden. De maatschappij zei dat de chatbot zelf verantwoordelijk was. Een Canadese geschillencommissie vond van niet: wat de hulp zegt, zegt het bedrijf.", "A helper can get things wrong, and then the question is who is responsible. In 2024 the chatbot of a Canadian airline promised a customer a discount on a ticket, according to rules that did not exist. The airline said the chatbot was responsible itself. The tribunal disagreed: what the helper says, the company says."],
      bouwer: ["Het ging om Air Canada. De chatbot verzon een regel over korting bij een sterfgeval in de familie. Het bedrijf moest het verschil terugbetalen. Wie een hulpje inzet, blijft dus verantwoordelijk voor de antwoorden.", "It was Air Canada. The chatbot made up a rule about a discount after a death in the family. The company had to refund the difference. Anyone who deploys a helper therefore stays responsible for its answers."],
      maker: ["Makers beperken zulke fouten door de hulp alleen te laten antwoorden uit eigen, nagekeken pagina’s, met een verwijzing erbij, en door bij geld, rechten of gezondheid altijd naar een mens te verwijzen.", "Makers limit such mistakes by letting the helper answer only from own, checked pages, with a reference attached, and by always passing on to a person when money, rights or health are involved."]
    },
    {
      kop: ["Wanneer een hulpje loont", "When a helper pays off"],
      tekst: ["Een AI-hulpje loont vooral bij werk dat vaak terugkomt, waar taal of beeld in zit, en waarvan je het resultaat makkelijk kunt nakijken. Een samenvatting lees je snel na, een vertaling ook. Bij een beslissing over iemands geld of gezondheid ligt dat anders: daar moet een mens meekijken, omdat een fout veel schade doet. Reken de tijd van het nakijken dus altijd mee.", "An AI helper pays off most for work that comes back often, involves language or images, and whose result you can check easily. You read a summary through quickly, a translation too. A decision about someone’s money or health is different: a person has to check it, because a mistake does a lot of harm. So always include the time spent checking."],
      bouwer: ["Een handige vuistregel: hoe makkelijker na te kijken en hoe kleiner de schade bij een fout, hoe meer je aan de AI kunt overlaten. Daarnaast telt hoe vaak de klus voorkomt.", "A handy rule of thumb: the easier to check and the smaller the harm of a mistake, the more you can leave to the AI. Besides that, how often the job comes up counts."],
      maker: ["De Europese AI-verordening zet systemen die beslissen over bijvoorbeeld werk, krediet of uitkeringen in de groep hoog risico, met eisen voor menselijk toezicht, documentatie en kwaliteit van de data.", "The European AI Act puts systems that decide on for example jobs, credit or benefits in the high-risk group, with requirements for human oversight, documentation and data quality."]
    }
  ],
  proef: {
    w: "pv-ai-bouwen-soorten",
    kop: ["Wat doet dit hulpje?", "What does this helper do?"],
    tekst: ["Zeven hulpjes uit apps die je kent. Zet elk hulpje bij wat het vooral doet: schrijven, kijken of iets regelen.", "Seven helpers from apps you know. Put each helper with what it mainly does: writing, looking or arranging something."],
    opdracht: ["Zet alle zeven goed.", "Get all seven right."]
  },
  vragen: [
    {
      q: ["Wat doet de app meestal als je op een AI-knop tikt?", "What does the app usually do when you tap an AI button?"],
      opts: [
        ["Hij stuurt je tekst of foto naar een model", "It sends your text or photo to a model"],
        ["Hij zoekt een mens die het antwoord typt", "It finds a person who types the answer"],
        ["Hij kijkt in een lijst met vaste antwoorden", "It looks in a list of fixed answers"],
        ["Hij wacht tot je zelf iets bedenkt", "It waits until you think of something yourself"]
      ],
      a: 0,
      why: ["De app stuurt je invoer met instructies naar een model, vaak in een rekencentrum, en laat het antwoord zien.", "The app sends your input with instructions to a model, often in a data centre, and shows the answer."]
    },
    {
      q: ["Twee hulpjes draaien op hetzelfde model. Waarin verschillen ze dan?", "Two helpers run on the same model. How do they differ then?"],
      opts: [
        ["In de instructies en het gereedschap eromheen", "In the instructions and tools around it"],
        ["In de kleur en vorm van de knop", "In the colour and shape of the button"],
        ["In het soort stroom dat ze gebruiken", "In the kind of electricity they use"],
        ["Ze kunnen helemaal niet verschillen", "They cannot differ at all"]
      ],
      a: 0,
      why: ["Het verschil zit in wat eromheen is gebouwd: wat het model meekrijgt, mag zien en mag doen.", "The difference is in what is built around it: what the model is given, may see and may do."]
    },
    {
      q: ["Welk hulpje regelt iets voor je, in plaats van alleen te schrijven of te kijken?", "Which helper arranges something for you, rather than only writing or looking?"],
      opts: [
        ["Een chat die je bezorging naar morgen verzet", "A chat that moves your delivery to tomorrow"],
        ["Een knop die een lange mail kort samenvat", "A button that briefly summarises a long email"],
        ["Een app die de tekst op een bord voorleest", "An app that reads out the text on a sign"],
        ["Een vertaalknop onder een bericht", "A translate button under a message"]
      ],
      a: 0,
      why: ["Opzoeken en verzetten zijn stappen in een ander systeem. Daarvoor krijgt het model gereedschap.", "Looking up and rescheduling are steps in another system. For that the model gets tools."]
    }
  ],
  kern: [
    ["Veel apps hebben een AI-hulpje ingebouwd dat schrijft, kijkt of iets voor je regelt.", "Many apps have an AI helper built in that writes, looks or arranges something for you."],
    ["Vaak draaien al die hulpjes op hetzelfde soort algemene model.", "Often all those helpers run on the same kind of general model."],
    ["Het verschil zit in wat eromheen is gebouwd: instructies, gegevens en gereedschap.", "The difference is in what is built around it: instructions, data and tools."]
  ]
});
