/** Verdedigende kijklessen. Alle oefeningen gaan over verzonnen mensen, apparaten en situaties. */
import type { PcCard, PcLesson, PcQuestion, Words } from './pc-lessen';

export const CYBER_CHAPTERS = [
  { id: 15, key: '15', title: ['Herkennen en controleren', 'Spot and verify'] as Words, sub: ['Wat wil je beschermen, en wanneer moet je stoppen?', 'What are you protecting, and when should you stop?'] as Words, icon: 'lock' },
  { id: 16, key: '16', title: ['Je apparaten en accounts beschermen', 'Protect your devices and accounts'] as Words, sub: ['Kies bescherming die past bij wat je doet', 'Choose protections that fit what you do'] as Words, icon: 'lock' },
  { id: 17, key: '17', title: ['Terugkomen na een probleem', 'Recover after a problem'] as Words, sub: ['Oefen terugzetten, hulp vragen en keuzes maken', 'Practise restoring, asking for help and making choices'] as Words, icon: 'lock' },
];

export type CyberExercise =
  | { kind: 'sort'; labels: [Words, Words]; rows: { what: Words; yes: boolean }[] }
  | { kind: 'match'; options: Words[]; rows: { what: Words; right: number }[] }
  | { kind: 'order'; items: Words[]; start: number[] };

type CyberLesson = PcLesson & { chapterId: number; exercise: CyberExercise };
const c = (h: Words, p: Words, bouwer: Words, maker: Words): PcCard => ({h, p, levels: {bouwer, maker}});
const q = (question: Words, right: Words, wrong1: Words, wrong2: Words, why: Words): PcQuestion =>
  ({q: question, opts: [right, wrong1, wrong2], a: 0, why});
const task = (slug: string, h: Words, p: Words, goal: Words): PcLesson['widget'] => ({w: slug, h, p, goal});
const sort = (labels: [Words, Words], rows: [Words, boolean][]): CyberExercise =>
  ({kind: 'sort', labels, rows: rows.map(([what, yes]) => ({what, yes}))});
const match = (options: Words[], rows: [Words, number][]): CyberExercise =>
  ({kind: 'match', options, rows: rows.map(([what, right]) => ({what, right}))});

export const CYBER_LESSONS: CyberLesson[] = [
  {
    chapterId: 15, slug: 'cyber-wat-bescherm-je',
    title: ['Wat wil je beschermen?', 'What are you protecting?'],
    goal: ['Sam en Noor maken een boek voor de klas. Bedenk hoe je het privé, juist én bereikbaar houdt.', 'Sam and Noor are making a class book. Work out how to keep it private, accurate and accessible.'],
    learn: ['Beveiliging betekent dat de juiste mensen bij de juiste informatie kunnen, wanneer dat nodig is.', 'Security means the right people can access the right information when they need it.'],
    cards: [
      c(['Wie mag het zien?', 'Who may see it?'],
        ['In Noors klassenboek staan foto’s. Haar groep mag die zien. Een onbekende niet. Die grens wil je bewaken.', 'Noor’s class book contains photos. Her group may see them. A stranger may not. That is a boundary to protect.'],
        ['Vertrouwelijkheid betekent dat informatie alleen zichtbaar is voor wie toestemming heeft. Kies dus wie een gedeelde map mag openen, voordat je foto’s toevoegt.', 'Confidentiality means that information is visible only to people with permission. Decide who may open a shared folder before adding photos.'],
        ['Begin met een lijst van gegevens en lezers. Een namenlijst vraagt een andere toegangsregel dan een openbare poster. Controleer ook bestaande uitnodigingen en gedeelde links.', 'List the data and its readers first. A name list needs a different access rule than a public poster. Review existing invitations and shared links too.']),
      c(['Klopt het nog?', 'Is it still correct?'],
        ['Iemand verandert de wedstrijddag in het boek. Het staat nog steeds online, maar niemand kan meer op de datum vertrouwen.', 'Someone changes the tournament date in the book. It is still online, but nobody can rely on the date anymore.'],
        ['Integriteit betekent dat informatie klopt en alleen met toestemming verandert. Laat één eigenaar de datum aanpassen; anderen kunnen alleen lezen.', 'Integrity means that information is accurate and changes only with permission. Let one owner edit the date; everyone else can read.'],
        ['Toegang om te bewerken en versiegeschiedenis vullen elkaar aan: beperk wie mag wijzigen, en zorg dat je achteraf kunt zien wat veranderde en een fout kunt terugdraaien.', 'Edit access and version history complement one another: limit who may change things, then make sure you can see what changed and undo a mistake.']),
      c(['Kun je erbij?', 'Can you access it?'],
        ['Op de presentatiedag is de laptop stuk. Met een extra kopie kan Noor het boek toch laten zien.', 'On presentation day the laptop breaks. With an extra copy Noor can still show the book.'],
        ['Beschikbaarheid betekent dat je informatie kunt gebruiken wanneer je haar nodig hebt. Een kopie die je echt kunt openen helpt als het origineel wegvalt.', 'Availability means you can use information when you need it. A copy you can actually open helps if the original is unavailable.'],
        ['Kies een maatregel die bij het risico past. Voor de presentatie is een verhaal van gisteren goed genoeg; voor een gedeeld rooster wil je mogelijk een recentere kopie. Bedenk ook wie mag herstellen.', 'Choose protections that fit the risk. Yesterday’s story might be enough for a presentation; a shared timetable may need a newer copy. Decide who may restore it too.']),
    ],
    widget: task('cyber-wat-bescherm-je', ['Proefje: kies het probleem', 'Try it: identify the problem'], ['Wijs per voorval aan wat er misging. Kijk naar het gevolg, niet alleen naar het apparaat.', 'For each event, identify what went wrong. Look at the effect, not only the device.'], ['Sorteer alle drie de voorvallen goed.', 'Match all three events correctly.']),
    exercise: match([['Privé houden','Keep it private'],['Juist houden','Keep it correct'],['Bereikbaar houden','Keep it accessible']], [
      [['Het boek is weg vlak voor de presentatie.','The book is unavailable just before the presentation.'],2],
      [['Een onbekende ziet de klassenfoto’s.','A stranger sees the class photos.'],0],
      [['De vertrektijd is zonder toestemming veranderd.','The departure time is changed without permission.'],1],
    ]),
    quiz: [
      q(['Welke afspraak beschermt de datum in het boek?','Which rule protects the date in the book?'],['Alleen de eigenaar mag de datum wijzigen.','Only the owner may change it.'],['Iedereen mag de datum wijzigen.','Anyone may change it.'],['De datum krijgt een grotere letter.','The date uses a bigger font.'],['Bewerkrechten beschermen de juistheid van de datum.','Edit permissions help protect the accuracy of the date.']),
      q(['Wat helpt als de laptop stukgaat?','What helps when the laptop breaks?'],['Een geteste kopie op een andere plek.','A tested copy in another place.'],['Een nieuwe map op dezelfde laptop.','A new folder on the same laptop.'],['Een ander pictogram bij het bestand.','A different file icon.'],['Een onafhankelijke kopie is niet afhankelijk van dezelfde laptop.','An independent copy does not depend on the same laptop.']),
    ],
  },
  {
    chapterId: 15, slug: 'cyber-bericht-verifieren',
    title: ['Even stoppen bij een bericht', 'Pause before acting on a message'],
    goal: ['Bekijk wat Noor doet als een onverwacht bericht om een snelle beslissing vraagt.', 'See what Noor does when an unexpected message demands a quick decision.'],
    learn: ['Controleer een onverwacht verzoek via een contactmethode die je al kende.', 'Verify an unexpected request using a contact method you already knew.'],
    cards: [
      c(['Druk is geen bewijs', 'Pressure is not proof'],
        ['Noor krijgt onverwacht een melding over haar schoolaccount. Er zou haast bij zijn. Ze hoeft niet meteen te reageren.', 'Noor gets an unexpected notice about her school account. It says time is short. She does not have to respond immediately.'],
        ['Een misleidend bericht dat je gegevens of geld probeert te ontfutselen heet phishing. Haast, onverwachte bijlagen of verzoeken om inlogcodes zijn redenen om te stoppen, geen bewijs op zichzelf.', 'A misleading message that tries to obtain your data or money is called phishing. Urgency, unexpected attachments or requests for sign-in codes are reasons to stop, not proof by themselves.'],
        ['Beoordeel het verzoek in plaats van alleen de vormgeving. Een bekende naam, foutloze tekst of eerdere berichten in dezelfde inbox bewijzen niet dat de afzender het verzoek mocht doen.', 'Judge the request, not just the design. A familiar name, fluent text or earlier messages in the same inbox do not prove that the sender had authority to make the request.']),
      c(['Neem een andere route', 'Take a different route'],
        ['Noor opent de schoolapp zoals altijd. Daar kijkt ze of er echt iets aan de hand is. Ze gebruikt de knop uit het bericht niet.', 'Noor opens the school app as usual. She checks whether anything really happened there. She does not use the button in the message.'],
        ['Een onafhankelijk kanaal is een app, bladwijzer of telefoonnummer dat je al vertrouwde. Kies dit zelf, niet het nummer of de link uit het onverwachte bericht.', 'An independent channel is an app, bookmark or number you already trust. Choose it yourself rather than taking the link or number from the unexpected message.'],
        ['Voor belangrijke handelingen, zoals betalen of gegevens wijzigen, controleer je zowel de identiteit als de bedoeling via een eerder vastgelegd kanaal. Een tweede bericht van dezelfde afzender is geen onafhankelijke controle.', 'For high-impact actions like paying or changing records, verify both identity and intent over a previously established channel. A second message from the same sender is not an independent check.']),
      c(['Vraag hulp en meld', 'Ask for help and report'],
        ['Klopt het niet of twijfel je? Vraag een ouder, leraar of andere vertrouwde volwassene om mee te kijken. Stuur het bericht niet zomaar rond.', 'Does it seem wrong or are you unsure? Ask a parent, teacher or other trusted adult to look. Do not spread the message around.'],
        ['Gebruik de meldknop in je mailapp of meld het bij de beheerder. Deel geen wachtwoord of inlogcode, ook niet met iemand die zegt voor de helpdesk te werken.', 'Use your mail app’s report button or tell the administrator. Never share a password or sign-in code, even with someone claiming to be tech support.'],
        ['Een melding geeft de beheerder ruimte het patroon te onderzoeken en anderen te waarschuwen. Als je toch hebt gehandeld, meld dan precies wat je deed, zonder geheime codes te herhalen.', 'A report gives the administrator time to investigate the pattern and warn others. If you did take action, describe exactly what you did without repeating secret codes.']),
    ],
    widget: task('cyber-bericht-verifieren', ['Proefje: kies een veilige controle','Try it: choose a safe check'],['De verzoeken zijn alleen beschreven. Er staan geen echte berichten of links in de proef.','The requests are descriptions only. The exercise contains no real messages or links.'],['Kies steeds een bron die je al kent.','Always choose a source you already know.']),
    exercise: match([['Open de bekende schoolapp','Open the familiar school app'],['Bel het nummer dat je al had','Call the number you already had'],['Open de officiële bankapp zelf','Open the official bank app yourself']], [
      [['Een bericht vraagt om actie voor je schoolaccount.','A message requests action on your school account.'],0],
      [['Iemand zegt dat je familielid een nieuw nummer heeft.','Someone says your relative has a new phone number.'],1],
      [['Een onverwachte melding zegt dat je bankrekening geblokkeerd is.','An unexpected alert says your bank account is blocked.'],2],
    ]),
    quiz: [
      q(['Waarom bel je geen nummer uit het onverwachte bericht?','Why not call the number in the unexpected message?'],['Dan controleer je mogelijk bij dezelfde onbekende afzender.','You might be checking with the same unknown sender.'],['Bellen is altijd gevaarlijk.','Calling is always dangerous.'],['Een appbericht kan geen nummer bevatten.','A message cannot contain a number.'],['Een bekend, eerder opgeslagen nummer is onafhankelijker.','A familiar, previously saved number is more independent.']),
      q(['Wat doe je bij een onverwacht verzoek om je inlogcode?','What should you do with an unexpected request for your sign-in code?'],['Niet delen; controleer en meld het.','Do not share it; verify and report.'],['Delen als het bericht beleefd is.','Share it if the message is polite.'],['Delen als de naam bekend lijkt.','Share it if the name looks familiar.'],['De code is bedoeld voor jouw eigen aanmelding.','The code is meant for your own sign-in.']),
    ],
  },
  {
    chapterId: 15, slug: 'cyber-veilige-link',
    title: ['Een slotje is geen keurmerk', 'A padlock is not a seal of approval'],
    goal: ['Leer het verschil tussen een beschermde verbinding en een betrouwbare website.', 'Learn the difference between a protected connection and a trustworthy website.'],
    learn: ['HTTPS beschermt de verbinding; jij controleert nog steeds met welke site je praat.', 'HTTPS protects the connection; you still check which site you are talking to.'],
    cards: [
      c(['Het adres telt', 'The address matters'],
        ['Op een winkel kan elk logo staan. Kijk daarom niet alleen naar het logo, maar ook naar het adres bovenaan je scherm.', 'A shop can show any logo. Do not just look at the logo: check the address at the top of your screen.'],
        ['Een webadres bestaat uit verschillende stukken. De host hoort bij de site waarop je zit. De tekst van een link of een logo op de pagina hoeft niets over die host te zeggen.', 'A web address has several parts. The host identifies the site you are on. A link’s label or a logo on the page does not have to describe that host.'],
        ['Als een onverwachte link moeilijk te beoordelen is, gebruik je een bekende route. Vergelijk met een adres dat je eerder zelf betrouwbaar hebt opgeslagen, niet met het adres dat het bericht zelf als bewijs presenteert.', 'If an unexpected link is hard to assess, use a known route. Compare with an address you previously saved from a trusted source, not one the message itself offers as proof.']),
      c(['Wat HTTPS wel doet', 'What HTTPS does'],
        ['Een gesloten envelop helpt tegen meelezers. Hij zegt niet of de ontvanger aardig of eerlijk is. Zo is het ook met het slotje in de browser.', 'A sealed envelope helps keep other people from reading it. It does not say whether the recipient is kind or honest. The browser padlock is similar.'],
        ['HTTPS zet een versleutelde verbinding op tussen je browser en de site achter het getoonde adres. Ook een onbetrouwbare site kan zo’n verbinding gebruiken.', 'HTTPS sets up an encrypted connection between your browser and the site at the displayed address. An untrustworthy site can use that connection too.'],
        ['Bij HTTPS controleert je browser een certificaat voor de host. Dat ondersteunt de identiteit van de technische bestemming en de bescherming van het verkeer. Het bepaalt niet of een aankoop, download of verzoek betrouwbaar is.', 'With HTTPS your browser verifies a certificate for the host. This helps establish the technical destination and protect traffic. It does not judge a purchase, download or request.']),
      c(['Een waarschuwing is een stopteken', 'A warning is a stop sign'],
        ['Waarschuwt de browser dat een verbinding niet veilig is? Stop en vraag hulp. Vul niets in om te kijken of het toch werkt.', 'Does your browser warn that a connection is not safe? Stop and ask for help. Do not enter anything to see if it works anyway.'],
        ['Een waarschuwing kan ook door een vergissing ontstaan. Je hoeft zelf niet te bepalen waarom: sluit de pagina en probeer de bekende app of bladwijzer.', 'A warning can also be caused by a mistake. You do not have to diagnose it yourself: close the page and use the known app or bookmark.'],
        ['Een beveiligingswaarschuwing doorbreken haalt een controle weg die je juist wilt behouden. Behandel zowel onbekende bestemming als een slechte verbinding als afzonderlijke redenen om te stoppen.', 'Bypassing a security warning removes a check you want to keep. Treat an unknown destination and an insecure connection as separate reasons to stop.']),
    ],
    widget: task('cyber-veilige-link',['Proefje: doorgaan of stoppen?','Try it: continue or stop?'],['In alle gevallen wil Noor naar haar eigen schoolomgeving. Kijk hoe ze op de pagina is gekomen.','Noor is trying to reach her school account in each example. Consider how she reached the page.'],['Maak bij elk scherm de veilige keuze.','Make the safe choice on each screen.']),
    exercise: sort([['Doorgaan','Continue'],['Stoppen','Stop']], [
      [['Bekende bladwijzer; het verwachte adres staat in beeld en er is geen waarschuwing.','Familiar bookmark; the expected address is shown and there is no warning.'],true],
      [['Onverwachte link; adres onbekend, maar wel HTTPS.','Unexpected link; unfamiliar address, but HTTPS.'],false],
      [['Bekende bladwijzer; de browser waarschuwt voor de verbinding.','Familiar bookmark; the browser warns about the connection.'],false],
    ]),
    quiz: [
      q(['Wat garandeert HTTPS niet?','What does HTTPS not guarantee?'],['Dat de site betrouwbaar is.','That the site is trustworthy.'],['Dat je browser de verbinding versleutelt.','That your browser encrypts the connection.'],['Dat je met het getoonde adres communiceert als de controle slaagt.','That you communicate with the displayed address when verification succeeds.'],['De beveiliging van een verbinding en de betrouwbaarheid van een verzoek zijn twee verschillende dingen.','A protected connection and a trustworthy request are two different things.']),
      q(['Je ziet een waarschuwing. Wat doe je?','You see a warning. What do you do?'],['Sluiten en een bekende route gebruiken.','Close it and use a known route.'],['Toch inloggen.','Sign in anyway.'],['Alle waarschuwingen voor altijd uitzetten.','Turn warnings off permanently.'],['Een waarschuwing is reden om niets vertrouwelijks in te vullen.','A warning is a reason not to enter anything confidential.']),
    ],
  },
  {
    chapterId: 16, slug: 'cyber-unieke-wachtwoorden',
    title: ['Eén sleutel per deur','One key per door'],
    goal: ['Vergelijk wat er gebeurt als één wachtwoord uitlekt en je het wel of niet hergebruikt.','Compare what happens when one password leaks, with and without reuse.'],
    learn: ['Een uniek wachtwoord per account voorkomt dat één gelekt wachtwoord overal past.','A unique password per account means one leaked password will not fit everywhere.'],
    cards: [
      c(['Dezelfde sleutel','The same key'],
        ['Met één sleutel voor drie kastjes kan iemand die één sleutel vindt alle drie openen. Met drie verschillende sleutels blijft het bij één kastje.','With one key for three lockers, someone who finds it can open all three. With three different keys they can only open one.'],
        ['Hergebruik maakt losse accounts van elkaar afhankelijk. Als één dienst je wachtwoord lekt, hoef je een ander account met een uniek wachtwoord niet meteen om die reden te vervangen.','Reuse makes separate accounts depend on each other. If one service leaks a password, a separate account with a unique password does not need a reset just for that reason.'],
        ['Niet alleen lengte telt; onafhankelijkheid telt ook. Een lang hergebruikt wachtwoord is al bekend na een lek. Kleine variaties die je kunt raden, leveren niet dezelfde scheiding als echt unieke wachtwoorden.','Length is not the only factor; independence matters too. A long reused password is already known after a leak. Predictable variations do not provide the same separation as truly unique passwords.']),
      c(['Een kluis helpt onthouden','A manager helps you remember'],
        ['Een wachtwoordbeheerder onthoudt de verschillende wachtwoorden. Gebruik samen met een vertrouwde volwassene een goed beveiligde kluis.','A password manager remembers the different passwords. Use a well-protected vault with help from a trusted adult.'],
        ['Laat een wachtwoordbeheerder lange, willekeurige wachtwoorden maken. Beveilig de kluis zelf goed, met een uniek hoofdwachtwoord en een herstelplan.','Let a password manager generate long, random passwords. Protect the vault itself with a unique main password and a recovery plan.'],
        ['Een kluis beperkt hergebruik maar wordt zelf belangrijk. Controleer hoe je toegang herstelt, bescherm apparaten waarop ze openstaat en gebruik waar mogelijk een tweede stap of een toegangssleutel (passkey).','A vault limits reuse but becomes important itself. Check how you recover access, protect devices where it is unlocked, and use an extra step or passkey where possible.']),
      c(['Wat verander je na een lek?','What changes after a leak?'],
        ['Verander het gelekte wachtwoord via de vertrouwde app. Had een ander kastje dezelfde sleutel? Geef ook dat kastje een nieuwe sleutel.','Change the leaked password through the trusted app. Did another locker use the same key? Give that locker a new key too.'],
        ['Verander alle accounts waar het gelekte wachtwoord is hergebruikt. Begin bij accounts waarmee je andere accounts herstelt, zoals e-mail, en maak elk nieuw wachtwoord uniek.','Change the password on every account where the leaked password was reused. Start with accounts used to recover other accounts, such as email, and make each new password unique.'],
        ['Naast een nieuw wachtwoord kan een account nog actieve sessies hebben. Als je een indringer vermoedt, volg het herstelproces, beëindig onbekende sessies en controleer herstelinstellingen via de officiële dienst.','An account can still have active sessions after a password change. If you suspect unwanted access, follow the recovery process, revoke unknown sessions and check recovery settings in the official service.']),
    ],
    widget: task('cyber-unieke-wachtwoorden',['Proefje: welke sleutel vervang je?','Try it: which key do you replace?'],['Sleutel Blauw van het spelaccount is gelekt. Je ziet alleen verzonnen sleutelnamen, nooit echte wachtwoorden.','The game account’s Blue key has leaked. You see only invented key names, never real passwords.'],['Wijs precies de accounts met de blauwe sleutel aan.','Identify exactly the accounts with the blue key.']),
    exercise: sort([['Vervangen','Replace'],['Niet om dit lek','Not for this leak']], [
      [['Spelaccount: Blauw.','Game account: Blue.'],true],[['E-mail: Blauw.','Email: Blue.'],true],[['Schoolaccount: Groen.','School account: Green.'],false],[['Bibliotheek: Oranje.','Library: Orange.'],false],
    ]),
    quiz: [
      q(['Waarom helpt een ander wachtwoord voor elke dienst?','Why does a different password for every service help?'],['Een lek bij één dienst raakt niet automatisch de andere.','A leak at one service does not automatically affect the others.'],['Dan kun je het veilig delen.','Then it is safe to share it.'],['Dan heb je geen schermslot meer nodig.','Then you no longer need a screen lock.'],['Het gelekte wachtwoord past niet op een ander account.','The leaked password does not fit another account.']),
      q(['Je e-mail hergebruikt het gelekte wachtwoord. Waarom is die extra belangrijk?','Your email reuses the leaked password. Why is that extra important?'],['Met e-mail kun je vaak andere accounts herstellen.','Email can often be used to recover other accounts.'],['E-mail heeft nooit herstelopties.','Email never has recovery options.'],['E-mail kan geen berichten van anderen krijgen.','Email cannot receive other people’s messages.'],['Wie toegang tot je mail heeft kan mogelijk ook herstelberichten lezen.','Someone with access to your email may be able to read recovery messages too.']),
    ],
  },
  {
    chapterId: 16, slug: 'cyber-tweede-stap',
    title: ['De tweede deur bij inloggen','The second door at sign-in'],
    goal: ['Zie waarom een tweede stap bij inloggen helpt en wanneer je een verzoek weigert.','See why an extra sign-in step helps and when to refuse a prompt.'],
    learn: ['Gebruik een tweede factor of passkey en bevestig alleen een aanmelding die jij bent gestart.','Use a second factor or passkey, and approve only a sign-in you started.'],
    cards: [
      c(['Weten of hebben','Know or have'],
        ['Een geheim woord is iets wat je weet. Een sleutel in je hand is iets wat je hebt. Twee verschillende bewijzen maken de deur beter beschermd.','A secret word is something you know. A key in your hand is something you have. Two different kinds of evidence improve protection.'],
        ['Bij meerfactorauthenticatie (MFA) gebruik je verschillende soorten bewijs, zoals een wachtwoord en een bevestiging op je telefoon. Tweemaal hetzelfde wachtwoord is geen extra factor.','Multi-factor authentication (MFA) uses different types of evidence, such as a password and a confirmation on your phone. Entering the same password twice is not an extra factor.'],
        ['Factoren zijn doorgaans iets dat je weet, bezit of bent. Hoe goed ze beschermen hangt ook af van de methode: een aanmeldcode kun je per ongeluk doorgeven; een passkey is gekoppeld aan de juiste website of dienst.','Factors usually fall into knowledge, possession and something you are. Protection also depends on the method: you might mistakenly share a code; a passkey is tied to the correct site or service.']),
      c(['Wie begon dit?','Who started this?'],
        ['Krijg je een bevestigingsvraag terwijl je niet inlogt? Druk niet op ja. Vraag hulp als de vraag terugkomt.','Get an approval request when you are not signing in? Do not tap yes. Ask for help if it keeps happening.'],
        ['Controleer of jij net inlogde, op de juiste plek, en of het getoonde verzoek daarbij past. Een verzoek dat op je telefoon verschijnt is niet automatisch van jou.','Check whether you just tried to sign in, in the right place, and whether the prompt matches that sign-in. A prompt appearing on your phone is not automatically yours.'],
        ['Weiger onverwachte aanmeldverzoeken, ook als het er meerdere zijn. Bekijk beveiligingsactiviteit via de officiële app. Meld afwijkingen bij de beheerder van een school- of werkaccount.','Refuse unexpected sign-in requests even if there are many. Review security activity via the official app. Report anomalies to the administrator of a school or work account.']),
      c(['Als je telefoon weg is','If your phone is gone'],
        ['Denk alvast aan een andere veilige manier om binnen te komen. Bewaar een herstelcode op een veilige plek en deel hem niet.','Plan another safe way to get in. Keep a recovery code in a safe place and do not share it.'],
        ['Richt een herstelmethode in voordat je ze nodig hebt. Een herstelcode is een reservebewijs, vaak maar één keer bruikbaar. Behandel hem als een wachtwoord.','Set up a recovery method before you need it. A recovery code is spare evidence, often usable only once. Treat it as a password.'],
        ['Als alle herstelmiddelen op het ene toestel staan, kan verlies van dat toestel ze tegelijk wegnemen. Kies onafhankelijke herstelmiddelen en controleer periodiek of ze nog toegankelijk zijn.','If all recovery options are on one device, losing that device can remove them all. Choose independent recovery options and periodically confirm that you can still access them.']),
    ],
    widget: task('cyber-tweede-stap',['Proefje: druk je op ja?','Try it: do you approve?'],['Vergelijk wat jij deed met wat het scherm vraagt. Dit zijn geen echte aanmeldverzoeken.','Compare what you did with what the screen requests. These are not real sign-in prompts.'],['Bevestig alleen een verzoek dat klopt met jouw handeling.','Approve only a request that matches what you did.']),
    exercise: sort([['Bevestigen','Approve'],['Weigeren','Refuse']], [
      [['Je logt zelf in via de bekende app; de bevestiging hoort bij die poging.','You sign in using the familiar app; the prompt matches that attempt.'],true],
      [['Je speelt buiten en krijgt twee aanmeldverzoeken.','You are playing outside and receive two sign-in requests.'],false],
      [['Je logt niet in; iemand die belt wil dat je op ja drukt.','You are not signing in; a caller wants you to tap yes.'],false],
    ]),
    quiz: [
      q(['Wat is een voorbeeld van twee verschillende factoren?','Which example uses two different factors?'],['Een wachtwoord en bevestiging op je eigen telefoon.','A password and confirmation on your own phone.'],['Hetzelfde wachtwoord twee keer.','The same password twice.'],['Je voornaam en achternaam.','Your first and last names.'],['Je combineert iets dat je weet met iets dat je bij je hebt.','You combine something you know with something you have.']),
      q(['Waar is een herstelcode voor?','What is a recovery code for?'],['Veilig toegang terugkrijgen als je gewone methode wegvalt.','Safely regaining access if your normal method fails.'],['Doorgeven bij een onbekend telefoontje.','Passing on during an unknown phone call.'],['Zichtbaar bij je profiel zetten.','Displaying on your profile.'],['Een herstelcode is geheim; iemand anders kan er mogelijk mee binnenkomen.','A recovery code is secret; someone else might use it to gain access.']),
    ],
  },
  {
    chapterId: 16, slug: 'cyber-updates-en-rechten',
    title: ['Repareren en grenzen zetten','Patch and set boundaries'],
    goal: ['Houd een telefoon of gedeeld apparaat bruikbaar met updates en passende apprechten.','Keep a phone or shared device usable through updates and appropriate app permissions.'],
    learn: ['Werk bij via een vertrouwde route en geef een app alleen toegang die nodig is.','Update through a trusted channel and give apps only the access they need.'],
    cards: [
      c(['Een reparatie voor een app','A repair for an app'],
        ['Soms heeft een app een fout die niet meteen opvalt. Een update kan die fout repareren. Open zelf de vertrouwde instellingen of appwinkel.','An app sometimes has a flaw you do not notice. An update can fix it. Open the trusted settings or app store yourself.'],
        ['Een beveiligingsupdate (patch) repareert zwakke plekken. Houd het systeem, apps en zo nodig de router bij. Installeer geen update uit een onverwachte advertentie.','A security update (patch) fixes weaknesses. Keep the system, apps and, where needed, the router up to date. Do not install an update from an unexpected advert.'],
        ['Automatische beveiligingsupdates verkorten de tijd dat een bekende fout openblijft. Na een systeemupdate kan opnieuw opstarten nodig zijn. Controleer of een ouder toestel nog updates van de maker krijgt.','Automatic security updates reduce the time a known flaw stays open. A system update might require a restart. Check whether an older device still gets updates from its maker.']),
      c(['Geef niet meer dan nodig','Give no more than needed'],
        ['Een zaklampapp hoeft je contacten niet te lezen. Kies nee als een vraag niet past bij wat je met de app wilt doen.','A torch app does not need to read your contacts. Choose no if the request does not fit what you want the app to do.'],
        ['Een apprecht (machtiging) bepaalt of een app bijvoorbeeld de camera, locatie of contacten kan gebruiken. Toegang alleen tijdens gebruik geeft minder ruimte dan altijd.','An app permission determines whether it can use the camera, location or contacts, for example. Access only while in use gives less scope than access all the time.'],
        ['Minimale rechten betekent: zo beperkt mogelijk in gegevens, handelingen en tijd. Controleer de instelling achteraf; ingetrokken rechten nemen eerder gedeelde gegevens niet terug.','Least privilege means limiting data, actions and duration as much as possible. Review the setting later: revoking access does not retrieve data previously shared.']),
      c(['Houd werk en beheer uit elkaar','Separate everyday use from administration'],
        ['Op een gedeelde computer kan een beheerder nieuwe apps installeren. Voor je gewone werk heb je meestal geen beheersleutel nodig.','On a shared computer, an administrator can install new apps. You usually do not need the administrator key for everyday work.'],
        ['Werk bij voorkeur met een gewoon account. Gebruik extra rechten alleen voor een bewuste taak, en vraag bij een beheerd toestel de eigenaar of beheerder om hulp.','Prefer a standard account. Use elevated permissions only for a deliberate task, and ask the owner or administrator of a managed device for help.'],
        ['Beheerrechten vergroten de gevolgen van een verkeerde keuze. Scheid dagelijks gebruik van beheer, controleer onverwachte verzoeken om extra rechten en houd wijzigingen herleidbaar.','Administrator permissions magnify the consequences of a mistake. Separate everyday use from administration, verify unexpected requests for elevated permissions and keep changes traceable.']),
    ],
    widget: task('cyber-updates-en-rechten',['Proefje: wat past bij de taak?','Try it: what fits the task?'],['Kies de passende actie voor elk verzonnen apparaat.','Choose the appropriate action for each imaginary device.'],['Kies bij alle voorbeelden de kleinste juiste toestemming of de juiste updateroute.','Choose the least access or the right update route in every case.']),
    exercise: match([['Weiger de toestemming','Deny the permission'],['Sta toe tijdens gebruik','Allow while in use'],['Open instellingen of de appwinkel zelf','Open settings or the app store yourself']], [
      [['Een fotofunctie vraagt om de camera terwijl je een foto maakt.','A photo feature requests the camera while you take a picture.'],1],
      [['Een zaklamp wil al je contacten lezen.','A torch asks to read all your contacts.'],0],
      [['Je wilt controleren of je telefoon bijgewerkt is.','You want to check whether your phone is up to date.'],2],
    ]),
    quiz: [
      q(['Waar controleer je op updates?','Where should you check for updates?'],['Via vertrouwde instellingen of de appwinkel.','Through trusted settings or the app store.'],['In een willekeurige pop-up.','In a random pop-up.'],['Bij elk bericht dat zegt dat je moet opschieten.','In any message that says to hurry.'],['De herkomst van de update is net zo belangrijk als het bijwerken zelf.','The update source matters as much as applying the update.']),
      q(['Wat is een goed voorbeeld van minimale rechten?','Which example shows least privilege?'],['De camera alleen tijdens een foto-opdracht toestaan.','Allowing the camera only while doing a photo task.'],['Alle apps alle rechten geven.','Giving every app all permissions.'],['Altijd inloggen als beheerder.','Always signing in as administrator.'],['De app krijgt genoeg om te werken, maar niet meer.','The app gets enough to work, but no more.']),
    ],
  },
  {
    chapterId: 17, slug: 'cyber-backup-en-herstel',
    title: ['Een kopie die je terug kunt zetten','A copy you can restore'],
    goal: ['Kies de juiste kopie om een gewist hoofdstuk terug te vinden.','Choose the correct copy to recover a deleted chapter.'],
    learn: ['Een back-up is pas nuttig als je de gewenste versie kunt terugzetten.','A backup is useful only if you can restore the version you need.'],
    cards: [
      c(['Een kopie op een andere plek','A copy somewhere else'],
        ['Als alle bladen van je boek in dezelfde tas zitten, raak je ze tegelijk kwijt. Bewaar een extra kopie op een andere plek.','If every page of your book is in the same bag, you lose them together. Keep an extra copy somewhere else.'],
        ['Een reservekopie (back-up) staat los van wat je nu bewerkt. Synchronisatie houdt plekken gelijk; daardoor kan een gewist bestand ook op de andere plek verdwijnen.','A backup is separate from the thing you are editing. Sync keeps locations the same, which can mean a deleted file disappears from the other location too.'],
        ['De 3-2-1-regel is een handig vertrekpunt: drie kopieën inclusief het origineel, op twee soorten opslag, waarvan één op een andere plek. Houd minstens een herstelkopie afgeschermd tegen dezelfde schade als het origineel.','The 3-2-1 rule is a useful starting point: three copies including the original, on two types of storage, with one stored elsewhere. Keep at least one recovery copy protected against the same damage as the original.']),
      c(['Kies de juiste versie','Choose the right version'],
        ['Noor heeft een kopie van gisteren en van vandaag. Sinds vanmiddag is het hoofdstuk weg. Ze probeert eerst de laatste kopie van vóór het wissen.','Noor has a copy from yesterday and another from today. The chapter disappeared this afternoon. She starts with the latest copy from before it was deleted.'],
        ['Een kopie van ná het probleem bevat het probleem soms al. Kies een herstelpunt van vóór het verlies en kijk eerst of het gezochte bestand erin zit.','A copy made after the problem can already include the problem. Choose a restore point from before the loss and check it contains the file you need.'],
        ['Bepaal hoeveel nieuw werk je mag verliezen en hoe snel je weer verder moet. Dat stuurt de frequentie van kopieën, hoe lang je versies bewaart en welke herstelroute je oefent.','Decide how much recent work you can afford to lose and how quickly you need to be working again. That guides backup frequency, retention and which recovery route to rehearse.']),
      c(['Test zonder je werk te overschrijven','Test without overwriting your work'],
        ['Zet een oefenbestand terug in een nieuwe map. Kun je het openen? Dan weet je dat de kopie echt bruikbaar is.','Restore a practice file into a new folder. Can you open it? That shows the copy is actually useful.'],
        ['Een hersteltest controleert toegang en inhoud. Zet eerst terug naar een aparte plek en vergelijk het bestand voordat je iets vervangt.','A recovery test checks access and contents. Restore to a separate location first and inspect the file before replacing anything.'],
        ['Oefen ook een verloren toestel: heb je buiten dat toestel nog toegang tot de opslag en eventuele herstelsleutel? Leg de stappen vast op een plek die niet samen met het origineel verdwijnt.','Rehearse losing the device too: can you still access the storage and any recovery key without it? Keep the instructions somewhere that cannot disappear along with the original.']),
    ],
    widget: task('cyber-backup-en-herstel',['Proefje: zet het boek veilig terug','Try it: safely restore the book'],['Het hoofdstuk verdween om 14.00 uur. Orden de stappen voor een oefenherstel zonder iets te overschrijven.','The chapter disappeared at 2 pm. Order the steps for a practice restore without overwriting anything.'],['Kies eerst de juiste kopie, zet terug en controleer.','Choose the correct copy first, then restore and check.']),
    exercise: {kind:'order', start:[2,0,1], items:[
      ['Kies de laatste kopie van vóór 14.00 uur.','Choose the latest copy from before 2 pm.'],
      ['Zet het hoofdstuk terug in een aparte oefenmap.','Restore the chapter to a separate practice folder.'],
      ['Open het hoofdstuk en controleer of het compleet is.','Open the chapter and check that it is complete.'],
    ]},
    quiz: [
      q(['Waarom is een gesynchroniseerde map niet vanzelf een back-up?','Why is a synced folder not automatically a backup?'],['Een verwijdering kan naar alle apparaten worden doorgegeven.','A deletion can be passed on to all devices.'],['Omdat kopiëren nooit werkt.','Because copying never works.'],['Omdat een gesynchroniseerde map geen bestanden kan bevatten.','Because a synced folder cannot contain files.'],['Je hebt een onafhankelijke kopie of bruikbare oudere versie nodig.','You need an independent copy or a usable older version.']),
      q(['Waar zet je een oefenkopie eerst terug?','Where should you restore a practice copy first?'],['In een aparte map.','In a separate folder.'],['Boven op alle originele bestanden.','On top of all original files.'],['In de prullenbak.','In the trash.'],['Zo kun je vergelijken zonder het origineel te overschrijven.','That lets you compare without overwriting the original.']),
    ],
  },
  {
    chapterId: 17, slug: 'cyber-als-iets-misgaat',
    title: ['Wat als iets misgaat?','What if something goes wrong?'],
    goal: ['Oefen hoe je een probleem beperkt, meldt en veilig weer verdergaat.','Practise containing a problem, reporting it and safely getting back to normal.'],
    learn: ['Stop, vraag hulp en gebruik een bekende herstelroute.','Stop, ask for help and use a known recovery route.'],
    cards: [
      c(['Maak het niet groter','Do not make it worse'],
        ['Noor denkt dat ze een code op een verkeerde pagina heeft ingevuld. Ze stopt. Nog een keer proberen maakt het niet beter.', 'Noor thinks she entered a code on the wrong page. She stops. Trying again will not make it better.'],
        ['Onderbreek de onveilige handeling. Gebruik de verdachte pagina niet meer; ga op een vertrouwd apparaat naar de echte app of site. Is het een schoolapparaat? Vraag meteen de beheerder om hulp.', 'Interrupt the unsafe action. Leave the suspicious page and use the real app or site on a trusted device. Is it a school device? Ask the administrator for help promptly.'],
        ['Beperk het incident tot wat werkelijk geraakt kan zijn. Bij een mogelijk besmet werkapparaat volg je het interne meldproces en laat je wissen of herinstalleren over aan de beheerder.', 'Contain the incident based on what may actually be affected. For a potentially compromised work device, follow the internal reporting process and leave wiping or reinstalling to the administrator.']),
      c(['Vertel wat je zag','Describe what you saw'],
        ['Vertel een vertrouwde volwassene wat je zag, wanneer dat was en wat je al hebt gedaan. Vertel nooit het wachtwoord zelf.', 'Tell a trusted adult what you saw, when it happened and what you already did. Never repeat the password itself.'],
        ['Meld tijd, getroffen account of apparaat en welke handeling plaatsvond. Een melding is niet hetzelfde als het verdachte bericht naar iedereen doorsturen.', 'Report the time, the affected account or device, and what action occurred. Reporting is not the same as forwarding the suspicious message to everyone.'],
        ['Leg opvallende gebeurtenissen vast zonder nieuwe gevoelige gegevens te verspreiden. Laat een beheerder bepalen welk bewijsmateriaal nodig is. Ben je gegevens kwijt, controleer eerst waardoor dat gebeurde.', 'Record unusual events without spreading new sensitive data. Let the administrator decide what evidence is needed. If you lost data, understand why before attempting recovery.']),
      c(['Terug naar veilig','Return to a safe state'],
        ['Noor verandert haar wachtwoord via de echte schoolapp, met hulp van school. Samen kijken ze of er nog iets vreemds aan haar account is.', 'Noor changes her password through the real school app with support from school. Together they check for anything else unusual on her account.'],
        ['Volg de officiële herstelstappen. Beëindig onbekende aanmeldingen, controleer herstelgegevens en schakel een extra stap in. Is geld in gevaar, gebruik dan zelf het bekende nummer of de officiële app van je bank.', 'Follow the official recovery steps. Revoke unknown sign-ins, check recovery details and enable an extra sign-in step. If money is at risk, use the number you already know or the official bank app.'],
        ['Herstel eindigt niet bij één nieuw wachtwoord. Controleer gekoppelde apps, actieve sessies en wijzigingen aan herstelgegevens volgens de dienst. Verifieer na het herstel dat alleen bedoelde gebruikers toegang hebben.', 'Recovery does not end after a password change. Review connected apps, active sessions and changes to recovery details using the service. Afterward verify that only intended users have access.']),
    ],
    widget: task('cyber-als-iets-misgaat',['Proefje: maak een herstelvolgorde','Try it: put recovery in order'],['Noor merkt dat ze is doorgegaan op een verdachte pagina. Wat doet ze eerst?','Noor notices that she has proceeded on a suspicious page. What should she do first?'],['Zet stoppen, melden en officieel herstellen op hun plek.','Put stopping, reporting and official recovery in order.']),
    exercise: {kind:'order', start:[1,2,0], items:[
      ['Stop met de verdachte pagina en vul niets meer in.','Stop using the suspicious page and enter nothing else.'],
      ['Meld wat er gebeurde aan een vertrouwde volwassene of beheerder.','Tell a trusted adult or administrator what happened.'],
      ['Gebruik de bekende app en volg de herstelstappen met hulp.','Use the familiar app and follow its recovery steps with help.'],
    ]},
    quiz: [
      q(['Wat hoort wel in een melding?','What belongs in a report?'],['Wanneer het gebeurde en wat je zag.','When it happened and what you saw.'],['Je echte wachtwoord.','Your real password.'],['De eenmalige bevestigingscode.','The one-time confirmation code.'],['Een beschrijving helpt; geheime gegevens delen helpt niet.','A description helps; sharing secrets does not.']),
      q(['Waar herstel je een account?','Where do you recover an account?'],['Via de bekende app of officiële site.','Through the familiar app or official site.'],['Via dezelfde verdachte pagina.','Through the same suspicious page.'],['Via een onbekend nummer uit een bericht.','Through an unknown number in a message.'],['Een betrouwbare route voorkomt dat je opnieuw informatie aan de verkeerde persoon geeft.','A trusted route avoids giving your information to the wrong person again.']),
    ],
  },
  {
    chapterId: 17, slug: 'cyber-klassenboek-eindproef',
    title: ['Eindproef: bewaak het klassenboek','Final challenge: protect the class book'],
    goal: ['Maak een verdedigingsplan voor Noor en Sam dat ook werkt als een eerste maatregel faalt.','Make a defence plan for Noor and Sam that still works if one protection fails.'],
    learn: ['Goede beveiliging combineert voorkomen, opmerken en herstellen.','Good security combines prevention, detection and recovery.'],
    cards: [
      c(['Vóór je deelt','Before you share'],
        ['Noor kiest wie het klassenboek mag lezen. Alleen Sam en Noor mogen het aanpassen. Er is een reservekopie van hun werk.','Noor chooses who can read the class book. Only Sam and Noor may edit it. There is a spare copy of their work.'],
        ['Maak afspraken over lezen en bewerken. Beveilig de beheerdersaccounts met een unieke sleutel en extra aanmeldcontrole, en wijs iemand aan die een herstelkopie kan gebruiken.','Agree who may read and edit. Protect administrator accounts with unique credentials and extra sign-in checks, and assign someone who can restore a backup.'],
        ['Maak een klein overzicht: welk bezit, welk risico, welke maatregel en wie is verantwoordelijk? Geef leestoegang en wijzigingsrechten apart en oefen herstel voordat je het nodig hebt.','Make a small table: which asset, which risk, which protection and who is responsible? Separate read and edit access and rehearse recovery before you need it.']),
      c(['Merk een afwijking op','Notice an anomaly'],
        ['De groep ziet een onverwachte wijziging. Ze vragen na bij Noor en Sam, in plaats van het probleem stilletjes te negeren.','The class notices an unexpected change. They check with Noor and Sam rather than quietly ignoring it.'],
        ['Kies één plek om afwijkingen te melden. Een onverwachte wijziging of bevestigingsvraag kan een fout zijn, maar verdient controle via een bekend kanaal.','Pick one place to report anomalies. An unexpected edit or sign-in prompt might be a mistake, but it deserves verification through a known channel.'],
        ['Denk in lagen: toegang beperkt wat er kan gebeuren; versiegeschiedenis helpt je zien wat er wel gebeurde; een duidelijke meldroute verkort de tijd voordat iemand kan ingrijpen.','Think in layers: access limits what can happen; version history shows what did happen; a clear reporting route shortens the time before someone can intervene.']),
      c(['Laat herstel niet van één persoon afhangen','Make recovery work without one person'],
        ['Als Noor afwezig is, weet de leraar waar het herstelplan ligt. Met een oefenkopie proberen ze of terugzetten lukt.','If Noor is away, the teacher knows where the recovery plan is. They try a practice restore together.'],
        ['Leg vast welke kopie je kiest en wie terug mag zetten, zonder wachtwoorden in het plan op te nemen. Corrigeer eerst wie toegang heeft als er ongewenste toegang was.','Document which copy to pick and who may restore it, without putting passwords in the plan. Fix access first if unauthorised access was involved.'],
        ['Een goed plan noemt een controle na herstel: juiste versie, juiste toegang en geen onverwachte actieve sessies. Evalueer daarna welke maatregel ontbrak of niet werkte.','A good plan includes post-recovery checks: correct version, correct access and no unexpected active sessions. Review afterwards which protection was missing or failed.']),
    ],
    make: {
      need: [['Papier en pen, of een lokaal leeg document.','Paper and pen, or a blank local document.']],
      steps: [
        ['Teken drie kolommen: Voorkomen, Opmerken, Herstellen.','Draw three columns: Prevent, Detect, Recover.'],
        ['Schrijf in elke kolom één concrete keuze voor het verzonnen klassenboek. Noteer wie de keuze uitvoert.','Write one concrete decision for the fictional class book in each column. Name who acts on it.'],
        ['Laat iemand één probleem bedenken en volg samen het plan. Als een stap niet duidelijk is, verbeter je het plan.','Have someone invent one problem and walk through the plan together. If a step is not clear, improve the plan.'],
      ],
      safe: ['Gebruik verzonnen namen en gegevens. Verander niets aan echte accounts tijdens deze oefening.','Use invented names and data. Do not change any real accounts during the exercise.'],
    },
    widget: task('cyber-klassenboek-eindproef',['Proefje: bouw drie lagen','Try it: build three layers'],['Koppel elke actie aan de functie die ze hier het best heeft.','Match each action to the function it mainly serves here.'],['Kies bij elke actie voorkomen, opmerken of herstellen.','Choose prevent, detect or recover for each action.']),
    exercise: match([['Voorkomen','Prevent'],['Opmerken','Detect'],['Herstellen','Recover']], [
      [['Verkeerde datum terugzetten uit een geteste versie.','Restore the correct date from a tested version.'],2],
      [['Alleen de eigenaar mag de officiële datum aanpassen.','Only the owner may edit the official date.'],0],
      [['Een onverwachte wijziging in de versiegeschiedenis controleren.','Check an unexpected change in the version history.'],1],
    ]),
    quiz: [
      q(['Welke combinatie is het sterkst voor het boek?','Which combination protects the book best?'],['Beperkte rechten, een meldroute en een geteste kopie.','Limited permissions, a reporting route and a tested copy.'],['Iedereen beheerrechten en één kopie.','Administrator permissions for everyone and one copy.'],['Alleen een mooi slotpictogram.','Only a nice padlock icon.'],['De drie lagen houden elkaar overeind als iets toch misgaat.','The three layers back each other up when something still goes wrong.']),
      q(['Wat controleer je na het herstel?','What do you check after recovery?'],['De juiste versie én wie erbij kan.','The correct version and who can access it.'],['Alleen of de naam van het bestand kort is.','Only whether the filename is short.'],['Niets; terugzetten is altijd genoeg.','Nothing; restoring is always enough.'],['Je wilt dat het bestand klopt en het probleem niet opnieuw kan gebeuren door verkeerde rechten.','You want the file to be right and prevent the same problem from recurring through incorrect permissions.']),
    ],
  },
];
