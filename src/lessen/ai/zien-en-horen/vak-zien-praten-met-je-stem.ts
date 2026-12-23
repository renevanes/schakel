import { les } from '../../les';

export default les({
  slug: "ai-vak-zien-praten-met-je-stem",
  titel: ["Praten met je stem", "Talking with your voice"],
  doel: ["Ontdek hoe een assistent je stem verstaat en terugpraat, en waarom snelheid daarbij alles is.", "Discover how an assistant understands your voice and talks back, and why speed is everything there."],
  leer: ["Een spraakassistent werkt vaak als ketting: spraak naar tekst, een taalmodel, en tekst weer naar spraak. Nieuwere modellen horen en spreken rechtstreeks, en horen zo ook hoe je iets zegt. Alles draait om snelheid, want in een gesprek voelt een seconde wachten al lang. En een nagemaakte stem is makkelijk te maken.", "A voice assistant often works as a chain: speech to text, a language model, and text back to speech. Newer models hear and speak directly, and so also hear how you say something. Everything revolves around speed, because in a conversation waiting a second already feels long. And a copied voice is easy to make."],
  kaarten: [
    {
      kop: ["Drie modellen achter elkaar", "Three models in a row"],
      tekst: ["Praat je met een spraakassistent, dan gebeurt er vaak dit. Een eerste model zet je stem om in tekst. Een taalmodel schrijft het antwoord. Een derde model maakt van die tekst weer een stem. Elk model doet één ding goed. Het nadeel is dat de toon onderweg verdwijnt. Zucht je ‘fijn, hoor’, dan komt er in de tekst alleen ‘fijn, hoor’ te staan, en denkt het taalmodel dat je echt blij bent.", "When you talk to a voice assistant, this often happens. A first model turns your voice into text. A language model writes the answer. A third model turns that text back into a voice. Every model does one thing well. The drawback is that the tone disappears on the way. If you sigh ‘oh, great’, the text only says ‘oh, great’, and the language model thinks you really are pleased."],
      bouwer: ["Die ketting is eenvoudig te bouwen en elk deel is los te verbeteren. Het nadeel: de wachttijden tellen op, en wat er in je stem zat, zoals twijfel of haast, gaat bij het omzetten naar tekst verloren.", "That chain is simple to build and every part can be improved separately. The downside: the waiting times add up, and what was in your voice, like doubt or haste, gets lost when converting to text."],
      maker: ["Spraakherkenning werkt op een melspectrogram, dan volgt het taalmodel, dan spraaksynthese. Elke schakel geeft zijn uitvoer al in stukjes door, zodat de volgende kan beginnen voordat de vorige klaar is.", "Speech recognition works on a mel spectrogram, then the language model follows, then speech synthesis. Every link already passes its output on in pieces, so the next can start before the previous one is done."]
    },
    {
      kop: ["Snel genoeg om te praten", "Fast enough to talk"],
      tekst: ["In een gesprek tussen mensen zit er maar een kwart seconde tussen de ene beurt en de volgende. Duurt het antwoord van een assistent langer dan een seconde, dan voelt het stroef. Daarom begint alles al terwijl jij nog praat. Het taalmodel bedenkt het begin van de zin, en de stem spreekt dat vast uit terwijl de rest nog gemaakt wordt. Een mens doet dat ook: je begint te praten voor je weet hoe je zin eindigt.", "In a conversation between people there is only a quarter of a second between one turn and the next. If an assistant’s answer takes longer than a second, it feels clumsy. That is why everything already starts while you are still talking. The language model thinks up the start of the sentence, and the voice already speaks it while the rest is still being made. People do that too: you start talking before you know how your sentence ends."],
      bouwer: ["Elke schakel moet snel zijn: herkenning terwijl je praat, een taalmodel dat zijn eerste woorden snel geeft, en een stem die al begint te spreken voordat de hele zin klaar is.", "Every link has to be fast: recognition while you talk, a language model that gives its first words quickly, and a voice that already starts speaking before the whole sentence is ready."],
      maker: ["De wachttijden tellen op. Bijvoorbeeld 300 ms herkenning na je laatste woord, 400 ms tot het eerste token en 200 ms tot het eerste geluid is samen 900 ms. Alleen door elke schakel in stukjes door te geven en ze te laten overlappen, blijf je onder een seconde.", "The waiting times add up. For example 300 ms of recognition after your last word, 400 ms until the first token and 200 ms until the first sound is 900 ms together. Only by passing every link on in pieces and letting them overlap do you stay under a second."]
    },
    {
      kop: ["Eén model dat hoort en spreekt", "One model that hears and speaks"],
      tekst: ["Nieuwere assistenten slaan de tekst over. Eén model luistert rechtstreeks naar je stem en maakt rechtstreeks geluid terug. Zo hoort het ook hoe je iets zegt, en kan het zelf met gevoel antwoorden, zachter of vrolijker. Ook een lach, een accent of een aarzeling gaat dan niet verloren. Lastiger is het nakijken: er is geen tekst meer tussenin waarin je kunt teruglezen wat het model precies verstond.", "Newer assistants skip the text. One model listens directly to your voice and makes sound back directly. That way it also hears how you say something, and can itself answer with feeling, softer or more cheerful. A laugh, an accent or a hesitation is not lost either. Checking is harder: there is no text in between any more in which you can read back what the model actually heard."],
      bouwer: ["Zo’n model maakt van geluid woordstukjes, net als van tekst en beeld. Het leest geluidsstukjes en schrijft geluidsstukjes, en een klein extra netwerk maakt er weer een geluidsgolf van.", "Such a model turns sound into tokens, just like text and images. It reads sound pieces and writes sound pieces, and a small extra network turns them back into a sound wave."],
      maker: ["Een audiocodec zet geluid om in een rij vaste codes, bijvoorbeeld tientallen per seconde in een paar lagen. Het taalmodel voorspelt die codes zoals tokens; de decoder van de codec maakt er weer een golfvorm van.", "An audio codec converts sound into a row of fixed codes, for example dozens per second in a few layers. The language model predicts those codes like tokens; the codec’s decoder turns them back into a waveform."]
    },
    {
      kop: ["Elkaar in de rede vallen", "Interrupting each other"],
      tekst: ["In een echt gesprek val je elkaar weleens in de rede, of zeg je hmhm terwijl de ander praat. Een goede spraakassistent stopt meteen als jij begint te praten, en wacht als je even nadenkt in plaats van al te antwoorden. Dat is moeilijker dan het lijkt, want een stilte kan ‘ik ben klaar’ betekenen of ‘even denken’. Mensen horen dat aan de toon: aan het eind van een vraag gaat je stem omhoog.", "In a real conversation you sometimes interrupt each other, or say mhm while the other is talking. A good voice assistant stops at once when you start talking, and waits when you think for a moment instead of already answering. That is harder than it seems, because a silence can mean ‘I am done’ or ‘let me think’. People hear it in the tone: at the end of a question your voice goes up."],
      bouwer: ["Het lastigste is weten wanneer je klaar bent met praten. Een korte stilte kan een pauze zijn of het einde van je zin. Modellen letten daarom ook op de woorden en de toon, niet alleen op stilte.", "The hardest part is knowing when you are done talking. A short silence can be a pause or the end of your sentence. Models therefore also pay attention to the words and the tone, not only to silence."],
      maker: ["Beurtwisseling regelt men met een detector die spraak van stilte onderscheidt, plus een model dat aan de inhoud voorspelt of de beurt voorbij is. Modellen die volledig tweezijdig werken, luisteren en spreken tegelijk, met twee geluidsstromen in één rij.", "Turn-taking is handled with a detector that tells speech from silence, plus a model that predicts from the content whether the turn is over. Fully two-way models listen and speak at the same time, with two sound streams in one row."]
    },
    {
      kop: ["Stemmen nadoen", "Copying voices"],
      tekst: ["Een model dat spreekt, kan met een paar seconden opname ook iemands stem nadoen. Dat is fijn voor wie zijn stem verliest door ziekte, maar ook gevaarlijk: oplichters bellen met de nagemaakte stem van een familielid. Spreek daarom een geheim woord af voor noodgevallen. Vraagt iemand die je kent ineens dringend om geld, hang dan op en bel zelf terug op het nummer dat je al had.", "A model that speaks can also copy someone’s voice from a few seconds of recording. That is good for someone who loses their voice through illness, but also dangerous: fraudsters call with the copied voice of a relative. So agree on a secret word for emergencies. If someone you know suddenly asks urgently for money, hang up and call back yourself on the number you already had."],
      bouwer: ["Aanbieders voegen vaak een onhoorbaar watermerk toe en staan stemmen nadoen alleen toe met toestemming. Maar open modellen houd je niet tegen. Vertrouw dus niet blind op een bekende stem aan de telefoon.", "Providers often add an inaudible watermark and only allow copying voices with permission. But you cannot stop open models. So do not blindly trust a familiar voice on the phone."],
      maker: ["Watermerken in geluid overleven niet altijd bewerken of opnieuw opnemen. Modellen die nepstemmen herkennen, lopen achter op nieuwe makers. De sterkste verdediging is een tweede kanaal: terugbellen op een nummer dat je al kende.", "Watermarks in sound do not always survive editing or re-recording. Models that detect fake voices lag behind new generators. The strongest defence is a second channel: calling back on a number you already knew."]
    },
    {
      kop: ["Reken mee: waar de vertraging zit", "Work it out: where the delay is"],
      tekst: ["Met drie modellen achter elkaar telt de wachttijd op. Na je laatste woord wacht de assistent zo’n 0,3 seconde om zeker te weten dat je klaar bent. Spraak naar tekst kost 0,2 seconde, het taalmodel 0,4 seconde tot zijn eerste woord, en tekst naar spraak nog 0,2. Samen 1,1 seconde: ruim vier keer zo lang als de kwart seconde tussen mensen. Alles wat tegelijk kan, telt dus.", "With three models in a row the waiting time adds up. After your last word the assistant waits about 0.3 seconds to be sure you are done. Speech to text takes 0.2 seconds, the language model 0.4 seconds until its first word, and text to speech another 0.2. Together 1.1 seconds: more than four times as long as the quarter second between people. So everything that can overlap counts."],
      heel: ['bouwer'], bouwer: ["0,3 + 0,2 + 0,4 + 0,2 = 1,1 seconde. Elke stap kan alvast beginnen voordat de vorige klaar is: de tekst-naar-spraak start bij de eerste zin, niet bij het hele antwoord. Eén model dat direct van geluid naar geluid werkt, slaat twee stappen over.", "0.3 + 0.2 + 0.4 + 0.2 = 1.1 seconds. Each step can start before the previous one is done: the text to speech starts at the first sentence, not at the whole answer. One model that works directly from sound to sound skips two steps."],
      maker: ["De latentie van een cascade is de som van eindedetectie (VAD), ASR, time-to-first-token van het LLM en TTS-opstart. Streaming op elke grens en spraak-naar-spraakmodellen verkleinen dat tot enkele honderden milliseconden. Menselijke beurtwisseling ligt rond 200 tot 300 ms.", "The latency of a cascade is the sum of end-of-speech detection (VAD), ASR, the LLM’s time to first token and TTS start-up. Streaming at every boundary and speech-to-speech models reduce that to a few hundred milliseconds. Human turn-taking is around 200 to 300 ms."]
    }
  ],
  proef: {
    w: "zienStem",
    kop: ["Van vraag tot stem", "From question to voice"],
    tekst: ["Zet op volgorde wat er in een spraakassistent met drie modellen gebeurt.", "Put in order what happens in a voice assistant with three models."],
    opdracht: ["Zet alle vijf op hun plek.", "Put all five in place."]
  },
  vragen: [
    {
      q: ["Wat gaat er verloren als een spraakassistent je stem eerst omzet in tekst?", "What gets lost when a voice assistant first turns your voice into text?"],
      opts: [
        ["Hoe je iets zegt, zoals twijfel", "How you say it, like doubt"],
        ["De woorden die je precies zei", "The exact words you said"],
        ["De taal waarin je praatte", "The language you spoke in"],
        ["De vraag die je hardop stelde", "The question you asked aloud"]
      ],
      a: 0,
      why: ["Tekst bewaart de woorden, niet de toon.", "Text keeps the words, not the tone."]
    },
    {
      q: ["Waarom begint een spraakassistent al terwijl jij nog praat?", "Why does a voice assistant already start while you are still talking?"],
      opts: [
        ["Anders wordt de wachttijd te lang voor een vlot gesprek", "Otherwise the wait gets too long for a smooth talk"],
        ["Zodat hij je kan onderbreken als hij het beter weet", "So it can interrupt you when it knows better"],
        ["Omdat hij anders je eerste woorden vergeet", "Because otherwise it forgets your first words"],
        ["Omdat de microfoon maar kort aan mag", "Because the microphone may only be on briefly"]
      ],
      a: 0,
      why: ["In een gesprek voelt al een seconde wachten lang.", "In a conversation even a second of waiting feels long."]
    },
    {
      q: ["Je krijgt een telefoontje van een familielid in nood dat om geld vraagt. Wat doe je?", "You get a call from a relative in trouble who asks for money. What do you do?"],
      opts: [
        ["Terugbellen op het oude nummer, of het geheime woord vragen", "Call back on the old number, or ask for the secret word"],
        ["Meteen betalen, want je herkent de stem", "Pay at once, because you recognise the voice"],
        ["Vragen of het echt is, en het antwoord geloven", "Ask whether it is real, and believe the answer"],
        ["Het gesprek opnemen en het later rustig beslissen", "Record the call and calmly decide on it later"]
      ],
      a: 0,
      why: ["Een stem is na te maken; een tweede kanaal niet zomaar.", "A voice can be copied; a second channel not so easily."]
    }
  ],
  kern: [
    ["Een spraakassistent zet vaak drie modellen achter elkaar.", "A voice assistant often puts three models in a row."],
    ["Eén model dat hoort en spreekt, is sneller en hoort ook hoe je iets zegt.", "One model that hears and speaks is faster and also hears how you say something."],
    ["Een nagedane stem is overtuigend, dus spreek een controlewoord af.", "An imitated voice is convincing, so agree on a check word."]
  ]
});
