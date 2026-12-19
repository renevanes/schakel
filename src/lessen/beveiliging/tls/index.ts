/* TLS en de handdruk: de lessen in volgorde. */
import vanSslNaarTls from './van-ssl-naar-tls';
import deHanddrukStapVoorStap from './de-handdruk-stap-voor-stap';
import elkeKeerEenNieuweSleutel from './elke-keer-een-nieuwe-sleutel';
import certificatenBuitenDeBrowser from './certificaten-buiten-de-browser';
import jeEigenCertificaatThuis from './je-eigen-certificaat-thuis';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vanSslNaarTls, deHanddrukStapVoorStap, elkeKeerEenNieuweSleutel, certificatenBuitenDeBrowser, jeEigenCertificaatThuis];
