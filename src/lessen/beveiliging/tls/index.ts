/* TLS en de handdruk: de lessen in volgorde. */
import vanSslNaarTls from './van-ssl-naar-tls.ts';
import deHanddrukStapVoorStap from './de-handdruk-stap-voor-stap.ts';
import elkeKeerEenNieuweSleutel from './elke-keer-een-nieuwe-sleutel.ts';
import certificatenBuitenDeBrowser from './certificaten-buiten-de-browser.ts';
import jeEigenCertificaatThuis from './je-eigen-certificaat-thuis.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vanSslNaarTls, deHanddrukStapVoorStap, elkeKeerEenNieuweSleutel, certificatenBuitenDeBrowser, jeEigenCertificaatThuis];
