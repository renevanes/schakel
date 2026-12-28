/* Pad Beveiliging: hoofdstuk 35 (Geheimschrift tot Kwaadaardige software) en hoofdstuk 39 Jezelf beschermen, de lessen van de delen in volgorde. */
import { LESSEN as GEHEIMSCHRIFT } from './geheimschrift/index.ts';
import { LESSEN as SLEUTELS } from './sleutels/index.ts';
import { LESSEN as CERTIFICATEN } from './certificaten/index.ts';
import { LESSEN as TLS } from './tls/index.ts';
import { LESSEN as TOEGANG } from './toegang/index.ts';
import { LESSEN as EEN_KEER_INLOGGEN } from './een-keer-inloggen/index.ts';
import { LESSEN as TUNNELS } from './tunnels/index.ts';
import { LESSEN as KWAADAARDIG } from './kwaadaardig/index.ts';
import { LESSEN as VEILIG_ONLINE } from './veilig-online/index.ts';
import { LESSEN as OPLICHTING } from './oplichting/index.ts';
import { LESSEN as INBREKERS } from './inbrekers/index.ts';
import { LESSEN as APPARATEN_BESCHERMEN } from './apparaten-beschermen/index.ts';
import { LESSEN as AANVALLEN } from './aanvallen/index.ts';
import type { Les } from '../les.ts';

export { GEHEIMSCHRIFT, SLEUTELS, CERTIFICATEN, TLS, TOEGANG, EEN_KEER_INLOGGEN, TUNNELS, KWAADAARDIG, VEILIG_ONLINE, OPLICHTING, INBREKERS, APPARATEN_BESCHERMEN, AANVALLEN };
/** Hoofdstuk 35. */
export const BEV_LESSEN: Les[] = [...GEHEIMSCHRIFT, ...SLEUTELS, ...CERTIFICATEN, ...TLS, ...TOEGANG, ...EEN_KEER_INLOGGEN, ...TUNNELS, ...KWAADAARDIG];
/** Hoofdstuk 39 Jezelf beschermen (de lessen laden met Netwerk mee, zie content/netwerk-lessen.ts). */
export const VEILIG_LESSEN: Les[] = [...VEILIG_ONLINE, ...OPLICHTING, ...INBREKERS, ...APPARATEN_BESCHERMEN, ...AANVALLEN];
