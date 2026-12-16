import type { QuestionArt } from '../start-art';

/** De volgorde op Start. Elke tekening verwijst naar één vraag en de les die haar beantwoordt. */
export interface StartQuestion { art: QuestionArt; q: [nl: string, en: string]; slug: string }

export const START_QUESTIONS: StartQuestion[] = [
  { art: 'chat', q: ['Hoe weet een chatbot wat hij moet zeggen?', 'How does a chatbot know what to say?'], slug: 'ai-een-antwoord-woord-voor-woord' },
  { art: 'bits', q: ['Hoe rekent een computer met alleen aan en uit?', 'How does a computer calculate with only on and off?'], slug: 'verhaal-schakelaartjes' },
  { art: 'bericht', q: ['Hoe komt een bericht bij iemand anders?', 'How does a message reach someone else?'], slug: 'verhaal-netwerk-reis-van-een-bericht' },
  { art: 'robot', q: ['Hoe weet een robot waar hij is?', 'How does a robot know where it is?'], slug: 'verhaal-robots-waar-ben-ik' },
  { art: 'geluid', q: ['Hoe maakt een luidspreker geluid?', 'How does a speaker make sound?'], slug: 'app-luidspreker-en-microfoon' },
  { art: 'plant', q: ['Hoe weet een slimme bloempot wanneer hij water moet geven?', 'How does a smart plant pot know when to water the plant?'], slug: 'verhaal-sensoren-regelen' },
  { art: 'pc', q: ['Wat zit er in een pc?', 'What is inside a PC?'], slug: 'verhaal-samenstellen-wat-zit-erin' },
  { art: 'slot', q: ['Wanneer is een wachtwoord echt sterk?', 'When is a password really strong?'], slug: 'net-wachtwoorden' },
  { art: 'stem', q: ['Hoe verstaat je telefoon wat je zegt?', 'How does your phone understand what you say?'], slug: 'ai-hoe-je-telefoon-je-verstaat' },
  { art: 'telraam', q: ['Hoe rekenden mensen voordat er stroom was?', 'How did people calculate before electricity?'], slug: 'geschiedenis-kralen-en-tandwielen' },
  { art: 'volgorde', q: ['Waarom telt de volgorde van opdrachten?', 'Why does the order of instructions matter?'], slug: 'verhaal-programmeren-opdrachten' },
  { art: 'video', q: ['Hoe raadt een app wat je hierna wilt zien?', 'How does an app guess what you want to watch next?'], slug: 'ai-wat-je-hierna-ziet' },
];
