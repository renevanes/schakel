import { les } from '../../les.ts';

export default les({
  slug: "net-een-chatbericht-via-de-server",
  titel: ["Een chatbericht via de server", "A chat message via the server"],
  doel: ["Ontdek hoe een chatbericht via een server bij je vriend komt, wat de vinkjes betekenen en wat de server wel en niet kan lezen.", "Discover how a chat message reaches your friend via a server, what the ticks mean and what the server can and cannot read."],
  leer: ["Een chatbericht gaat niet rechtstreeks van jouw telefoon naar die van je vriend. Het gaat naar de server van de app, die het bewaart tot de telefoon van je vriend bereikbaar is en het dan doorgeeft. De vinkjes laten zien hoe ver het is: verstuurd naar de server, aangekomen op de telefoon, gelezen. Met versleuteling van begin tot eind kan de server de inhoud niet lezen, maar ziet hij nog wel wie met wie praat en wanneer.", "A chat message does not go directly from your phone to your friend’s. It goes to the app’s server, which keeps it until your friend’s phone is reachable and then passes it on. The ticks show how far it is: sent to the server, arrived on the phone, read. With end-to-end encryption the server cannot read the content, but it still sees who talks to whom and when."],
  kaarten: [
    {
      kop: ["Altijd via de server", "Always via the server"],
      tekst: ["Twee telefoons kunnen elkaar meestal niet direct vinden: ze hebben geen vast adres en zitten achter een router. Daarom stuurt je telefoon het bericht naar de server van de app. Die weet waar je vriend is, of bewaart het tot hij weer online komt. Het lijkt op een postbus: jij legt er iets in, en je vriend haalt het op wanneer het kan. Jullie hoeven dus niet tegelijk wakker te zijn.", "Two phones usually cannot find each other directly: they have no fixed address and sit behind a router. That is why your phone sends the message to the app’s server. That server knows where your friend is, or keeps it until they come online again. It is like a locker at the post office: you put something in, and your friend collects it when possible. So you do not have to be awake at the same time."],
      bouwer: ["Een chat-app houdt daarom een verbinding met zijn server open zolang de app actief is. Daarover komen nieuwe berichten meteen binnen, zonder dat de app steeds hoeft te vragen of er iets nieuws is.", "A chat app therefore keeps a connection to its server open while the app is active. New messages come in over it straight away, without the app having to keep asking whether there is anything new."],
      maker: ["Zo’n open verbinding is vaak een WebSocket of een eigen protocol over TCP of QUIC. WhatsApp gebruikt een eigen variant van XMPP, Signal eigen protocollen. Bellen probeert wel rechtstreeks (peer-to-peer met ICE en STUN), en gaat alleen via een server als dat niet lukt.", "Such an open connection is often a WebSocket or its own protocol over TCP or QUIC. WhatsApp uses its own variant of XMPP, Signal its own protocols. Calls do try to go directly (peer-to-peer with ICE and STUN), and only go via a server if that fails."]
    },
    {
      kop: ["Wat de vinkjes zeggen", "What the ticks say"],
      tekst: ["Eén vinkje: de server heeft je bericht. Twee vinkjes: de telefoon van je vriend heeft het binnen. Blauwe vinkjes: je vriend heeft de chat geopend. Elk vinkje is een klein bericht terug, langs dezelfde server. Eén vinkje betekent dus niet dat iemand je negeert. Misschien is de accu leeg, of zit je vriend in een tunnel. En twee vinkjes zeggen alleen dat het bericht er is, niet dat het gelezen is.", "One tick: the server has your message. Two ticks: your friend’s phone has received it. Blue ticks: your friend has opened the chat. Each tick is a small message back, via the same server. So one tick does not mean someone is ignoring you. Perhaps the battery is flat, or your friend is in a tunnel. And two ticks only say that the message has arrived, not that it was read."],
      bouwer: ["Die berichtjes terug heten ontvangstbevestigingen. Staat het lang op één vinkje, dan is de telefoon van je vriend uit of zonder internet. Leesbevestigingen kun je uitzetten; dan zie jij die van anderen ook niet meer.", "Those little messages back are called receipts. If it stays on one tick for long, your friend’s phone is off or without internet. You can switch off read receipts; then you no longer see other people’s either."],
      maker: ["Een server bewaart een bericht dat niet afgeleverd kan worden een tijd, bij WhatsApp tot 30 dagen, en gooit het daarna weg. Afgeleverde berichten staan alleen nog op de telefoons zelf, en in een reservekopie als je die aanzet.", "A server keeps a message that cannot be delivered for a while, with WhatsApp up to 30 days, and then throws it away. Delivered messages are then only on the phones themselves, and in a backup if you switch that on."]
    },
    {
      kop: ["Wat de server niet kan lezen", "What the server cannot read"],
      tekst: ["Bij versleuteling van begin tot eind maakt alleen de telefoon van je vriend het bericht weer leesbaar. De server geeft alleen een dichte envelop door. Ook het bedrijf van de app kan niet lezen wat erin staat. Ook iemand die op de lijn meekijkt, ziet alleen onzin voorbijkomen. De zwakke plek is daarmee je eigen telefoon: wie die open in handen heeft, leest alles gewoon mee.", "With end-to-end encryption only your friend’s phone makes the message readable again. The server only passes on a sealed envelope. Even the app’s company cannot read what is inside. Someone watching the line also sees only nonsense go by. That makes your own phone the weak spot: anyone holding it unlocked can simply read everything."],
      bouwer: ["WhatsApp en Signal versleutelen alle chats zo. Bij Telegram gebeurt dat alleen in geheime chats, en bij gewone sms helemaal niet. In een groep versleutelt je telefoon het bericht voor elk lid apart, of met een gedeelde groepssleutel.", "WhatsApp and Signal encrypt all chats this way. With Telegram that only happens in secret chats, and with ordinary text messages not at all. In a group your phone encrypts the message for each member separately, or with a shared group key."],
      maker: ["Het Signal-protocol maakt voor elk bericht een nieuwe sleutel (double ratchet), zodat een gestolen sleutel geen oude of nieuwe berichten opent. Een beveiligingscode die je samen kunt vergelijken bewijst dat er niemand tussen zit.", "The Signal protocol makes a new key for every message (double ratchet), so a stolen key opens no old or new messages. A security code you can compare together proves that nobody sits in between."]
    },
    {
      kop: ["Wat de server wel ziet", "What the server does see"],
      tekst: ["De envelop zelf is niet dicht. Om het bericht te bezorgen moet de server weten van wie het komt, voor wie het is en wanneer het verstuurd werd. Die gegevens samen zeggen soms al veel, ook zonder de tekst. Denk aan een postbode die nooit een brief opent, maar wel weet dat jij elke week post krijgt van een ziekenhuis. Uit alleen de buitenkant kun je dan al heel wat raden.", "The envelope itself is not sealed. To deliver the message the server must know who it comes from, who it is for and when it was sent. Together that data sometimes already says a lot, even without the text. Think of a postal worker who never opens a letter, but does know that you get post from a hospital every week. From the outside alone you can already guess quite a lot."],
      bouwer: ["Die gegevens heten metadata. Wie elke avond om elf uur een uur lang met hetzelfde nummer chat, vertelt iets over zichzelf zonder één woord te delen. Signal probeert ook de afzender te verbergen voor zijn eigen server (sealed sender).", "That data is called metadata. Whoever chats with the same number for an hour every evening at eleven tells something about themselves without sharing a single word. Signal also tries to hide the sender from its own server (sealed sender)."],
      maker: ["Politie en inlichtingendiensten kunnen metadata bij een app opvragen. Het verschil tussen apps zit vaak hier: hoeveel metadata ze bewaren en hoe lang. Signal zegt alleen te weten wanneer een account is gemaakt en wanneer het voor het laatst verbinding had.", "Police and intelligence services can request metadata from an app. The difference between apps is often here: how much metadata they keep and for how long. Signal says it only knows when an account was created and when it last connected."]
    },
    {
      kop: ["Een voorbeeld: een bericht naar een telefoon in het vliegtuig", "An example: a message to a phone on a plane"],
      tekst: ["Je stuurt een bericht naar je vriend die in het vliegtuig zit. Je ziet één vinkje: de server heeft het. Na de landing zet je vriend de telefoon aan, de server levert het af, en je ziet twee vinkjes. Daarna opent je vriend de chat en kleuren ze blauw. Zo heb je aan twee tekentjes de hele reis van je bericht gevolgd, van jouw hand tot aan de bagageband.", "You send a message to your friend who is on a plane. You see one tick: the server has it. After landing your friend switches the phone on, the server delivers it, and you see two ticks. Then your friend opens the chat and they turn blue. So with two little marks you followed the whole journey of your message, from your hand to the baggage belt."],
      bouwer: ["De hele tijd lag het bericht versleuteld op de server, als dichte envelop. Pas op de telefoon van je vriend werd het weer leesbaar. Had je vriend een nieuwe telefoon gekregen, dan had je een melding gekregen dat de beveiligingscode veranderd is.", "All that time the message lay encrypted on the server, as a sealed envelope. Only on your friend’s phone did it become readable again. If your friend had got a new phone, you would get a notice that their security code has changed."],
      maker: ["Om berichten af te leveren aan een telefoon die net weer online komt, zonder dat de app de hele tijd draait, gebruikt de server de meldingendienst van Apple of Google. Zo’n melding komt ook binnen als de app dicht is.", "To deliver messages to a phone that has just come back online, without the app running all the time, the server uses Apple’s or Google’s notification service. Such a notification also arrives when the app is closed."]
    },
    {
      kop: ["Een bericht in een groep", "A message in a group"],
      tekst: ["Stuur je iets in een groep van twintig mensen, dan moet elke telefoon het kunnen openmaken. Twintig keer apart versleutelen en versturen zou veel kosten. Daarom deelt je telefoon één keer een groepssleutel met elk lid, apart versleuteld. Daarna versleutelt hij elk bericht maar één keer, en de server stuurt die ene envelop naar iedereen. Dat scheelt veel tijd en stroom.", "If you send something in a group of twenty people, every phone must be able to open it. Encrypting and sending it twenty times separately would cost a lot. So your phone shares a group key once with each member, encrypted separately. After that it encrypts each message only once, and the server sends that one envelope to everyone. That saves a lot of time and power."],
      bouwer: ["Gaat er iemand uit de groep, dan maakt elke telefoon een nieuwe groepssleutel. Anders zou wie weg is, de nieuwe berichten nog kunnen lezen als hij ze ergens onderschept. De server ziet wel wie in de groep zit. Bij sommige apps is zelfs dat verborgen, zodat de server alleen versleutelde lijstjes doorgeeft.", "If someone leaves the group, every phone makes a new group key. Otherwise whoever left could still read the new messages if they intercepted them somewhere. The server does see who is in the group. In some apps even that is hidden, so the server only passes on encrypted lists."],
      maker: ["WhatsApp en Signal gebruiken voor groepen sender keys: elke zender verspreidt een eigen ketting-sleutel via de één-op-één-kanalen, en de server doet de fan-out. Bij een ledenwissel worden sender keys vernieuwd. Het nieuwere MLS (Messaging Layer Security, RFC 9420) gebruikt een sleutelboom, zodat een ledenwissel logaritmisch in de groepsgrootte schaalt.", "WhatsApp and Signal use sender keys for groups: each sender spreads its own chain key over the one-to-one channels, and the server does the fan-out. On a membership change the sender keys are renewed. The newer MLS (Messaging Layer Security, RFC 9420) uses a key tree, so a membership change scales logarithmically with group size."]
    },
    {
      kop: ["Een nieuwe telefoon", "A new phone"],
      tekst: ["Omdat de server je berichten niet kan lezen, kan hij ze ook niet zomaar op een nieuwe telefoon zetten. De sleutels zitten op je oude telefoon. Krijg je een nieuwe, dan zijn er twee manieren: de oude telefoon geeft alles direct door aan de nieuwe, of je hebt eerder een reservekopie gemaakt. Heb je geen van beide, dan begin je met een lege lijst. Kijk dus nu al even of die kopie aanstaat.", "Because the server cannot read your messages, it cannot simply put them on a new phone either. The keys are on your old phone. If you get a new one, there are two ways: the old phone passes everything directly to the new one, or you made a backup earlier. If you have neither, you start with an empty list. So check now whether that copy is switched on."],
      bouwer: ["Die reservekopie staat vaak in de opslag van Apple of Google. Is hij niet apart versleuteld, dan kan wie die opslag kan openen, je chats lezen, ook al was het gesprek zelf versleuteld. Daarom kun je de reservekopie met een eigen wachtwoord of sleutel op slot zetten. Vergeet je die, dan is de kopie voor altijd dicht.", "That backup is often in Apple’s or Google’s storage. If it is not encrypted separately, whoever can open that storage can read your chats, even though the conversation itself was encrypted. That is why you can lock the backup with your own password or key. If you forget it, the copy stays closed forever."],
      maker: ["WhatsApp biedt end-to-end versleutelde back-ups met een wachtwoord of een sleutel van 64 cijfers; het wachtwoord wordt bewaard in een hardware-kluis (HSM, hardware security module) met een limiet op pogingen. Bij een nieuw toestel krijgen contacten een melding dat je beveiligingscode is veranderd, omdat er een nieuw sleutelpaar is.", "WhatsApp offers end-to-end encrypted backups with a password or a 64-digit key; the password is kept in a hardware vault (HSM, hardware security module) with a limit on attempts. With a new device, contacts get a notice that your security code changed, because there is a new key pair."]
    }
  ],
  proef: {
    w: "vinkjes",
    kop: ["Proefje: wat ziet de server?", "Try it: what does the server see?"],
    tekst: ["Je chat is versleuteld van begin tot eind. Zeg bij elk gegeven of de server het kan zien.", "Your chat is encrypted end to end. Say for each piece of data whether the server can see it."],
    opdracht: ["Zeg bij elk gegeven of de server het ziet.", "Say for each piece of data whether the server sees it."]
  },
  vragen: [
    {
      q: ["Wat betekent één vinkje bij je bericht?", "What does one tick on your message mean?"],
      opts: [
        ["De server heeft het, je vriend nog niet", "The server has it, your friend does not yet"],
        ["Je vriend heeft het al gelezen", "Your friend has already read it"],
        ["Het bericht is niet versleuteld", "The message is not encrypted"],
        ["Het bericht is onderweg verloren gegaan", "The message got lost somewhere on the way"]
      ],
      a: 0,
      why: ["Twee vinkjes komen pas als de telefoon van je vriend het heeft.", "Two ticks only come when your friend’s phone has it."]
    },
    {
      q: ["Waarom gaat een chatbericht via een server en niet rechtstreeks?", "Why does a chat message go via a server and not directly?"],
      opts: [
        ["Telefoons hebben geen vast adres en zijn niet altijd online", "Phones have no fixed address and are not always online"],
        ["Rechtstreeks sturen is in Europa bij wet verboden", "Sending directly is forbidden by law in Europe"],
        ["De server maakt elk bericht korter, zodat het past", "The server makes every message shorter, so that it fits"],
        ["Alleen de server kan versleutelen", "Only the server can encrypt"]
      ],
      a: 0,
      why: ["De server weet waar je vriend is, of bewaart het tot later.", "The server knows where your friend is, or keeps it until later."]
    },
    {
      q: ["Wat ziet de server bij een versleutelde chat?", "What does the server see with an encrypted chat?"],
      opts: [
        ["Van wie het bericht komt", "Who the message comes from"],
        ["Voor wie het bericht is", "Who the message is for"],
        ["Wat er in het bericht staat", "What the message says"],
        ["Welke foto je meestuurt", "Which photo you send along"]
      ],
      a: [0, 1],
      why: ["De envelop zelf is niet dicht, de inhoud wel.", "The envelope itself is not sealed, the content is."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een chatbericht gaat via de server van de app, die het bewaart tot de ander bereikbaar is.", "A chat message goes via the app’s server, which keeps it until the other person is reachable."],
    ["De vinkjes laten zien hoe ver het is: verstuurd, aangekomen, gelezen.", "The ticks show how far it is: sent, arrived, read."],
    ["Met versleuteling van begin tot eind leest de server de inhoud niet, maar ziet hij wel wie met wie praat en wanneer.", "With end-to-end encryption the server cannot read the content, but does see who talks to whom and when."]
  ]
});
