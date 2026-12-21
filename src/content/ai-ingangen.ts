/**
 * Alles over AI (keuze Rene, 21 dec 2026): vijf ingangen, één per soort bezoeker, op Start direct onder de kop en
 * bovenaan het onderwerpscherm AI. Elke ingang wijst naar het pad, de hoofdstukken of de route die er nu het best bij past.
 * bron telt de lessen: een pad met (een begin van) hoofdstuksleutels, of een route.
 */
import type { PathKey } from '../paths';

type Words = readonly [nl: string, en: string];

export interface AiIngang {
  key: 'gebruiken' | 'begrijpen' | 'werk' | 'wereld' | 'techniek';
  /** Een icoon uit src/icons.ts. */
  icon: string;
  titel: Words;
  voorWie: Words;
  href: string;
  bron: { pad: PathKey; hoofdstukken: string[] } | { route: string };
}

export const AI_INGANGEN: AiIngang[] = [
  { key: 'gebruiken', icon: 'chat', titel: ['Gebruik AI slim', 'Use AI wisely'],
    voorWie: ['Je gebruikt een chatbot al en wilt weten wat je kunt vertrouwen.', 'You already use a chatbot and want to know what you can trust.'],
    href: '#pad-ai/10-7', bron: { pad: 'ai', hoofdstukken: ['10-7', '10-8'] } },
  { key: 'begrijpen', icon: 'bulb', titel: ['Snap hoe het werkt', 'See how it works'],
    voorWie: ['Van één neuron tot een chatbot, in gewone woorden.', 'From one neuron to a chatbot, in plain words.'],
    href: '#pad-ai', bron: { pad: 'ai', hoofdstukken: ['10-'] } },
  { key: 'werk', icon: 'wrench', titel: ['AI in je werk', 'AI at work'],
    voorWie: ['Wat AI in je vak verandert en hoe je het veilig inzet.', 'What AI changes in your job and how to use it safely.'],
    href: '#route-ai-op-het-werk', bron: { route: 'ai-op-het-werk' } },
  { key: 'wereld', icon: 'scales', titel: ['AI en de wereld', 'AI and the world'],
    voorWie: ['Wat AI met werk, privacy en eerlijkheid doet, en wie er beslist.', 'What AI does to work, privacy and fairness, and who decides.'],
    href: '#pad-ai/10-9', bron: { pad: 'ai', hoofdstukken: ['10-9'] } },
  { key: 'techniek', icon: 'chip', titel: ['Tot op de bodem', 'All the way down'],
    voorWie: ['De wiskunde, grote taalmodellen, agents en hoe je ze traint.', 'The maths, large language models, agents and how to train them.'],
    href: '#pad-ai/17-1', bron: { pad: 'ai', hoofdstukken: ['17-'] } },
];
