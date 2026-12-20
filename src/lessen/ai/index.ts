/* Pad Hoe AI werkt: de lessen van de delen in volgorde, eerst Kern (hoofdstuk AI), dan Verdieping (hoofdstuk AI_TECH). */
import { LESSEN as WAT_AI_DOET } from './wat-ai-doet';
import { LESSEN as MODEL } from './model';
import { LESSEN as NEURONEN } from './neuronen';
import { LESSEN as LEREN } from './leren';
import { LESSEN as PLAATJES } from './plaatjes';
import { LESSEN as TAALMODEL } from './taalmodel';
import { LESSEN as CHATBOTS } from './chatbots';
import { LESSEN as OM_JE_HEEN } from './om-je-heen';
import { LESSEN as VERANTWOORD } from './verantwoord';
import { LESSEN as VAN_DICHTBIJ } from './van-dichtbij';
import { LESSEN as GROTE_MODELLEN } from './grote-modellen';
import { LESSEN as WISKUNDE } from './wiskunde';
import { LESSEN as METEN } from './meten';
import { LESSEN as TRAINEN } from './trainen';
import { LESSEN as LEREN_BETER } from './leren-beter';
import { LESSEN as TAALMODEL_VAN_BINNEN } from './taalmodel-van-binnen';
import { LESSEN as SPELEN } from './spelen';
import { LESSEN as BEELD_EN_GELUID } from './beeld-en-geluid';
import { LESSEN as VEILIG } from './veilig';
import { LESSEN as PRAKTIJK } from './praktijk';
import { LESSEN as NADENKEN } from './nadenken';
import { LESSEN as HARNAS } from './harnas';
import { LESSEN as ZIEN_EN_HOREN } from './zien-en-horen';
import { LESSEN as KLEIN } from './klein';
import { LESSEN as DATA } from './data';
import type { Les } from '../les';

export { WAT_AI_DOET, MODEL, NEURONEN, LEREN, PLAATJES, TAALMODEL, CHATBOTS, OM_JE_HEEN, VERANTWOORD, VAN_DICHTBIJ, GROTE_MODELLEN, WISKUNDE, METEN, TRAINEN, LEREN_BETER, TAALMODEL_VAN_BINNEN, SPELEN, BEELD_EN_GELUID, VEILIG, PRAKTIJK, NADENKEN, HARNAS, ZIEN_EN_HOREN, KLEIN, DATA };
/** Kern. */
export const AI_LESSEN: Les[] = [...WAT_AI_DOET, ...MODEL, ...NEURONEN, ...LEREN, ...PLAATJES, ...TAALMODEL, ...CHATBOTS, ...OM_JE_HEEN, ...VERANTWOORD];
/** Verdieping. */
export const AI_TECH_LESSEN: Les[] = [...VAN_DICHTBIJ, ...GROTE_MODELLEN, ...WISKUNDE, ...METEN, ...TRAINEN, ...LEREN_BETER, ...TAALMODEL_VAN_BINNEN, ...SPELEN, ...BEELD_EN_GELUID, ...VEILIG, ...PRAKTIJK, ...NADENKEN, ...HARNAS, ...ZIEN_EN_HOREN, ...KLEIN, ...DATA];
