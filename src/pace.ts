/** Rustig of snel door de uitleg van een les: klein, zodat kijk- en codelessen het kunnen gebruiken zonder de theorie te laden. */
import type { Pace } from './lesson-kind.ts';
import { save, store } from './shared.ts';

export const pace = (): Pace => store.pace === 'snel' ? 'snel' : 'rustig';
export function setPace(to: Pace): void { store.pace = to; save(); }
