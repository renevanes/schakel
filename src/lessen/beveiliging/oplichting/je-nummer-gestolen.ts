import { les } from '../../les.ts';

export default les({
  slug: "net-nummer-gestolen",
  titel: ["Je nummer gestolen", "Your number stolen"],
  doel: ["Ontdek hoe een dief je telefoonnummer overneemt zonder je telefoon aan te raken, en wat je daartegen doet.", "Discover how a thief takes over your phone number without touching your phone, and what you do about it."],
  leer: ["Je nummer hoort niet bij je telefoon, maar bij je simkaart. Een dief kan je provider overhalen om je nummer op zijn simkaart te zetten. Dan krijgt hij jouw codes per sms. Codes uit een app of een toegangssleutel krijgt hij niet.", "Your number does not belong to your phone but to your SIM card. A thief can talk your provider into putting your number on their SIM card. Then they get your codes by text message. They do not get codes from an app or a passkey."],
  kaarten: [
    {
      kop: ["Waar zit je nummer eigenlijk?", "Where is your number really?"],
      tekst: ["Zit je telefoonnummer in je telefoon? Nee, het hoort bij je simkaart. Steek je die kaart in een ander toestel, dan gaat dat toestel over als iemand je belt. Het bedrijf dat je abonnement levert, houdt bij welke kaart bij welk nummer hoort. Een kapotte telefoon kost je dus niet je nummer. Het omgekeerde kan ook: je toestel ligt veilig in je zak, en toch ben je je nummer kwijt.", "Is your phone number inside your phone? No, it belongs to your SIM card. Put that card in another phone, and that phone rings when someone calls you. The company that supplies your contract keeps track of which card goes with which number. So a broken phone does not cost you your number. The reverse is possible too: your device is safe in your pocket, and yet you have lost your number."],
      bouwer: ["Bij een nieuwe telefoon of een kapotte kaart zet de provider je nummer op een nieuwe simkaart. Dat gaat vaak online en is binnen een paar minuten klaar. Een eSIM zit vast in je toestel en krijgt zijn gegevens via internet. Handig, maar een dief kan die dienst ook proberen.", "With a new phone or a broken card the provider puts your number on a new SIM card. That often happens online and takes a few minutes. An eSIM is built into your phone and gets its data over the internet. Handy, but a thief can try that service too."],
      maker: ["Op de kaart staat een eigen nummer (IMSI) en een geheime sleutel. In de database van de provider staat welk telefoonnummer bij welke IMSI hoort. Een simkaartwissel verandert alleen die ene regel. Vanaf dat moment meldt het netwerk de oude kaart af.", "The card holds its own number (IMSI) and a secret key. The provider’s database says which phone number belongs to which IMSI. A SIM swap changes only that one line. From that moment the network signs off the old card."]
    },
    {
      kop: ["De dief belt je provider", "The thief calls your provider"],
      tekst: ["Een dief belt jouw provider en doet alsof hij jou is. Hij weet je naam, je geboortedatum en je adres. Hij zegt dat zijn telefoon in het water viel en vraagt een nieuwe kaart. Trapt de medewerker erin, dan staat jouw nummer op zijn kaart. Met een kaart zonder plastic, een eSIM, gaat het nog sneller: die staat binnen een paar minuten op zijn toestel. Medewerkers worden hier wel op getraind.", "A thief calls your provider and pretends to be you. He knows your name, date of birth and address. He says his phone fell into the water and asks for a new card. If the employee falls for it, your number is on his card. With a card without plastic, an eSIM, it is even faster: it is on their device within minutes. Staff are trained to spot this, though."],
      bouwer: ["Dit heet sim-swapping. Soms gebruikt de dief een gestolen wachtwoord en regelt hij de wissel zelf in je account bij de provider. Soms vraagt hij jou een code voor te lezen, zogenaamd omdat je abonnement verlengd wordt. Dat is precies de code om de wissel goed te keuren.", "This is called SIM swapping. Sometimes the thief uses a stolen password and arranges the swap himself in your account at the provider. Sometimes he asks you to read out a code, supposedly because your contract is being renewed. That is exactly the code that approves the swap."],
      maker: ["De zwakke plek is het proces en niet de techniek: de sleutel op de kaart blijft geheim, maar een medewerker mag een andere kaart koppelen. Persoonsgegevens uit datalekken zijn daarom geen goed bewijs van wie je bent. Beter is een extra wachtwoord of een controle in de app op het oude toestel.", "The weak spot is the process, not the technology: the key on the card stays secret, but an employee is allowed to link another card. Personal data from data breaches is therefore not good proof of who you are. An extra password or a check in the app on the old phone is better."]
    },
    {
      kop: ["Opeens geen bereik", "Suddenly no signal"],
      tekst: ["Je merkt het doordat je telefoon opeens geen bereik meer heeft, ook niet als je even naar buiten loopt. Wifi werkt nog wel. Bellen lukt niet. Op dat moment krijgt de dief jouw telefoontjes en sms’jes. Wacht dan niet af of het vanzelf overgaat. Bel met een ander toestel je provider en zeg dat je nummer misschien is overgezet. Bel daarna je bank. Is het gewoon een storing, dan ben je hooguit vijf minuten kwijt.", "You notice it because your phone suddenly has no signal, not even when you step outside. Wifi still works. Calling does not. At that moment the thief gets your calls and text messages. Do not wait to see whether it passes. Use another phone to call your provider and say that your number may have been moved. Then call your bank. If it is just a fault, you have lost five minutes at most."],
      bouwer: ["Bel dan direct met een andere telefoon je provider en vraag of je kaart gewisseld is. Laat het nummer blokkeren. Een storing is ook mogelijk, dus kijk of anderen met dezelfde provider wel bereik hebben. Kreeg je net een bericht over een nieuwe kaart, dan weet je genoeg.", "Then immediately call your provider from another phone and ask whether your card has been swapped. Have the number blocked. An outage is also possible, so check whether others with the same provider do have a signal. If you just got a message about a new card, you know enough."],
      maker: ["Het netwerk accepteert per nummer één actieve registratie. Meldt de nieuwe kaart zich aan, dan krijgt de oude geen toegang meer en toont het toestel geen service. Aanvallers doen de wissel graag ’s nachts, zodat er uren voorbijgaan voordat iemand het merkt.", "The network accepts one active registration per number. When the new card signs on, the old one is refused access and the phone shows no service. Attackers like to do the swap at night, so hours pass before anyone notices."]
    },
    {
      kop: ["Waarom een code per sms zwak is", "Why a code by text message is weak"],
      tekst: ["Veel websites sturen een code per sms om te kijken of jij het bent. Wie jouw nummer heeft, krijgt die code. Zo kan een dief in je mail en je andere accounts. Een app die zelf codes maakt, heeft daar geen last van: die zit in jouw toestel. Is sms de enige keuze, zet hem dan toch aan: het is nog altijd veel beter dan alleen een wachtwoord. Zet zo’n app dus aan.", "Many websites send a code by text message to check that it is you. Whoever has your number gets that code. That way a thief can get into your mail and other accounts. An app that makes its own codes does not have this problem: it is in your phone. If text messages are the only choice, still switch them on: they are far better than just a password. So switch on such an app."],
      bouwer: ["Zet daarom voor je mail en je bank een code-app of een toegangssleutel aan. Je mail is het belangrijkst, want daarmee kun je bij bijna elke site een nieuw wachtwoord aanvragen. Een code per sms blijft wel beter dan alleen een wachtwoord.", "So turn on a code app or a passkey for your mail and your bank. Your mail matters most, because with it you can request a new password at almost any site. A code by text message is still better than only a password."],
      maker: ["Een code-app rekent met een geheime sleutel en de tijd elke 30 seconden 6 cijfers uit (TOTP). Er gaat niets over het telefoonnet. Een toegangssleutel gaat nog verder: die ondertekent alleen voor het echte webadres, dus ook een nagemaakte inlogpagina krijgt er niets aan.", "A code app uses a secret key and the time to work out 6 digits every 30 seconds (TOTP). Nothing travels over the phone network. A passkey goes further: it only signs for the real web address, so a copied login page gains nothing from it either."]
    },
    {
      kop: ["Maak het de dief lastig", "Make it hard for the thief"],
      tekst: ["Vraag je provider om een extra wachtwoord op je abonnement. Zonder dat woord mag er dan niets veranderen. Zet niet je hele geboortedatum en telefoonnummer op sociale media. En lees nooit een code voor aan iemand die jou belt. Kijk ook na bij welke accounts jouw nummer als herstel staat. Dat zijn precies de deuren die opengaan als iemand het in handen krijgt, en vaak kun je er iets beters voor kiezen.", "Ask your provider for an extra password on your contract. Without that word nothing may be changed. Do not put your full date of birth and phone number on social media. And never read out a code to someone who calls you. Also check which accounts have your number for recovery. Those are exactly the doors that open if someone gets hold of it, and you can often choose something better."],
      bouwer: ["Kijk ook welke accounts jouw nummer gebruiken om een wachtwoord te herstellen. Vervang dat waar het kan door herstelcodes op papier. Let op bij een oud nummer dat je opzegt: na een tijd krijgt iemand anders het, met jouw sms’jes erbij.", "Also check which accounts use your number to recover a password. Replace that where possible with recovery codes on paper. Be careful with an old number you cancel: after a while someone else gets it, along with your text messages."],
      maker: ["Denk in ketens: een account is zo sterk als de zwakste herstelroute. Een toegangssleutel op je mail helpt weinig als een sms’je het wachtwoord nog kan herstellen. Haal het nummer daarom weg als herstelmiddel, zet er een tweede sleutel bij en bewaar die op een andere plek.", "Think in chains: an account is as strong as its weakest recovery route. A passkey on your mail helps little if a text message can still reset the password. So remove the number as a recovery method, add a second key and keep that in another place."]
    }
  ],
  proef: {
    w: "net-nummer-gestolen-p",
    kop: ["Proefje: wat krijgt de dief?", "Try it: what does the thief get?"],
    tekst: ["Een dief heeft jouw nummer op zijn eigen simkaart. Wat komt er bij hem binnen?", "A thief has your number on their own SIM card. What arrives with them?"],
    opdracht: ["Kies wat de dief wel en niet krijgt.", "Choose what the thief does and does not get."]
  },
  vragen: [
    {
      q: ["Waarom verliest je telefoon het bereik bij een simkaartwissel?", "Why does your phone lose signal in a SIM swap?"],
      opts: [
        ["Je nummer hoort nu bij een andere kaart", "Your number now belongs to another card"],
        ["De dief stoort het signaal bij jou thuis", "The thief jams the signal at your home"],
        ["Je batterij wordt op afstand leeggemaakt", "Your battery is drained from a distance"],
        ["Je telefoon is te oud voor het netwerk", "Your phone is too old for the network"]
      ],
      a: 0,
      why: ["Het netwerk laat per nummer één kaart toe. De nieuwe werkt, de oude niet meer.", "The network allows one card per number. The new one works, the old one no longer does."]
    },
    {
      q: ["Welke twee manieren van inloggen blijven veilig als een dief je nummer heeft?", "Which two ways of logging in stay safe if a thief has your number?"],
      opts: [
        ["Een code uit een app op je toestel", "A code from an app on your phone"],
        ["Een toegangssleutel", "A passkey"],
        ["Een code per sms", "A code by text message"],
        ["Een code die een computer aan de telefoon voorleest", "A code read out by a computer over the phone"]
      ],
      a: [0, 1],
      why: ["Sms en telefoontjes gaan naar wie het nummer heeft. Een app en een toegangssleutel zitten in jouw eigen toestel.", "Text messages and calls go to whoever has the number. An app and a passkey are in your own phone."],
      kind: "multiple"
    },
    {
      q: ["Je hebt opeens geen bereik en kreeg net een bericht over een nieuwe simkaart. Wat doe je eerst?", "You suddenly have no signal and just got a message about a new SIM card. What do you do first?"],
      opts: [
        ["Met een ander toestel je provider bellen", "Call your provider from another phone"],
        ["Je telefoon een nacht uitzetten", "Switch your phone off for a night"],
        ["Wachten tot de storing voorbij is", "Wait until the outage is over"],
        ["Een nieuwe telefoon bestellen", "Order a new phone"]
      ],
      a: 0,
      why: ["Hoe sneller het nummer geblokkeerd is, hoe minder codes de dief krijgt.", "The sooner the number is blocked, the fewer codes the thief gets."]
    }
  ],
  kern: [
    ["Je nummer hoort bij je simkaart, en je provider kan het op een andere kaart zetten.", "Your number belongs to your SIM card, and your provider can move it to another card."],
    ["Opeens geen bereik kan een gestolen nummer betekenen: bel meteen je provider.", "Suddenly having no signal can mean a stolen number: call your provider at once."],
    ["Een code-app of toegangssleutel is veiliger dan een code per sms.", "A code app or passkey is safer than a code by text message."]
  ]
});
