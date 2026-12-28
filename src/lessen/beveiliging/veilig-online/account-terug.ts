import { les } from '../../les.ts';

export default les({
  slug: "net-account-terug",
  titel: ["Je account kwijt en weer terug", "Losing your account and getting it back"],
  doel: ["Ontdek hoe iemand je account kan overnemen, hoe je het terugkrijgt en hoe je het daarna beter beschermt.", "Discover how someone can take over your account, how you get it back and how you protect it better afterwards."],
  leer: ["Een account raak je kwijt als iemand je wachtwoord heeft, je telefoonnummer overneemt of een code van je loskrijgt. Je krijgt het terug via de herstelroute van de dienst: een tweede e-mailadres, je telefoonnummer of herstelcodes die je vooraf op papier hebt bewaard. Daarna kies je een nieuw wachtwoord, log je alle andere apparaten uit, kijk je na wat de inbreker veranderde en waarschuw je je contacten.", "You lose an account when someone has your password, takes over your phone number or gets a code out of you. You get it back through the service’s recovery route: a second email address, your phone number or recovery codes you kept on paper beforehand. Then you choose a new password, log out all other devices, check what the intruder changed and warn your contacts."],
  kaarten: [
    {
      kop: ["Hoe een account wordt overgenomen", "How an account is taken over"],
      tekst: ["Iemand komt in je account met een wachtwoord uit een lek, via een nepsite waar je inlogde, of met een code die je zelf doorstuurde. Vaak merk je het pas als vrienden rare berichten van jou krijgen, of als je ineens niet meer kunt inloggen. Krijg je een melding dat er is ingelogd op een plek waar je niet bent, neem die dan serieus en kijk meteen. Hoe sneller je erbij bent, hoe minder er gebeurd is.", "Someone gets into your account with a password from a leak, through a fake site where you logged in, or with a code you forwarded yourself. Often you only notice when friends get strange messages from you, or when you suddenly cannot log in. If you get a notice of a login in a place where you are not, take it seriously and look at once. The sooner you are there, the less has happened."],
      bouwer: ["Na een overname verandert een inbreker meestal snel het wachtwoord en het herstel-e-mailadres, zodat jij er niet meer in kunt. Dan gebruikt hij je account om je contacten op te lichten, bijvoorbeeld met een betaalverzoek, omdat zij jou vertrouwen.", "After a takeover an intruder usually quickly changes the password and the recovery email address, so you can no longer get in. Then they use your account to cheat your contacts, for example with a payment request, because they trust you."],
      maker: ["Bij WhatsApp gaat het vaak via de registratiecode: de oplichter zet jouw nummer op zijn telefoon en vraagt je de zes cijfers door te sturen die je dan per sms krijgt, met een smoes als “per ongeluk naar jou gestuurd”. Een eigen pincode die WhatsApp bij registratie vraagt, houdt dat tegen.", "With WhatsApp it often goes through the registration code: the crook puts your number on their phone and asks you to forward the six digits you then get by text, with an excuse like “sent to you by mistake”. A personal PIN that WhatsApp asks for at registration stops that."]
    },
    {
      kop: ["Je telefoonnummer als sleutel", "Your phone number as a key"],
      tekst: ["Veel diensten sturen een code per sms als je je wachtwoord kwijt bent. Wie jouw telefoonnummer in handen krijgt, krijgt dus ook die codes. Dat kan door de klantenservice van je provider wijs te maken dat hij jou is, en een nieuwe simkaart te vragen: een simkaartwissel. Heeft je telefoon opeens geen bereik terwijl anderen dat wel hebben, bel dan je provider met een andere telefoon.", "Many services send a code by text when you have lost your password. Whoever gets hold of your phone number therefore also gets those codes. That can be done by fooling your provider’s customer service into believing they are you, and asking for a new SIM card: a SIM swap. If your phone suddenly has no signal while others do, call your provider from another phone."],
      bouwer: ["Dat heet een simkaartwissel (SIM swap). De aanvaller belt met jouw naam, adres en geboortedatum, vaak uit een lek. Ineens heeft jouw telefoon geen bereik meer, en krijgt hij al je sms’jes. Providers vragen daarom steeds vaker extra controle voordat ze een nieuwe simkaart activeren.", "That is called a SIM swap. The attacker calls with your name, address and date of birth, often from a leak. Suddenly your phone has no signal, and they get all your texts. That is why providers increasingly ask for extra checks before activating a new SIM card."],
      maker: ["Sms is daarom de zwakste herstelroute: het hangt af van de klantenservice van een provider, niet van iets wat alleen jij hebt. Een app die codes maakt of een sleutel op je eigen apparaat is sterker. Sommige diensten laten je sms als herstelroute helemaal uitzetten.", "Text messages are therefore the weakest recovery route: they depend on a provider’s customer service, not on something only you have. An app that makes codes or a key on your own device is stronger. Some services let you switch off text messages as a recovery route entirely."]
    },
    {
      kop: ["Herstelcodes", "Recovery codes"],
      tekst: ["Als je een account extra beveiligt, krijg je vaak een lijstje herstelcodes. Elke code werkt één keer, ook als je telefoon weg is. Print ze of schrijf ze op, en bewaar ze thuis op een vaste plek, niet in hetzelfde account. Het is als een reservesleutel bij de buren: je denkt er nooit aan, tot je voor een dichte deur staat. Heb je zo’n lijstje nog niet, haal het dan vandaag even op bij de instellingen van je mail.", "When you add extra security to an account, you often get a list of recovery codes. Each code works once, even if your phone is gone. Print them or write them down, and keep them at home in a fixed place, not in the same account. It is like a spare key at the neighbours’: you never think about it until you stand in front of a locked door. If you do not have such a list yet, get it today from the settings of your email."],
      bouwer: ["Herstelcodes zijn de nooduitgang. Zonder codes en zonder een tweede apparaat dat nog ingelogd is, kan een dienst als Google of Apple je dagen laten wachten, of je helemaal niet meer binnenlaten. Dat is expres: anders kan een inbreker zich net zo makkelijk als jou voordoen.", "Recovery codes are the emergency exit. Without codes and without a second device that is still logged in, a service like Google or Apple can make you wait for days, or not let you in at all. That is deliberate: otherwise an intruder could pretend to be you just as easily."],
      maker: ["Apple heeft een herstelcontact: iemand die je vertrouwt kan je een code geven zonder zelf in je account te kunnen. Je kunt ook een eigen herstelcode van 28 tekens maken; dan kan zelfs Apple je zonder die code niet meer helpen. Hoe strenger het herstel, hoe beter je zelf je codes moet bewaren.", "Apple has a recovery contact: someone you trust can give you a code without being able to get into your account themselves. You can also make your own recovery code of 28 characters; then even Apple cannot help you without that code. The stricter the recovery, the better you must keep your codes yourself."]
    },
    {
      kop: ["Terug in je account", "Back into your account"],
      tekst: ["Ben je je account kwijt, gebruik dan Wachtwoord vergeten op de echte site of in de echte app, niet een link uit een bericht. Lukt dat niet, dan heeft elke grote dienst een herstelformulier. Daar vraagt hij dingen die alleen jij kunt weten. Begin altijd met je e-mail, want daarmee kun je de rest weer terughalen. Pas op voor mensen die aanbieden je account tegen betaling terug te halen: dat is bijna altijd een tweede oplichting.", "If you have lost your account, use Forgot password on the real site or in the real app, not a link from a message. If that does not work, every big service has a recovery form. There it asks things only you can know. Always start with your email, because with that you can get the rest back. Beware of people offering to recover your account for money: that is almost always a second scam."],
      bouwer: ["Het herstelformulier vraagt bijvoorbeeld een oud wachtwoord, wanneer je het account maakte, of met wie je vaak mailt. Vul het in vanaf een apparaat en een plek waar je vaak inlogt: dat herkent de dienst, en dan is de kans groter dat hij je gelooft.", "The recovery form asks, for example, for an old password, when you created the account, or who you often email. Fill it in from a device and a place where you often log in: the service recognises that, and then it is more likely to believe you."],
      maker: ["Achter de schermen weegt de dienst signalen: een bekend apparaat, een bekend netwerk, de tijd sinds de laatste wijziging. Na een herstel wachten sommige diensten een paar dagen voordat ze grote veranderingen toestaan. Zo kan de echte eigenaar nog ingrijpen als een inbreker het herstel deed.", "Behind the scenes the service weighs signals: a known device, a known network, the time since the last change. After a recovery some services wait a few days before allowing big changes. That way the real owner can still step in if an intruder did the recovery."]
    },
    {
      kop: ["Daarna: alles dichtzetten", "Afterwards: closing everything"],
      tekst: ["Ben je er weer in, kies dan een nieuw wachtwoord en log alle andere apparaten uit. Kijk of het herstel-e-mailadres en het telefoonnummer nog van jou zijn. Zet extra beveiliging aan en waarschuw je contacten dat er misschien nepberichten van jou kwamen. Gebruikte je hetzelfde wachtwoord ook ergens anders, verander het dan daar ook. Neem er rustig een halfuur voor.", "Once you are back in, choose a new password and log out all other devices. Check whether the recovery email address and phone number are still yours. Switch on extra security and warn your contacts that fake messages may have come from you. If you used the same password elsewhere, change it there too. Calmly take half an hour for it."],
      bouwer: ["Kijk ook naar regels in je mail die berichten stilletjes doorsturen, en naar apps die toegang hebben tot je account. Een inbreker laat die soms achter om later terug te komen. Is er geld verdwenen of zijn mensen opgelicht, doe dan ook aangifte bij de politie.", "Also look at rules in your mail that quietly forward messages, and at apps that have access to your account. An intruder sometimes leaves those behind to come back later. If money has gone or people were cheated, also report it to the police."],
      maker: ["Uitloggen op alle apparaten maakt open sessies ongeldig, ook die van de inbreker. Doorstuurregels en gekoppelde apps zijn bekende achterdeuren, omdat ze blijven werken als het wachtwoord verandert. Gebruikte je het oude wachtwoord nog ergens anders, verander het daar ook.", "Logging out on all devices makes open sessions invalid, including the intruder’s. Forwarding rules and linked apps are well-known back doors, because they keep working when the password changes. If you used the old password anywhere else, change it there too."]
    },
    {
      kop: ["Wie is er nog ingelogd?", "Who is still logged in?"],
      tekst: ["Bijna elke grote dienst heeft een lijstje met alle apparaten waarop je bent ingelogd, met het soort apparaat, de plaats en de laatste keer. Kijk daar af en toe in. Zie je een telefoon die je niet kent, of een stad waar je nooit was, log dat apparaat dan uit en kies een nieuw wachtwoord. Zet ook meldingen aan: dan krijg je bericht als iemand op een nieuw apparaat inlogt.", "Almost every big service has a list of all devices where you are logged in, with the kind of device, the place and the last time. Look at it now and then. If you see a phone you do not know, or a city you never visited, log that device out and choose a new password. Also turn on alerts: then you get a message when someone logs in on a new device."],
      bouwer: ["Na het inloggen krijgt je apparaat een sessie: een soort polsbandje, zodat je niet steeds opnieuw hoeft in te loggen. Wie dat bandje steelt, heeft je wachtwoord niet eens nodig. Daarom is Alle apparaten uitloggen zo belangrijk: dan worden alle bandjes ongeldig. De plaats in het lijstje is een schatting op basis van het internetadres en kan er tientallen kilometers naast zitten.", "After logging in, your device gets a session: a kind of wristband, so you do not have to log in again and again. Whoever steals that wristband does not even need your password. That is why Log out all devices matters so much: it makes all wristbands invalid. The place in the list is an estimate based on the internet address and can be tens of kilometres off."],
      maker: ["Een sessie is meestal een willekeurig token in een cookie of in de opslag van een app, soms met een verversingstoken dat weken geldig blijft. Infostealer-malware kopieert zulke tokens uit de browser, waardoor een aanvaller tweestapsverificatie omzeilt. Uitloggen op alle apparaten trekt de tokens aan serverkant in. De locatie komt uit een geo-IP-databank en is bij mobiel internet vaak de plaats van de provider.", "A session is usually a random token in a cookie or in an app’s storage, sometimes with a refresh token that stays valid for weeks. Infostealer malware copies such tokens from the browser, so an attacker gets around two-step verification. Logging out on all devices revokes the tokens on the server side. The location comes from a geo-IP database and on mobile internet is often the provider’s location."]
    },
    {
      kop: ["Waarschuw de mensen om je heen", "Warn the people around you"],
      tekst: ["Wie je account overneemt, gebruikt vaak jouw naam om je vrienden en familie op te lichten. Ze sturen vanuit jouw account: ik zit krap, kun je even 400 euro overmaken? Je contacten vertrouwen jou, dus het werkt. Merk je dat je account is overgenomen, laat het dan meteen via een andere weg weten aan de mensen in je lijst. Meld het ook bij de dienst zelf, en bij geldverlies bij de politie.", "Whoever takes over your account often uses your name to cheat your friends and family. They send from your account: I am short of money, could you transfer 400 euros? Your contacts trust you, so it works. If you notice your account has been taken over, let the people in your list know straight away by another route. Also report it to the service itself, and to the police if money was lost."],
      bouwer: ["Een overgenomen account is voor oplichters goud waard, omdat het vertrouwen al gebouwd is. Ze lezen eerst je oude berichten om je toon na te doen, en kiezen dan de mensen die het meest met je praten. Zet daarom een kort bericht op een ander kanaal, bijvoorbeeld via sms of een ander account: Mijn account is gehackt, maak niets over. Bewaar schermafbeeldingen als bewijs voor de melding.", "A taken-over account is worth gold to fraudsters, because the trust is already built. They first read your old messages to copy your tone, and then pick the people who talk to you most. So put a short message on another channel, for example by text or another account: My account was hacked, do not transfer anything. Keep screenshots as evidence for the report."],
      maker: ["Accountovername wordt vaak gevolgd door vriend-in-noodfraude en verdere verspreiding van phishinglinks naar contacten, die zo een hogere klikkans hebben. Herstelprocedures vragen bewijs zoals eerdere wachtwoorden, aanmaakdatum en gekoppelde apparaten. Voor de melding helpen tijdstippen, het afwijkende e-mailadres of telefoonnummer dat de aanvaller koppelde, en schermafbeeldingen van de berichten.", "Account takeover is often followed by friend-in-need fraud and further spreading of phishing links to contacts, which then have a higher click rate. Recovery procedures ask for proof such as previous passwords, the creation date and linked devices. For the report it helps to have times, the strange email address or phone number the attacker linked, and screenshots of the messages."]
    }
  ],
  proef: {
    w: "herstel",
    kop: ["Proefje: je account terug", "Try it: your account back"],
    tekst: ["Iemand heeft je account overgenomen. Zet de stappen om het terug te krijgen in de goede volgorde.", "Someone has taken over your account. Put the steps to get it back in the right order."],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom is een code per sms de zwakste herstelroute?", "Why is a code by text message the weakest recovery route?"],
      opts: [
        ["Wie jouw nummer overneemt, krijgt ook de codes", "Whoever takes over your number also gets the codes"],
        ["Sms’jes komen vaak pas na een uur aan", "Text messages often arrive only after an hour"],
        ["Een sms kan maar vier cijfers bevatten", "A text message can only hold four digits"],
        ["Sms werkt niet als je in het buitenland bent", "Text messages do not work when you are abroad"]
      ],
      a: 0,
      why: ["Het nummer hangt af van de klantenservice van de provider.", "The number depends on the provider’s customer service."]
    },
    {
      q: ["Een vriend vraagt per bericht om de zes cijfers die je net per sms kreeg. Wat doe je?", "A friend asks by message for the six digits you just got by text. What do you do?"],
      opts: [
        ["Niet doorsturen: daarmee neemt iemand je account over", "Do not forward them: it hands over your account"],
        ["Doorsturen, want het is een vriend die het vraagt", "Forward them, because it is a friend asking"],
        ["Doorsturen als hij er zijn naam bij zet", "Forward them if they add their name"],
        ["Alleen de eerste drie cijfers doorsturen", "Forward only the first three digits"]
      ],
      a: 0,
      why: ["Met die code zet iemand jouw nummer op zijn telefoon.", "With that code someone puts your number on their phone."]
    },
    {
      q: ["Zet de stappen na een overname in de goede volgorde.", "Put the steps after a takeover in the right order."],
      opts: [
        ["Ga zelf naar de echte site of app", "Go to the real site or app yourself"],
        ["Kies een nieuw wachtwoord", "Choose a new password"],
        ["Log alle andere apparaten uit", "Log out all other devices"],
        ["Waarschuw je contacten", "Warn your contacts"]
      ],
      why: ["Eerst erin, dan de inbreker eruit, dan anderen waarschuwen.", "First get in, then get the intruder out, then warn others."],
      kind: "order"
    }
  ],
  kern: [
    ["Een account wordt overgenomen met een gelekt wachtwoord, een nepsite, een doorgestuurde code of je telefoonnummer.", "An account is taken over with a leaked password, a fake site, a forwarded code or your phone number."],
    ["Herstelcodes op papier zijn de nooduitgang als je telefoon of wachtwoord weg is.", "Recovery codes on paper are the emergency exit when your phone or password is gone."],
    ["Na het herstel: nieuw wachtwoord, alle apparaten uitloggen, herstelgegevens en doorstuurregels nakijken.", "After recovery: new password, log out all devices, check recovery details and forwarding rules."]
  ]
});
