import { les } from '../../les';

export default les({
  slug: "net-wat-er-gebeurt-als-je-belt",
  titel: ["Wat er gebeurt als je belt", "What happens when you call"],
  doel: ["Volg je stem van de microfoon van je telefoon tot het oor van de ander.", "Follow your voice from your phone’s microphone to the other person’s ear."],
  leer: ["Als je belt, maakt de microfoon van je stem een golf. Je telefoon meet die golf duizenden keren per seconde, maakt de getallen klein en stuurt ze in pakketjes via de mast. Het netwerk zoekt op bij welke mast de ander is en stuurt de pakketjes erheen. Daar wordt het weer geluid. Dat alles kost minder dan een vijfde seconde.", "When you call, the microphone turns your voice into a wave. Your phone measures that wave thousands of times per second, makes the numbers small and sends them in packets via the mast. The network looks up which mast the other person is at and sends the packets there. There it becomes sound again. All of that takes less than a fifth of a second."],
  kaarten: [
    {
      kop: ["Stem wordt getallen", "Voice becomes numbers"],
      tekst: ["Je stem is een trilling in de lucht. De microfoon maakt er een golf in een draadje van. Je telefoon meet die golf zo’n 16 000 keer per seconde. Elke meting is een getal. Uit al die getallen samen is de golf later weer na te tekenen, zoals je uit genoeg stipjes een lijn kunt maken. Meet je te weinig keer, dan klinkt een stem dof, zoals bij een heel oude telefoon.", "Your voice is a vibration in the air. The microphone turns it into a wave in a wire. Your phone measures that wave about 16,000 times per second. Each measurement is a number. From all those numbers together the wave can be redrawn later, just as you can make a line from enough dots. If you measure too few times, a voice sounds dull, as on a very old phone."],
      bouwer: ["Voor muziek meet je 44 100 keer per seconde, maar voor spraak is minder genoeg: de belangrijkste klanken van een stem liggen onder de 8000 trillingen per seconde.", "For music you measure 44,100 times per second, but for speech less is enough: the most important sounds of a voice lie below 8000 vibrations per second."],
      maker: ["Nieuwere netwerken meten tot 32 000 keer per seconde. Dan klinken ook de s en de f helder, en is iemand beter te verstaan.", "Newer networks measure up to 32,000 times per second. Then the s and the f also sound clear, and someone is easier to understand."]
    },
    {
      kop: ["Klein maken", "Making it small"],
      tekst: ["Al die getallen zouden te veel zijn voor de radio. Daarom maakt de telefoon ze klein: hij beschrijft hoe je stem klinkt in plaats van elke meting door te sturen. Zo is een gesprek maar een paar kilobyte per seconde. Dat lukt omdat een stem veel herhaling heeft. Muziek past er slecht in, en daarom klinkt een wachtmuziekje vaak zo lelijk: de telefoon probeert een orkest te beschrijven alsof het iemand is die praat.", "All those numbers would be too much for the radio. That is why the phone makes them small: it describes how your voice sounds instead of sending every measurement. That way a call is only a few kilobytes per second. That works because a voice has a lot of repetition. Music fits it badly, and that is why hold music often sounds so ugly: the phone tries to describe an orchestra as if it were someone talking."],
      bouwer: ["Hij stuurt bijvoorbeeld door hoe hoog je stem is en welke klinker je zegt. De telefoon aan de andere kant bouwt daar weer een stem van. Een gesprek kost dus zo’n 24 kilobit per seconde.", "For example, it sends on how high your voice is and which vowel you say. The phone at the other end builds a voice from that again. A call costs about 24 kilobits per second this way."],
      maker: ["Zeg je niets, dan stuurt de telefoon bijna niets, alleen af en toe een beschrijving van het achtergrondgeluid. Aan de andere kant maakt de telefoon dan zacht ruisen, zodat het niet klinkt alsof de lijn dood is.", "When you say nothing, the phone sends almost nothing, only now and then a description of the background noise. At the other end the phone then makes a soft hiss, so it does not sound as if the line is dead."]
    },
    {
      kop: ["De ander vinden", "Finding the other person"],
      tekst: ["Je telefoon stuurt het nummer naar het netwerk. Het netwerk weet in welke groep cellen de telefoon van de ander zit, en laat de masten daar hem oproepen. Antwoordt zijn telefoon, dan gaat die telefoon over. Die paar tellen stilte voordat je de toon hoort, zijn dus zoektijd. Zelfs als je vriend in een ander land is, weet het netwerk via de provider daar waar het moet zoeken.", "Your phone sends the number to the network. The network knows which group of cells the other person’s phone is in, and lets the masts there page it. When their phone answers, it rings. So those few seconds of silence before you hear the tone are search time. Even if your friend is in another country, the network knows through the provider there where to look."],
      bouwer: ["Zit de ander bij een andere provider of in een ander land, dan geven de netwerken je gesprek aan elkaar door. Daar zijn vaste afspraken en verbindingen voor.", "If the other person is with another provider or in another country, the networks pass your call on to each other. There are fixed agreements and connections for that."],
      maker: ["Bellen gaat tegenwoordig als pakketjes over het internet van de provider, net als een videogesprek in een app. Alleen krijgen belpakketjes voorrang, zodat je stem niet hapert.", "Calling nowadays goes as packets over the provider’s internet, just like a video call in an app. Only calling packets get priority, so your voice does not stutter."]
    },
    {
      kop: ["Snel genoeg", "Fast enough"],
      tekst: ["Een gesprek voelt pas natuurlijk als je stem binnen een vijfde seconde bij de ander is. Duurt het langer, dan gaan jullie door elkaar heen praten. Daarom moet alles onderweg snel: meten, klein maken, versturen en weer geluid maken. Bij een gesprek op straat merk je die tijd nooit, want geluid is er meteen. Je hersenen verwachten dat ritme, en een kleine vertraging voelt daarom al snel als aarzelen.", "A conversation only feels natural if your voice reaches the other person within a fifth of a second. If it takes longer, you start talking over each other. That is why everything on the way has to be fast: measuring, making small, sending and turning into sound again. In a conversation in the street you never notice this time, because sound is there at once. Your brain expects that rhythm, and so a small delay soon feels like hesitation."],
      bouwer: ["Komt een pakketje te laat of niet, dan wacht de telefoon er niet op. Hij vult het gat met iets wat erop lijkt. Een paar gemiste pakketjes hoor je daardoor nauwelijks.", "If a packet comes too late or not at all, the phone does not wait for it. It fills the gap with something similar. That is why you hardly hear a few missed packets."],
      maker: ["De telefoon houdt een klein buffertje bij van een paar honderdste seconde. Zo vangt hij pakketjes op die net iets later komen, zonder de vertraging te groot te maken.", "The phone keeps a small buffer of a few hundredths of a second. That way it catches packets that come slightly later, without making the delay too long."]
    },
    {
      kop: ["Reken het na: een minuut bellen", "Work it out: a minute of calling"],
      tekst: ["16 000 metingen per seconde van 16 bits is 256 000 bits per seconde. Na het klein maken blijft er zo’n 24 000 bits per seconde over: ruim tien keer minder. Een minuut bellen is dan ongeveer 180 kilobyte, minder dan één foto. Een filmpje van een minuut is al snel honderd keer zo groot. Daarom lukt bellen vaak nog wel op een plek waar een video alleen maar blijft draaien en laden.", "16,000 readings a second of 16 bits is 256,000 bits per second. After making it small, about 24,000 bits per second are left: more than ten times less. A minute of calling is then about 180 kilobytes, less than one photo. A one-minute video is easily a hundred times as big. That is why calling often still works in a place where a video only keeps spinning and loading."],
      bouwer: ["Daarom kun je ook bellen als het netwerk traag is. Een videogesprek heeft veel meer nodig, en hapert dan eerder.", "That is why you can still call when the network is slow. A video call needs much more, and stutters sooner."],
      maker: ["Mobiel bellen gaat tegenwoordig als pakketjes over het datanetwerk (VoLTE of VoNR). Het klein maken doet een spraakcodec, zoals EVS, die zich aanpast aan hoe goed de verbinding is.", "Mobile calls nowadays travel as packets over the data network (VoLTE or VoNR). The shrinking is done by a speech codec, such as EVS, which adapts to how good the connection is."]
    },
    {
      kop: ["Bellen in pakketjes", "Calling in packets"],
      tekst: ["Vroeger kreeg een telefoongesprek een eigen lijntje door het netwerk, alleen voor jullie twee, zolang het gesprek duurde. Nu gaat ook bellen in pakketjes, net als internet. Je stem wordt in stukjes van een paar honderdste seconde geknipt, die elk hun eigen pakketje krijgen. Zijn jullie allebei even stil, dan is de weg vrij voor anderen. Zo passen er veel meer gesprekken tegelijk op.", "In the past a phone call got its own little line through the network, just for the two of you, for as long as the call lasted. Now calling also goes in packets, just like the internet. Your voice is cut into pieces of a few hundredths of a second, each getting its own packet. When you are both silent for a moment, the road is free for others. That way many more conversations fit at once."],
      heel: ['bouwer'], bouwer: ["Het netwerk geeft die belpakketjes wel voorrang op gewone internetpakketjes. Daarom blijft een gesprek goed, ook als iemand naast je een film kijkt. De oude netwerken die nog met eigen lijntjes werkten, worden in Nederland uitgezet. Een heel oude telefoon die alleen dat kan, kan op den duur niet meer bellen.", "The network does give those call packets priority over ordinary internet packets. That is why a call stays good, even when someone next to you is watching a film. The old networks that still worked with their own lines are being switched off in the Netherlands. A very old phone that can only do that will eventually no longer be able to call."],
      maker: ["Dit heet VoLTE (Voice over LTE) en bij 5G VoNR (Voice over New Radio). Spraak gaat via IMS (IP Multimedia Subsystem) met SIP voor het opzetten en RTP voor de spraakpakketjes, elk 20 milliseconden geluid. Een aparte draaggolf met gegarandeerde bitrate geeft voorrang. Nederlandse providers hebben 3G uitgezet en bouwen 2G af.", "This is called VoLTE (Voice over LTE) and with 5G VoNR (Voice over New Radio). Speech goes through IMS (IP Multimedia Subsystem) with SIP to set up and RTP for the speech packets, each 20 milliseconds of sound. A separate bearer with guaranteed bit rate gives priority. Dutch providers have switched off 3G and are phasing out 2G."]
    },
    {
      kop: ["Een gat in je stem opvullen", "Filling a gap in your voice"],
      tekst: ["Bij bellen is er geen tijd om een verloren pakketje opnieuw te vragen: tegen de tijd dat het er is, praat je al verder. Daarom vult de telefoon van de ander een kort gat zelf op. Hij herhaalt het laatste stukje geluid, een beetje zachter. Bij een gat van een paar honderdste seconde hoor je dat bijna niet. Wordt het gat groter, dan valt er een woord weg.", "In a call there is no time to ask for a lost packet again: by the time it arrives, you are already talking on. That is why the other person’s phone fills a short gap itself. It repeats the last bit of sound, a little softer. With a gap of a few hundredths of a second you hardly hear it. If the gap gets bigger, a word drops out."],
      bouwer: ["Pakketjes komen ook niet allemaal even snel aan. De telefoon houdt daarom een klein buffertje bij: hij wacht een fractie langer, zodat hij de stukjes op tijd en in volgorde kan afspelen. Is het netwerk onrustig, dan maakt hij dat buffertje groter. Je hoort de ander dan iets later, maar wel zonder haperingen.", "Packets also do not all arrive equally fast. That is why the phone keeps a small buffer: it waits a fraction longer, so it can play the pieces on time and in order. If the network is restless, it makes that buffer bigger. You then hear the other person a little later, but without stutters."],
      maker: ["Het opvullen heet packet loss concealment; moderne codecs als EVS (Enhanced Voice Services) en Opus doen dat met voorspelling uit eerdere frames, en sturen soms een grove kopie van het vorige frame mee (forward error correction). De adaptieve jitterbuffer weegt vertraging tegen verlies af.", "The filling is called packet loss concealment; modern codecs such as EVS (Enhanced Voice Services) and Opus do it with prediction from earlier frames, and sometimes send a rough copy of the previous frame along (forward error correction). The adaptive jitter buffer weighs delay against loss."]
    }
  ],
  proef: {
    w: "bellen",
    kop: ["Volg je stem", "Follow your voice"],
    tekst: ["Zet de stappen van je stem tot het oor van de ander in de goede volgorde.", "Put the steps from your voice to the other person’s ear in the right order."],
    opdracht: ["Zet alle zes de stappen in de goede volgorde.", "Put all six steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom maakt je telefoon je stem klein voordat hij hem verstuurt?", "Why does your phone make your voice small before sending it?"],
      opts: [
        ["Alle metingen zouden te veel zijn voor de radio", "All the measurements would be too much for the radio"],
        ["Om je stem mooier en helderder te laten klinken", "To make your voice sound nicer and clearer"],
        ["Zodat de ander niet schrikt van een harde stem", "So the other person is not startled by a loud voice"],
        ["Zodat niemand onderweg je stem kan herkennen", "So nobody on the way can recognise your voice"]
      ],
      a: 0,
      why: ["Hij beschrijft hoe je stem klinkt.", "It describes how your voice sounds."]
    },
    {
      q: ["Hoe vindt het netwerk de telefoon van de ander?", "How does the network find the other person’s phone?"],
      opts: [
        ["Het laat de masten in zijn groep cellen hem oproepen", "It lets the masts in its group of cells page it"],
        ["Het laat alle masten van het land tegelijk naar hem roepen", "It lets every mast in the country call out for it"],
        ["Het vraagt jouw telefoon waar de ander het laatst was", "It asks your phone where the other person last was"],
        ["Het volgt de telefoon met een satelliet boven het land", "It follows the phone with a satellite above the country"]
      ],
      a: 0,
      why: ["Je telefoon meldt steeds in welke groep cellen hij is.", "A phone keeps reporting which group of cells it is in."]
    },
    {
      q: ["Wat doet een telefoon als een pakketje van je stem te laat komt?", "What does a phone do when a packet of your voice comes too late?"],
      opts: [
        ["Hij vult het gat met iets wat erop lijkt", "It fills the gap with something similar"],
        ["Hij stopt het gesprek en belt opnieuw", "It ends the call and dials again"],
        ["Hij wacht tot het er is en speelt dan alles af", "It waits for it, then plays everything"],
        ["Hij speelt op die plek een kort piepje af", "It plays a short beep in that spot"]
      ],
      a: 0,
      why: ["Wachten zou het gesprek te traag maken.", "Waiting would make the call too slow."]
    }
  ],
  kern: [
    ["Je stem wordt gemeten en klein gemaakt in getallen.", "Your voice is measured and made small in numbers."],
    ["Het netwerk weet bij welke masten de ander is.", "The network knows which masts the other person is near."],
    ["Alles moet binnen een vijfde seconde, anders praat je door elkaar.", "Everything has to happen within a fifth of a second, or you talk over each other."]
  ]
});
