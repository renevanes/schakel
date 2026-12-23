import { les } from '../../les';

export default les({
  slug: "ai-vak-zien-lezen-wat-er-staat",
  titel: ["Lezen wat er staat", "Reading what it says"],
  doel: ["Ontdek hoe een model tekst, tabellen en schermen in een plaatje leest, en waar je op let.", "Discover how a model reads text, tables and screens in a picture, and what to watch for."],
  leer: ["Een model dat kijkt, leest tekst op een bon, een bord of een scherm, en begrijpt meteen wat er staat. Het zet tabellen over en wijst aan waar een knop zit. Bij slordig schrift of kleine letters gokt het soms, en een plaatje kan ook persoonlijke gegevens of verstopte opdrachten bevatten.", "A model that looks reads text on a receipt, a sign or a screen, and immediately understands what it says. It converts tables and points out where a button is. With messy handwriting or small letters it sometimes guesses, and a picture can also contain personal data or hidden instructions."],
  kaarten: [
    {
      kop: ["Tekst in een plaatje", "Text in a picture"],
      tekst: ["Een foto van een bon, een bord of een handgeschreven briefje: een model dat kijkt, kan de tekst erop lezen. Vroeger deed een apart programma dat letter voor letter. Nu leest het model de tekst en begrijpt het meteen wat er staat. Dat helpt ook bij vlekken: staat er ‘bro_d € 2,40’, dan vult het de ontbrekende letter zelf in, omdat het weet wat je bij een bakker koopt.", "A photo of a receipt, a sign or a handwritten note: a model that looks can read the text on it. In the past a separate program did that letter by letter. Now the model reads the text and immediately understands what it says. That also helps with stains: if it says ‘br_ad € 2.40’, it fills in the missing letter itself, because it knows what you buy at a baker’s."],
      bouwer: ["Losse tekstherkenning gaf alleen letters. Een multimodaal model weet ook dat 12,50 onder het woord Totaal het bedrag is dat je betaalde, en kan dat meteen in een lijstje zetten.", "Separate text recognition only gave letters. A multimodal model also knows that 12.50 under the word Total is the amount you paid, and can put that straight into a list."],
      maker: ["Klassieke tekstherkenning zocht eerst tekstregels en las dan tekens. Een multimodaal model doet het in één keer vanuit de beeldtokens, en kan meteen een vaste vorm teruggeven, zoals JSON met datum, winkel en bedrag.", "Classic text recognition first looked for lines of text and then read characters. A multimodal model does it in one go from the image tokens, and can immediately return a fixed form, like JSON with date, shop and amount."]
    },
    {
      kop: ["Formulieren en tabellen", "Forms and tables"],
      tekst: ["Een tabel is meer dan losse woorden: het gaat erom welk getal in welke rij en kolom staat. Modellen die kijken, kunnen een tabel uit een foto of een gescand document overzetten naar een gewone tabel. Bij grote tabellen glipt er weleens een getal tussendoor. Vraag daarom om de totalen mee over te nemen en reken ze na. Kloppen die, dan is de kans groot dat de rest ook goed staat.", "A table is more than loose words: it is about which number is in which row and column. Models that look can convert a table from a photo or a scanned document into an ordinary table. With large tables a number sometimes slips through. So ask it to copy the totals too, and check them. If those are right, the rest is probably right as well."],
      bouwer: ["Controleer bij overgezette tabellen de totalen. Klopt de optelsom niet, dan is er een getal verkeerd gelezen. Zo laat je gewone code het werk van het model nakijken.", "With converted tables, check the totals. If the sum does not add up, a number was read wrongly. That way you let ordinary code check the model’s work."],
      maker: ["Bij lange documenten verwerkt men per bladzijde, met de bladzijde als plaatje én de tekst die er al uit te halen is. Zo vult het beeld aan waar de tekst ontbreekt, zoals bij grafieken en scans.", "With long documents people process per page, with the page as a picture and the text that can already be extracted from it. That way the image fills in where the text is missing, as with charts and scans."]
    },
    {
      kop: ["Schermen lezen", "Reading screens"],
      tekst: ["Een schermafbeelding is ook een plaatje, met tekst, knoppen en vakjes. Een model dat kijkt, kan uitleggen wat er op je scherm staat of waar een instelling zit. Agents die een computer bedienen, gebruiken precies dit om te zien waar ze moeten klikken. Handig als je vastloopt in een vreemd programma: je hoeft niet te weten hoe een knop heet, je laat hem gewoon zien. Knip wel eerst je berichten en wachtwoorden uit beeld.", "A screenshot is also a picture, with text, buttons and boxes. A model that looks can explain what is on your screen or where a setting is. Agents that operate a computer use exactly this to see where to click. Handy when you get stuck in a strange program: you do not have to know what a button is called, you simply show it. Do crop out your messages and passwords first."],
      bouwer: ["Voor zo’n agent moet het model niet alleen lezen, maar ook precies aanwijzen waar iets staat, met een plek op het scherm. Dat wordt apart getraind, met heel veel schermafbeeldingen.", "For such an agent the model must not only read, but also point out exactly where something is, with a spot on the screen. That is trained separately, with a great many screenshots."],
      maker: ["Modellen leren een punt of kader terug te geven in pixels of op een vast raster. Kleine knoppen op een groot scherm zijn het lastigst; daarom wordt vaak eerst ingezoomd op een uitsnede.", "Models learn to return a point or box in pixels or on a fixed grid. Small buttons on a large screen are hardest; that is why they often zoom in on a crop first."]
    },
    {
      kop: ["Handschrift en oude teksten", "Handwriting and old texts"],
      tekst: ["Handschrift is lastig, want iedereen schrijft anders. Toch lezen moderne modellen een net handschrift goed, en archieven gebruiken ze om oude brieven en registers doorzoekbaar te maken. Bij slordig schrift of vervaagde inkt gaat het vaker mis. Het model leest daarbij hele woorden tegelijk, net als jij bij een briefje van een vriend. Een losse naam of een huisnummer heeft geen zin eromheen die helpt, en is dus het lastigst.", "Handwriting is hard, because everyone writes differently. Still modern models read neat handwriting well, and archives use them to make old letters and registers searchable. With messy writing or faded ink it goes wrong more often. The model reads whole words at a time, just as you do with a note from a friend. A single name or a house number has no sentence around it to help, and so is the hardest."],
      bouwer: ["Waar het model twijfelt, vult het soms een woord in dat logisch klinkt in plaats van wat er echt staat. Archieven laten daarom een mens steekproeven nakijken.", "Where the model is unsure, it sometimes fills in a word that sounds logical instead of what is really there. Archives therefore have a person check samples."],
      maker: ["Fouten meet men als het deel van de tekens dat verkeerd is. Een taalmodel achter de herkenning verlaagt dat, maar maakt fouten minder zichtbaar: een fout woord is dan een bestaand woord, geen rare rij letters.", "Errors are measured as the share of characters that is wrong. A language model behind the recognition lowers that, but makes errors less visible: a wrong word is then an existing word, not a strange row of letters."]
    },
    {
      kop: ["Wat er niet op mag", "What should not be on it"],
      tekst: ["Een foto kan meer verraden dan je denkt: een adres op een envelop, een gezicht op de achtergrond, een pasnummer. Wat je aan een chatbot geeft, gaat naar de aanbieder. Kijk dus eerst wat er op de foto staat voordat je hem deelt. Afplakken of bijsnijden kan in een paar tellen op je telefoon. Trek een streep over tekst wel helemaal dekkend, want door een vage veeg heen is een nummer vaak nog te lezen.", "A photo can give away more than you think: an address on an envelope, a face in the background, a card number. What you give a chatbot goes to the provider. So first look at what is in the photo before you share it. Covering up or cropping takes a few seconds on your phone. If you draw over text, do it fully opaque, because a number can often still be read through a faint smear."],
      bouwer: ["Plaatjes kunnen ook tekst bevatten die bedoeld is voor het model, zoals een verstopte opdracht in kleine grijze letters. Een model dat die leest, kan erdoor misleid worden: promptinjectie via een plaatje.", "Pictures can also contain text meant for the model, like a hidden instruction in small grey letters. A model that reads it can be misled by it: prompt injection through a picture."],
      maker: ["De verdediging is dezelfde als bij tekst: behandel wat in een plaatje staat als gegevens, beperk wat een agent mag na het lezen ervan, en haal persoonsgegevens weg voordat je beelden opslaat of deelt.", "The defence is the same as with text: treat what is in a picture as data, limit what an agent may do after reading it, and remove personal data before you store or share images."]
    },
    {
      kop: ["Een voorbeeld: een bon uitlezen", "An example: reading a receipt"],
      tekst: ["Je maakt een foto van een kassabon en vraagt: zet de artikelen in een tabel. Het model geeft brood € 2,40, kaas € 5,10, appels € 3,20 en een totaal van € 10,70. Tel zelf even na: dat klopt. Was het totaal € 11,70 geweest, dan heeft het model ergens verkeerd gelezen. Zo’n controle met een optelsom vangt veel fouten. Bij bonnen in een andere taal werkt het ook.", "You take a photo of a receipt and ask: put the items in a table. The model gives bread € 2.40, cheese € 5.10, apples € 3.20 and a total of € 10.70. Add it up yourself: that is right. If the total had been € 11.70, the model misread something somewhere. Such a check with a sum catches many errors. It works with receipts in another language too."],
      heel: ['bouwer'], bouwer: ["De bon bevat zijn eigen controle: de regels moeten optellen tot het totaal. 2,40 + 5,10 + 3,20 = 10,70. Laat een gewoon programma die som narekenen in plaats van het model zelf. Klopt het niet, dan vraag je het model die regels opnieuw te lezen.", "The receipt contains its own check: the lines must add up to the total. 2.40 + 5.10 + 3.20 = 10.70. Let an ordinary program check that sum instead of the model itself. If it does not add up, ask the model to read those lines again."],
      maker: ["Documentextractie naar gestructureerde uitvoer (JSON-schema) combineer je met deterministische validatie: sommen, datumformaten, btw-berekening. Validatiefouten gaan terug naar het model voor een gerichte herlezing. Zo haal je veel hogere betrouwbaarheid dan met extractie alleen.", "You combine document extraction to structured output (JSON schema) with deterministic validation: sums, date formats, VAT calculation. Validation errors go back to the model for a targeted reread. That gives much higher reliability than extraction alone."]
    }
  ],
  proef: {
    w: "zienDelen",
    kop: ["Kan dit zomaar?", "Is this fine as it is?"],
    tekst: ["Je wilt een chatbot iets vragen over deze foto. Kun je hem zo delen, of dek je eerst iets af?", "You want to ask a chatbot something about this photo. Can you share it like this, or do you cover something first?"],
    opdracht: ["Beoordeel ze alle vijf.", "Judge all five."]
  },
  vragen: [
    {
      q: ["Wat kan een multimodaal model wat losse tekstherkenning niet kon?", "What can a multimodal model do that separate text recognition could not?"],
      opts: [
        ["Snappen wat de tekst betekent, zoals welk bedrag het totaal is", "Grasp what the text means, like which amount is the total"],
        ["Letters lezen zonder dat er licht op de foto valt", "Read letters without any light falling on the photo"],
        ["Elke foto zonder fouten lezen, ook als hij wazig is", "Read every photo without mistakes, even when blurry"],
        ["Een foto lezen zonder dat er tokens voor nodig zijn", "Read a photo without needing any tokens for it"]
      ],
      a: 0,
      why: ["Lezen en begrijpen gebeuren in één model.", "Reading and understanding happen in one model."]
    },
    {
      q: ["Hoe controleer je snel een tabel die een model uit een foto overzette?", "How do you quickly check a table a model converted from a photo?"],
      opts: [
        ["Kijk of de totalen kloppen met de optelsom", "See whether the totals match the sum"],
        ["Vraag het model of het zeker is", "Ask the model whether it is sure"],
        ["Tel hoeveel woorden er in de tabel staan", "Count how many words are in the table"],
        ["Maak de foto eerst zwart-wit", "Make the photo black and white first"]
      ],
      a: 0,
      why: ["Gewone rekenregels vangen verkeerd gelezen getallen.", "Ordinary arithmetic catches misread numbers."]
    },
    {
      q: ["Wat dek je af voordat je een foto aan een chatbot geeft? Kies er twee.", "What do you cover before you give a photo to a chatbot? Choose two."],
      opts: [
        ["Je burgerservicenummer op een brief", "Your citizen service number on a letter"],
        ["Een wachtwoord dat in beeld staat", "A password that is visible"],
        ["De lekke plek op je fietsband", "The puncture on your bike tyre"],
        ["De assen van een openbare grafiek", "The axes of a public chart"]
      ],
      a: [0, 1],
      why: ["Persoonlijke en geheime gegevens gaan anders naar de aanbieder.", "Personal and secret data would otherwise go to the provider."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een model dat kijkt, leest tekst, tabellen en schermen in één keer.", "A model that looks reads text, tables and screens in one go."],
    ["Handschrift en oude teksten lukken steeds beter, maar niet foutloos.", "Handwriting and old texts work better and better, but not flawlessly."],
    ["Dek persoonlijke gegevens af voordat je een foto deelt.", "Cover personal data before you share a photo."]
  ]
});
