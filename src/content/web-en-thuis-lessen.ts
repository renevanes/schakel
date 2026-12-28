/**
 * Netwerk en internet: twee hoofdstukken uit het plan verdieping (18 dec 2026).
 * Het web en je apps (13-11): een adres opzoeken, een pagina opvragen, cookies, e-mail, chatberichten en meldingen.
 * Je netwerk thuis (13-12): de router, adressen in huis, wifi in elke kamer, een gastnetwerk en zoeken als het niet werkt.
 * De lessen horen bij NET_LESSONS (zelfde lesscherm); de proefjes staan in netwerk.ts, de tekeningen in lesson-art-web.ts.
 */
import type { Words } from './pc-lessen.ts';

type Row = { what: Words; yes: boolean };

/* ---------- De gegevens van de proefjes ---------- */
export const DNS_STAPPEN: Words[] = [
  ['De browser kijkt of hij het adres net nog opzocht', 'The browser checks whether it looked the address up just now'],
  ['Je computer vraagt het aan de opzoekserver van je provider', 'Your computer asks your provider’s lookup server'],
  ['De opzoekserver vraagt een wortelserver wie .nl kent', 'The lookup server asks a root server who knows .nl'],
  ['De server van .nl wijst de server van het domein aan', 'The .nl server points to the domain’s own server'],
  ['Die server geeft het IP-adres terug', 'That server gives back the IP address'],
  ['De opzoekserver onthoudt het antwoord een tijdje', 'The lookup server remembers the answer for a while'],
];
export const DNS_START = [2, 0, 4, 1, 5, 3];
/** Wat de server terugzegt: een statuscode. */
export const STATUS_RONDES: { wat: Words; code: number }[] = [
  { wat: ['De pagina bestaat en komt mee.', 'The page exists and comes along.'], code: 200 },
  { wat: ['De pagina bestaat niet op dit adres.', 'The page does not exist at this address.'], code: 404 },
  { wat: ['De pagina is verhuisd naar een ander adres.', 'The page has moved to another address.'], code: 301 },
  { wat: ['De server zelf ging onderweg mis.', 'The server itself went wrong on the way.'], code: 500 },
  { wat: ['De pagina bestaat, maar jij mag er niet in.', 'The page exists, but you are not allowed in.'], code: 403 },
];
export const STATUS_KEUZES = [200, 301, 403, 404, 500];
export const COOKIE_RIJEN: Row[] = [
  { what: ['Wat er in je winkelmandje zit', 'What is in your shopping basket'], yes: true },
  { what: ['Dat je ingelogd bent', 'That you are logged in'], yes: true },
  { what: ['Welke sites je bezocht, voor een advertentiebedrijf', 'Which sites you visited, for an advertising company'], yes: false },
  { what: ['Je taalkeuze op de site', 'Your language choice on the site'], yes: true },
  { what: ['Een nummer waarmee een ander bedrijf je op honderd sites herkent', 'A number with which another company recognises you on a hundred sites'], yes: false },
  { what: ['Hoe lang je naar elke advertentie keek', 'How long you looked at each advert'], yes: false },
];
export const MAIL_STAPPEN: Words[] = [
  ['Je mailprogramma geeft de mail aan de verzendserver van jouw provider', 'Your email program hands the email to your provider’s sending server'],
  ['De verzendserver zoekt in de adressengids op welke server post voor dat domein krijgt', 'The sending server looks up in the address directory which server receives mail for that domain'],
  ['De ontvangende server kijkt of de afzender echt mag sturen voor dat domein', 'The receiving server checks whether the sender may really send for that domain'],
  ['De mail komt in de postbus van de ontvanger op de server', 'The email lands in the recipient’s mailbox on the server'],
  ['De telefoon van de ontvanger haalt hem op en laat hem zien', 'The recipient’s phone fetches it and shows it'],
];
export const MAIL_START = [3, 0, 4, 2, 1];
export const CHAT_RIJEN: Row[] = [
  { what: ['Van welk nummer het bericht komt', 'Which number the message comes from'], yes: true },
  { what: ['Wat er in het bericht staat', 'What the message says'], yes: false },
  { what: ['Hoe laat het verstuurd is', 'What time it was sent'], yes: true },
  { what: ['De foto die je meestuurt', 'The photo you send along'], yes: false },
  { what: ['Naar wie het gaat', 'Who it goes to'], yes: true },
  { what: ['Wat je in de groep zegt', 'What you say in the group'], yes: false },
];
export const PUSH_STAPPEN: Words[] = [
  ['Je telefoon houdt één lijntje open naar de meldingendienst van Apple of Google', 'Your phone keeps one line open to Apple’s or Google’s notification service'],
  ['Iemand stuurt je een bericht; de server van de app krijgt het', 'Someone sends you a message; the app’s server gets it'],
  ['De server van de app stuurt een seintje naar de meldingendienst', 'The app’s server sends a signal to the notification service'],
  ['De meldingendienst stuurt het seintje over het open lijntje naar je telefoon', 'The notification service sends the signal over the open line to your phone'],
  ['Je telefoon laat de melding zien en maakt de app wakker', 'Your phone shows the notification and wakes the app'],
];
export const PUSH_START = [2, 4, 0, 3, 1];
export const KASTJE_RIJEN: Row[] = [
  { what: ['Pakketjes van je laptop naar internet doorsturen', 'Forwarding packets from your laptop to the internet'], yes: true },
  { what: ['Elk nieuw apparaat een adres geven', 'Giving every new device an address'], yes: true },
  { what: ['De zeekabel naar Amerika onderhouden', 'Maintaining the sea cable to America'], yes: false },
  { what: ['Verbindingen van buiten tegenhouden die jij niet begon', 'Stopping connections from outside that you did not start'], yes: true },
  { what: ['Het wifi-signaal in huis uitzenden', 'Sending out the wifi signal at home'], yes: true },
  { what: ['Bepalen hoe snel je abonnement is', 'Deciding how fast your subscription is'], yes: false },
];
export const THUISADRES_RIJEN: Row[] = [
  { what: ['192.168.1.23', '192.168.1.23'], yes: true },
  { what: ['8.8.8.8', '8.8.8.8'], yes: false },
  { what: ['10.0.0.5', '10.0.0.5'], yes: true },
  { what: ['172.16.4.2', '172.16.4.2'], yes: true },
  { what: ['145.12.3.4', '145.12.3.4'], yes: false },
  { what: ['1.1.1.1', '1.1.1.1'], yes: false },
];
export const DEKKING_RIJEN: Row[] = [
  { what: ['De router midden in huis zetten, hoog op een kast', 'Putting the router in the middle of the house, high on a cupboard'], yes: true },
  { what: ['De router in de meterkast achter een metalen deurtje laten staan', 'Leaving the router in the meter cupboard behind a metal door'], yes: false },
  { what: ['Een tweede wifipunt boven, met een kabel naar de router', 'A second wifi point upstairs, with a cable to the router'], yes: true },
  { what: ['De router achter het aquarium zetten', 'Putting the router behind the aquarium'], yes: false },
  { what: ['Een mesh-systeem met drie punten verspreid door het huis', 'A mesh system with three points spread through the house'], yes: true },
  { what: ['Tien versterkers die elkaar steeds opnieuw doorgeven', 'Ten extenders that keep passing each other on'], yes: false },
];
export const GASTEN_RIJEN: Row[] = [
  { what: ['De telefoon van een vriend die komt logeren', 'The phone of a friend who comes to stay'], yes: true },
  { what: ['Je eigen laptop met je foto’s', 'Your own laptop with your photos'], yes: false },
  { what: ['Een goedkope slimme lamp uit een webwinkel', 'A cheap smart lamp from a web shop'], yes: true },
  { what: ['De computer waarop je bankiert', 'The computer you bank on'], yes: false },
  { what: ['De laptop van de loodgieter', 'The plumber’s laptop'], yes: true },
  { what: ['Je printer, die je eigen laptop moet kunnen vinden', 'Your printer, which your own laptop must be able to find'], yes: false },
];
export const STORING_STAPPEN: Words[] = [
  ['Kijk naar de lampjes op het kastje van de provider', 'Look at the lights on the provider’s box'],
  ['Zet het kastje en de router uit en na een halve minuut weer aan', 'Switch the box and router off and back on after half a minute'],
  ['Kijk of je laptop verbinding heeft met de router', 'Check whether your laptop is connected to the router'],
  ['Ping een vast adres op internet, zoals 1.1.1.1', 'Ping a fixed address on the internet, such as 1.1.1.1'],
  ['Probeer een website met zijn naam: werkt het opzoeken?', 'Try a website by its name: does the lookup work?'],
];
export const STORING_START = [3, 1, 4, 0, 2];

export const WEB_PART_FIRST = 'net-een-adres-opzoeken';
export const THUIS_PART_FIRST = 'net-wat-je-router-doet';

