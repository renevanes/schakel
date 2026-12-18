/* De tests draaien in het Engels (de taal van Node). Vul het Engelse taalpakket zoals start.ts dat op de site doet. */
import * as en from '../src/content/en-pack';
import { fillPack } from '../src/lang-pack';

fillPack(en);

/* Laden per pad: op de site komen de kaarten en vragen van de kijklessen pas als je ze opent. De tests nemen alles vooraf. */
import { loadKijk } from '../src/paths';
await loadKijk();

/* Laden per pad: de bouwlessen zelf laden op de site pas als je er een opent. De tests nemen ze vooraf. */
import { loadBouw } from '../src/bouw-laden';
await loadBouw();
