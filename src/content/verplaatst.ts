/**
 * Lessen die zijn samengevoegd, verhuisd of hernoemd: oude naam (slug) naar de les die ervoor in de plaats kwam.
 * Oude links gaan naar de nieuwe les (main.ts) en de voortgang verhuist mee (moveProgress in progress-core.ts).
 * Dubbele stof samengevoegd (17 dec 2026): wattuur zit in Watt en kilowattuur, de voeding van een schakeling staat
 * in de vakroute van Computer bouwen, AI laten programmeren is hoofdstuk 33 en woorden als getallen werd Rekenen met woorden.
 */
export const VERPLAATST: Record<string, string> = {
  'app-watt-en-wattuur': 'app-watt-en-kilowattuur',
  'app-spanning-aan-het-eind': 'vak-spanning-aan-het-eind',
  'app-lading-als-buffer': 'vak-lading-als-buffer',
  'app-het-lampje-dimmen': 'vak-het-lampje-dimmen',
  'ai-woorden-als-getallen': 'ai-rekenen-met-woorden',
  'ai-ai-laat-programmeren': 'prog-ai-hoe-een-ai-code-schrijft',
};
