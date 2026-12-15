/**
 * Begin bij een vraag (groeiplan 15 dec 2026): vragen die mensen echt hebben, op Start. Elke vraag opent de les
 * die hem beantwoordt, in welk pad die ook staat. Alleen vragen waar een les voor is; tests/startvragen.test.ts kijkt dat na.
 * Schrijf over hoe iets werkt, niet over de les of het pad.
 */
export interface StartQuestion { q: [nl: string, en: string]; slug: string }

export const START_QUESTIONS: StartQuestion[] = [
  { q: ['Hoe weet een chatbot wat hij moet zeggen?', 'How does a chatbot know what to say?'], slug: 'ai-een-antwoord-woord-voor-woord' },
  { q: ['Hoe rekent een computer met alleen aan en uit?', 'How does a computer calculate with only on and off?'], slug: 'verhaal-schakelaartjes' },
  { q: ['Hoe komt een bericht bij iemand anders?', 'How does a message reach someone else?'], slug: 'verhaal-netwerk-reis-van-een-bericht' },
  { q: ['Hoe verstaat je telefoon wat je zegt?', 'How does your phone understand what you say?'], slug: 'ai-hoe-je-telefoon-je-verstaat' },
  { q: ['Wat zit er in een pc?', 'What is inside a PC?'], slug: 'verhaal-samenstellen-wat-zit-erin' },
  { q: ['Wanneer is een wachtwoord echt sterk?', 'When is a password really strong?'], slug: 'net-wachtwoorden' },
  { q: ['Hoe weet een robot waar hij is?', 'How does a robot know where it is?'], slug: 'verhaal-robots-waar-ben-ik' },
  { q: ['Waarom raadt een app wat je hierna wilt zien?', 'Why does an app guess what you want to watch next?'], slug: 'ai-wat-je-hierna-ziet' },
];
