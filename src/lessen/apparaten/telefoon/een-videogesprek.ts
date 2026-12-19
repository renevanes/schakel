import { les } from '../../les';

export default les({
  slug: "app-een-videogesprek",
  titel: ["Een videogesprek van begin tot eind", "A video call from end to end"],
  doel: ["Ontdek hoe camera, microfoon, inpakken, pakketjes en scherm samenwerken zodat je live met iemand aan de andere kant van de wereld praat.", "Discover how camera, microphone, packing, packets and screen work together so you talk live with someone across the world."],
  leer: ["Een videogesprek zet licht en geluid om in getallen, pakt alleen veranderingen in en kiest snelheid boven eindeloos wachten op één kwijt pakketje.", "A video call turns light and sound into numbers, packs only changes and chooses speed over waiting endlessly for one lost packet."],
  kaarten: [
    {
      kop: ["Camera en microfoon maken getallen", "Camera and microphone make numbers"],
      tekst: ["Zodra je een videogesprek start, werken twee omzetters tegelijk. De microfoon meet tienduizenden keren per seconde hoe de lucht trilt door jouw stem. De camera vangt licht op miljoenen kleine lichtgevoelige puntjes en maakt dertig keer per seconde een heel rooster van kleurgetallen.", "As soon as you start a video call, two converters work at once. The microphone measures tens of thousands of times per second how the air vibrates from your voice. The camera catches light on millions of tiny light-sensitive dots and makes a whole grid of colour numbers thirty times a second."],
      bouwer: ["Zonder slim inpakken is dat een enorme berg data: dertig beelden per seconde van elk miljoenen pixels kosten makkelijk meer dan een gigabit per seconde — veel meer dan een gewone wifi-verbinding aankan.", "Without clever packing that is a huge pile of data: thirty frames per second of millions of pixels each easily take over a gigabit per second — far more than an ordinary wifi link can carry."],
      maker: ["De beeldsensor leest pixels als digitale getallen uit en een aparte video-chip (hardware-encoder) in je telefoon of laptop verwerkt ze live zonder dat de hoofdprocessor overbelast raakt.", "The image sensor reads pixels out as digital numbers and a dedicated video chip (hardware encoder) in your phone or laptop processes them live without overloading the main processor."]
    },
    {
      kop: ["Alleen versturen wat verandert", "Sending only what changes"],
      tekst: ["In een videogesprek staat bijna het hele beeld stil: de muur, je stoel, de kamer. Alleen je mond en handen bewegen. Daarom stuurt het programma eerst één volledig beeld, en daarna vooral de kleine stukjes die veranderd zijn. Ook bij je stem laat het tonen weg die een oor toch niet mist.", "In a video call almost the whole picture stays still: the wall, your chair, the room. Only your mouth and hands move. So the program sends one full picture first, and after that mainly the small pieces that changed. For your voice too it drops tones an ear will not miss."],
      bouwer: ["Dat heet videocompressie met een codec. Zo krimpt een ruwe stroom van meer dan een gigabit naar een paar megabit per seconde, wat prima door wifi en 5G past.", "That is called video compression with a codec. That shrinks a raw stream of over a gigabit down to a few megabits per second, fitting neatly over wifi and 5G."],
      maker: ["Als de verbinding zwakker wordt, schroeft de app live de scherpte of het aantal beeldjes per seconde terug, terwijl de stem voorrang houdt: een wazig beeld stoort minder dan wegvallende spraak.", "When the connection weakens, the app scales down sharpness or frame rate live while keeping voice at top priority: a blurry picture disturbs less than broken speech."]
    },
    {
      kop: ["Snelheid boven wachten", "Speed over waiting"],
      tekst: ["Bij een website of bestand wil je elk bit precies goed hebben, dus wacht je computer als een pakketje kwijtraakt. Bij een live gesprek kan dat niet: een stukje stem van twee seconden geleden heb je niets meer aan. Daarom gaan de versleutelde pakketjes zo snel mogelijk door, en slaat de app een enkel gemist pakketje liever over.", "With a website or file you want every bit exact, so your computer waits if a packet goes missing. In a live call that does not work: a piece of voice from two seconds ago is no use any more. So the encrypted packets race straight ahead, and the app would rather skip one missed packet."],
      bouwer: ["Een piepkleine voorraad (buffer) van enkele tientallen milliseconden vangt kleine snelheidsverschillen op. Wordt die buffer groter, dan merk je vertraging en praat je door elkaar heen.", "A tiny store (buffer) of a few tens of milliseconds absorbs small timing differences. If that buffer grows larger, you notice delay and end up talking over each other."],
      maker: ["Websites gebruiken meestal TCP (alles opnieuw sturen), terwijl live bellen vaak UDP gebruikt: geen hertransmissies die de hele stroom ophouden, maar strakke synchronisatie tussen beeld en geluid.", "Websites mostly use TCP (retransmitting everything), whereas live calling often uses UDP: no retransmissions stalling the whole stream, paired with tight synchronisation between picture and sound."]
    },
    {
      kop: ["Weer licht en geluid aan de andere kant", "Light and sound again at the other end"],
      tekst: ["Aan de andere kant ontsleutelt het toestel de pakketjes, pakt het beeld en geluid weer uit en zet ze precies tegelijk op het scherm en de luidspreker. Zo zie je de lippen bewegen op het exacte moment dat je het woord hoort — terwijl er binnen één seconde tientallen chips, golven en kabels aan te pas kwamen.", "At the other end the device decrypts the packets, unpacks the video and sound and puts them onto the screen and loudspeaker at the exact same moment. That way you see the lips move right as you hear the word — while dozens of chips, waves and cables worked together in a fraction of a second."],
      bouwer: ["Ook echo-onderdrukking draait live mee: de telefoon weet wat hij zelf uit zijn luidspreker stuurt en trekt dat meteen af van wat de microfoon opvangt, zodat de ander zichzelf niet terughoort.", "Echo cancellation runs live too: the phone knows what it sends to its own loudspeaker and immediately subtracts that from what the microphone picks up, so the other person does not hear themselves back."],
      maker: ["In één videogesprek komen vrijwel alle onderdelen van moderne techniek samen: sensoren, signaalverwerking, compressie, cryptografie, netwerkprotocollen, videokaarten en schermen.", "In a single video call almost every part of modern technology comes together: sensors, signal processing, compression, cryptography, network protocols, graphics cards and screens."]
    },
    {
      kop: ["Reken het na: hoeveel bits per seconde?", "Work it out: how many bits per second?"],
      tekst: ["Een beeld van 1280 bij 720 puntjes heeft bijna een miljoen puntjes, elk met drie kleurgetallen van 8 bits. Dertig beelden per seconde is dan ruim 660 miljoen bits per seconde. Na het inpakken blijft er zo’n 1,5 miljoen over: meer dan vierhonderd keer minder. Daardoor past een videogesprek door een gewone verbinding.", "A picture of 1280 by 720 dots has almost a million dots, each with three colour numbers of 8 bits. Thirty pictures a second is then over 660 million bits per second. After packing, about 1.5 million are left: more than four hundred times less. That is why a video call fits through an ordinary connection."],
      bouwer: ["Wordt je verbinding trager, dan maakt de app het beeld kleiner of waziger. Het geluid krijgt voorrang, want een haperende stem is veel vervelender dan een wazig beeld.", "If your connection gets slower, the app makes the picture smaller or blurrier. Sound gets priority, because a stuttering voice is much more annoying than a blurry picture."],
      maker: ["De app meet steeds hoeveel pakketjes er te laat komen of kwijtraken, en past de snelheid van de videocodec daarop aan (bandbreedteschatting). Bij groepsgesprekken stuurt elke deelnemer vaak twee of drie versies tegelijk, zodat de server per kijker de juiste kan doorgeven (simulcast).", "The app keeps measuring how many packets arrive late or get lost, and adjusts the video codec’s rate to it (bandwidth estimation). In group calls each participant often sends two or three versions at once, so the server can pass the right one to each viewer (simulcast)."]
    }
  ],
  proef: {
    w: "videoketen",
    kop: ["Proefje: volg een videogesprek", "Try it: follow a video call"],
    tekst: ["Zet de zes schakels van een live videogesprek in de juiste volgorde.", "Put the six links of a live video call in the right order."],
    opdracht: ["Zet alle zes schakels op de goede plek.", "Put all six links in the right place."]
  },
  vragen: [
    {
      q: ["Waarom kan een videogesprek zoveel minder data versturen dan losse ruwe foto’s?", "Why can a video call send so much less data than separate raw photos?"],
      opts: [
        ["Het stuurt vooral de stukjes beeld die echt veranderd zijn", "It sends mainly the pieces of picture that truly changed"],
        ["De camera maakt maar één foto per minuut tijdens een gesprek", "The camera takes only one photo per minute during a call"],
        ["De kleuren rood en groen worden tijdens bellen weggelaten", "The colours red and green are left out during calls"],
        ["Het geluid draagt alle beeldpuntjes gratis mee over de lijn", "The sound carries all picture dots along the line for free"]
      ],
      a: 0,
      why: ["De achtergrond staat meestal stil; alleen de veranderingen doorgeven scheelt enorm veel bits.", "The background mostly stays still; sending only the changes saves an enormous number of bits."]
    },
    {
      q: ["Waarom wacht een videogesprek liever niet lang op één kwijtgeraakt pakketje?", "Why does a video call prefer not to wait long for one lost packet?"],
      opts: [
        ["Een stukje spraak van een seconde later komt te laat voor het gesprek", "A piece of speech a second late arrives too late for the conversation"],
        ["Een telefoon kan maar één pakketje tegelijk uit de lucht halen", "A phone can catch only one packet from the air at a time"],
        ["Verloren pakketjes zijn nooit versleuteld en dus onveilig", "Lost packets are never encrypted and therefore unsafe"],
        ["De microfoon stopt met meten zolang er één pakketje ontbreekt", "The microphone stops measuring while one packet is missing"]
      ],
      a: 0,
      why: ["Live praten vraagt om lage vertraging; liever één kort kraakje dan steeds op elkaar wachten.", "Live talking calls for low delay; better one brief glitch than constantly waiting on each other."]
    },
    {
      q: ["Waarom hoor je jezelf tijdens een goed videogesprek meestal niet als echo terug?", "Why do you usually not hear yourself back as an echo during a good video call?"],
      opts: [
        ["De andere telefoon trekt zijn eigen luidsprekergeluid af van de microfoon", "The other phone subtracts its own loudspeaker sound from the microphone"],
        ["Een microfoon kan het geluid van een luidspreker niet opvangen", "A microphone cannot pick up sound from a loudspeaker"],
        ["Geluid en beeld gaan nooit tegelijk over hetzelfde netwerk", "Sound and video never travel over the same network at once"],
        ["De luidspreker gaat altijd helemaal uit zodra iemand praat", "The loudspeaker turns completely off whenever anyone speaks"]
      ],
      a: 0,
      why: ["Echo-onderdrukking herkent het uitgaande geluid en filtert dat uit het microfoonsignaal.", "Echo cancellation recognises the outgoing sound and filters it out of the microphone signal."]
    }
  ],
  kern: [
    ["Een videogesprek stuurt vooral de veranderingen tussen beeldjes door, zodat de stroom door wifi en 5G past.", "A video call mainly sends changes between frames, so the stream fits through wifi and 5G."],
    ["Bij live bellen telt lage vertraging zwaarder dan lang wachten op één kwijtgeraakt pakketje.", "In live calling low delay matters more than waiting a long time for one lost packet."],
    ["Echo-onderdrukking haalt het eigen luidsprekergeluid uit de microfoon zodat niemand zichzelf terughoort.", "Echo cancellation removes the device’s own loudspeaker sound from the microphone so nobody hears themselves back."]
  ]
});
