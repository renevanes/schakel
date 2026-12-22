/* Pad Beveiliging: hoofdstuk 35 (Geheimschrift tot Kwaadaardige software) en hoofdstuk 39 Jezelf beschermen, de lessen van de delen in volgorde. */
import { LESSEN as GEHEIMSCHRIFT } from './geheimschrift';
import { LESSEN as SLEUTELS } from './sleutels';
import { LESSEN as CERTIFICATEN } from './certificaten';
import { LESSEN as TLS } from './tls';
import { LESSEN as TOEGANG } from './toegang';
import { LESSEN as EEN_KEER_INLOGGEN } from './een-keer-inloggen';
import { LESSEN as TUNNELS } from './tunnels';
import { LESSEN as KWAADAARDIG } from './kwaadaardig';
import { LESSEN as VEILIG_ONLINE } from './veilig-online';
import { LESSEN as OPLICHTING } from './oplichting';
import { LESSEN as INBREKERS } from './inbrekers';
import { LESSEN as APPARATEN_BESCHERMEN } from './apparaten-beschermen';
import { LESSEN as AANVALLEN } from './aanvallen';
import type { Les } from '../les';

export { GEHEIMSCHRIFT, SLEUTELS, CERTIFICATEN, TLS, TOEGANG, EEN_KEER_INLOGGEN, TUNNELS, KWAADAARDIG, VEILIG_ONLINE, OPLICHTING, INBREKERS, APPARATEN_BESCHERMEN, AANVALLEN };
/** Hoofdstuk 35. */
export const BEV_LESSEN: Les[] = [...GEHEIMSCHRIFT, ...SLEUTELS, ...CERTIFICATEN, ...TLS, ...TOEGANG, ...EEN_KEER_INLOGGEN, ...TUNNELS, ...KWAADAARDIG];
/** Hoofdstuk 39 Jezelf beschermen (de lessen laden met Netwerk mee, zie content/netwerk-lessen.ts). */
export const VEILIG_LESSEN: Les[] = [...VEILIG_ONLINE, ...OPLICHTING, ...INBREKERS, ...APPARATEN_BESCHERMEN, ...AANVALLEN];
