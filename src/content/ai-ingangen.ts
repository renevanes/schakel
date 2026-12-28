/**
 * Alles over AI (keuze Rene, 21 dec 2026): zes ingangen, één per soort bezoeker, op Start direct onder de kop en
 * bovenaan het onderwerpscherm AI. Elke ingang wijst naar het pad, de hoofdstukken of de route die er nu het best bij past.
 * bron telt de lessen: een pad met (een begin van) hoofdstuksleutels, of een route.
 */
import type { PathKey } from '../paths.ts';

type Words = readonly [nl: string, en: string];

export interface AiIngang {
  key: 'gebruiken' | 'begrijpen' | 'werk' | 'wereld' | 'bouwen' | 'techniek';
  /** Het pad waar het plaatje bij hoort; Technisch toont het schema ervan (src/ai-ingang-art.ts). */
  pad: PathKey;
  titel: Words;
  voorWie: Words;
  href: string;
  bron: { pad: PathKey; hoofdstukken: string[] } | { route: string };
}

export const AI_INGANGEN: AiIngang[] = [
  { key: 'gebruiken', pad: 'ai-gebruiken', titel: ['Gebruik AI slim', 'Use AI wisely'],
    voorWie: ['Je gebruikt een chatbot en wilt beter vragen, nakijken en veilig blijven.', 'You use a chatbot and want to ask better, check and stay safe.'],
    href: '#pad-ai-gebruiken', bron: { pad: 'ai-gebruiken', hoofdstukken: [''] } },
  { key: 'begrijpen', pad: 'ai', titel: ['Snap hoe het werkt', 'See how it works'],
    voorWie: ['Van één neuron tot een chatbot, in gewone woorden.', 'From one neuron to a chatbot, in plain words.'],
    href: '#pad-ai', bron: { pad: 'ai', hoofdstukken: ['10-'] } },
  { key: 'werk', pad: 'ai-werk', titel: ['AI in je werk', 'AI at work'],
    voorWie: ['Wat AI in je vak verandert en hoe je het veilig inzet.', 'What AI changes in your job and how to use it safely.'],
    href: '#pad-ai-werk', bron: { pad: 'ai-werk', hoofdstukken: [''] } },
  { key: 'wereld', pad: 'ai-wereld', titel: ['AI en de wereld', 'AI and the world'],
    voorWie: ['Wat AI met eerlijkheid, werk en de aarde doet, en wie de regels maakt.', 'What AI does to fairness, work and the planet, and who makes the rules.'],
    href: '#pad-ai-wereld', bron: { pad: 'ai-wereld', hoofdstukken: [''] } },
  { key: 'bouwen', pad: 'ai-bouwen', titel: ['Zelf met AI bouwen', 'Build with AI'],
    voorWie: ['Hoe je een AI-hulp maakt, meet en veilig inzet.', 'How to make, measure and safely deploy an AI helper.'],
    href: '#pad-ai-bouwen', bron: { pad: 'ai-bouwen', hoofdstukken: [''] } },
  { key: 'techniek', pad: 'ai-binnen', titel: ['Tot op de bodem', 'All the way down'],
    voorWie: ['De wiskunde, aandacht, denkmodellen en hoe een model leert.', 'The maths, attention, reasoning models and how a model learns.'],
    href: '#pad-ai-binnen', bron: { pad: 'ai-binnen', hoofdstukken: [''] } },
];
