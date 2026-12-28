/**
 * Onder de motorkap: het zesde deel van Netwerk en veiligheid, op Technisch niveau (route Beveiliging, maat Vak, 16 dec 2026).
 * Drie kijklessen die een stap verder gaan dan Beveiligen: wat een chip verraadt als je meet, hoe twee computers
 * in het openbaar een geheime sleutel afspreken, en hoe je een aanval in een logboek herkent. Alles vanuit wie beschermt.
 * Elke kaart heeft een tekst voor Met vakwoorden (bouwer) en Technisch (maker). Proefjes in netwerk.ts, rekenregels in netwerk-core.ts.
 */
import type { Words } from './pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Het slot dat cijfer voor cijfer vergelijkt. De code heeft geen nul, zodat aanvullen met nullen nooit per ongeluk klopt. */
export const SLOT_CODE = '472';
/** Sleutel afspreken met kleine getallen: iedereen kent 11 en 2, Anna kiest geheim 3 en Bram geheim 4. */
export const DH_P = 11, DH_G = 2, DH_A = 3, DH_B = 4;
export const DH_KEUZES = [3, 4, 5, 8, 9];
/** Regels uit het logboek van een server: gewoon of verdacht? */
export const LOGBOEK: { what: Words; yes: boolean }[] = [
  { what: ['08:01 Sam logt in vanaf thuis, de eerste poging is goed', '08:01 Sam logs in from home, the first try is right'], yes: true },
  { what: ['03:12 Eén adres probeert in een minuut 400 keer in te loggen als admin', '03:12 One address tries to log in as admin 400 times in a minute'], yes: false },
  { what: ['09:30 Noor typt haar wachtwoord één keer fout en daarna goed', '09:30 Noor types her password wrong once and then right'], yes: true },
  { what: ['02:00 Eén adres klopt in tien seconden op duizend verschillende poorten', '02:00 One address knocks on a thousand different ports in ten seconds'], yes: false },
  { what: ['02:00 De server maakt zoals elke nacht een reservekopie', '02:00 The server makes a backup, like every night'], yes: true },
  { what: ['04:10 Sam logt in vanuit een ander land en haalt alle klantgegevens op', '04:10 Sam logs in from another country and fetches all customer data'], yes: false },
  { what: ['11:00 Op 300 accounts één poging, steeds met het wachtwoord Welkom123', '11:00 One try on 300 accounts, each time with the password Welcome123'], yes: false },
];

