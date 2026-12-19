/* De codelessen in volgorde. */
import schakelaarEsp32 from './schakelaar-esp32';
import berichtEsp32 from './bericht-esp32';
import zuinigMetenEsp32 from './zuinig-meten-esp32';
import lampViaTelefoon from './lamp-via-telefoon';
import metingOpTelefoon from './meting-op-telefoon';
import slimNachtlampje from './slim-nachtlampje';
import type { CodeLes } from '../../codeles';

export const LESSEN: CodeLes[] = [schakelaarEsp32, berichtEsp32, zuinigMetenEsp32, lampViaTelefoon, metingOpTelefoon, slimNachtlampje];
