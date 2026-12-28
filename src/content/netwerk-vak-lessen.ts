/**
 * Vakroute: protocollen en routering. Het zevende deel van Netwerk en veiligheid, op Technisch niveau (keuze Rene, 17 dec 2026).
 * Vier kijklessen die een stap verder gaan dan Bits, pakketjes en adressen: hoe een pakketje laag om laag verpakt zit,
 * hoe je een blok adressen (subnet) uitrekent, hoe routers samen de kortste weg vinden en hoe TCP niets kwijtraakt.
 * Elke kaart heeft een tekst voor Met vakwoorden (bouwer) en Technisch (maker). Proefjes in netwerk.ts, rekenregels in netwerk-core.ts.
 */
import type { Words } from './pc-lessen.ts';

/* ---------- De gegevens van de proefjes ---------- */
/** Inpakken van binnen naar buiten. Het proefje begint door elkaar. */
export const LAGEN: Words[] = [
  ['Je app maakt het bericht: Hoi Sam', 'Your app makes the message: Hi Sam'],
  ['TCP zet er een kopje voor met poort 443 en een volgnummer', 'TCP puts a header in front with port 443 and a sequence number'],
  ['IP zet er een kopje voor met het adres van de computer van Sam', 'IP puts a header in front with the address of Sam’s computer'],
  ['Wifi zet er een kopje voor met het MAC-adres van je router', 'Wifi puts a header in front with the MAC address of your router'],
  ['De bits gaan als radiogolf naar de router', 'The bits go to the router as a radio wave'],
];
export const LAGEN_START = [3, 0, 4, 2, 1];

/** Blokken adressen: hoeveel bits er voor het netwerk zijn (het getal achter de schuine streep). */
export const SUBNET_RONDES: { prefix: number; bruikbaar: boolean }[] = [
  { prefix: 24, bruikbaar: false },
  { prefix: 26, bruikbaar: false },
  { prefix: 28, bruikbaar: true },
  { prefix: 30, bruikbaar: true },
];
export const SUBNET_KEUZES = [2, 4, 14, 16, 64, 254, 256];

/** Vijf routers en de kosten van elke verbinding (hoe lang een pakketje erover doet, in milliseconden). */
export const ROUTERS = ['A', 'B', 'C', 'D', 'E'];
export const VERBINDINGEN: [from: string, to: string, kosten: number][] = [
  ['A', 'B', 4], ['A', 'C', 1], ['C', 'B', 2], ['B', 'D', 1], ['C', 'D', 5], ['D', 'E', 3], ['C', 'E', 9],
];
/** Het proefje vraagt de kortste weg van A naar deze routers, in deze volgorde. */
export const WEG_DOELEN = ['C', 'B', 'D', 'E'];
export const WEG_KEUZES = [1, 2, 3, 4, 5, 6, 7, 9, 10];

/** TCP: telt in bytes. Volgnummer en lengte van een stukje; het antwoord is het volgnummer dat de ontvanger nu verwacht. */
export const TCP_RONDES: { seq: number; len: number }[] = [
  { seq: 1000, len: 500 },
  { seq: 1500, len: 500 },
  { seq: 2000, len: 1000 },
];
export const TCP_KEUZES = [1000, 1500, 2000, 2500, 3000, 3500];

