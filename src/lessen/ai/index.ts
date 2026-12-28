/* Pad Hoe AI werkt: de lessen van de delen in volgorde, eerst Kern (hoofdstuk AI), dan Verdieping (hoofdstuk AI_TECH). */
import { LESSEN as WAT_AI_DOET } from './wat-ai-doet/index.ts';
import { LESSEN as MODEL } from './model/index.ts';
import { LESSEN as NEURONEN } from './neuronen/index.ts';
import { LESSEN as LEREN } from './leren/index.ts';
import { LESSEN as PLAATJES } from './plaatjes/index.ts';
import { LESSEN as TAALMODEL } from './taalmodel/index.ts';
import { LESSEN as CHATBOTS } from './chatbots/index.ts';
import { LESSEN as OM_JE_HEEN } from './om-je-heen/index.ts';
import { LESSEN as VERANTWOORD } from './verantwoord/index.ts';
import { LESSEN as GEWICHT_EN_FOUT } from './gewicht-en-fout/index.ts';
import { LESSEN as SCORE_EN_KANS } from './score-en-kans/index.ts';
import { LESSEN as VAN_DICHTBIJ } from './van-dichtbij/index.ts';
import { LESSEN as GROTE_MODELLEN } from './grote-modellen/index.ts';
import { LESSEN as WISKUNDE } from './wiskunde/index.ts';
import { LESSEN as METEN } from './meten/index.ts';
import { LESSEN as TRAINEN } from './trainen/index.ts';
import { LESSEN as LEREN_BETER } from './leren-beter/index.ts';
import { LESSEN as TAALMODEL_VAN_BINNEN } from './taalmodel-van-binnen/index.ts';
import { LESSEN as SPELEN } from './spelen/index.ts';
import { LESSEN as BEELD_EN_GELUID } from './beeld-en-geluid/index.ts';
import { LESSEN as VEILIG } from './veilig/index.ts';
import { LESSEN as PRAKTIJK } from './praktijk/index.ts';
import { LESSEN as NADENKEN } from './nadenken/index.ts';
import { LESSEN as HARNAS } from './harnas/index.ts';
import { LESSEN as ZIEN_EN_HOREN } from './zien-en-horen/index.ts';
import { LESSEN as KLEIN } from './klein/index.ts';
import { LESSEN as DATA } from './data/index.ts';
import { LESSEN as AI_MAAKT } from './ai-maakt/index.ts';
import { LESSEN as AI_BEWEEGT } from './ai-beweegt/index.ts';
import { LESSEN as DOORLICHT } from './doorlicht/index.ts';
import { LESSEN as LANGE_TEKSTEN } from './lange-teksten/index.ts';
import { LESSEN as ZELF_MAKEN } from './zelf-maken/index.ts';
import { LESSEN as GROEI } from './groei/index.ts';
import { LESSEN as VORM } from './vorm/index.ts';
import { LESSEN as MAAT } from './maat/index.ts';
import type { Les } from '../les.ts';

export { WAT_AI_DOET, MODEL, NEURONEN, LEREN, PLAATJES, TAALMODEL, CHATBOTS, OM_JE_HEEN, VERANTWOORD, GEWICHT_EN_FOUT, SCORE_EN_KANS, VAN_DICHTBIJ, GROTE_MODELLEN, WISKUNDE, METEN, TRAINEN, LEREN_BETER, TAALMODEL_VAN_BINNEN, SPELEN, BEELD_EN_GELUID, VEILIG, PRAKTIJK, NADENKEN, HARNAS, ZIEN_EN_HOREN, KLEIN, DATA, AI_MAAKT, AI_BEWEEGT, DOORLICHT, LANGE_TEKSTEN, ZELF_MAKEN, GROEI, VORM, MAAT };
/** Kern. */
export const AI_LESSEN: Les[] = [...WAT_AI_DOET, ...MODEL, ...ZELF_MAKEN, ...NEURONEN, ...LEREN, ...PLAATJES, ...TAALMODEL, ...CHATBOTS, ...OM_JE_HEEN, ...VERANTWOORD, ...AI_MAAKT, ...AI_BEWEEGT];
/** Pad AI van binnen (keuze Rene, 21 dec 2026): hoe modellen van binnen werken. */
export const AI_TECH_LESSEN: Les[] = [...GEWICHT_EN_FOUT, ...SCORE_EN_KANS, ...VAN_DICHTBIJ, ...GROTE_MODELLEN, ...WISKUNDE, ...LEREN_BETER, ...TAALMODEL_VAN_BINNEN, ...SPELEN, ...BEELD_EN_GELUID, ...VEILIG, ...NADENKEN, ...ZIEN_EN_HOREN, ...DOORLICHT, ...LANGE_TEKSTEN, ...GROEI, ...VORM, ...MAAT];
/** Pad AI bouwen en inzetten (keuze Rene, 21 dec 2026): modellen meten, trainen, inzetten en er zelf mee bouwen. */
export const AI_BOUW_LESSEN: Les[] = [...METEN, ...TRAINEN, ...PRAKTIJK, ...HARNAS, ...KLEIN, ...DATA];
