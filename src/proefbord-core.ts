/** De vaste delen van het proefbord, zonder scherm. Draait ook in de tests. */
import { PWR, W, type Circuit, type Part } from './core';

/** De voeding zit er al op, en plus en min zijn links en rechts onderaan verbonden. */
export const BASE: Part[] = [PWR('L'), W('L+:30', 'R+:30'), W('L-:29', 'R-:29')];

export function proefbordCircuit(list: Part[]): Circuit {
  return { steps: [{ add: [...BASE, ...list] }], inputs: [], logic: () => ({}), checks: [], simulate: true };
}
