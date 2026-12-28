import type { QuestionArt } from '../start-art.ts';

type Text = [nl: string, en: string];
/** Eén reeks per vraag. De kernles (slug) kan ook later in de reeks aan bod komen. */
export interface StartQuestion {
  art: QuestionArt;
  topic: Text;
  q: Text;
  slug: string;
  lessons: string[];
}

export const START_QUESTIONS: StartQuestion[] = [
  { art: 'chat', topic: ['Chatbots', 'Chatbots'],
    q: ['Hoe weet een chatbot wat hij moet zeggen?', 'How does a chatbot know what to say?'],
    slug: 'ai-een-antwoord-woord-voor-woord',
    lessons: ['ai-tekst-in-stukjes', 'ai-een-taalmodel', 'ai-een-antwoord-woord-voor-woord', 'ai-een-antwoord-controleren'] },
  { art: 'robot', topic: ['Robots', 'Robots'],
    q: ['Hoe weet een robot waar hij is?', 'How does a robot know where it is?'],
    slug: 'verhaal-robots-waar-ben-ik',
    lessons: ['verhaal-robots-wat-is-een-robot', 'verhaal-robots-twee-wielen', 'verhaal-robots-waar-ben-ik'] },
  { art: 'geluid', topic: ['Geluid', 'Sound'],
    q: ['Hoe maakt een luidspreker geluid?', 'How does a speaker make sound?'],
    slug: 'app-luidspreker-en-microfoon',
    lessons: ['app-wat-geluid-is', 'app-hoog-en-laag', 'app-luidspreker-en-microfoon', 'app-een-toon-maken'] },
  { art: 'bericht', topic: ['Internet', 'Internet'],
    q: ['Hoe komt een bericht bij iemand anders?', 'How does a message reach someone else?'],
    slug: 'verhaal-netwerk-reis-van-een-bericht',
    lessons: ['verhaal-netwerk-reis-van-een-bericht', 'net-pakketjes', 'net-adressen', 'verhaal-netwerk-wie-kijkt-mee'] },
  { art: 'plant', topic: ['Sensoren', 'Sensors'],
    q: ['Hoe weet een slimme bloempot wanneer hij water moet geven?', 'How does a smart plant pot know when to water the plant?'],
    slug: 'verhaal-sensoren-regelen',
    lessons: ['verhaal-sensoren-meten', 'verhaal-sensoren-van-meting-tot-getal', 'verhaal-sensoren-regelen'] },
  { art: 'slot', topic: ['Veilig online', 'Staying safe online'],
    q: ['Wanneer is een wachtwoord echt sterk?', 'When is a password really strong?'],
    slug: 'net-wachtwoorden',
    lessons: ['net-wachtwoorden', 'net-tweestaps', 'net-echt-of-nep'] },
  { art: 'bits', topic: ['Binair rekenen', 'Binary numbers'],
    q: ['Hoe rekent een computer met alleen aan en uit?', 'How does a computer calculate with only on and off?'],
    slug: 'verhaal-schakelaartjes',
    lessons: ['verhaal-schakelaartjes', 'reken-lampjes-zijn-getallen', 'reken-optellen'] },
  { art: 'stem', topic: ['Spraak', 'Speech'],
    q: ['Hoe verstaat je telefoon wat je zegt?', 'How does your phone understand what you say?'],
    slug: 'ai-hoe-je-telefoon-je-verstaat',
    lessons: ['app-luidspreker-en-microfoon', 'app-meten-op-vaste-tijden', 'ai-hoe-je-telefoon-je-verstaat'] },
  { art: 'telraam', topic: ['Geschiedenis', 'History'],
    q: ['Hoe rekenden mensen voordat er stroom was?', 'How did people calculate before electricity?'],
    slug: 'geschiedenis-kralen-en-tandwielen',
    lessons: ['geschiedenis-kralen-en-tandwielen', 'geschiedenis-gaatjes-die-sturen', 'geschiedenis-waar-en-niet-waar'] },
  { art: 'video', topic: ['Aanbevelingen', 'Recommendations'],
    q: ['Hoe raadt een app wat je hierna wilt zien?', 'How does an app guess what you want to watch next?'],
    slug: 'ai-wat-je-hierna-ziet',
    lessons: ['ai-wat-je-hierna-ziet', 'ai-dichtstbijzijnde-buur', 'ai-eerlijk-voor-iedereen'] },
  { art: 'pc', topic: ['In de computer', 'Inside a computer'],
    q: ['Wat zit er in een pc?', 'What is inside a PC?'],
    slug: 'verhaal-samenstellen-wat-zit-erin',
    lessons: ['verhaal-samenstellen-wat-zit-erin', 'verhaal-samenstellen-passen', 'verhaal-samenstellen-opstarten'] },
  { art: 'stroom', topic: ['Energie', 'Energy'],
    q: ['Hoe komt stroom van de windmolen in je stopcontact?', 'How does electricity get from the wind turbine into your socket?'],
    slug: 'app-het-stroomnet',
    lessons: ['verhaal-energie-van-de-zon', 'app-de-windmolen', 'app-het-stroomnet', 'app-stroom-uit-het-stopcontact'] },
  { art: 'grafiek', topic: ['Wiskunde', 'Maths'],
    q: ['Hoe lees je een grafiek zonder je te laten foppen?', 'How do you read a graph without being fooled?'],
    slug: 'wis-misleidende-grafieken',
    lessons: ['verhaal-wiskunde-waarom-techniek-rekent', 'wis-assen-en-eenheden', 'wis-rechte-lijn-en-helling', 'wis-misleidende-grafieken'] },
  { art: 'volgorde', topic: ['Programmeren', 'Programming'],
    q: ['Waarom telt de volgorde van opdrachten?', 'Why does the order of instructions matter?'],
    slug: 'verhaal-programmeren-opdrachten',
    lessons: ['verhaal-programmeren-opdrachten', 'verhaal-programmeren-invoer-uitvoer', 'verhaal-programmeren-van-ponskaart-tot-blokken'] },
];
