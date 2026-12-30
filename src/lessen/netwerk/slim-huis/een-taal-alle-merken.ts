import { les } from '../../les.ts';

export default les({
  slug: "net-een-taal-alle-merken",
  titel: ["Eén taal voor alle merken", "One language for all brands"],
  doel: ["Ontdek waarom een lamp van het ene merk vroeger niet luisterde naar de app van het andere, en wat Matter daaraan doet.", "Discover why a lamp from one brand did not listen to another brand’s app, and what Matter does about it."],
  leer: ["Elk merk had zijn eigen app en eigen taal. Matter is een gezamenlijke afspraak: elke lamp zegt op dezelfde manier wat hij kan. Daardoor werken merken samen, en gaan opdrachten binnen je huis rechtstreeks. Niet alles kan ermee, dus kijk naar het merkje op de doos.", "Every brand had its own app and its own language. Matter is a shared agreement: every lamp says in the same way what it can do. That lets brands work together, and commands go directly within your home. Not everything works with it, so look for the mark on the box."],
  kaarten: [
    {
      kop: ["Vijf merken, vijf apps", "Five brands, five apps"],
      tekst: ["Je hebt een lamp, een gordijn, een thermostaat, een stekker en een deurslot, allemaal van een ander merk. Dan had je vroeger vijf apps nodig. En het gordijn kon niet reageren op de lamp, want ze spraken elk een eigen taal. Het was als een vergadering waar iedereen een andere taal spreekt en niemand kan tolken. Alles werkte, maar niets werkte samen, en bij een nieuwe telefoon mocht je vijf keer opnieuw beginnen.", "You have a lamp, a curtain, a thermostat, a plug and a door lock, all from different brands. In the past you then needed five apps. And the curtain could not respond to the lamp, because each spoke its own language. It was like a meeting where everyone speaks a different language and nobody can interpret. Everything worked, but nothing worked together, and with a new phone you had to start over five times."],
      bouwer: ["Merken lieten hun apparaten wel eens samenwerken, maar dat ging via het internet. De ene computer in de verte belde dan de andere. Stopte een merk ermee, dan werkte je lamp ineens niet meer. Je kocht dus eigenlijk een lamp met een abonnement op de goede wil van de maker.", "Brands did sometimes let their devices work together, but that went through the internet. One distant computer then called the other. If a brand stopped, your lamp suddenly no longer worked. So you were really buying a lamp that depended on the goodwill of its maker."],
      maker: ["Met n merken die elk apart met elkaar moeten koppelen, zijn er n × (n − 1) ÷ 2 koppelingen nodig. Bij 5 merken zijn dat er 10, bij 50 al 1.225. Spreekt iedereen één taal, dan heeft elk merk er maar één te bouwen. Daarom ontstaan er bij groeiende techniek vroeg of laat standaarden.", "With n brands that each have to link with one another, n × (n − 1) ÷ 2 links are needed. With 5 brands that is 10, with 50 already 1,225. If everyone speaks one language, each brand has only one to build. That is why growing technology sooner or later leads to standards."]
    },
    {
      kop: ["Een lamp die zegt wat hij kan", "A lamp that says what it can do"],
      tekst: ["Matter is een afspraak tussen honderden bedrijven, waaronder Apple, Google, Amazon en Samsung. Een lamp vertelt daarmee precies wat hij kan: aan en uit, dimmen, kleur. Elke app die Matter kent, snapt dat meteen, van welk merk hij ook is. Vergelijk het met stekkers: omdat alle merken hier dezelfde vorm gebruiken, past elke lamp in elk stopcontact in huis. Je zoekt op de doos naar het logo met drie pijltjes.", "Matter is an agreement between hundreds of companies, including Apple, Google, Amazon and Samsung. With it a lamp tells exactly what it can do: on and off, dimming, colour. Any app that knows Matter understands that at once, whatever its brand. Compare it with plugs: because so many countries share the same shape, a lamp fits a socket from any brand. On the box, look for the logo with three little arrows."],
      bouwer: ["Matter kwam in oktober 2022 uit en krijgt steeds nieuwe soorten apparaten erbij. Het is geen radio, maar een taal. Die taal gaat over wifi, over een netwerkkabel of over Thread. Bij Thread heb je nog steeds een kastje nodig dat de twee netwerken verbindt.", "Matter came out in October 2022 and keeps gaining new kinds of devices. It is not a radio, but a language. That language travels over wifi, over a network cable or over Thread. With Thread you still need a box that connects the two networks."],
      maker: ["Elke functie is een vast blokje met eigenschappen en opdrachten (cluster). Aan/uit heeft nummer 0x0006 en kent de opdrachten Off, On en Toggle; dimmen is 0x0008. Een lamp is een lijst van zulke blokjes. De app leest die lijst uit en tekent er de knoppen bij.", "Every function is a fixed block with properties and commands (cluster). On/off has number 0x0006 and knows the commands Off, On and Toggle; dimming is 0x0008. A lamp is a list of such blocks. The app reads that list and draws the buttons to match."]
    },
    {
      kop: ["Een code op het apparaat", "A code on the device"],
      tekst: ["Een nieuw apparaat toevoegen gaat met een code op het apparaat of op de doos. Je scant hem met je telefoon. Zo weet je huis dat jij dit apparaat echt in handen hebt, en niet je buurman aan de andere kant van de muur. Bewaar die code goed, bijvoorbeeld met een foto. Verhuis je of begin je opnieuw, dan heb je hem weer nodig, en vaak zit hij aan de achterkant van iets dat vastgeschroefd is.", "You add a new device with a code on the device or on the box. You scan it with your phone. That way your home knows that you really have this device in your hands, and not your neighbour on the other side of the wall. Keep that code safe, for example with a photo. If you move or start again you will need it, and it is often on the back of something that is screwed down."],
      bouwer: ["De code is een geheim dat alleen bij dit ene apparaat hoort. Met dat geheim praten telefoon en lamp de eerste keer versleuteld, via bluetooth. Daarna krijgt de lamp de gegevens van je netwerk en een eigen sleutel. Bewaar de code: je hebt hem later nog nodig.", "The code is a secret that belongs to this one device only. With that secret the phone and lamp talk in encrypted form the first time, over bluetooth. After that the lamp gets the details of your network and its own key. Keep the code: you will need it again later."],
      maker: ["In de code zit een toegangscode van 27 bits, waar beide kanten met SPAKE2+ een sleutel uit maken zonder hem te versturen. Het apparaat bewijst ook zijn echtheid: de fabriek heeft er een sleutelpaar in gezet waarvan de handtekening terugvoert op een erkende maker.", "The code contains a 27-bit passcode, from which both sides make a key with SPAKE2+ without sending it. The device also proves it is genuine: the factory put a key pair in it, whose signature leads back to a recognised maker."]
    },
    {
      kop: ["Twee bazen tegelijk", "Two bosses at once"],
      tekst: ["Jij gebruikt een iPhone en je huisgenoot een Android. Met Matter kan dezelfde lamp bij allebei tegelijk horen. Je hoeft dus niet samen één merk te kiezen. Wie de app opent, ziet of de lamp aan staat, ook als de ander hem net aandeed. Het is als een lichtknop aan twee kanten van de gang: allebei bedienen ze dezelfde lamp, en geen van de twee is de baas. Iedereen houdt de app die het prettigst werkt.", "You use an iPhone and your housemate an Android. With Matter the same lamp can belong to both at the same time. So you do not have to choose one brand together. Whoever opens the app sees whether the lamp is on, even if the other person just turned it on. It is like a light switch at both ends of the hall: both control the same lamp, and neither is in charge. Everyone keeps the app they like best."],
      bouwer: ["Dat heet meerdere beheerders (multi-admin). In de eerste app vraag je een tijdelijke code op, en die voer je in bij de tweede. Elk systeem krijgt een eigen sleutel. Ruim je er één op, dan blijft de ander gewoon werken.", "That is called multiple administrators (multi-admin). In the first app you request a temporary code, and you enter it in the second. Each system gets its own key. If you remove one, the other simply keeps working."],
      maker: ["Elk beheer vormt een eigen kring (fabric) met een eigen wortelsleutel. Een lamp bewaart per kring wie wat mag en moet er minstens vijf aankunnen. De kringen zien elkaars regels niet. Automatische regels staan dus nog steeds in één systeem en gaan niet vanzelf mee.", "Each administration forms its own circle (fabric) with its own root key. A lamp stores per circle who may do what and must support at least five. The circles do not see each other’s rules. So automations still live in one system and do not move along by themselves."]
    },
    {
      kop: ["Wat Matter niet doet", "What Matter does not do"],
      tekst: ["Verwacht geen wonderen. Niet elke soort doet al mee, en niet elke app kent alle functies. Een lamp gaat wel aan en uit, maar een bijzondere kleurenshow zit misschien alleen in de app van de maker. En oude apparaten leren het niet altijd. Kijk dus voor je iets koopt of juist die ene functie waar het je om gaat, ook werkt in de app die jij gebruikt. Anders sta je straks toch weer met twee apps.", "Do not expect miracles. Not every kind takes part yet, and not every app knows all functions. A lamp will turn on and off, but a special colour show may only be in the maker’s own app. And old devices do not always learn it. So before you buy something, check that the one function you care about also works in the app you use. Otherwise you end up with two apps again."],
      bouwer: ["Een oude lamp kan soms toch meedoen: dan vertaalt zijn hub tussen de oude taal en Matter. Zo’n hub heet een brug (bridge). Kijk voor je iets koopt naar het Matter-merkje op de doos en naar het woord Thread of wifi eronder.", "An old lamp can sometimes still join: its hub then translates between the old language and Matter. Such a hub is called a bridge. Before you buy something, look for the Matter mark on the box and for the word Thread or wifi below it."],
      maker: ["De afspraak heeft versies: een apparaatsoort uit versie 1.5 werkt pas als ook de app die versie kent. Apps lopen daarin vaak maanden tot jaren achter. Verder regelt Matter het bedienen en niet het beloven: hoelang een maker updates levert, staat er niet in.", "The agreement has versions: a type of device from version 1.5 only works once the app knows that version too. Apps are often months to years behind. Matter also covers controlling and not promising: how long a maker supplies updates is not part of it."]
    }
  ],
  proef: {
    w: "net-een-taal-alle-merken-p",
    kop: ["Proefje: een lamp toevoegen", "Try it: adding a lamp"],
    tekst: ["Je hebt een nieuwe lamp met Matter gekocht. Wat gebeurt er vanaf het uitpakken?", "You have bought a new lamp with Matter. What happens from the moment you unpack it?"],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Wat is Matter?", "What is Matter?"],
      opts: [
        ["Een gezamenlijke taal voor slimme apparaten", "A shared language for smart devices"],
        ["Een nieuwe soort radio met een groter bereik", "A new kind of radio with a longer range"],
        ["Een merk dat lampen en stekkers maakt", "A brand that makes lamps and plugs"],
        ["Een app die op elke telefoon staat", "An app that is on every phone"]
      ],
      a: 0,
      why: ["Matter gaat over wifi, een kabel of Thread. Het is de taal, niet de radio.", "Matter travels over wifi, a cable or Thread. It is the language, not the radio."]
    },
    {
      q: ["Welke twee dingen kunnen met Matter?", "Which two things are possible with Matter?"],
      opts: [
        ["Een lamp van het ene merk bedienen met de app van het andere", "Controlling one brand’s lamp with another brand’s app"],
        ["Een lamp bij twee systemen tegelijk laten horen", "Letting a lamp belong to two systems at once"],
        ["Een gewone lamp zonder chip slim maken door hem in te draaien", "Making an ordinary lamp without a chip smart by screwing it in"],
        ["Een oud apparaat zeker tien jaar updates geven", "Giving an old device updates for at least ten years"]
      ],
      a: [0, 1],
      why: ["Matter regelt hoe apparaten en apps praten. Een lamp zonder chip kan niet praten, en over updates zegt Matter niets.", "Matter covers how devices and apps talk. A lamp without a chip cannot talk, and Matter says nothing about updates."],
      kind: "multiple"
    },
    {
      q: ["Waarom scan je een code op het apparaat zelf?", "Why do you scan a code on the device itself?"],
      opts: [
        ["Dan is bewezen dat jij het in handen hebt", "It proves that you are holding it"],
        ["Dan weet de winkel dat je tevreden bent", "Then the shop knows you are satisfied"],
        ["Dan krijgt de lamp een andere kleur", "Then the lamp gets another colour"],
        ["Dan wordt de batterij opgeladen", "Then the battery gets charged"]
      ],
      a: 0,
      why: ["Een buurman kan het radiosignaal wel opvangen, maar de code op jouw lamp niet lezen.", "A neighbour can pick up the radio signal, but cannot read the code on your lamp."]
    }
  ],
  kern: [
    ["Matter is een gezamenlijke taal, zodat merken met elkaar kunnen praten.", "Matter is a shared language, so that brands can talk to each other."],
    ["Met een code op het apparaat voeg je het veilig toe.", "With a code on the device you add it safely."],
    ["Een lamp kan bij twee systemen tegelijk horen, maar niet elke functie werkt overal.", "A lamp can belong to two systems at once, but not every function works everywhere."]
  ]
});
