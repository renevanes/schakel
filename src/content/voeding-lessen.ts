/**
 * Voeding van een schakeling, in de vakroute Computer bouwen (vak-lessen.ts): spanning die een kabel kost, een emmertje
 * als buffer en dimmen door snel te schakelen. Elke les heeft kaarten op drie niveaus, een proefje (voeding.ts) en vragen.
 */
import type { Words } from './pc-lessen.ts';

type Stand = { label: Words; value: number };
export const VOEDING_PROEVEN = {
  spanningsval: { title: ['Kies de stroom', 'Choose the current'], standen: [
    { label: ['Uit: 0 A', 'Off: 0 A'], value: 0 }, { label: ['Rustig: 0,5 A', 'Idle: 0.5 A'], value: 0.5 },
    { label: ['Druk: 1 A', 'Busy: 1 A'], value: 1 }, { label: ['Piek: 2 A', 'Peak: 2 A'], value: 2 },
  ] },
  condensatorPiek: { title: ['Kies het emmertje', 'Choose the bucket'], standen: [
    { label: ['Geen emmertje', 'No bucket'], value: 0 }, ...[100, 200, 400].map(value => ({ label: [value + ' µF', value + ' µF'] as Words, value })),
  ] },
  ledPuls: { title: ['Kies de aan-tijd', 'Choose the on-time'], standen: [0, 25, 50, 100].map(value => ({ label: [value + '%', value + '%'] as Words, value })) },
} satisfies Record<string, { title: Words; standen: Stand[] }>;

export type ProefNaam = keyof typeof VOEDING_PROEVEN;
const percentage = (n: number) => Math.round(Math.max(0, Math.min(1, n)) * 100);
export function uitkomstVoeding(key: ProefNaam, value: number): { power: number; gelukt: boolean; result: Words } {
  const nl = (n: number) => String(n).replace('.', ',');
  if (key === 'ledPuls') {
    const aan = value / 100, vakjes = aan * 4, mA = aan * 20;
    return { power: value, gelukt: mA === 5, result: [`${vakjes} van 4 vakjes aan. Gemiddeld ${nl(mA)} mA.`, `On for ${vakjes} of 4 slots. Average ${mA} mA.`] };
  }
  const bron = 5, grens = 4.5;
  // mA × ms / µF geeft volt; zonder condensator is er geen buffer.
  const val = key === 'spanningsval' ? value * 0.5 : value ? Math.min(bron, 20 * 10 / value) : bron;
  const over = bron - val;
  const uitleg: Words = over < grens ? ['Het apparaat valt uit.', 'The device shuts off.'] : over === grens ? ['Precies op de grens.', 'Right at the limit.'] : ['Het apparaat blijft aan.', 'The device stays on.'];
  return {
    power: percentage(over / bron), gelukt: key === 'spanningsval' ? over < grens : over >= grens,
    result: [`Val: ${nl(val)} V. Er blijft ${nl(over)} V over. ${uitleg[0]}`, `Drop: ${val} V. That leaves ${over} V. ${uitleg[1]}`],
  };
}
