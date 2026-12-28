/* Een taalmodel van binnen: de lessen in volgorde. */
import vakStukjesMaken from './vak-stukjes-maken.ts';
import vakWaarStaatEenWoord from './vak-waar-staat-een-woord.ts';
import vakKoppenEnMasker from './vak-koppen-en-masker.ts';
import vakVoedingsblokEnExperts from './vak-voedingsblok-en-experts.ts';
import vakHoeGoedVoorspeltHet from './vak-hoe-goed-voorspelt-het.ts';
import vakKiezenUitDeKansen from './vak-kiezen-uit-de-kansen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakStukjesMaken, vakWaarStaatEenWoord, vakKoppenEnMasker, vakVoedingsblokEnExperts, vakHoeGoedVoorspeltHet, vakKiezenUitDeKansen];
