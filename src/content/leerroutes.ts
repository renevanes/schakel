/**
 * Routes (plan invalshoeken, keuzes Rene 15 dec 2026): een route zet lessen uit alle paden op een rij, vanuit één invalshoek.
 * Een les heeft één thuis (het pad waar hij staat); een route verwijst er alleen naar. Voortgang hoort bij de les, dus telt overal mee.
 *
 * Elke les in een route heeft een maat: kort (Kennismaken), volledig of vak. Kies je Volledig, dan zie je ook alle lessen van Kennismaken;
 * kies je Vak, dan alles. Een hoofdstuk zonder lessen in de gekozen maat valt weg.
 *
 * Teksten in het Nederlands met de Engelse vertaling erbij, zoals in pad-programma.ts. tests/leerroutes.test.ts kijkt na dat elke les bestaat,
 * dat elk hoofdstuk lessen heeft in Kennismaken of Volledig, en dat een les in een route niet naar een eerdere les verwijst zonder hem te noemen.
 */
import type { PathKey, PadKleur } from '../paths';

export type Maat = 'kort' | 'volledig' | 'vak';
export const MATEN: Maat[] = ['kort', 'volledig', 'vak'];
type Words = readonly [nl: string, en: string];

export interface RouteChapter {
  id: string;
  title: Words;
  sub: Words;
  /** De leerdoelvraag: waar dit hoofdstuk een antwoord op geeft. Over de inhoud, nooit over de route zelf. */
  vraag: Words;
  /** Wat je aan het eind begrijpt. Rustig, geen toets. */
  eind: Words;
  lessen: (readonly [slug: string, maat: Maat])[];
}

export interface LeerRoute {
  key: string;
  title: Words;
  /** De vraag waar de route mee begint, op Start. */
  vraag: Words;
  /** Het leerdoel bovenaan de routepagina. */
  doel: Words;
  icon: string;
  /** Kleur en plaatje: die van het pad waar de route het dichtst bij ligt. */
  kleur: PadKleur;
  chapters: RouteChapter[];
}

export const LEER_ROUTES: LeerRoute[] = [
  {
    key: 'ai-van-chip-tot-chatbot', icon: 'brain', kleur: 'ai',
    title: ['AI van chip tot chatbot', 'AI from chip to chatbot'],
    vraag: ['Waarop rekent een AI, en hoe leert hij?', 'What does an AI calculate on, and how does it learn?'],
    doel: ['Je begrijpt hoe AI leert én waar hij op rekent: van één schakelaar tot een hal vol grafische kaarten.', 'You understand how AI learns and what it calculates on: from one switch to a hall full of graphics cards.'],
    chapters: [
      {
        id: 'verhaal', title: ['Het verhaal', 'The story'], sub: ['Van schakelaar tot slimme machine', 'From switch to smart machine'],
        vraag: ['Hoe kan een machine van alleen aan en uit iets leren?', 'How can a machine made of only on and off learn something?'],
        eind: ['Je weet dat AI rekent met heel veel kleine schakelaars.', 'You know that AI calculates with a great many tiny switches.'],
        lessen: [['ai-verhaal-overal', 'kort'], ['verhaal-schakelaartjes', 'kort'], ['ai-verhaal-van-schakelaar-tot-neuron', 'kort'], ['ai-verhaal-van-schaakcomputer-tot-chatbot', 'volledig']],
      },
      {
        id: 'rekenen', title: ['Rekenen met schakelaars', 'Calculating with switches'], sub: ['Getallen, plus en keer met lampjes', 'Numbers, plus and times with lights'],
        vraag: ['Hoe telt en vermenigvuldigt een computer met aan en uit?', 'How does a computer add and multiply with on and off?'],
        eind: ['Je ziet hoe een rij lampjes een getal is en hoe keer uit optellen bestaat.', 'You see how a row of lights is a number and how times is made of adding.'],
        lessen: [['reken-schakelaar-en-lampje', 'volledig'], ['reken-lampjes-zijn-getallen', 'kort'], ['reken-optellen', 'volledig'], ['reken-keer', 'kort']],
      },
      {
        id: 'leren', title: ['Leren van voorbeelden', 'Learning from examples'], sub: ['Van model tot neuron', 'From model to neuron'],
        vraag: ['Hoe leert een neuron van voorbeelden?', 'How does a neuron learn from examples?'],
        eind: ['Je rekent een neuron na en ziet hoe gewichten bij elke fout een beetje verschuiven.', 'You work out a neuron and see how weights shift a little with every mistake.'],
        lessen: [['ai-wat-is-ai', 'volledig'], ['ai-wat-is-een-model', 'kort'], ['ai-oefenen-en-toetsen', 'volledig'], ['ai-dichtstbijzijnde-buur', 'volledig'], ['ai-waarom-neuronen', 'volledig'],
          ['ai-wat-is-een-gewicht', 'kort'], ['ai-een-neuron', 'kort'], ['het-neuron', 'volledig'], ['ai-reken-een-neuron-na', 'volledig'], ['ai-leren-van-voorbeelden', 'kort'], ['ai-een-leerstap-van-dichtbij', 'volledig'], ['het-neuron-met-stroomremmen', 'vak']],
      },
      {
        id: 'beelden', title: ['Netwerken, beeld en geluid', 'Networks, pictures and sound'], sub: ['Lagen van neuronen die zien en horen', 'Layers of neurons that see and hear'],
        vraag: ['Hoe herkent een netwerk een plaatje of een stem?', 'How does a network recognise a picture or a voice?'],
        eind: ['Je begrijpt dat beeld en geluid voor een AI rijen getallen zijn.', 'You understand that pictures and sound are rows of numbers to an AI.'],
        lessen: [['ai-lagen-van-neuronen', 'kort'], ['ai-een-plaatje-is-getallen', 'kort'], ['ai-plaatjes-herkennen', 'volledig'], ['ai-een-cijferherkenner', 'volledig'], ['verhaal-apparaten-van-golf-naar-getallen', 'volledig'], ['ai-hoe-je-telefoon-je-verstaat', 'volledig'],
          ['ai-een-filter-dat-schuift', 'vak']],
      },
      {
        id: 'taal', title: ['Taal', 'Language'], sub: ['Van stukjes tekst tot een antwoord', 'From pieces of text to an answer'],
        vraag: ['Hoe kiest een chatbot zijn volgende woord?', 'How does a chatbot choose its next word?'],
        eind: ['Je weet waarom een chatbot soms iets verzint en hoe je een antwoord controleert.', 'You know why a chatbot sometimes makes things up and how to check an answer.'],
        lessen: [['ai-tekst-in-stukjes', 'volledig'], ['ai-woorden-als-plekken', 'volledig'], ['ai-een-taalmodel', 'kort'], ['ai-een-antwoord-woord-voor-woord', 'kort'], ['ai-geheugen-en-verzinnen', 'volledig'], ['ai-een-antwoord-controleren', 'volledig'],
          ['ai-aandacht', 'vak'], ['ai-het-transformerblok', 'vak']],
      },
      {
        id: 'hardware', title: ['Waar AI rekent', 'Where AI calculates'], sub: ['Grafische kaarten, AI-chips en stroom', 'Graphics cards, AI chips and power'],
        vraag: ['Waarom rekent AI op grafische kaarten, en wat kost dat aan stroom?', 'Why does AI calculate on graphics cards, and what does that cost in power?'],
        eind: ['Je begrijpt waarom AI zoveel chips, stroom en koeling nodig heeft.', 'You understand why AI needs so many chips, so much power and cooling.'],
        lessen: [['pc-scherm-en-videokaart', 'volledig'], ['ai-rijen-getallen-en-videokaarten', 'volledig'], ['toekomst-chips-voor-ai', 'kort'], ['ai-waar-rekent-ai', 'kort'], ['ai-een-vraag-aan-een-chatbot', 'volledig'], ['ai-hoe-groot-is-een-model', 'volledig'], ['pc-voeding-en-warmte', 'volledig'],
          ['ai-vak-zuinig-rekenen', 'vak']],
      },
      {
        id: 'veilig', title: ['Eerlijk en veilig', 'Fair and safe'], sub: ['Wat AI goed en fout kan doen', 'What AI can do well and wrong'],
        vraag: ['Wanneer kun je een AI vertrouwen?', 'When can you trust an AI?'],
        eind: ['Je kijkt kritisch naar wat een AI zegt en doet.', 'You look critically at what an AI says and does.'],
        lessen: [['ai-eerlijk-voor-iedereen', 'volledig'], ['ai-assistenten-die-zelf-doen', 'volledig'], ['ai-slim-en-veilig', 'kort']],
      },
      {
        id: 'programmeren', title: ['AI laat programmeren', 'Letting AI program'], sub: ['Beschrijven, lezen, testen en controleren', 'Describing, reading, testing and checking'],
        vraag: ['Hoe laat je een AI programmeren, en hoe weet je dat het klopt?', 'How do you let an AI program, and how do you know it is right?'],
        eind: ['Je laat een AI code schrijven en controleert die op fouten, verzonnen stukken en onveilige regels.', 'You let an AI write code and check it for bugs, made-up pieces and unsafe lines.'],
        lessen: [['prog-ai-hoe-een-ai-code-schrijft', 'kort'], ['prog-ai-de-ai-kent-je-project-niet', 'volledig'], ['prog-ai-lezen-wat-de-ai-schreef', 'volledig'], ['prog-ai-als-de-ai-iets-verzint', 'kort'], ['prog-ai-een-ai-die-zelf-test', 'volledig'], ['prog-ai-veilig-met-code-van-ai', 'kort'], ['prog-tool-ai-gereedschap-van-nu', 'volledig'], ['prog-tool-waar-het-heen-gaat', 'volledig']],
      },
      {
        id: 'vak', title: ['De wiskunde eronder', 'The maths underneath'], sub: ['Op Technisch niveau', 'At Technical level'],
        vraag: ['Hoe reken je leren en aandacht precies uit?', 'How do you work out learning and attention exactly?'],
        eind: ['Je rekent zelf een leerstap en aandacht uit.', 'You work out a learning step and attention yourself.'],
        lessen: [['ai-vak-rekenen-met-rijen-en-tabellen', 'vak'], ['ai-vak-helling-en-leren', 'vak'], ['ai-vak-kansen-en-verlies', 'vak'], ['ai-vak-terugrekenen-door-lagen', 'vak'], ['ai-vak-aandacht-uitgerekend', 'vak'], ['ai-vak-evalueren', 'vak']],
      },
    ],
  },
  /* Voor zelf leren op het werk: Kennismaken blijft rond een uur, Volledig rond vier uur (tests/leerroutes.test.ts). Een nieuwe les komt in het hoofdstuk waar hij over gaat. */
  {
    key: 'ai-op-het-werk', icon: 'brain', kleur: 'ai',
    title: ['AI op het werk', 'AI at work'],
    vraag: ['Wat doet een AI eigenlijk, en hoe gebruik je hem veilig?', 'What does an AI actually do, and how do you use it safely?'],
    doel: ['Je begrijpt wat AI is, hoe een chatbot zijn antwoord maakt, waar het misgaat en hoe je AI veilig en verantwoord gebruikt, op je werk en thuis.', 'You understand what AI is, how a chatbot makes its answer, where it goes wrong and how to use AI safely and responsibly, at work and at home.'],
    chapters: [
      {
        id: 'wat', title: ['Wat AI is', 'What AI is'], sub: ['Een computer die leert van voorbeelden', 'A computer that learns from examples'],
        vraag: ['Wat maakt een programma tot AI?', 'What makes a program AI?'],
        eind: ['Je weet dat een AI een model is dat van voorbeelden heeft geleerd, en dat hij het bij iets nieuws mis kan hebben.', 'You know an AI is a model that learned from examples, and that it can get something new wrong.'],
        lessen: [['ai-verhaal-overal', 'kort'], ['ai-verhaal-van-schaakcomputer-tot-chatbot', 'volledig'], ['ai-wat-is-een-model', 'kort'], ['ai-oefenen-en-toetsen', 'vak']],
      },
      {
        id: 'taal', title: ['Hoe een taalmodel schrijft', 'How a language model writes'], sub: ['Van stukjes tekst tot een antwoord', 'From pieces of text to an answer'],
        vraag: ['Hoe maakt een chatbot een antwoord?', 'How does a chatbot make an answer?'],
        eind: ['Je weet dat een chatbot steeds het volgende stukje tekst kiest dat het best past, zonder te weten of het waar is.', 'You know a chatbot keeps choosing the next piece of text that fits best, without knowing whether it is true.'],
        lessen: [['ai-een-taalmodel', 'kort'], ['ai-een-antwoord-woord-voor-woord', 'volledig'], ['ai-zo-wordt-een-chatbot-gemaakt', 'volledig'], ['ai-aandacht', 'vak'], ['ai-vak-finetunen', 'vak']],
      },
      {
        id: 'misgaan', title: ['Waar het misgaat', 'Where it goes wrong'], sub: ['Verzinnen en nakijken', 'Making things up and checking'],
        vraag: ['Waarom klinkt een fout antwoord van AI vaak zo zeker?', 'Why does a wrong answer from AI often sound so sure?'],
        eind: ['Je herkent een verzonnen antwoord en weet hoe je het nagaat met een bron ernaast.', 'You recognise a made-up answer and know how to check it with a source next to it.'],
        lessen: [['ai-geheugen-en-verzinnen', 'kort'], ['ai-een-antwoord-controleren', 'volledig'], ['ai-vak-evalueren', 'vak']],
      },
      {
        id: 'veilig', title: ['Veilig en verantwoord gebruiken', 'Using it safely and responsibly'], sub: ['Wat je deelt en wat je gelooft', 'What you share and what you believe'],
        vraag: ['Waar gaat je tekst heen als je hem aan een AI geeft?', 'Where does your text go when you give it to an AI?'],
        eind: ['Je weet wat je beter niet deelt met een AI, herkent nepbeelden en vooroordelen, en beslist zelf wat je met een antwoord doet.', 'You know what you had better not share with an AI, recognise fakes and bias, and decide yourself what to do with an answer.'],
        lessen: [['ai-slim-en-veilig', 'kort'], ['ai-wat-je-in-een-chatbot-zet', 'volledig'], ['net-wat-apps-over-je-weten', 'volledig'], ['ai-ai-en-de-wereld', 'volledig'], ['ai-een-mens-beslist', 'volledig'], ['ai-een-nepstem-bij-fraude', 'volledig']],
      },
      {
        id: 'zelf', title: ['AI die zelf iets doet', 'AI that acts by itself'], sub: ['Assistenten die mailen, zoeken en klikken', 'Assistants that email, search and click'],
        vraag: ['Wat kan er misgaan als een AI zelf iets mag doen?', 'What can go wrong when an AI is allowed to do things by itself?'],
        eind: ['Je weet hoe een assistent te misleiden is en waarom hij alleen mag wat jij goedkeurt.', 'You know how an assistant can be misled and why it may only do what you approve.'],
        lessen: [['ai-assistenten-die-zelf-doen', 'kort'], ['net-ai-om-de-tuin', 'volledig']],
      },
    ],
  },
  {
    key: 'beveiliging', icon: 'lock', kleur: 'beveiliging',
    title: ['Inbreken en verdedigen', 'Breaking in and defending'],
    vraag: ['Hoe breekt iemand in, en hoe hou je hem buiten?', 'How does someone break in, and how do you keep them out?'],
    doel: ['Je begrijpt hoe aanvallen werken en hoe computers, netwerken en mensen zich beschermen. Alles vanuit wie beschermt.', 'You understand how attacks work and how computers, networks and people protect themselves. All from the side of the defender.'],
    chapters: [
      {
        id: 'verhaal', title: ['Het verhaal', 'The story'], sub: ['Wie kijkt er mee?', 'Who is listening in?'],
        vraag: ['Waar onderweg kan iemand je bericht zien of veranderen?', 'Where along the way can someone see or change your message?'],
        eind: ['Je weet langs welke plekken een bericht reist en wie daar kan meekijken.', 'You know which places a message passes and who can listen in there.'],
        lessen: [['verhaal-netwerk-reis-van-een-bericht', 'kort'], ['verhaal-netwerk-wie-kijkt-mee', 'kort'], ['net-wat-is-een-aanval', 'kort'], ['verhaal-esp32-zonder-cloud', 'volledig']],
      },
      {
        id: 'geheimen', title: ['Bits en geheimen', 'Bits and secrets'], sub: ['Versleutelen met nullen en enen', 'Encrypting with zeros and ones'],
        vraag: ['Hoe maak je een bericht onleesbaar voor iedereen behalve de ontvanger?', 'How do you make a message unreadable for everyone except the receiver?'],
        eind: ['Je versleutelt een bericht met een sleutel en ziet waarom dezelfde sleutel het weer opent.', 'You encrypt a message with a key and see why the same key opens it again.'],
        lessen: [['geheimtaal-van-lampjes', 'volledig'], ['net-versleutelen', 'kort'], ['bev-aes-de-opvolger', 'volledig'], ['net-vingerafdruk', 'kort'], ['net-sleutelpaar', 'volledig'], ['bev-rsa-een-sleutelpaar-maken', 'volledig'], ['net-slotje', 'volledig'], ['bev-de-keten-van-vertrouwen', 'volledig'], ['het-geheime-slot', 'volledig']],
      },
      {
        id: 'wie', title: ['Wie ben jij?', 'Who are you?'], sub: ['Wachtwoorden, codes en passkeys', 'Passwords, codes and passkeys'],
        vraag: ['Hoe weet een computer dat jij het echt bent?', 'How does a computer know it is really you?'],
        eind: ['Je weet wat een wachtwoord sterk maakt, waarom een tweede stap helpt en hoe een passkey zonder wachtwoord werkt.', 'You know what makes a password strong, why a second step helps and how a passkey works without a password.'],
        lessen: [['net-wachtwoorden', 'kort'], ['net-wachtwoordkluis', 'volledig'], ['net-account-terug', 'volledig'], ['net-tweestaps', 'kort'], ['bev-wie-ben-je-wat-mag-je', 'volledig'], ['net-inloggen-zonder-wachtwoord', 'volledig'], ['net-digitaal-bewijzen', 'volledig'], ['bev-een-keer-inloggen-voor-alles', 'volledig'], ['codeslot', 'volledig']],
      },
      {
        id: 'netwerk', title: ['Het netwerk', 'The network'], sub: ['Pakketjes, adressen en wifi', 'Packets, addresses and wifi'],
        vraag: ['Hoe vindt een pakketje zijn weg, en waar kan het misgaan?', 'How does a packet find its way, and where can it go wrong?'],
        eind: ['Je volgt een pakketje van adres tot adres en weet wat een router doet.', 'You follow a packet from address to address and know what a router does.'],
        lessen: [['net-bits-over-een-draad', 'volledig'], ['net-pakketjes', 'kort'], ['net-adressen', 'kort'], ['net-firewall', 'volledig'], ['verhaal-esp32-wifi', 'volledig'], ['net-wifi-veilig', 'kort'], ['bev-wifi-van-wep-tot-wpa3', 'volledig'], ['bev-een-tunnel-door-internet', 'volledig'], ['net-een-netwerk-voor-gasten', 'volledig'], ['net-een-tik-op-verstuur', 'volledig']],
      },
      {
        id: 'software', title: ['Waar software zwak is', 'Where software is weak'], sub: ['Programma, geheugen, bouwstenen en opstarten', 'Program, memory, building blocks and starting up'],
        vraag: ['Waarom kan een programma dingen doen die de maker niet bedoelde?', 'Why can a program do things its maker did not intend?'],
        eind: ['Je begrijpt dat programma en gegevens in hetzelfde geheugen staan, en waarom gedeelde bouwstenen updates vragen.', 'You understand that program and data sit in the same memory, and why shared building blocks call for updates.'],
        lessen: [['net-updates', 'kort'], ['prog-code-van-anderen', 'volledig'], ['net-gijzelsoftware', 'kort'], ['geschiedenis-een-programma-in-het-geheugen', 'volledig'], ['net-te-veel-in-een-vakje', 'volledig'], ['ai-het-besturingssysteem', 'volledig'], ['ai-een-app-krijgt-geheugen', 'volledig'], ['pc-opstarten', 'volledig'], ['bev-opstarten-dat-je-kunt-vertrouwen', 'volledig'], ['bev-een-versleutelde-schijf', 'volledig'], ['diep-zo-onthoudt-een-eeprom', 'vak']],
      },
      {
        id: 'mensen', title: ['Mensen en AI', 'People and AI'], sub: ['Nepberichten en slimme assistenten', 'Fake messages and smart assistants'],
        vraag: ['Hoe herken je een bericht dat je wil misleiden?', 'How do you recognise a message that wants to mislead you?'],
        eind: ['Je herkent nepberichten en weet wanneer je een AI-antwoord controleert.', 'You recognise fake messages and know when to check an AI answer.'],
        lessen: [['net-echt-of-nep', 'kort'], ['ai-slim-en-veilig', 'kort'], ['ai-geheugen-en-verzinnen', 'volledig'], ['ai-assistenten-die-zelf-doen', 'volledig'], ['net-ai-om-de-tuin', 'volledig']],
      },
      {
        id: 'vak', title: ['Van dichtbij', 'Up close'], sub: ['Op Technisch niveau', 'At Technical level'],
        vraag: ['Hoe reken je een geheimschrift uit, en hoe lekt een geheim zonder dat iemand het breekt?', 'How do you work out a cipher, and how does a secret leak without anyone breaking it?'],
        eind: ['Je rekent met ANDERS (XOR) en een sleutelafspraak, en weet hoe signalen, tijd en stroom een geheim kunnen verraden en hoe je een aanval in het logboek ziet.', 'You calculate with XOR and a key agreement, and know how signals, time and current can give a secret away and how you spot an attack in the log.'],
        lessen: [['vak-rekenen-met-poorten', 'vak'], ['vak-chips-die-met-elkaar-praten', 'vak'], ['net-vak-wat-een-chip-verraadt', 'vak'], ['net-vak-sleutel-afspreken', 'vak'], ['bev-een-saml-bewering-lezen', 'vak'], ['bev-een-webtoken-ontleden', 'vak'], ['net-vak-aanval-in-het-logboek', 'vak'], ['net-vak-inbreken-met-toestemming', 'vak'], ['net-vak-een-aanval-afhandelen', 'vak'], ['net-vak-verdachte-software-bekijken', 'vak']],
      },
    ],
  },
  {
    key: 'geheimschrift-en-certificaten', icon: 'lock', kleur: 'beveiliging',
    title: ['Geheimschrift en certificaten', 'Secret writing and certificates'],
    vraag: ['Hoe blijft een bericht geheim, en hoe weet je met wie je praat?', 'How does a message stay secret, and how do you know who you are talking to?'],
    doel: ['Je begrijpt hoe versleuteling werkt, van Caesar tot AES en RSA, en hoe certificaten en TLS bewijzen dat je met de echte website praat.', 'You understand how encryption works, from Caesar to AES and RSA, and how certificates and TLS prove you are talking to the real website.'],
    chapters: [
      {
        id: 'verhaal', title: ['Het verhaal', 'The story'], sub: ['Wat wil je beschermen?', 'What do you want to protect?'],
        vraag: ['Wat wil je eigenlijk beschermen als je een bericht beveiligt?', 'What do you actually want to protect when you secure a message?'],
        eind: ['Je kent de drie vragen bij elk bericht en weet waarom het geheim in de sleutel zit.', 'You know the three questions about every message and why the secret is in the key.'],
        lessen: [['verhaal-beveiliging-drie-vragen', 'kort'], ['verhaal-beveiliging-het-geheim-zit-in-de-sleutel', 'kort'], ['net-versleutelen', 'kort']],
      },
      {
        id: 'geheimschrift', title: ['Geheimschrift', 'Secret writing'], sub: ['Van Caesar tot AES', 'From Caesar to AES'],
        vraag: ['Hoe maak je een bericht onleesbaar voor iedereen zonder de sleutel?', 'How do you make a message unreadable for everyone without the key?'],
        eind: ['Je legt uit hoe AES een blok versleutelt en waarom je blokken niet los mag versleutelen.', 'You explain how AES encrypts a block and why you must not encrypt blocks separately.'],
        lessen: [['bev-geheimschrift-door-de-eeuwen', 'kort'], ['bev-de-enigma', 'volledig'], ['bev-het-onkraakbare-kladblok', 'volledig'], ['bev-echt-toeval-maken', 'volledig'], ['bev-des-de-eerste-standaard', 'kort'], ['bev-husselen-en-vervangen', 'volledig'], ['bev-aes-de-opvolger', 'kort'], ['bev-blokken-aan-elkaar', 'volledig']],
      },
      {
        id: 'sleutels', title: ['Vingerafdrukken en sleutelparen', 'Fingerprints and key pairs'], sub: ['Hashes, RSA en krommen', 'Hashes, RSA and curves'],
        vraag: ['Hoe stuur je iets geheim naar iemand met wie je nooit een sleutel hebt afgesproken?', 'How do you send something secret to someone you never agreed a key with?'],
        eind: ['Je maakt zelf een klein RSA-sleutelpaar en weet welke sleutels een quantumcomputer zou breken.', 'You make a small RSA key pair yourself and know which keys a quantum computer would break.'],
        lessen: [['net-vingerafdruk', 'kort'], ['bev-een-goede-vingerafdruk', 'volledig'], ['bev-wachtwoorden-bewaren', 'volledig'], ['bev-een-stempel-met-een-sleutel', 'volledig'], ['net-sleutelpaar', 'kort'], ['bev-rekenen-op-een-klok', 'volledig'], ['bev-rsa-een-sleutelpaar-maken', 'kort'], ['bev-rekenen-op-een-kromme', 'volledig'], ['bev-samen-sterk', 'volledig'], ['bev-quantumcomputers-en-sleutels', 'kort']],
      },
      {
        id: 'certificaten', title: ['Certificaten en het slotje', 'Certificates and the padlock'], sub: ['Van de man in het midden tot TLS 1.3', 'From the man in the middle to TLS 1.3'],
        vraag: ['Hoe weet je browser dat hij echt met je bank praat?', 'How does your browser know it is really talking to your bank?'],
        eind: ['Je leest een certificaat, volgt de keten tot de wortel zoals je browser doet en speelt de handdruk van TLS 1.3 na.', 'You read a certificate, follow the chain to the root as your browser does and act out the TLS 1.3 handshake.'],
        lessen: [['net-slotje', 'kort'], ['bev-de-man-in-het-midden', 'kort'], ['bev-een-certificaat-van-binnen', 'volledig'], ['bev-de-keten-van-vertrouwen', 'kort'], ['bev-een-certificaat-krijgen', 'volledig'], ['bev-als-een-certificaat-misgaat', 'volledig'], ['bev-iedereen-kijkt-mee', 'volledig'], ['bev-van-ssl-naar-tls', 'kort'], ['bev-de-handdruk-stap-voor-stap', 'volledig'], ['bev-elke-keer-een-nieuwe-sleutel', 'volledig'], ['bev-certificaten-buiten-de-browser', 'volledig'], ['bev-je-eigen-certificaat-thuis', 'volledig']],
      },
      {
        id: 'vak', title: ['Van dichtbij', 'Up close'], sub: ['Op Technisch niveau', 'At Technical level'],
        vraag: ['Hoe reken je zelf met ANDERS (XOR) en een sleutelafspraak, en hoe lekt een sleutel zonder dat iemand hem kraakt?', 'How do you calculate yourself with XOR and a key agreement, and how does a key leak without anyone cracking it?'],
        eind: ['Je rekent een sleutelafspraak na en weet hoe stroom en tijd een geheim kunnen verraden.', 'You work out a key agreement and know how current and time can give a secret away.'],
        lessen: [['vak-rekenen-met-poorten', 'vak'], ['net-vak-sleutel-afspreken', 'vak'], ['net-vak-wat-een-chip-verraadt', 'vak']],
      },
    ],
  },
  {
    key: 'inloggen-op-het-werk', icon: 'user', kleur: 'beveiliging',
    title: ['Inloggen op het werk', 'Logging in at work'],
    vraag: ['Hoe weet een programma op je werk wie je bent en wat je mag?', 'How does a program at work know who you are and what you may do?'],
    doel: ['Je begrijpt wat er gebeurt als je op je werk inlogt: van wachtwoord en tweede stap via rollen, het adresboek en Kerberos tot één keer inloggen met SAML, OAuth en OpenID Connect.', 'You understand what happens when you log in at work: from password and second step via roles, the address book and Kerberos to single sign-on with SAML, OAuth and OpenID Connect.'],
    chapters: [
      {
        id: 'bewijzen', title: ['Bewijzen wie je bent', 'Proving who you are'], sub: ['Wachtwoorden, codes en passkeys', 'Passwords, codes and passkeys'],
        vraag: ['Hoe weet een computer dat jij het echt bent?', 'How does a computer know it is really you?'],
        eind: ['Je weet wat een wachtwoord sterk maakt, hoe een code van zes cijfers ontstaat en waarom een passkey niet op een nepsite werkt.', 'You know what makes a password strong, how a six-digit code is made and why a passkey does not work on a fake site.'],
        lessen: [['net-wachtwoorden', 'kort'], ['net-tweestaps', 'kort'], ['bev-wie-ben-je-wat-mag-je', 'kort'], ['net-echt-of-nep', 'kort'], ['bev-codes-die-steeds-veranderen', 'volledig'], ['net-inloggen-zonder-wachtwoord', 'kort'], ['net-slotje', 'volledig']],
      },
      {
        id: 'toegang', title: ['Wat je mag', 'What you may do'], sub: ['Sessies, rollen, het adresboek en Kerberos', 'Sessions, roles, the address book and Kerberos'],
        vraag: ['Hoe onthoudt een organisatie wie je bent en wat je mag?', 'How does an organisation remember who you are and what you may do?'],
        eind: ['Je weet hoe een sessie werkt, waarom rechten bij rollen en groepen horen en hoe Kerberos met kaartjes werkt.', 'You know how a session works, why rights belong to roles and groups and how Kerberos works with tickets.'],
        lessen: [['bev-ingelogd-blijven', 'kort'], ['bev-rollen-en-rechten', 'kort'], ['bev-het-adresboek-van-een-organisatie', 'volledig'], ['bev-kerberos', 'volledig']],
      },
      {
        id: 'sso', title: ['Eén keer inloggen', 'Single sign-on'], sub: ['SAML, OAuth en OpenID Connect', 'SAML, OAuth and OpenID Connect'],
        vraag: ['Hoe kom je met één inlog bij al je programma’s, zonder dat ze je wachtwoord kennen?', 'How do you get into all your programs with one login, without them knowing your password?'],
        eind: ['Je volgt een inlog met SAML en met OpenID Connect, en weet wanneer OAuth past.', 'You follow a login with SAML and with OpenID Connect, and know when OAuth fits.'],
        lessen: [['bev-een-keer-inloggen-voor-alles', 'kort'], ['bev-saml-stap-voor-stap', 'volledig'], ['bev-oauth-toestemming-zonder-wachtwoord', 'kort'], ['bev-inloggen-met-google-of-apple', 'kort'], ['bev-komen-wisselen-en-gaan', 'kort']],
      },
      {
        id: 'vak', title: ['Van dichtbij', 'Up close'], sub: ['Op Technisch niveau', 'At Technical level'],
        vraag: ['Hoe controleer je een bewering of webtoken, en hoe zie je een aanval in het logboek?', 'How do you check an assertion or web token, and how do you spot an attack in the log?'],
        eind: ['Je leest een SAML-bewering en een webtoken regel voor regel en kent de bekende aanvallen erop.', 'You read a SAML assertion and a web token line by line and know the well-known attacks on them.'],
        lessen: [['bev-een-saml-bewering-lezen', 'vak'], ['bev-een-webtoken-ontleden', 'vak'], ['net-vak-aanval-in-het-logboek', 'vak']],
      },
    ],
  },
  {
    key: 'digitaal-veilig', icon: 'shield', kleur: 'netwerk',
    title: ['Digitaal veilig werken', 'Working safely online'],
    vraag: ['Hoe herken je oplichting, en hoe hou je je accounts en bestanden veilig?', 'How do you spot a scam, and how do you keep your accounts and files safe?'],
    doel: ['Je herkent een nepbericht, logt veilig in, weet wat het slotje zegt, bent voorbereid op gijzelsoftware en weet waar je bestanden in de cloud staan.', 'You recognise a fake message, log in safely, know what the padlock says, are prepared for ransomware and know where your files in the cloud are.'],
    chapters: [
      {
        id: 'verhaal', title: ['Het verhaal', 'The story'], sub: ['Wie wil er binnen, en waarom?', 'Who wants to get in, and why?'],
        vraag: ['Wie valt computers aan, en waarom begint het bijna altijd bij een mens?', 'Who attacks computers, and why does it almost always start with a person?'],
        eind: ['Je weet waar een bericht onderweg kwetsbaar is en wat een aanvaller wil.', 'You know where a message is vulnerable on its way and what an attacker wants.'],
        lessen: [['verhaal-netwerk-reis-van-een-bericht', 'kort'], ['verhaal-netwerk-wie-kijkt-mee', 'kort'], ['net-wat-is-een-aanval', 'kort']],
      },
      {
        id: 'nep', title: ['Nepberichten', 'Fake messages'], sub: ['Oplichting herkennen voordat je klikt', 'Spotting a scam before you click'],
        vraag: ['Hoe herken je een bericht dat je wil laten klikken, betalen of inloggen?', 'How do you recognise a message that wants you to click, pay or log in?'],
        eind: ['Je herkent de trucs van een nepbericht en checkt een afzender, bron of foto voordat je iets doet.', 'You recognise the tricks of a fake message and check a sender, source or photo before you act.'],
        lessen: [['net-echt-of-nep', 'kort'], ['net-een-bron-nakijken', 'volledig'], ['net-een-foto-nakijken', 'volledig']],
      },
      {
        id: 'inloggen', title: ['Veilig inloggen', 'Logging in safely'], sub: ['Wachtwoorden, tweestaps en passkeys', 'Passwords, two-step and passkeys'],
        vraag: ['Wat maakt een wachtwoord sterk, en hoe werkt inloggen met een tweede stap of passkey?', 'What makes a password strong, and how does signing in with a second step or passkey work?'],
        eind: ['Je kiest een sterk wachtwoord en weet waarom een tweede stap en een passkey phishing stoppen.', 'You choose a strong password and know why a second step and a passkey stop phishing.'],
        lessen: [['net-wachtwoorden', 'kort'], ['net-wachtwoordkluis', 'kort'], ['net-account-terug', 'volledig'], ['net-tweestaps', 'kort'], ['net-inloggen-zonder-wachtwoord', 'volledig']],
      },
      {
        id: 'slotje', title: ['Het slotje en digitaal bewijs', 'The padlock and digital proof'], sub: ['Versleuteld onderweg en digitaal getekend', 'Encrypted on the way and digitally signed'],
        vraag: ['Wat betekent het slotje in je browser, en hoe werkt een digitale handtekening?', 'What does the padlock in your browser mean, and how does a digital signature work?'],
        eind: ['Je weet wat het slotje beschermt en hoe een digitale handtekening knoeien zichtbaar maakt.', 'You know what the padlock protects and how a digital signature makes tampering visible.'],
        lessen: [['net-hoe-een-website-werkt', 'volledig'], ['net-versleutelen', 'volledig'], ['net-vingerafdruk', 'volledig'], ['net-sleutelpaar', 'volledig'], ['net-slotje', 'kort'], ['net-digitaal-bewijzen', 'volledig'], ['net-van-begin-tot-eind-versleuteld', 'volledig']],
      },
      {
        id: 'bestanden', title: ['Gijzelsoftware en reservekopieën', 'Ransomware and backups'], sub: ['Lekken dichten en een kopie bewaren', 'Closing holes and keeping a copy'],
        vraag: ['Hoe zet gijzelsoftware je bestanden op slot, en welke kopie redt je dan?', 'How does ransomware lock your files, and which copy saves you then?'],
        eind: ['Je weet waarom snel bijwerken telt en welke reservekopie je terugkrijgt als alles op slot zit.', 'You know why updating quickly matters and which backup you get back when everything is locked.'],
        lessen: [['net-updates', 'kort'], ['net-gijzelsoftware', 'kort'], ['net-dubbel-bewaren', 'volledig']],
      },
      {
        id: 'cloud', title: ['De cloud', 'The cloud'], sub: ['Andermans computer', 'Someone else’s computer'],
        vraag: ['Waar staan je bestanden als ze in de cloud staan, en wie kan erbij?', 'Where are your files when they are in the cloud, and who can get at them?'],
        eind: ['Je weet dat de cloud andermans computer is en welke gegevens apps over je verzamelen.', 'You know the cloud is someone else’s computer and which data apps collect about you.'],
        lessen: [['net-de-cloud', 'kort'], ['net-wat-er-in-een-datacenter-staat', 'volledig'], ['net-wat-apps-over-je-weten', 'volledig'], ['net-wat-een-cookie-onthoudt', 'kort'], ['net-een-chatbericht-via-de-server', 'volledig']],
      },
      {
        id: 'netwerk', title: ['Wifi en router', 'Wifi and router'], sub: ['Het netwerk dicht houden', 'Keeping the network closed'],
        vraag: ['Hoe hou je onbekenden buiten je wifi en je netwerk?', 'How do you keep strangers out of your wifi and your network?'],
        eind: ['Je weet hoe een router onbekende bezoekers tegenhoudt en wat je wifi dicht houdt.', 'You know how a router stops unknown visitors and what keeps your wifi closed.'],
        lessen: [['net-adressen', 'volledig'], ['net-wat-je-router-doet', 'kort'], ['net-firewall', 'volledig'], ['net-wifi-veilig', 'volledig'], ['net-een-netwerk-voor-gasten', 'kort']],
      },
      {
        id: 'vak', title: ['Hoe beheerders kijken', 'How administrators look'], sub: ['Op Technisch niveau', 'At Technical level'],
        vraag: ['Hoe zie je een aanval aankomen, en hoe spreken twee computers een geheime sleutel af?', 'How do you see an attack coming, and how do two computers agree a secret key?'],
        eind: ['Je herkent een aanval in het logboek en rekent een sleutelafspraak na.', 'You spot an attack in the log and work out a key agreement.'],
        lessen: [['net-vak-aanval-in-het-logboek', 'vak'], ['net-vak-een-aanval-afhandelen', 'vak'], ['net-vak-verdachte-software-bekijken', 'vak'], ['net-vak-sleutel-afspreken', 'vak']],
      },
    ],
  },
  {
    key: 'computerwetenschap', icon: 'computer', kleur: 'computer',
    title: ['Computerwetenschap', 'Computer science'],
    vraag: ['Wat kan een computer uitrekenen, en wat niet?', 'What can a computer work out, and what not?'],
    doel: ['Je begrijpt de ideeën onder elke computer: informatie in bits, logica, een machine die stappen volgt en de grens van wat uit te rekenen is.', 'You understand the ideas under every computer: information in bits, logic, a machine that follows steps and the limit of what can be worked out.'],
    chapters: [
      {
        id: 'verhaal', title: ['Het verhaal', 'The story'], sub: ['Van waar en niet waar tot programma', 'From true and false to program'],
        vraag: ['Hoe werd rekenen met waar en niet waar een computer?', 'How did calculating with true and false become a computer?'],
        eind: ['Je weet welke ideeën samen de computer maakten.', 'You know which ideas together made the computer.'],
        lessen: [['verhaal-wat-doet-een-computer', 'kort'], ['geschiedenis-waar-en-niet-waar', 'kort'], ['geschiedenis-een-programma-in-het-geheugen', 'kort'], ['geschiedenis-klikkende-relais', 'volledig']],
      },
      {
        id: 'informatie', title: ['Informatie in bits', 'Information in bits'], sub: ['Alles wordt getallen', 'Everything becomes numbers'],
        vraag: ['Hoe worden letters, getallen en geluid nullen en enen?', 'How do letters, numbers and sound become zeros and ones?'],
        eind: ['Je ziet dat alles op een computer getallen zijn, en hoe je die inpakt en tegen fouten beschermt.', 'You see that everything on a computer is numbers, and how to pack them and protect them against errors.'],
        lessen: [['reken-lampjes-zijn-getallen', 'kort'], ['ai-van-woorden-naar-getallen', 'kort'], ['verhaal-apparaten-van-golf-naar-getallen', 'volledig'], ['ai-een-plaatje-is-getallen', 'volledig'], ['ai-wat-een-bestand-is', 'volledig'], ['idee-inpakken-zonder-verlies', 'volledig'], ['idee-fouten-zelf-herstellen', 'volledig']],
      },
      {
        id: 'logica', title: ['Logica', 'Logic'], sub: ['Poortwachters die rekenen', 'Gatekeepers that calculate'],
        vraag: ['Hoe kan een schakeling beslissen en optellen?', 'How can a circuit decide and add?'],
        eind: ['Je ziet hoe EN (AND), OF (OR) en NIET (NOT) samen kunnen optellen.', 'You see how AND, OR and NOT together can add.'],
        lessen: [['reken-schakelaar-en-lampje', 'kort'], ['reken-optellen', 'kort'], ['reken-aftrekken', 'volledig'], ['diep-een-poort-van-relais', 'volledig'], ['vak-rekenen-met-poorten', 'vak'], ['vak-poorten-van-binnen', 'vak']],
      },
      {
        id: 'machine', title: ['De machine', 'The machine'], sub: ['Onthouden en stap voor stap werken', 'Remembering and working step by step'],
        vraag: ['Hoe volgt een machine een programma, stap voor stap?', 'How does a machine follow a program, step by step?'],
        eind: ['Je begrijpt hoe een processor opdrachten haalt en uitvoert.', 'You understand how a processor fetches and carries out instructions.'],
        lessen: [['pc-processor', 'kort'], ['geschiedenis-hoe-computers-onthouden', 'volledig'], ['pc-microcode', 'volledig'], ['ai-het-besturingssysteem', 'volledig'], ['vak-toestandsmachines', 'vak'], ['vak-van-woorden-naar-opdrachtgetallen', 'vak']],
      },
      {
        id: 'algoritmes', title: ['Algoritmes', 'Algorithms'], sub: ['Stappenplannen die een antwoord vinden', 'Step-by-step plans that find an answer'],
        vraag: ['Hoe vindt een stappenplan een antwoord?', 'How does a step-by-step plan find an answer?'],
        eind: ['Je volgt een stappenplan dat deelt, vergelijkt of kiest.', 'You follow a step-by-step plan that divides, compares or chooses.'],
        lessen: [['idee-wat-een-algoritme-is', 'kort'], ['idee-sorteren', 'volledig'], ['idee-raad-het-getal', 'kort'], ['idee-de-kortste-route', 'volledig'], ['reken-delen', 'volledig'], ['ai-dichtstbijzijnde-buur', 'kort'], ['ai-een-beslisboom', 'volledig'], ['ai-leren-van-voorbeelden', 'volledig']],
      },
      {
        id: 'grenzen', title: ['Grenzen', 'Limits'], sub: ['Hoe snel, wat nooit, en wat daarna', 'How fast, what never, and what next'],
        vraag: ['Waar houdt rekenen op?', 'Where does calculating stop?'],
        eind: ['Je weet waarom het ene algoritme snel is en het andere nooit klaar komt, en dat sommige vragen geen enkele computer kan beantwoorden.', 'You know why one algorithm is fast and another never finishes, and that some questions no computer can answer.'],
        lessen: [['idee-hoe-snel-groeit-het-werk', 'volledig'], ['idee-een-opdracht-die-zichzelf-aanroept', 'volledig'], ['idee-wat-een-computer-nooit-kan', 'kort'], ['toekomst-de-grens-van-kleiner', 'volledig'], ['toekomst-de-quantumcomputer', 'kort'], ['vak-hoe-snel-kan-een-schakeling', 'vak']],
      },
    ],
  },
  {
    key: 'datacenters', icon: 'server', kleur: 'netwerk',
    title: ['Datacenters', 'Data centres'],
    vraag: ['Waar woont het internet eigenlijk?', 'Where does the internet actually live?'],
    doel: ['Je begrijpt wat er gebeurt in de grote hallen waar websites, de cloud en AI draaien, hoe ze altijd aan blijven en wat dat kost aan stroom.', 'You understand what happens in the big halls where websites, the cloud and AI run, how they stay on all the time and what that costs in power.'],
    chapters: [
      {
        id: 'verhaal', title: ['Het verhaal', 'The story'], sub: ['Van schakelaar tot hal vol computers', 'From switch to hall full of computers'],
        vraag: ['Hoe werd een kamer vol rekenmachines een wereldwijd net van datacenters?', 'How did a room full of calculating machines become a worldwide web of data centres?'],
        eind: ['Je weet dat elk antwoord van internet uit een computer ergens anders komt.', 'You know that every answer from the internet comes from a computer somewhere else.'],
        lessen: [['verhaal-schakelaartjes', 'kort'], ['verhaal-netwerk-reis-van-een-bericht', 'kort'], ['geschiedenis-computers-gaan-praten', 'volledig']],
      },
      {
        id: 'server', title: ['De server', 'The server'], sub: ['Een computer zonder scherm in een rek', 'A computer without a screen in a rack'],
        vraag: ['Wat zit er in een server, en hoe start hij op?', 'What is inside a server, and how does it start up?'],
        eind: ['Je herkent processor, geheugen en opslag, en weet waarom een server geen scherm heeft.', 'You recognise processor, memory and storage, and know why a server has no screen.'],
        lessen: [['verhaal-samenstellen-wat-zit-erin', 'kort'], ['pc-processor', 'volledig'], ['pcb-processors-vergelijken', 'kort'], ['pc-werkgeheugen', 'volledig'], ['pc-opslag', 'volledig'], ['pc-32-en-64-bit', 'volledig'], ['pc-moederbord', 'volledig'], ['pc-opstarten', 'volledig'], ['ai-het-besturingssysteem', 'volledig'], ['net-wat-er-in-een-datacenter-staat', 'kort']],
      },
      {
        id: 'verbonden', title: ['Verbonden', 'Connected'], sub: ['Pakketjes, glasvezel en kopieën dichtbij', 'Packets, fibre and copies close by'],
        vraag: ['Hoe komt een vraag van jouw scherm bij een server aan de andere kant van de wereld?', 'How does a question from your screen reach a server on the other side of the world?'],
        eind: ['Je volgt een vraag van je browser via glasvezel en zeekabel naar de server, en terug.', 'You follow a question from your browser via fibre and sea cable to the server, and back.'],
        lessen: [['net-pakketjes', 'volledig'], ['net-adressen', 'volledig'], ['net-hoe-een-website-werkt', 'kort'], ['net-koper-en-glasvezel', 'kort'], ['net-kabels-onder-de-zee', 'kort'], ['net-internet-via-satellieten', 'volledig'], ['net-een-kopie-dichtbij', 'volledig'], ['net-vak-pakket-in-lagen', 'vak'], ['net-vak-blokken-adressen', 'vak'], ['net-vak-kortste-weg', 'vak'], ['net-vak-tcp-raakt-niets-kwijt', 'vak'], ['net-vak-kanalen-en-storing', 'vak'], ['net-vak-om-de-beurt', 'vak'], ['net-vak-signaalsterkte', 'vak'], ['net-vak-snelheid-kiezen', 'vak']],
      },
      {
        id: 'nooit-uit', title: ['Nooit uit', 'Never off'], sub: ['Dubbel bewaren en overnemen', 'Storing twice and taking over'],
        vraag: ['Hoe blijft een datacenter werken als er een schijf of server kapotgaat?', 'How does a data centre keep working when a disk or server breaks?'],
        eind: ['Je legt uit hoe dubbel bewaren, een hartslag en reserves een storing onzichtbaar maken.', 'You explain how storing twice, a heartbeat and spares make an outage invisible.'],
        lessen: [['net-dubbel-bewaren', 'kort'], ['net-als-een-server-uitvalt', 'kort'], ['net-hoeveel-procent-altijd-aan', 'volledig'], ['net-gijzelsoftware', 'volledig']],
      },
      {
        id: 'cloud', title: ['Eén computer wordt er tien', 'One computer becomes ten'], sub: ['De cloud en het werk verdelen', 'The cloud and sharing out the work'],
        vraag: ['Hoe kan één website miljoenen mensen tegelijk helpen?', 'How can one website help millions of people at once?'],
        eind: ['Je weet hoe servers gehuurd, nagebootst en verdeeld worden.', 'You know how servers are rented, imitated and shared out.'],
        lessen: [['net-de-cloud', 'kort'], ['net-verdelen-over-veel-servers', 'kort']],
      },
      {
        id: 'stroom', title: ['Stroom en warmte', 'Power and heat'], sub: ['Wat rekenen kost', 'What computing costs'],
        vraag: ['Waar blijft alle stroom van een datacenter, en kan het zuiniger?', 'Where does all the power of a data centre go, and can it be more efficient?'],
        eind: ['Je rekent uit hoeveel stroom een datacenter gebruikt en waar de warmte heen kan.', 'You work out how much power a data centre uses and where the heat can go.'],
        lessen: [['net-koelen-en-stroom', 'kort'], ['ai-waar-rekent-ai', 'kort'], ['pc-voeding-en-warmte', 'volledig'], ['app-watt-en-kilowattuur', 'volledig'], ['app-het-stroomnet', 'volledig'], ['toekomst-de-grens-van-kleiner', 'volledig'], ['toekomst-open-en-zuinig', 'volledig']],
      },
      {
        id: 'vak', title: ['Rekenkracht voor AI', 'Computing power for AI'], sub: ['Grafische kaarten, chips en geheugen', 'Graphics cards, chips and memory'],
        vraag: ['Waarom heeft AI zoveel rekenkracht en geheugen nodig?', 'Why does AI need so much computing power and memory?'],
        eind: ['Je rekent uit hoe groot een model is en waarom AI-chips sommen tegelijk doen.', 'You work out how big a model is and why AI chips do sums at the same time.'],
        lessen: [['toekomst-chips-voor-ai', 'vak'], ['ai-rijen-getallen-en-videokaarten', 'vak'], ['ai-hoe-groot-is-een-model', 'vak'], ['ai-vak-zuinig-rekenen', 'vak'], ['vak-lading-als-buffer', 'vak']],
      },
    ],
  },
  /* Uit bestaande lessen (plan inhoud-uitbreiding C1): Kennismaken rond anderhalf uur, Volledig rond vier uur (tests/leerroutes.test.ts). Nieuwe natuurkundelessen komen in het hoofdstuk waar ze over gaan. */
  {
    key: 'natuurkunde', icon: 'atom', kleur: 'apparaten',
    title: ['Natuurkunde achter techniek', 'Physics behind technology'],
    vraag: ['Welke natuurkunde zit er in de apparaten om je heen?', 'What physics is inside the devices around you?'],
    doel: ['Je begrijpt hoe stroom, magneten, golven, licht, warmte, energie en beweging het werk doen in een telefoon, een koelkast of een windmolen.', 'You understand how current, magnets, waves, light, heat, energy and motion do the work in a phone, a fridge or a wind turbine.'],
    chapters: [
      {
        id: 'stroom', title: ['Stroom', 'Current'], sub: ['Spanning, stroom en waar hij vandaan komt', 'Voltage, current and where it comes from'],
        vraag: ['Waar komt stroom vandaan, en waarom loopt hij alleen in een rondje?', 'Where does current come from, and why does it only flow in a loop?'],
        eind: ['Je weet hoe een batterij stroom maakt en waarom stroom een gesloten kring nodig heeft.', 'You know how a battery makes current and why current needs a closed circuit.'],
        lessen: [['app-wat-er-in-een-batterij-gebeurt', 'kort'], ['het-prikbord', 'volledig'], ['app-stroom-uit-het-stopcontact', 'volledig'], ['app-veilig-met-stroom-thuis', 'vak'], ['vak-de-wetten-van-stroom', 'vak'], ['diep-een-stroomrem-van-potlood', 'vak']],
      },
      {
        id: 'magnetisme', title: ['Magnetisme', 'Magnetism'], sub: ['Stroom en magneten maken elkaar', 'Current and magnets make each other'],
        vraag: ['Hoe maakt stroom een magneet, en een magneet weer stroom?', 'How does current make a magnet, and a magnet make current again?'],
        eind: ['Je legt uit hoe een elektromotor draait en hoe een dynamo stroom opwekt.', 'You explain how an electric motor turns and how a dynamo generates current.'],
        lessen: [['app-stroom-maakt-een-magneet', 'kort'], ['app-de-elektromotor', 'volledig'], ['app-de-dynamo', 'volledig'], ['app-kompas-en-bewegingsmeter', 'vak'], ['diep-een-relais-van-een-spijker', 'vak']],
      },
      {
        id: 'golven', title: ['Golven en geluid', 'Waves and sound'], sub: ['Trillingen door lucht en door niets', 'Vibrations through air and through nothing'],
        vraag: ['Wat is een golf, en hoe komt geluid van een trilling bij je oor?', 'What is a wave, and how does sound get from a vibration to your ear?'],
        eind: ['Je weet wat toonhoogte en hardheid zijn, en dat radiogolven geen lucht nodig hebben.', 'You know what pitch and loudness are, and that radio waves need no air.'],
        lessen: [['app-wat-geluid-is', 'kort'], ['app-hoog-en-laag', 'volledig'], ['app-golven-zonder-lucht', 'volledig'], ['app-echo-sonar-en-radar', 'vak'], ['app-vak-decibel-en-gehoor', 'vak'], ['app-vak-golven-uit-elkaar-halen', 'vak']],
      },
      {
        id: 'licht', title: ['Licht', 'Light'], sub: ['Ogen, kleur, camera en zonnestroom', 'Eyes, colour, camera and solar power'],
        vraag: ['Wat is licht, en hoe maken je oog en een camera er een beeld van?', 'What is light, and how do your eye and a camera turn it into a picture?'],
        eind: ['Je weet hoe kleur uit rood, groen en blauw ontstaat en hoe licht stroom kan worden.', 'You know how colour comes from red, green and blue and how light can become current.'],
        lessen: [['app-hoe-je-oog-ziet', 'kort'], ['app-kleur-uit-rgb', 'volledig'], ['app-het-zonnepaneel', 'volledig'], ['app-een-camera-van-binnen', 'vak'], ['net-koper-en-glasvezel', 'vak'], ['app-licht-buigt-af', 'vak'], ['app-lens-en-brandpunt', 'vak'], ['app-kleur-als-golf', 'vak']],
      },
      {
        id: 'warmte', title: ['Warmte', 'Heat'], sub: ['Verwarmen, koelen en warmte wegwerken', 'Heating, cooling and getting rid of heat'],
        vraag: ['Hoe verplaats je warmte, en waarom wordt elk apparaat warm?', 'How do you move heat, and why does every device get warm?'],
        eind: ['Je weet hoe een koelkast warmte wegpompt en waarom een magnetron eten van binnen verwarmt.', 'You know how a fridge pumps heat away and why a microwave heats food from the inside.'],
        lessen: [['app-koelkast-en-warmtepomp', 'kort'], ['app-de-magnetron', 'volledig'], ['app-inductiekoken', 'vak'], ['pc-voeding-en-warmte', 'vak'], ['net-koelen-en-stroom', 'vak']],
      },
      {
        id: 'energie', title: ['Energie', 'Energy'], sub: ['Meten, opwekken en bewaren', 'Measuring, generating and storing'],
        vraag: ['Hoeveel energie gebruikt een apparaat, en hoe bewaar je energie voor later?', 'How much energy does a device use, and how do you store energy for later?'],
        eind: ['Je rekent uit wat een apparaat verbruikt en weet waarom bewaren van stroom lastig is.', 'You work out what a device uses and know why storing electricity is hard.'],
        lessen: [['app-watt-en-kilowattuur', 'kort'], ['app-energie-opslaan', 'volledig'], ['app-de-windmolen', 'vak'], ['vak-condensatoren-en-tijd', 'vak']],
      },
      {
        id: 'beweging', title: ['Kracht en beweging', 'Force and motion'], sub: ['Wielen, motoren en precies draaien', 'Wheels, motors and turning precisely'],
        vraag: ['Hoe maak je van stroom een beweging die precies doet wat je wilt?', 'How do you turn current into a movement that does exactly what you want?'],
        eind: ['Je weet hoe twee wielen elke kant op sturen en hoe een motor op een precieze stand stopt.', 'You know how two wheels steer in any direction and how a motor stops at a precise position.'],
        lessen: [['verhaal-robots-twee-wielen', 'kort'], ['app-stappenmotor-en-servo', 'volledig'], ['app-kracht-en-massa', 'vak'], ['app-hefboom-en-tandwiel', 'vak'], ['app-wrijving-en-lucht', 'vak'], ['app-energie-van-beweging', 'vak']],
      },
    ],
  },
  {
    key: 'hoe-software-werkt', icon: 'board', kleur: 'programmeren',
    title: ['Hoe software werkt', 'How software works'],
    vraag: ['Hoe wordt een idee een programma?', 'How does an idea become a program?'],
    doel: ['Je begrijpt wat een programma is, hoe de computer het uitvoert en hoe je met AI software laat maken en controleert.', 'You understand what a program is, how the computer runs it and how you let AI make software and check it.'],
    chapters: [
      {
        id: 'verhaal', title: ['Het verhaal', 'The story'], sub: ['Een computer doet precies wat je zegt', 'A computer does exactly what you say'],
        vraag: ['Wat is een programma eigenlijk?', 'What actually is a program?'],
        eind: ['Je weet dat een programma een rij opdrachten is die meet, beslist en iets laat zien.', 'You know a program is a row of instructions that measures, decides and shows something.'],
        lessen: [['verhaal-programmeren-opdrachten', 'kort'], ['verhaal-programmeren-invoer-uitvoer', 'kort'], ['verhaal-programmeren-van-ponskaart-tot-blokken', 'volledig']],
      },
      {
        id: 'machine', title: ['Opdrachten in de machine', 'Instructions in the machine'], sub: ['Wat de processor met een programma doet', 'What the processor does with a program'],
        vraag: ['Hoe voert een processor een programma uit?', 'How does a processor run a program?'],
        eind: ['Je weet dat een programma als getallen in het geheugen staat en dat de processor ze één voor één ophaalt en uitvoert.', 'You know a program sits in memory as numbers and the processor fetches and runs them one by one.'],
        lessen: [['pc-processor', 'kort'], ['geschiedenis-een-programma-in-het-geheugen', 'kort'], ['pc-microcode', 'volledig'], ['vak-van-woorden-naar-opdrachtgetallen', 'vak']],
      },
      {
        id: 'woorden', title: ['Van woorden naar getallen', 'From words to numbers'], sub: ['Talen, vertalers en het besturingssysteem', 'Languages, translators and the operating system'],
        vraag: ['Hoe worden woorden die mensen lezen opdrachten voor een chip?', 'How do words people read become instructions for a chip?'],
        eind: ['Je weet hoe een programmeertaal wordt vertaald en wat het besturingssysteem regelt.', 'You know how a programming language is translated and what the operating system handles.'],
        lessen: [['ai-van-woorden-naar-getallen', 'kort'], ['verhaal-pico-python', 'volledig'], ['ai-het-besturingssysteem', 'volledig']],
      },
      {
        id: 'bouwstenen', title: ['Bouwstenen van een programma', 'Building blocks of a program'], sub: ['Vakjes, stukjes en herhalen', 'Boxes, pieces and repeating'],
        vraag: ['Uit welke bouwstenen bestaat elk programma?', 'Which building blocks is every program made of?'],
        eind: ['Je leest een kort programma en weet wat er na elke regel in de vakjes zit.', 'You read a short program and know what is in the boxes after every line.'],
        lessen: [['prog-een-naam-voor-een-geheugenvakje', 'kort'], ['prog-een-stukje-dat-je-vaker-gebruikt', 'kort'], ['blij-of-boos', 'volledig'], ['teller', 'volledig'], ['aftellen', 'volledig'], ['idee-een-opdracht-die-zichzelf-aanroept', 'volledig']],
      },
      {
        id: 'beslissen', title: ['Programma’s die beslissen', 'Programs that decide'], sub: ['Stappenplannen, regels en toestanden', 'Step-by-step plans, rules and states'],
        vraag: ['Hoe kiest een programma wat het doet?', 'How does a program choose what to do?'],
        eind: ['Je ziet hoe een programma met regels en keuzes reageert op wat het meet.', 'You see how a program reacts with rules and choices to what it measures.'],
        lessen: [['idee-wat-een-algoritme-is', 'kort'], ['verhaal-sensoren-regelen', 'kort'], ['uit-het-doolhof', 'volledig'], ['ventilator', 'volledig'], ['vak-toestandsmachines', 'vak']],
      },
      {
        id: 'talen', title: ['Talen kiezen', 'Choosing languages'], sub: ['Welke talen er zijn en waarin ze verschillen', 'Which languages there are and how they differ'],
        vraag: ['Waarom zijn er zoveel programmeertalen, en wanneer kies je welke?', 'Why are there so many programming languages, and when do you choose which?'],
        eind: ['Je kent de gangbare talen en kiest er een die bij de klus past.', 'You know the common languages and choose one that fits the job.'],
        lessen: [['prog-taal-een-taal-voor-elke-klus', 'kort'], ['prog-taal-de-bekende-talen', 'kort'], ['prog-taal-waarin-talen-verschillen', 'volledig'], ['prog-taal-talen-met-een-taak', 'volledig'], ['prog-taal-welke-taal-kies-je', 'volledig']],
      },
      {
        id: 'praten', title: ['Programma’s die praten', 'Programs that talk'], sub: ['Apps, servers, databanken en gedeelde code', 'Apps, servers, databases and shared code'],
        vraag: ['Hoe werken een app, een server en gedeelde bouwstenen samen?', 'How do an app, a server and shared building blocks work together?'],
        eind: ['Je volgt een verzoek van je telefoon naar een server en weet waarom bibliotheken updates vragen.', 'You follow a request from your phone to a server and know why libraries need updates.'],
        lessen: [['prog-een-app-en-een-server', 'kort'], ['prog-code-van-anderen', 'volledig'], ['verhaal-esp32-wifi', 'volledig'], ['lamp-via-telefoon', 'volledig']],
      },
      {
        id: 'ai', title: ['Met AI bouwen', 'Building with AI'], sub: ['Vragen, controleren, testen en bewaren', 'Asking, checking, testing and saving'],
        vraag: ['Hoe laat je een AI software maken die echt klopt?', 'How do you let an AI make software that is really right?'],
        eind: ['Je geeft een AI een duidelijke opdracht, vindt een fout, test de grens en gaat terug naar een versie die werkte.', 'You give an AI a clear instruction, find a bug, test the boundary and go back to a version that worked.'],
        lessen: [['prog-zeg-precies-wat-je-wilt', 'kort'], ['prog-fouten-vinden', 'kort'], ['prog-testen-of-het-klopt', 'volledig'], ['prog-versies-bewaren', 'volledig'],
          ['prog-ai-hoe-een-ai-code-schrijft', 'volledig'], ['prog-ai-de-ai-kent-je-project-niet', 'volledig'], ['prog-ai-lezen-wat-de-ai-schreef', 'volledig'], ['prog-ai-als-de-ai-iets-verzint', 'volledig'], ['prog-ai-een-ai-die-zelf-test', 'volledig'], ['prog-ai-veilig-met-code-van-ai', 'volledig']],
      },
      {
        id: 'gereedschap', title: ['Gereedschap en toekomst', 'Tools and the future'], sub: ['Editors, agents en wat er verandert', 'Editors, agents and what is changing'],
        vraag: ['Met welk gereedschap maken mensen nu software, en waar gaat het heen?', 'With which tools do people make software now, and where is it going?'],
        eind: ['Je kent het gereedschap van nu en weet wat er gemeten is over programmeren met AI, en wat nog een verwachting is.', 'You know the tools of today and know what has been measured about programming with AI, and what is still an expectation.'],
        lessen: [['prog-tool-het-gereedschap', 'volledig'], ['prog-tool-ai-gereedschap-van-nu', 'kort'], ['prog-tool-werken-met-een-agent', 'volledig'], ['prog-tool-een-app-door-te-praten', 'volledig'], ['prog-tool-waar-het-heen-gaat', 'kort'], ['prog-tool-het-vak-verandert', 'volledig']],
      },
    ],
  },
  {
    key: 'data-begrijpen', icon: 'calc', kleur: 'sensoren',
    title: ['Data begrijpen', 'Understanding data'],
    vraag: ['Hoe worden tekst, beeld en metingen getallen, en hoe lees je cijfers scherp?', 'How do text, pictures and measurements become numbers, and how do you read figures sharply?'],
    doel: ['Je begrijpt hoe computers gegevens opslaan als bestanden, tekens en tabellen, hoe databanken snel zoeken en hoe je grafieken en cijfers kritisch beoordeelt.', 'You understand how computers store data as files, characters and tables, how databases search fast and how to judge charts and figures critically.'],
    chapters: [
      {
        id: 'getallen', title: ['Alles wordt getallen', 'Everything becomes numbers'], sub: ['Bits, bestanden en tekens over de hele wereld', 'Bits, files and characters across the world'],
        vraag: ['Hoe bewaart een computer letters, emoji’s, geluid en foto’s als getallen?', 'How does a computer store letters, emojis, sound and photos as numbers?'],
        eind: ['Je weet dat een bestandsformaat en Unicode bepalen wat dezelfde bytes betekenen.', 'You know that a file format and Unicode decide what the same bytes mean.'],
        lessen: [['reken-lampjes-zijn-getallen', 'kort'], ['ai-wat-een-bestand-is', 'kort'], ['data-tekens-en-emojis', 'kort'], ['ai-een-plaatje-is-getallen', 'volledig'], ['verhaal-apparaten-van-golf-naar-getallen', 'volledig']],
      },
      {
        id: 'tabellen', title: ['Tabellen en databanken', 'Tables and databases'], sub: ['Van rekenblad tot miljoenen rijen', 'From spreadsheet to millions of rows'],
        vraag: ['Hoe bewaart een databank miljoenen rijen en hoe vind je er in een oogwenk één terug?', 'How does a database store millions of rows and find one back in a blink?'],
        eind: ['Je begrijpt tabellen, sleutels en registers, en weet hoe een rekenblad automatisch meerekent.', 'You understand tables, keys and indexes, and know how a spreadsheet recalculates automatically.'],
        lessen: [['data-hoe-een-database-zoekt', 'kort'], ['data-tabellen-en-valkuilen', 'kort'], ['prog-een-app-en-een-server', 'volledig']],
      },
      {
        id: 'grafieken', title: ['Meten en grafieken lezen', 'Measuring and reading charts'], sub: ['Gemiddelde, mediaan en uitschieters', 'Average, median and outliers'],
        vraag: ['Wat laat een grafiek wel zien en waar kan een cijfer je op het verkeerde been zetten?', 'What does a chart show and where can a figure mislead you?'],
        eind: ['Je prikt door ingezoomde assen, uitschieters en schijnbare oorzaken heen.', 'You see through zoomed axes, outliers and false causes.'],
        lessen: [['verhaal-sensoren-van-meting-tot-getal', 'kort'], ['data-grafiek-lezen', 'kort'], ['temperatuurlogger', 'volledig'], ['vochtgrafiek', 'volledig']],
      },
      {
        id: 'inpakken', title: ['Ordenen en inpakken', 'Sorting and packing'], sub: ['Kleiner maken en fouten herstellen', 'Making smaller and fixing errors'],
        vraag: ['Hoe maakt een computer bestanden kleiner en hoe merkt hij dat er een bit omviel?', 'How does a computer make files smaller and notice when a bit flipped?'],
        eind: ['Je kent het verschil tussen inpakken zonder en met verlies en weet hoe controlebits fouten vinden.', 'You know the difference between lossless and lossy packing and how check bits catch errors.'],
        lessen: [['idee-sorteren', 'volledig'], ['idee-inpakken-zonder-verlies', 'kort'], ['idee-fouten-zelf-herstellen', 'volledig']],
      },
      {
        id: 'kritisch', title: ['Eerlijk en zorgvuldig met data', 'Fair and careful with data'], sub: ['Bronnen, privacy en eerlijke modellen', 'Sources, privacy and fair models'],
        vraag: ['Wie verzamelt gegevens over jou, en wanneer klopt een conclusie uit data niet?', 'Who collects data about you, and when is a conclusion from data wrong?'],
        eind: ['Je kijkt kritisch naar bronnen, app-gegevens en scheve voorbeelden in AI.', 'You look critically at sources, app data and skewed examples in AI.'],
        lessen: [['net-een-bron-nakijken', 'kort'], ['net-wat-apps-over-je-weten', 'volledig'], ['ai-eerlijk-voor-iedereen', 'volledig']],
      },
      {
        id: 'vak', title: ['Meten en rekenen op Technisch niveau', 'Measuring and calculating at Technical level'], sub: ['Precisie, vangst en tabellen van getallen', 'Precision, recall and tables of numbers'],
        vraag: ['Hoe meet je met harde cijfers hoe goed een model of gegevensreeks presteert?', 'How do you measure with hard numbers how well a model or dataset performs?'],
        eind: ['Je rekent precisie, vangst en laagberekeningen zelf na.', 'You work out precision, recall and layer sums yourself.'],
        lessen: [['ai-vak-evalueren', 'vak'], ['ai-vak-rekenen-met-rijen-en-tabellen', 'vak']],
      },
    ],
  },
  {
    key: 'energie-en-slim-wonen', icon: 'plant', kleur: 'energie',
    title: ['Energie en slim wonen', 'Energy and smart living'],
    vraag: ['Waar komt de stroom in huis vandaan, en hoe stuur je apparaten slim aan zonder cloud?', 'Where does power at home come from, and how do you steer appliances smartly without a cloud?'],
    doel: ['Je begrijpt batterijen, zonnepanelen, het stroomnet, de slimme meter en apparaten in huis, en je ziet hoe je met sensoren en wifi zelf slim regelt.', 'You understand batteries, solar panels, the power grid, the smart meter and home appliances, and see how to steer them smartly with sensors and wifi.'],
    chapters: [
      {
        id: 'stroom-thuis', title: ['Stroom in je stopcontact', 'Power in your socket'], sub: ['Watt, kilowattuur en veilig omgaan met stroom', 'Watts, kilowatt-hours and staying safe with electricity'],
        vraag: ['Hoeveel stroom gebruikt een apparaat, en hoe werkt de meterkast veilig?', 'How much electricity does an appliance use, and how does the fuse box keep you safe?'],
        eind: ['Je rekent het verbruik van apparaten in kilowattuur uit en weet wat zekering en aardlekschakelaar doen.', 'You work out appliance use in kilowatt-hours and know what a fuse and residual current device do.'],
        lessen: [['app-watt-en-kilowattuur', 'kort'], ['app-stroom-uit-het-stopcontact', 'kort'], ['app-veilig-met-stroom-thuis', 'volledig'], ['app-transformator-en-oplader', 'volledig']],
      },
      {
        id: 'opwek-en-net', title: ['Zon, wind en het stroomnet', 'Sun, wind and the power grid'], sub: ['Van centrale en dak tot de slimme meter', 'From power station and roof to the smart meter'],
        vraag: ['Hoe blijft het stroomnet op precies 50 hertz als zon en wind steeds wisselen?', 'How does the power grid stay at exactly 50 hertz when sun and wind keep changing?'],
        eind: ['Je legt uit hoe vraag, aanbod, opslag en de slimme meter samen het net in balans houden.', 'You explain how supply, demand, storage and the smart meter keep the grid balanced together.'],
        lessen: [['app-het-stroomnet', 'kort'], ['app-het-zonnepaneel', 'kort'], ['app-de-windmolen', 'volledig'], ['app-zonnestroom-over-dag-en-jaar', 'volledig'], ['app-energie-opslaan', 'volledig'], ['app-vraag-en-aanbod', 'kort'], ['energie-als-het-net-uitvalt', 'volledig'], ['app-de-slimme-meter', 'kort']],
      },
      {
        id: 'accus-en-huis', title: ['Accu’s en apparaten in huis', 'Batteries and appliances at home'], sub: ['Batterijen, warmtepomp, koelkast en elektrisch rijden', 'Batteries, heat pump, fridge and electric driving'],
        vraag: ['Hoe bewaart een accu energie en hoe werken warmtepomp en elektrische auto zo zuinig?', 'How does a battery store energy and how do a heat pump and electric car work so efficiently?'],
        eind: ['Je weet waarom een accu slijt en hoe een motor, dynamo en warmtepomp energie verplaatsen.', 'You know why a battery wears out and how a motor, dynamo and heat pump move energy.'],
        lessen: [['app-wat-er-in-een-batterij-gebeurt', 'volledig'], ['app-de-accu', 'kort'], ['app-waarom-een-accu-slijt', 'volledig'], ['app-koelkast-en-warmtepomp', 'kort'], ['app-de-elektrische-fiets-en-auto', 'volledig']],
      },
      {
        id: 'slim-regelen', title: ['Meten en zelf regelen', 'Measuring and controlling yourself'], sub: ['Sensoren en een eigen wifi-bordje zonder cloud', 'Sensors and your own wifi board without a cloud'],
        vraag: ['Hoe meet een klein apparaatje thuis iets en stuurt het veilig aan zonder cloud?', 'How does a small device at home measure something and control it safely without a cloud?'],
        eind: ['Je snapt regellussen met een grens en weet waarom lokaal regelen op eigen wifi zuinig en privé is.', 'You understand control loops with a threshold and know why local control on your own wifi is frugal and private.'],
        lessen: [['verhaal-sensoren-meten', 'kort'], ['verhaal-sensoren-regelen', 'kort'], ['verhaal-esp32-zonder-cloud', 'kort'], ['verhaal-esp32-zuinig-met-stroom', 'volledig'], ['slim-nachtlampje', 'volledig']],
      },
      {
        id: 'vak', title: ['Rekenen aan stroom en vermogen', 'Calculating current and power'], sub: ['Op Technisch niveau', 'At Technical level'],
        vraag: ['Hoe reken je spanning, verlies over een kabel en het dimmen van stroom precies na?', 'How do you calculate voltage, cable loss and dimming current precisely?'],
        eind: ['Je rekent de wet van Ohm, kabelverlies en pulsen zelf door.', 'You work through Ohm’s law, cable drop and pulses yourself.'],
        lessen: [['vak-de-wetten-van-stroom', 'vak'], ['vak-spanning-aan-het-eind', 'vak'], ['vak-het-lampje-dimmen', 'vak']],
      },
    ],
  },
];

export const routeOf = (key: string): LeerRoute | undefined => LEER_ROUTES.find((r) => r.key === key);
