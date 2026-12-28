/* Het web en je apps: de lessen in volgorde. */
import eenAdresOpzoeken from './een-adres-opzoeken.ts';
import eenPaginaOpvragen from './een-pagina-opvragen.ts';
import watEenCookieOnthoudt from './wat-een-cookie-onthoudt.ts';
import eenEmailReist from './een-email-reist.ts';
import eenChatberichtViaDeServer from './een-chatbericht-via-de-server.ts';
import eenMeldingTerwijlDeAppDichtIs from './een-melding-terwijl-de-app-dicht-is.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [eenAdresOpzoeken, eenPaginaOpvragen, watEenCookieOnthoudt, eenEmailReist, eenChatberichtViaDeServer, eenMeldingTerwijlDeAppDichtIs];
