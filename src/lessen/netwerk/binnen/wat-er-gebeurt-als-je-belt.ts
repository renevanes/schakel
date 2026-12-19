import { les } from '../../les';

export default les({
  slug: "net-wat-er-gebeurt-als-je-belt",
  titel: ["Wat er gebeurt als je belt", "What happens when you call"],
  doel: ["Volg je stem van de microfoon van je telefoon tot het oor van de ander.", "Follow your voice from your phone’s microphone to the other person’s ear."],
  leer: ["Als je belt, maakt de microfoon van je stem een golf. Je telefoon meet die golf duizenden keren per seconde, maakt de getallen klein en stuurt ze in pakketjes via de mast. Het netwerk zoekt op bij welke mast de ander is en stuurt de pakketjes erheen. Daar wordt het weer geluid. Dat alles kost minder dan een vijfde seconde.", "When you call, the microphone turns your voice into a wave. Your phone measures that wave thousands of times per second, makes the numbers small and sends them in packets via the mast. The network looks up which mast the other person is at and sends the packets there. There it becomes sound again. All of that takes less than a fifth of a second."],
  kaarten: [
    {
      kop: ["Stem wordt getallen", "Voice becomes numbers"],
      tekst: ["Je stem is een trilling in de lucht. De microfoon maakt er een golf in een draadje van. Je telefoon meet die golf zo’n 16 000 keer per seconde. Elke meting is een getal.", "Your voice is a vibration in the air. The microphone turns it into a wave in a wire. Your phone measures that wave about 16,000 times per second. Each measurement is a number."],
      bouwer: ["Voor muziek meet je 44 100 keer per seconde, maar voor spraak is minder genoeg: de belangrijkste klanken van een stem liggen onder de 8000 trillingen per seconde.", "For music you measure 44,100 times per second, but for speech less is enough: the most important sounds of a voice lie below 8000 vibrations per second."],
      maker: ["Nieuwere netwerken meten tot 32 000 keer per seconde. Dan klinken ook de s en de f helder, en is iemand beter te verstaan.", "Newer networks measure up to 32,000 times per second. Then the s and the f also sound clear, and someone is easier to understand."]
    },
    {
      kop: ["Klein maken", "Making it small"],
      tekst: ["Al die getallen zouden te veel zijn voor de radio. Daarom maakt de telefoon ze klein: hij beschrijft hoe je stem klinkt in plaats van elke meting door te sturen. Zo is een gesprek maar een paar kilobyte per seconde.", "All those numbers would be too much for the radio. That is why the phone makes them small: it describes how your voice sounds instead of sending every measurement. That way a call is only a few kilobytes per second."],
      bouwer: ["Hij stuurt bijvoorbeeld door hoe hoog je stem is en welke klinker je zegt. De telefoon aan de andere kant bouwt daar weer een stem van. Een gesprek kost zo zo’n 24 kilobit per seconde.", "For example, it sends on how high your voice is and which vowel you say. The phone at the other end builds a voice from that again. A call costs about 24 kilobits per second this way."],
      maker: ["Zeg je niets, dan stuurt de telefoon bijna niets, alleen af en toe een beschrijving van het achtergrondgeluid. Aan de andere kant maakt de telefoon dan zacht ruisen, zodat het niet klinkt alsof de lijn dood is.", "When you say nothing, the phone sends almost nothing, only now and then a description of the background noise. At the other end the phone then makes a soft hiss, so it does not sound as if the line is dead."]
    },
    {
      kop: ["De ander vinden", "Finding the other person"],
      tekst: ["Je telefoon stuurt het nummer naar het netwerk. Het netwerk weet in welke groep cellen de telefoon van de ander zit, en laat de masten daar hem oproepen. Antwoordt zijn telefoon, dan gaat die telefoon over.", "Your phone sends the number to the network. The network knows which group of cells the other person’s phone is in, and lets the masts there page it. When their phone answers, it rings."],
      bouwer: ["Zit de ander bij een andere provider of in een ander land, dan geven de netwerken je gesprek aan elkaar door. Daar zijn vaste afspraken en verbindingen voor.", "If the other person is with another provider or in another country, the networks pass your call on to each other. There are fixed agreements and connections for that."],
      maker: ["Bellen gaat tegenwoordig als pakketjes over het internet van de provider, net als een videogesprek in een app. Alleen krijgen belpakketjes voorrang, zodat je stem niet hapert.", "Calling nowadays goes as packets over the provider’s internet, just like a video call in an app. Only calling packets get priority, so your voice does not stutter."]
    },
    {
      kop: ["Snel genoeg", "Fast enough"],
      tekst: ["Een gesprek voelt pas natuurlijk als je stem binnen een vijfde seconde bij de ander is. Duurt het langer, dan gaan jullie door elkaar heen praten. Daarom moet alles onderweg snel: meten, klein maken, versturen en weer geluid maken.", "A conversation only feels natural if your voice reaches the other person within a fifth of a second. If it takes longer, you start talking over each other. That is why everything on the way has to be fast: measuring, making small, sending and turning into sound again."],
      bouwer: ["Komt een pakketje te laat of niet, dan wacht de telefoon er niet op. Hij vult het gat met iets wat erop lijkt. Een paar gemiste pakketjes hoor je daardoor nauwelijks.", "If a packet comes too late or not at all, the phone does not wait for it. It fills the gap with something similar. That is why you hardly hear a few missed packets."],
      maker: ["De telefoon houdt een klein buffertje bij van een paar honderdste seconde. Zo vangt hij pakketjes op die net iets later komen, zonder de vertraging te groot te maken.", "The phone keeps a small buffer of a few hundredths of a second. That way it catches packets that come slightly later, without making the delay too long."]
    },
    {
      kop: ["Reken het na: een minuut bellen", "Work it out: a minute of calling"],
      tekst: ["16 000 metingen per seconde van 16 bits is 256 000 bits per seconde. Na het klein maken blijft er zo’n 24 000 bits per seconde over: ruim tien keer minder. Een minuut bellen is dan ongeveer 180 kilobyte, minder dan één foto.", "16,000 readings a second of 16 bits is 256,000 bits per second. After making it small, about 24,000 bits per second are left: more than ten times less. A minute of calling is then about 180 kilobytes, less than one photo."],
      bouwer: ["Daarom kun je ook bellen als het netwerk traag is. Een videogesprek heeft veel meer nodig, en hapert dan eerder.", "That is why you can still call when the network is slow. A video call needs much more, and stutters sooner."],
      maker: ["Mobiel bellen gaat tegenwoordig als pakketjes over het datanetwerk (VoLTE of VoNR). Het klein maken doet een spraakcodec, zoals EVS, die zich aanpast aan hoe goed de verbinding is.", "Mobile calls nowadays travel as packets over the data network (VoLTE or VoNR). The shrinking is done by a speech codec, such as EVS, which adapts to how good the connection is."]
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
