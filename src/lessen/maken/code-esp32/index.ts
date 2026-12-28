/* De codelessen in volgorde. */
import schakelaarEsp32 from './schakelaar-esp32.ts';
import berichtEsp32 from './bericht-esp32.ts';
import zuinigMetenEsp32 from './zuinig-meten-esp32.ts';
import lampViaTelefoon from './lamp-via-telefoon.ts';
import metingOpTelefoon from './meting-op-telefoon.ts';
import slimNachtlampje from './slim-nachtlampje.ts';
import type { CodeLes } from '../../codeles.ts';

export const LESSEN: CodeLes[] = [schakelaarEsp32, berichtEsp32, zuinigMetenEsp32, lampViaTelefoon, metingOpTelefoon, slimNachtlampje];
