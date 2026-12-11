/**
 * Lesdoelen: welke kerndoelen digitale geletterdheid Schakel dekt, per pad.
 * Bron: definitieve conceptkerndoelen digitale geletterdheid (SLO, juli 2025), aangeboden aan de Tweede Kamer op 1 september 2025.
 * Primair onderwijs kerndoel 22 tot 24, onderbouw voortgezet onderwijs kerndoel 21 tot 23. De omschrijvingen hier zijn ingekort.
 * Met de Wet herziening wettelijke grondslagen kerndoelen (Stb. 2026, 138) wordt digitale geletterdheid een verplicht onderdeel;
 * de kerndoelen zelf worden bij AMvB vastgesteld. Pas dit bestand aan als de vastgestelde tekst afwijkt.
 */
import type { PathKey } from '../paths';
import type { Words } from './pc-lessen';

export type Cover = 'goed' | 'deels';
export interface Goal { code: string; school: 'po' | 'vo'; title: Words; what: Words; paths: [PathKey, Cover, Words][] }

export const GOALS_SOURCE = 'https://www.eerstekamer.nl/overig/20250901/definitieve_conceptkerndoelen_2/document';
export const GOALS_DATE = 'juli 2025';

export const GOALS: Goal[] = [
  {
    code: '22A', school: 'po', title: ['Digitale systemen functioneel inzetten', 'Using digital systems'], what: ['Beschrijven hoe digitale systemen werken, bestanden beheren, problemen oplossen.', 'Describing how digital systems work, managing files, solving problems.'],
    paths: [['computer', 'goed', ['Van lampje tot computer: hoe een processor, geheugen en een programma werken.', 'From light to computer: how a processor, memory and a program work.']], ['samenstellen', 'goed', ['Een pc in elkaar zetten, opstarten en problemen opsporen.', 'Building a PC, starting it and tracking down problems.']], ['netwerk', 'deels', ['Hoe apparaten in een netwerk met elkaar praten.', 'How devices on a network talk to each other.']]],
  },
  {
    code: '22B', school: 'po', title: ['Navigeren in media en informatie', 'Navigating media and information'], what: ['Bronnen beoordelen, zoekstrategieën kiezen, herkennen hoe media aandacht trekken.', 'Judging sources, choosing search strategies, recognising how media grab attention.'],
    paths: [['netwerk', 'deels', ['Echt of nep: nepberichten herkennen.', 'Real or fake: recognising fake messages.']], ['ai', 'deels', ['Een taalmodel klinkt zeker, maar is niet altijd waar.', 'A language model sounds sure, but is not always right.']]],
  },
  {
    code: '22C', school: 'po', title: ['Data verkennen', 'Exploring data'], what: ['Data verzamelen en ordenen, vragen beantwoorden met data, je eigen datasporen zien.', 'Collecting and organising data, answering questions with data, seeing your own data trail.'],
    paths: [['sensoren', 'goed', ['Meten met sensoren en de metingen gebruiken.', 'Measuring with sensors and using the readings.']], ['esp32', 'deels', ['Metingen op een eigen webpagina, zonder cloud.', 'Readings on your own web page, without a cloud.']], ['ai', 'deels', ['Een neuron leert van voorbeelden.', 'A neuron learns from examples.']]],
  },
  {
    code: '22D', school: 'po', title: ['AI verkennen', 'Exploring AI'], what: ['Onderdelen van AI beschrijven, AI met mensen vergelijken, verantwoord met AI omgaan.', 'Describing the parts of AI, comparing AI with people, using AI responsibly.'],
    paths: [['ai', 'goed', ['Van neuron tot taalmodel, en AI laten programmeren met controle.', 'From neuron to language model, and letting AI program with checks.']]],
  },
  {
    code: '23A', school: 'po', title: ['Passende werkwijzen gebruiken', 'Using suitable ways of working'], what: ['Experimenteren, computationeel denken, ontwerpen in stappen, auteursrecht.', 'Experimenting, computational thinking, designing step by step, copyright.'],
    paths: [['computer', 'goed', ['Elke les: bouwen, testen, fout zoeken en verbeteren.', 'Every lesson: build, test, find the fault and improve.']], ['programmeren', 'goed', ['Een programma bedenken, proberen en bijstellen.', 'Thinking up a program, trying it and adjusting it.']], ['robots', 'goed', ['Een robot laten rijden, kijken wat er gebeurt, opnieuw.', 'Making a robot drive, seeing what happens, again.']], ['sensoren', 'goed', ['Een slim huis ontwerpen met sensoren.', 'Designing a smart home with sensors.']]],
  },
  {
    code: '23B', school: 'po', title: ['Programmeren', 'Programming'], what: ['Met code experimenteren, algoritmen ontwerpen, programma’s testen.', 'Experimenting with code, designing algorithms, testing programs.'],
    paths: [['programmeren', 'goed', ['Blokken met als-dan, herhalen en tellen.', 'Blocks with if-then, repeat and count.']], ['robots', 'goed', ['Algoritmen voor een robotauto.', 'Algorithms for a robot car.']], ['pico', 'goed', ['Python op een eigen bordje.', 'Python on your own board.']], ['computer', 'deels', ['Je eigen programma als getallen op je eigen computer.', 'Your own program as numbers on your own computer.']], ['ai', 'deels', ['Een programma van AI testen en de fout vinden.', 'Testing a program from AI and finding the mistake.']]],
  },
  {
    code: '24A', school: 'po', title: ['Veilig omgaan met systemen, data en privacy', 'Safety with systems, data and privacy'], what: ['Risico’s herkennen, data beschermen, afwegen wat je deelt.', 'Recognising risks, protecting data, weighing what you share.'],
    paths: [['cyber', 'goed', ['Gegevens beschermen, verzoeken controleren en een reservekopie terugzetten.', 'Protecting data, verifying requests and restoring a backup.']], ['netwerk', 'goed', ['Sterke wachtwoorden, versleutelen en nepberichten.', 'Strong passwords, encryption and fake messages.']], ['ai', 'deels', ['Wat je wel en niet met een chatbot deelt.', 'What you do and do not share with a chatbot.']]],
  },
  {
    code: '24B', school: 'po', title: ['Weloverwogen keuzes maken', 'Making considered choices'], what: ['Respectvol communiceren, invloed van digitale media, gezondheid, online identiteit.', 'Communicating respectfully, influence of digital media, health, online identity.'],
    paths: [['ai', 'deels', ['Kiezen wat je AI laat doen en wat je zelf doet.', 'Choosing what you let AI do and what you do yourself.']]],
  },
  {
    code: '24C', school: 'po', title: ['Technologie, media en samenleving', 'Technology, media and society'], what: ['Hoe technologie en samenleving elkaar beïnvloeden, ook voor milieu en inclusie.', 'How technology and society influence each other, including environment and inclusion.'],
    paths: [['ai', 'deels', ['Waar AI goed in is, en waar je moet opletten.', 'What AI is good at, and where you need to watch out.']], ['samenstellen', 'deels', ['Hoeveel stroom een pc gebruikt.', 'How much power a PC uses.']]],
  },
  {
    code: '21A', school: 'vo', title: ['Digitale systemen en netwerken', 'Digital systems and networks'], what: ['Wat een netwerk nodig heeft, hoe internet werkt, systemen van organisaties.', 'What a network needs, how the internet works, systems of organisations.'],
    paths: [['netwerk', 'goed', ['Bits, pakketjes, adressen en de router, en een schuifregister op het prikbord.', 'Bits, packets, addresses and the router, and a shift register on the board.']], ['computer', 'goed', ['Een 8-bit computer met geheugenchip, toetsenbord en scherm.', 'An 8-bit computer with memory chip, keyboard and screen.']], ['samenstellen', 'goed', ['Een echte pc samenstellen en installeren.', 'Building and installing a real PC.']]],
  },
  {
    code: '21B', school: 'vo', title: ['Navigeren en sociale media', 'Navigating and social media'], what: ['Zoekstrategieën, bronnen beoordelen, hoe sociale media werken.', 'Search strategies, judging sources, how social media work.'],
    paths: [['netwerk', 'deels', ['Nepberichten herkennen.', 'Recognising fake messages.']]],
  },
  {
    code: '21C', school: 'vo', title: ['Data gebruiken', 'Using data'], what: ['Onderzoek doen met datasets, grenzen van data, hoe organisaties data gebruiken.', 'Researching with datasets, limits of data, how organisations use data.'],
    paths: [['sensoren', 'deels', ['Eigen metingen verzamelen.', 'Collecting your own readings.']], ['esp32', 'deels', ['Metingen thuis, zonder cloud.', 'Readings at home, without a cloud.']], ['ai', 'deels', ['Voorbeelden bepalen wat een AI leert.', 'Examples decide what an AI learns.']]],
  },
  {
    code: '21D', school: 'vo', title: ['Mogelijkheden en beperkingen van AI', 'Possibilities and limits of AI'], what: ['Datakwaliteit, regels tegenover statistiek, AI trainen, kritisch met AI werken.', 'Data quality, rules versus statistics, training AI, working critically with AI.'],
    paths: [['ai', 'goed', ['Een neuron afstellen en laten leren, een taalmodel, AI-code controleren, en een neuron op het prikbord.', 'Tuning a neuron and letting it learn, a language model, checking AI code, and a neuron on the board.']]],
  },
  {
    code: '22A', school: 'vo', title: ['Ontwerpen in stappen', 'Designing in steps'], what: ['Ontwikkelsoftware gebruiken, ontwerpen, terugkijken en verbeteren.', 'Using development software, designing, reflecting and improving.'],
    paths: [['computer', 'goed', ['Bouwen, testen en fouten zoeken met de bouwtest.', 'Building, testing and fault finding with the build test.']], ['pico', 'goed', ['Een project op het prikbord met Python.', 'A project on the board with Python.']], ['esp32', 'goed', ['Een slim apparaat met eigen webpagina.', 'A smart device with its own web page.']]],
  },
  {
    code: '22B', school: 'vo', title: ['Programmeren met events en logica', 'Programming with events and logic'], what: ['Algoritmen, events, datastructuren, logische operatoren, testen.', 'Algorithms, events, data structures, logical operators, testing.'],
    paths: [['programmeren', 'goed', ['Events, herhalen en variabelen.', 'Events, loops and variables.']], ['pico', 'goed', ['Python met knoppen en sensoren.', 'Python with buttons and sensors.']], ['computer', 'goed', ['Logische poorten (EN, OF, ANDERS) echt gebouwd.', 'Logic gates (AND, OR, XOR) really built.']], ['robots', 'goed', ['Beslissen op sensoren.', 'Deciding on sensors.']]],
  },
  {
    code: '23A', school: 'vo', title: ['Veiligheid, data en privacy', 'Security, data and privacy'], what: ['Rechten op je gegevens, zwakke plekken, schadelijke software.', 'Rights over your data, weak spots, malicious software.'],
    paths: [['cyber', 'goed', ['Machtigingen beperken, toegang beschermen en een herstelplan oefenen.', 'Limiting permissions, protecting access and practising a recovery plan.']], ['netwerk', 'goed', ['Wachtwoorden, versleutelen en phishing.', 'Passwords, encryption and phishing.']]],
  },
  {
    code: '23B', school: 'vo', title: ['Weloverwogen keuzes maken', 'Making considered choices'], what: ['Online gedrag, gezondheid, online identiteit, studie en beroep.', 'Online behaviour, health, online identity, study and career.'],
    paths: [['ai', 'deels', ['Kiezen wat je AI laat doen.', 'Choosing what you let AI do.']]],
  },
  {
    code: '23C', school: 'vo', title: ['Technologie en samenleving analyseren', 'Analysing technology and society'], what: ['Democratie, regels voor technologie, afhankelijkheid van grote techbedrijven, ethiek.', 'Democracy, rules for technology, dependence on big tech, ethics.'],
    paths: [['esp32', 'deels', ['Een slim huis zonder cloud: je data blijft thuis.', 'A smart home without a cloud: your data stays home.']], ['ai', 'deels', ['Slim en veilig met AI.', 'Smart and safe with AI.']]],
  },
];

/** De kerndoelnummers van een school, in volgorde (22, 23, 24 of 21, 22, 23). */
export const groupsOf = (s: Goal['school']): string[] => [...new Set(GOALS.filter((g) => g.school === s).map((g) => g.code.slice(0, 2)))];
/** Doelen die geen enkel pad goed dekt. */
export const gaps = (s: Goal['school']): Goal[] => GOALS.filter((g) => g.school === s && !g.paths.some((p) => p[1] === 'goed'));
