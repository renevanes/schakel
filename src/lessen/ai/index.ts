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
import { LESSEN as GEWICHT_EN_FOUT } from './gewicht-en-fout';
import { LESSEN as SCORE_EN_KANS } from './score-en-kans';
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
import { LESSEN as AI_MAAKT } from './ai-maakt';
import { LESSEN as AI_BEWEEGT } from './ai-beweegt';
import { LESSEN as DOORLICHT } from './doorlicht';
import { LESSEN as LANGE_TEKSTEN } from './lange-teksten';
import { LESSEN as ZELF_MAKEN } from './zelf-maken';
import { LESSEN as GROEI } from './groei';
import { LESSEN as VORM } from './vorm';
import { LESSEN as MAAT } from './maat';
import type { Les } from '../les';

export { WAT_AI_DOET, MODEL, NEURONEN, LEREN, PLAATJES, TAALMODEL, CHATBOTS, OM_JE_HEEN, VERANTWOORD, GEWICHT_EN_FOUT, SCORE_EN_KANS, VAN_DICHTBIJ, GROTE_MODELLEN, WISKUNDE, METEN, TRAINEN, LEREN_BETER, TAALMODEL_VAN_BINNEN, SPELEN, BEELD_EN_GELUID, VEILIG, PRAKTIJK, NADENKEN, HARNAS, ZIEN_EN_HOREN, KLEIN, DATA, AI_MAAKT, AI_BEWEEGT, DOORLICHT, LANGE_TEKSTEN, ZELF_MAKEN, GROEI, VORM, MAAT };
/** Kern. */
export const AI_LESSEN: Les[] = [...WAT_AI_DOET, ...MODEL, ...ZELF_MAKEN, ...NEURONEN, ...LEREN, ...PLAATJES, ...TAALMODEL, ...CHATBOTS, ...OM_JE_HEEN, ...VERANTWOORD, ...AI_MAAKT, ...AI_BEWEEGT];
/** Pad AI van binnen (keuze Rene, 21 dec 2026): hoe modellen van binnen werken. */
export const AI_TECH_LESSEN: Les[] = [...GEWICHT_EN_FOUT, ...SCORE_EN_KANS, ...VAN_DICHTBIJ, ...GROTE_MODELLEN, ...WISKUNDE, ...LEREN_BETER, ...TAALMODEL_VAN_BINNEN, ...SPELEN, ...BEELD_EN_GELUID, ...VEILIG, ...NADENKEN, ...ZIEN_EN_HOREN, ...DOORLICHT, ...LANGE_TEKSTEN, ...GROEI, ...VORM, ...MAAT];
/** Pad AI bouwen en inzetten (keuze Rene, 21 dec 2026): modellen meten, trainen, inzetten en er zelf mee bouwen. */
export const AI_BOUW_LESSEN: Les[] = [...METEN, ...TRAINEN, ...PRAKTIJK, ...HARNAS, ...KLEIN, ...DATA];
