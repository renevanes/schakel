import { les } from '../../les.ts';

export default les({
  slug: "ai-stemmen-en-muziek",
  titel: ["Hoe AI een stem en muziek maakt", "How AI makes a voice and music"],
  doel: ["Ontdek hoe AI een stem nadoet en muziek maakt door geluid in kleine stukjes te voorspellen.", "Discover how AI imitates a voice and makes music by predicting sound in small pieces."],
  leer: ["Geluid is een rij getallen. AI hakt die in stukjes en voorspelt het volgende stukje, net als een taalmodel het volgende woord. Zo kan een korte opname genoeg zijn om een stem na te doen, en daarom is een stem geen bewijs meer.", "Sound is a row of numbers. AI chops it into pieces and predicts the next piece, just as a language model predicts the next word. That is how a short recording can be enough to imitate a voice, and that is why a voice is no longer proof."],
  kaarten: [
    {
      kop: ["Geluid is ook getallen", "Sound is numbers too"],
      tekst: ["Een microfoon meet heel vaak per seconde hoe hard de lucht trilt. Bij muziek op je telefoon zijn dat 44.100 metingen per seconde. Een liedje van drie minuten is dus een rij van bijna acht miljoen getallen. Dat is te veel om stuk voor stuk te voorspellen. Daarom zet AI het geluid eerst om in korte stukjes, een soort geluidswoorden. Dat zijn er veel minder.", "A microphone measures very often per second how hard the air vibrates. For music on your phone that is 44,100 measurements per second. A song of three minutes is therefore a row of almost eight million numbers. That is too many to predict one by one. That is why AI first turns the sound into short pieces, a kind of sound words. There are far fewer of those."],
      bouwer: ["Een stukje beslaat een paar honderdste seconde en vat samen hoe het geluid daar klinkt. Een apart netwerk leert die stukjes maken en er weer hoorbaar geluid van maken. Zo’n paar heet een codec.", "A piece covers a few hundredths of a second and sums up how the sound sounds there. A separate network learns to make those pieces and to turn them back into sound you can hear. Such a pair is called a codec."],
      maker: ["Een klein netwerk zet elke 10 tot 20 milliseconden geluid om in een paar codes uit een vaste lijst. Een ander model voorspelt die codes, en het kleine netwerk zet ze weer om in geluid.", "A small network turns every 10 to 20 milliseconds of sound into a few codes from a fixed list. Another model predicts those codes, and the small network turns them back into sound."]
    },
    {
      kop: ["Het volgende stukje voorspellen", "Predicting the next piece"],
      tekst: ["Met die geluidswoorden werkt AI net als een taalmodel. Het kijkt naar de stukjes tot nu toe en voorspelt welk stukje waarschijnlijk volgt. Zo groeit er een zin of een melodie, stukje voor stukje. Een voorleesstem krijgt daarbij ook de tekst die hij moet uitspreken, en een muziekmaker een beschrijving zoals rustige piano met regen. Meer zit er niet achter de muziek.", "With those sound words AI works just like a language model. It looks at the pieces so far and predicts which piece probably follows. That way a sentence or a melody grows, piece by piece. A reading voice also gets the text it must pronounce, and a music maker a description such as calm piano with rain. There is no more behind the music."],
      bouwer: ["Sommige muziekmakers gebruiken ook de ruis-methode van plaatjesmakers, maar dan op een plaatje van het geluid. Zo’n plaatje heet een spectrogram: de tijd loopt van links naar rechts, en lage tonen staan onderaan, hoge bovenaan.", "Some music makers also use the noise method of picture makers, but then on a picture of the sound. Such a picture is called a spectrogram: time runs from left to right, with low tones at the bottom and high tones at the top."],
      maker: ["Omdat elk stukje volgt uit de vorige, blijven klank, tempo en toonhoogte meestal samenhangend. Bij lange stukken kan een model wel de draad kwijtraken, zoals een taalmodel in een lange tekst.", "Because every piece follows from the previous ones, sound, tempo and pitch usually stay consistent. With long pieces a model can lose the thread, like a language model in a long text."]
    },
    {
      kop: ["Een stem nadoen", "Imitating a voice"],
      tekst: ["Een stemmodel heeft eerst duizenden uren spraak van veel mensen gehoord. Daardoor kent het hoe stemmen in het algemeen klinken. Geef je het daarna een korte opname van één persoon, soms maar enkele seconden, dan pakt het de klank van die stem en kan het er nieuwe zinnen mee uitspreken. Dat is handig voor wie zijn stem verliest, en gevaarlijk bij oplichting.", "A voice model has first heard thousands of hours of speech from many people. That is how it knows how voices in general sound. If you then give it a short recording of one person, sometimes only a few seconds, it picks up the sound of that voice and can speak new sentences with it. That is handy for someone who loses their voice, and dangerous in fraud."],
      bouwer: ["De korte opname werkt als voorbeeld: het model gaat door in dezelfde klank, net zoals een taalmodel doorgaat in de stijl van je begin.", "The short recording works as an example: the model carries on in the same sound, just as a language model carries on in the style of your opening."],
      maker: ["Mensen die door een ziekte hun stem gaan verliezen, laten die soms vooraf opnemen, zodat een computer later met hun eigen stem praat. Hetzelfde trucje gebruiken oplichters met een opname van sociale media.", "People who are going to lose their voice through an illness sometimes have it recorded in advance, so that a computer later talks with their own voice. Fraudsters use the same trick with a recording from social media."]
    },
    {
      kop: ["Een stem is geen bewijs meer", "A voice is no longer proof"],
      tekst: ["Vroeger wist je zeker wie je aan de telefoon had als je de stem herkende. Dat is voorbij. Oplichters bellen met de nagemaakte stem van een kind of een baas en vragen om snel geld. Spreek daarom in je familie een geheim woord af, hang op en bel zelf terug op het nummer dat je kent. Haast is altijd een alarmsignaal. Een echte baas heeft daar begrip voor.", "In the past you knew for sure who you had on the phone if you recognised the voice. That is over. Fraudsters call with the imitated voice of a child or a boss and ask for money quickly. So agree on a secret word in your family, hang up and call back yourself on the number you know. Haste is always a warning sign. A real boss will understand that."],
      bouwer: ["Banken die je stem als wachtwoord gebruikten, stappen daar steeds vaker van af. Een stem is na te maken. Voor een bruikbare kopie van een stem zijn soms al een paar seconden opname genoeg, bijvoorbeeld uit een filmpje dat openbaar op internet staat.", "Banks that used your voice as a password increasingly drop that. A voice can be imitated. For a usable copy of a voice, a few seconds of recording are sometimes enough, for example from a video that is public on the internet."],
      maker: ["Detectieprogramma’s voor nepstemmen bestaan, maar ze lopen achter op de makers. Een afspraak die buiten het gesprek om gaat, zoals terugbellen, werkt altijd, hoe goed de nepstem ook is.", "Detection programs for fake voices exist, but they lag behind the makers. An agreement that goes outside the call, such as calling back, always works, however good the fake voice is."]
    },
    {
      kop: ["Muziek en makers", "Music and makers"],
      tekst: ["Met een muziekmaker maak je in een minuut een liedje met zang. Dat is leuk om mee te spelen en handig voor een filmpje. Tegelijk leerden zulke modellen van muziek van echte artiesten, vaak zonder te vragen. Platenmaatschappijen voeren daar rechtszaken over, en sommige diensten maken nu afspraken met hen. Op streamingdiensten verschijnen ook veel gemaakte nummers.", "With a music maker you make a song with vocals in a minute. That is fun to play with and handy for a video. At the same time such models learned from music by real artists, often without asking. Record companies are suing over that, and some services now make agreements with them. Many made songs also appear on streaming services."],
      bouwer: ["Wie muziek maakt, kan AI gebruiken voor een eerste idee, en dan zelf spelen, zingen en kiezen. Let ook op de voorwaarden van de dienst. Daarin staat of je het nummer mag verkopen, en van wie het eigenlijk is.", "Someone who makes music can use AI for a first idea, and then play, sing and choose themselves. Also check the terms of the service. They say whether you may sell the song, and who actually owns it."],
      maker: ["Een nummer dat helemaal door AI gemaakt is, krijgt in veel landen geen auteursrecht, omdat er geen menselijke maker is. Wie zelf kiest, bewerkt en toevoegt, kan dat wel krijgen voor zijn eigen deel.", "A song made entirely by AI gets no copyright in many countries, because there is no human maker. Whoever chooses, edits and adds themselves can get it for their own part."]
    }
  ],
  proef: {
    w: "ai-kern-p-stem",
    kop: ["Echt of nagemaakt?", "Real or imitated?"],
    tekst: ["Je krijgt een telefoontje met een bekende stem die om hulp vraagt. Wat helpt echt om te weten of het klopt, en wat niet?", "You get a phone call with a familiar voice asking for help. What really helps to know whether it is right, and what does not?"],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Hoe maakt AI een zin of melodie van geluid?", "How does AI make a sentence or melody of sound?"],
      opts: [
        ["Het voorspelt het volgende stukje geluid", "It predicts the next piece of sound"],
        ["Het plakt opnames van echte mensen achter elkaar", "It sticks recordings of real people together"],
        ["Het speelt een opgeslagen liedje terug", "It plays back a stored song"],
        ["Het rekent met de noten op papier", "It calculates with the notes on paper"]
      ],
      a: 0,
      why: ["Net als een taalmodel voorspelt het stukje voor stukje.", "Like a language model it predicts piece by piece."]
    },
    {
      q: ["Hoeveel opname is soms al genoeg om een stem na te doen?", "How much recording is sometimes already enough to imitate a voice?"],
      opts: [
        ["Enkele seconden", "A few seconds"],
        ["Minstens honderd uur van die persoon", "At least a hundred hours of that person"],
        ["Een heel jaar aan telefoongesprekken", "A whole year of phone calls"],
        ["Het kan alleen met een studio-opname", "It only works with a studio recording"]
      ],
      a: 0,
      why: ["Het model kent stemmen al in het algemeen en pakt de klank uit een kort voorbeeld.", "The model already knows voices in general and picks up the sound from a short example."]
    },
    {
      q: ["Wat helpt tegen een nagemaakte stem aan de telefoon?", "What helps against an imitated voice on the phone?"],
      opts: [
        ["Zelf terugbellen op een bekend nummer", "Calling back yourself on a known number"],
        ["Een geheim woord in de familie", "A secret word in the family"],
        ["Goed luisteren of de stem echt klinkt", "Listening carefully whether the voice sounds real"],
        ["Snel betalen zodat het klaar is", "Paying quickly so it is done"]
      ],
      a: [0, 1],
      why: ["Iets buiten het gesprek om werkt altijd; luisteren alleen niet.", "Something outside the call always works; listening alone does not."],
      kind: "multiple"
    }
  ],
  kern: [
    ["AI hakt geluid in stukjes en voorspelt het volgende stukje.", "AI chops sound into pieces and predicts the next piece."],
    ["Een korte opname kan genoeg zijn om een stem na te doen.", "A short recording can be enough to imitate a voice."],
    ["Een stem is geen bewijs: bel zelf terug of gebruik een geheim woord.", "A voice is no proof: call back yourself or use a secret word."]
  ]
});
