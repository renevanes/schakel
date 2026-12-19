/* Een taalmodel van binnen: de lessen in volgorde. */
import vakStukjesMaken from './vak-stukjes-maken';
import vakWaarStaatEenWoord from './vak-waar-staat-een-woord';
import vakKoppenEnMasker from './vak-koppen-en-masker';
import vakVoedingsblokEnExperts from './vak-voedingsblok-en-experts';
import vakHoeGoedVoorspeltHet from './vak-hoe-goed-voorspelt-het';
import vakKiezenUitDeKansen from './vak-kiezen-uit-de-kansen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakStukjesMaken, vakWaarStaatEenWoord, vakKoppenEnMasker, vakVoedingsblokEnExperts, vakHoeGoedVoorspeltHet, vakKiezenUitDeKansen];
