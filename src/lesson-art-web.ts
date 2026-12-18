/**
 * Tekeningen bij Het web en je apps en Je netwerk thuis (Netwerk delen 11 en 12, content/web-en-thuis-lessen.ts): één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'part'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const line = (d: string, cls = 'w'): string => '<path d="' + d + '" class="' + cls + '"/>';
const lock = (x: number, y: number, open = false): string => '<path d="M' + (x - 8) + ' ' + y + 'v-8a8 8 0 0 1 16 0' + (open ? 'v-4' : 'v8') + '" class="w"/><rect x="' + (x - 12) + '" y="' + y + '" width="24" height="18" rx="3" class="lockbody"/>';
const person = (x: number, y: number, label = ''): string => '<circle cx="' + x + '" cy="' + (y - 14) + '" r="7" class="part"/>' + line('M' + (x - 11) + ' ' + (y + 8) + 'a11 11 0 0 1 22 0') + (label ? tx(x, y + 20, label, 'mid tiny') : '');
const screen = (x: number, y: number, w = 44, h = 28): string => box(x - w / 2, y - h / 2, w, h, 'screen') + line('M' + (x - w / 2 - 6) + ' ' + (y + h / 2 + 3) + 'h' + (w + 12));
const eye = (x: number, y: number): string => '<path d="M' + (x - 10) + ' ' + y + 'q10 -9 20 0q-10 9 -20 0z" class="part"/><circle cx="' + x + '" cy="' + y + '" r="3" class="chip"/>';
const server = (x: number, y: number): string => [0, 1, 2].map((i) => box(x - 16, y - 18 + i * 12, 32, 10, 'chip') + '<circle cx="' + (x + 10) + '" cy="' + (y - 13 + i * 12) + '" r="1.8" class="hot"/>').join('');
/** Een telefoon, staand. */
const phone = (x: number, y: number, cls = 'screen'): string => box(x - 10, y - 18, 20, 36, 'part') + box(x - 7, y - 14, 14, 26, cls);
/** De router thuis: een plat kastje met twee antennes en lampjes. */
const router = (x: number, y: number, rood = -1): string => box(x - 24, y - 8, 48, 16, 'chip') + line('M' + (x - 16) + ' ' + (y - 8) + 'v-12M' + (x + 16) + ' ' + (y - 8) + 'v-12') +
  [0, 1, 2, 3].map((i) => '<circle cx="' + (x - 14 + i * 9) + '" cy="' + y + '" r="2" class="' + (i === rood ? 'packet' : 'hot') + '"/>').join('');
/** Wifi-boogjes rond een punt; n bogen. */
const wifi = (x: number, y: number, n = 3, cls = 'w'): string => Array.from({ length: n }, (_, i) => '<path d="M' + (x - 6 - i * 6) + ' ' + (y - 4 - i * 4) + 'a' + (8 + i * 8) + ' ' + (8 + i * 8) + ' 0 0 1 ' + (12 + i * 12) + ' 0" class="' + cls + '" fill="none"/>').join('');
/** Een envelop. */
const env = (x: number, y: number, open = false, cls = 'paper'): string => box(x, y, 40, 26, cls) + line(open ? 'M' + x + ' ' + y + 'l20 -12l20 12' : 'M' + x + ' ' + y + 'l20 14l20 -14');
/** Een vinkje. */
const vink = (x: number, y: number, cls = 'w'): string => line('M' + x + ' ' + y + 'l4 4l8 -9', cls);
/** Een label met een vakje eromheen. */
const tag = (x: number, y: number, w: number, s: string, cls = 'paper'): string => box(x, y, w, 18, cls) + tx(x + w / 2, y + 13, s, 'mid tiny');
/** Een huisje. */
const huis = (x: number, y: number, w = 70, h = 60): string => line('M' + x + ' ' + (y + 20) + 'L' + (x + w / 2) + ' ' + y + 'L' + (x + w) + ' ' + (y + 20) + 'V' + (y + h) + 'H' + x + 'Z');

export const WEB_ART: Record<string, Art[]> = {
  /* ---------- Het web en je apps ---------- */
  'net-een-adres-opzoeken': [
    [['Jij typt een naam, het pakketje heeft een nummer nodig.', 'You type a name, the packet needs a number.'],
      tag(14, 40, 80, 'schakel.nl') + arrow(98, 49, 140, 49) + tag(144, 40, 86, '185.199.108.153', 'packet') + tx(54, 80, L('voor mensen', 'for people'), 'mid tiny') + tx(187, 80, L('voor computers', 'for computers'), 'mid tiny')],
    [['Je computer vraagt het aan de opzoekserver van je provider.', 'Your computer asks your provider’s lookup server.'],
      screen(40, 58) + arrow(66, 50, 150, 50) + tx(108, 42, 'schakel.nl?', 'mid tiny') + server(180, 62) + arrow(150, 72, 66, 72) + tx(108, 88, '185.199.108.153', 'mid tiny')],
    [['De opzoekserver vraagt van rechts naar links: wortel, dan .nl, dan het domein.', 'The lookup server asks from right to left: root, then .nl, then the domain.'],
      server(30, 64) + [[100, L('wortel', 'root')], [160, '.nl'], [214, 'schakel.nl']].map(([x, n], i) => server(x as number, 70) + tx(x as number, 100, n as string, 'mid tiny') + '<path d="M30 40Q' + ((30 + (x as number)) / 2) + ' ' + (22 - i * 8) + ' ' + (x as number) + ' 44" class="arrow" fill="none"/>').join('')],
    [['Bij elk antwoord staat hoe lang je het mag onthouden.', 'Each answer says how long you may remember it.'],
      tag(30, 34, 180, 'schakel.nl → 185.199.108.153') + tag(80, 62, 80, L('1 uur', '1 hour'), 'packet') + tx(120, 102, L('zolang hoeft niemand opnieuw te vragen', 'until then nobody needs to ask again'), 'mid tiny')],
    [['De eerste keer kost tachtig milliseconden, de tweede keer een paar.', 'The first time takes eighty milliseconds, the second time a few.'],
      box(30, 36, 160, 18, 'packet') + tx(110, 49, '80 ms', 'mid tiny') + box(30, 70, 8, 18, 'packet') + tx(56, 83, '2 ms', 'mid tiny') + tx(210, 49, '1', 'mid small') + tx(210, 83, '2', 'mid small')],
  ],
  'net-een-pagina-opvragen': [
    [['De browser vraagt een pagina, de server stuurt een antwoord terug.', 'The browser asks for a page, the server sends an answer back.'],
      screen(40, 58) + arrow(66, 48, 170, 48) + tx(118, 40, 'GET /lessen', 'mid tiny') + server(200, 62) + arrow(170, 74, 66, 74) + tx(118, 90, '200 OK + ' + L('pagina', 'page'), 'mid tiny')],
    [['Aan het eerste cijfer zie je hoe het ging.', 'The first digit shows how it went.'],
      [['200', L('goed', 'fine')], ['301', L('verhuisd', 'moved')], ['404', L('niet hier', 'not here')], ['500', L('server stuk', 'server broke')]].map(([c, w], i) => tag(14 + i * 56, 36, 48, c, i === 0 ? 'paper' : 'packet') + tx(38 + i * 56, 72, w, 'mid tiny')).join('')],
    [['Voor elk plaatje en elk stukje opmaak vraagt de browser opnieuw.', 'For every picture and every piece of styling the browser asks again.'],
      screen(40, 60, 50, 36) + Array.from({ length: 6 }, (_, i) => arrow(68, 60, 140, 22 + i * 15) + box(144, 16 + i * 15, 60, 11, i % 2 ? 'paper' : 'part')).join('')],
    [['Met https gaat dezelfde vraag versleuteld; meekijkers zien alleen de server.', 'With https the same question travels encrypted; eavesdroppers only see the server.'],
      screen(36, 60) + line('M60 60H178', 'w dash') + lock(118, 58) + eye(118, 28) + server(204, 62) + tx(118, 100, L('ziet: welke server, niet welke pagina', 'sees: which server, not which page'), 'mid tiny')],
    [['Bij een oude link zegt de server 301, en je browser vraagt het nieuwe adres.', 'With an old link the server says 301, and your browser asks for the new address.'],
      screen(30, 60, 36, 26) + arrow(52, 46, 110, 30) + tag(112, 20, 44, '301', 'packet') + arrow(52, 60, 110, 60) + tag(112, 51, 44, '200') + server(200, 56) + tx(134, 96, L('jij ziet alleen het recept', 'you only see the recipe'), 'mid tiny')],
  ],
  'net-wat-een-cookie-onthoudt': [
    [['Elke vraag staat op zichzelf: zonder hulp vergeet de server je meteen.', 'Each request stands alone: without help the server forgets you at once.'],
      screen(40, 58) + server(190, 62) + arrow(66, 44, 168, 44) + arrow(66, 76, 168, 76) + tx(190, 98, L('wie ben jij?', 'who are you?'), 'mid tiny')],
    [['De site geeft een briefje mee, en je browser stuurt het steeds mee terug.', 'The site hands over a note, and your browser keeps sending it back.'],
      screen(40, 58) + server(190, 62) + arrow(168, 44, 66, 44) + tag(84, 28, 72, 'mandje=8f3a', 'packet') + arrow(66, 80, 168, 80) + tag(84, 86, 72, 'mandje=8f3a', 'packet')],
    [['Hetzelfde advertentiebedrijf op veel sites herkent jou overal.', 'The same advertising company on many sites recognises you everywhere.'],
      [0, 1, 2].map((i) => box(14 + i * 50, 24, 42, 30, 'paper') + box(34 + i * 50, 42, 18, 10, 'packet') + arrow(43 + i * 50, 56, 190, 86)).join('') + server(204, 92) + eye(204, 60)],
    [['Weigeren moet net zo makkelijk zijn als accepteren.', 'Refusing must be as easy as accepting.'],
      box(20, 30, 200, 60, 'paper') + tx(120, 50, L('Cookies?', 'Cookies?'), 'mid small') + tag(40, 62, 70, L('Accepteren', 'Accept')) + tag(130, 62, 70, L('Weigeren', 'Refuse'))],
    [['De schoenen die je bekeek, volgen je naar een nieuwssite.', 'The shoes you looked at follow you to a news site.'],
      box(14, 30, 80, 56, 'paper') + tx(54, 24, L('webwinkel', 'web shop'), 'mid tiny') + line('M30 66h40l6 -10h-30z') + arrow(98, 58, 142, 58) + box(146, 30, 80, 56, 'paper') + tx(186, 24, L('nieuwssite', 'news site'), 'mid tiny') + box(156, 60, 60, 20, 'packet') + line('M168 74h30l4 -7h-22z')],
  ],
  'net-een-email-reist': [
    [['Een e-mail gaat via twee postkantoren: dat van jou en dat van de ontvanger.', 'An email goes via two post offices: yours and the recipient’s.'],
      phone(24, 60) + arrow(38, 60, 66, 60) + server(86, 62) + arrow(104, 60, 136, 60) + server(156, 62) + arrow(174, 60, 202, 60) + phone(216, 60) + tx(86, 96, L('jouw provider', 'your provider'), 'mid tiny') + tx(156, 96, L('postbus', 'mailbox'), 'mid tiny')],
    [['In DNS staat bij elk domein welke server de post aanneemt.', 'DNS lists for every domain which server accepts the mail.'],
      tag(14, 30, 90, 'voorbeeld.nl') + arrow(108, 39, 128, 39) + tag(132, 30, 100, 'mx.voorbeeld.nl', 'packet') + env(40, 70) + tx(140, 86, 'noor@voorbeeld.nl', 'mid tiny')],
    [['Het afzenderadres is gewoon tekst; iedereen kan elk adres typen.', 'The sender address is just text; anyone can type any address.'],
      env(30, 46) + tag(84, 30, 130, L('van: bank@jouwbank.nl', 'from: bank@yourbank.com'), 'packet') + person(150, 88)],
    [['De ontvangende server weegt elke mail en zet spam apart.', 'The receiving server weighs every email and puts spam aside.'],
      server(40, 60) + arrow(60, 60, 110, 60) + line('M110 40h30l-15 20z') + arrow(125, 66, 125, 90) + arrow(144, 50, 190, 40) + env(190, 28) + env(110, 92, false, 'packet') + tx(212, 70, L('postbus', 'inbox'), 'mid tiny') + tx(176, 106, 'spam', 'mid tiny')],
    [['De mail wacht in de postbus tot de tablet van oma hem ophaalt.', 'The email waits in the mailbox until grandma’s tablet fetches it.'],
      phone(24, 60) + arrow(38, 60, 96, 60) + server(116, 62) + line('M136 60H180', 'w dash') + box(184, 42, 44, 36, 'screen') + wifi(206, 34, 2) + tx(206, 96, L('oma', 'grandma'), 'mid tiny')],
  ],
  'net-een-chatbericht-via-de-server': [
    [['Een chatbericht gaat altijd via de server van de app.', 'A chat message always goes via the app’s server.'],
      phone(30, 60) + arrow(44, 56, 104, 56) + server(120, 60) + arrow(138, 56, 196, 56) + phone(210, 60) + line('M44 90H196', 'w dash') + tx(120, 104, L('niet rechtstreeks', 'not directly'), 'mid tiny')],
    [['Eén vinkje: op de server. Twee: op de telefoon. Blauw: gelezen.', 'One tick: on the server. Two: on the phone. Blue: read.'],
      [0, 1, 2].map((i) => box(20 + i * 72, 40, 60, 24, 'paper') + vink(34 + i * 72, 52, i === 2 ? 'hot' : 'w') + (i > 0 ? vink(42 + i * 72, 52, i === 2 ? 'hot' : 'w') : '')).join('') + tx(50, 84, 'server', 'mid tiny') + tx(122, 84, L('telefoon', 'phone'), 'mid tiny') + tx(194, 84, L('gelezen', 'read'), 'mid tiny')],
    [['De server geeft alleen een dichte envelop door.', 'The server only passes on a sealed envelope.'],
      phone(30, 60) + server(120, 60) + env(100, 18) + lock(120, 30) + phone(210, 60) + arrow(44, 60, 100, 60) + arrow(140, 60, 196, 60)],
    [['Op de envelop staat wel van wie, voor wie en wanneer.', 'The envelope does show from whom, to whom and when.'],
      env(30, 40, false, 'packet') + tag(90, 24, 130, L('van: Sam', 'from: Sam')) + tag(90, 48, 130, L('voor: Noor', 'to: Noor')) + tag(90, 72, 130, '21:14') + eye(50, 92)],
    [['Eén vinkje zolang je vriend vliegt, twee na de landing.', 'One tick while your friend is flying, two after landing.'],
      line('M150 40l40 -6l-14 10l20 8l-6 2l-20 -6l-14 6z', 'w') + server(80, 66) + box(20, 92, 40, 16, 'paper') + vink(30, 100) + box(160, 92, 50, 16, 'paper') + vink(170, 100) + vink(178, 100)],
  ],
  'net-een-melding-terwijl-de-app-dicht-is': [
    [['Dertig apps die elke minuut vragen, houden de radio steeds aan.', 'Thirty apps asking every minute keep the radio on all the time.'],
      phone(40, 60) + Array.from({ length: 5 }, (_, i) => arrow(54, 60, 180, 22 + i * 19)).join('') + Array.from({ length: 5 }, (_, i) => box(184, 16 + i * 19, 36, 12, 'paper')).join('') + tx(40, 100, L('accu leeg', 'battery flat'), 'mid tiny')],
    [['Eén open lijntje voor alle apps samen.', 'One open line for all apps together.'],
      phone(40, 60) + line('M54 60H170', 'w') + server(190, 62) + tx(112, 50, L('één verbinding', 'one connection'), 'mid tiny') + tx(190, 96, L('meldingendienst', 'notification service'), 'mid tiny')],
    [['Een seintje gaat van de server van de app via de meldingendienst naar je telefoon.', 'A signal goes from the app’s server via the notification service to your phone.'],
      server(36, 60) + arrow(54, 60, 98, 60) + server(118, 60) + arrow(136, 60, 186, 60) + phone(204, 60) + box(190, 34, 28, 8, 'packet') + tx(36, 96, 'app', 'mid tiny') + tx(118, 96, L('dienst', 'service'), 'mid tiny')],
    [['De dienst ziet welke apps jou een seintje sturen, en soms de tekst.', 'The service sees which apps send you a signal, and sometimes the text.'],
      server(80, 62) + eye(80, 26) + [0, 1, 2].map((i) => box(130, 30 + i * 22, 80, 16, 'paper') + tx(170, 42 + i * 22, ['chat', L('bank', 'bank'), L('bezorger', 'courier')][i], 'mid tiny')).join('')],
    [['De bezorger scant, en een seconde later trilt je telefoon.', 'The courier scans, and a second later your phone buzzes.'],
      box(14, 46, 36, 30, 'paper') + arrow(54, 60, 92, 60) + server(112, 62) + arrow(130, 60, 176, 60) + phone(196, 60) + box(182, 34, 28, 8, 'packet') + line('M214 50l6 -4M214 60h7M214 70l6 4')],
  ],
  /* ---------- Je netwerk thuis ---------- */
  'net-wat-je-router-doet': [
    [['In één kastje zitten modem, router, switch, wifi-zender en portier.', 'One box holds modem, router, switch, wifi transmitter and doorkeeper.'],
      router(120, 70) + wifi(120, 44) + [L('modem', 'modem'), 'router', 'switch', 'wifi', L('portier', 'doorkeeper')].map((n, i) => tx(24 + i * 48, 104, n, 'mid tiny')).join('')],
    [['Al je apparaten delen één weg naar buiten.', 'All your devices share one road outside.'],
      [0, 1, 2].map((i) => phone(26, 22 + i * 38) + arrow(40, 22 + i * 38, 96, 60)).join('') + router(124, 66) + arrow(150, 64, 180, 64) + tx(212, 68, L('internet', 'internet'), 'mid tiny')],
    [['Wat niemand in huis begon, houdt de router tegen.', 'What nobody in the house started, the router stops.'],
      huis(14, 20, 90, 80) + screen(58, 74, 30, 20) + router(110, 66) + arrow(220, 40, 140, 58) + line('M132 50l16 16M148 50l-16 16', 'w hot') + tx(200, 28, L('vreemde', 'stranger'), 'mid tiny')],
    [['Achter het kastje begint het netwerk van de provider.', 'Behind the box the provider’s network begins.'],
      router(40, 64) + line('M66 64H110', 'w') + box(110, 50, 30, 28, 'part') + tx(125, 92, L('wijk', 'street'), 'mid tiny') + line('M140 64H180', 'w') + server(204, 64) + tx(204, 98, 'provider', 'mid tiny')],
    [['Iemand kijkt een film, een ander speelt en de wasmachine meldt zich, en één kastje houdt ze uit elkaar.', 'Someone watches a film, another plays and the washing machine reports in, and one box keeps them apart.'],
      router(120, 60) + [[30, 30, 'film'], [30, 90, L('spel', 'game')], [210, 30, L('bellen', 'call')], [210, 90, L('wasmachine', 'washer')]].map(([x, y, n]) => box((x as number) - 26, (y as number) - 10, 52, 20, 'paper') + tx(x as number, (y as number) + 4, n as string, 'mid tiny') + arrow((x as number) < 120 ? (x as number) + 28 : (x as number) - 28, y as number, (x as number) < 120 ? 94 : 146, 60)).join('')],
  ],
  'net-adressen-in-huis': [
    [['Een nieuwe telefoon roept om een adres, en de router geeft er een.', 'A new phone calls out for an address, and the router gives one.'],
      phone(40, 60) + tx(40, 26, L('adres?', 'address?'), 'mid tiny') + arrow(54, 56, 150, 56) + router(180, 64) + arrow(150, 76, 54, 76) + tag(66, 82, 80, '192.168.1.23', 'packet')],
    [['Elk huis gebruikt dezelfde reeks, zoals huisnummer 3 in elke straat.', 'Every house uses the same range, like house number 3 in every street.'],
      huis(20, 30, 80, 70) + huis(140, 30, 80, 70) + tx(60, 80, '192.168.1.3', 'mid tiny') + tx(180, 80, '192.168.1.3', 'mid tiny')],
    [['Naar buiten heeft het hele huis één adres.', 'To the outside the whole house has one address.'],
      [0, 1, 2].map((i) => tag(10, 22 + i * 28, 76, '192.168.1.' + [10, 23, 40][i]) + arrow(88, 31 + i * 28, 112, 60)).join('') + router(136, 64) + arrow(162, 60, 180, 60) + tag(182, 51, 54, '84.21.7.9', 'packet')],
    [['De printer krijgt in de router altijd hetzelfde adres.', 'In the router the printer always gets the same address.'],
      box(30, 44, 50, 34, 'part') + box(38, 36, 34, 10, 'paper') + router(150, 64) + tag(96, 88, 100, '192.168.1.50', 'packet') + lock(216, 90)],
    [['Drie apparaten, één buitenadres, drie poorten.', 'Three devices, one outside address, three ports.'],
      [0, 1, 2].map((i) => tag(10, 22 + i * 28, 70, '.1.' + [10, 23, 40][i]) + arrow(82, 31 + i * 28, 106, 60) + tag(166, 22 + i * 28, 66, ':' + [5001, 5002, 5003][i], 'packet')).join('') + router(132, 64)],
  ],
  'net-wifi-in-elke-kamer': [
    [['Elke meter en elke muur kost signaal.', 'Every metre and every wall costs signal.'],
      router(30, 70) + wifi(30, 44, 3) + line('M100 24V104M160 24V104', 'w') + tx(70, 104, L('sterk', 'strong'), 'mid tiny') + tx(130, 104, L('minder', 'less'), 'mid tiny') + tx(200, 104, L('zwak', 'weak'), 'mid tiny')],
    [['Midden in huis en hoog werkt beter dan in de meterkast.', 'In the middle of the house and high up works better than in the meter cupboard.'],
      huis(40, 14, 160, 96) + line('M44 76h60v32h-60z') + router(74, 96) + tx(74, 70, L('kast', 'cupboard'), 'mid tiny') + router(140, 56) + wifi(140, 36, 3)],
    [['Een tweede punt met een kabel zendt boven opnieuw uit.', 'A second point with a cable sends out again upstairs.'],
      line('M20 64H220', 'w') + router(60, 96) + router(160, 46) + wifi(160, 26, 2) + line('M84 96H140V54', 'w dash') + tx(200, 104, L('kabel', 'cable'), 'mid tiny')],
    [['Twee of drie mesh-kastjes vormen samen één netwerk.', 'Two or three mesh boxes together form one network.'],
      [40, 120, 200].map((x) => router(x, 70) + wifi(x, 50, 2)).join('') + line('M64 70H96M144 70H176', 'w dash')],
    [['Zolder: 5 megabit zonder hulp, 300 met een punt op de overloop.', 'Attic: 5 megabits without help, 300 with a point on the landing.'],
      line('M20 92H220') + box(40, 87, 40, 4, 'packet') + tx(56, 106, L('5 Mbit/s zonder hulp', '5 Mbit/s without help'), 'mid tiny') + box(164, 16, 40, 75, 'paper') + tx(184, 106, L('300 Mbit/s met punt', '300 Mbit/s with point'), 'mid tiny')],
  ],
  'net-een-netwerk-voor-gasten': [
    [['Op hetzelfde netwerk kunnen apparaten elkaar bereiken.', 'On the same network devices can reach each other.'],
      router(120, 30) + phone(40, 80, 'packet') + screen(120, 84, 40, 24) + box(184, 70, 40, 28, 'part') + arrow(54, 80, 96, 84) + arrow(140, 84, 182, 84)],
    [['Het gastnetwerk mag naar internet, niet naar je eigen apparaten.', 'The guest network may reach the internet, not your own devices.'],
      router(120, 64) + phone(30, 60) + arrow(44, 60, 94, 64) + arrow(144, 50, 210, 24) + tx(214, 18, 'internet', 'mid tiny') + screen(206, 90, 30, 20) + line('M150 76l40 10', 'w dash') + line('M168 72l10 10M178 72l-10 10', 'w hot')],
    [['Een slimme lamp met een lek blijft op het gastnetwerk.', 'A smart lamp with a hole stays on the guest network.'],
      '<circle cx="50" cy="50" r="16" class="paper"/>' + box(42, 66, 16, 12, 'part') + '<circle cx="62" cy="42" r="4" class="packet"/>' + line('M110 20V100', 'w dash') + screen(170, 60) + tx(50, 100, L('gast', 'guest'), 'mid tiny') + tx(170, 100, L('eigen', 'own'), 'mid tiny')],
    [['Ook het gastnetwerk krijgt een lang wachtwoord.', 'The guest network gets a long password too.'],
      router(60, 66) + wifi(60, 46, 2) + tag(110, 40, 120, 'Thuis-gast') + tag(110, 66, 120, 'zomer-fiets-taart-9', 'packet')],
    [['Op een verjaardag: één QR-code en tien mensen online.', 'At a birthday party: one QR code and ten people online.'],
      box(20, 30, 54, 54, 'paper') + [0, 1, 2, 3, 4, 5].map((i) => box(26 + (i % 3) * 16, 36 + Math.floor(i / 3) * 24, 10, 10, i % 2 ? 'chip' : 'part')).join('') + [0, 1, 2, 3, 4].map((i) => person(110 + i * 26, 74)).join('')],
  ],
  'net-zoeken-als-het-niet-werkt': [
    [['Het internet thuis is een ketting; één kapotte schakel en alles erachter stopt.', 'The internet at home is a chain; one broken link and everything behind it stops.'],
      [L('lijn', 'line'), L('kastje', 'box'), 'wifi', L('apparaat', 'device'), L('namen', 'names')].map((n, i) => box(10 + i * 46, 46, 38, 22, i === 2 ? 'packet' : 'paper') + tx(29 + i * 46, 86, n, 'mid tiny') + (i < 4 ? line('M' + (48 + i * 46) + ' 57h8') : '')).join('')],
    [['Een rood lampje voor de lijn: het ligt meestal buiten je huis.', 'A red line light: it is usually outside your house.'],
      router(70, 60, 0) + tx(70, 90, L('lijn rood', 'line red'), 'mid tiny') + arrow(100, 60, 150, 60) + server(186, 62) + tx(186, 96, L('storingspagina', 'outage page'), 'mid tiny')],
    [['Begint je adres met 169.254, dan kreeg je er geen van de router.', 'If your address starts with 169.254, you got none from the router.'],
      screen(50, 54, 60, 36) + tx(50, 58, '169.254.12.7', 'mid tiny') + router(170, 64) + line('M90 60H140', 'w dash') + line('M108 52l12 14M120 52l-12 14', 'w hot')],
    [['Ping eerst je router, dan een adres op internet.', 'Ping your router first, then an address on the internet.'],
      screen(30, 60, 36, 26) + arrow(50, 54, 100, 54) + router(124, 62) + vink(116, 36) + arrow(150, 54, 196, 54) + tag(196, 45, 40, '1.1.1.1', 'packet') + tx(120, 96, '2 ms', 'mid tiny') + tx(216, 80, '12 ms', 'mid tiny')],
    [['Nummers werken, namen niet: dan ligt het aan het opzoeken van namen.', 'Numbers work, names do not: then the lookup of names is to blame.'],
      tag(20, 30, 90, '1.1.1.1') + vink(120, 36) + tag(20, 68, 90, 'schakel.nl', 'packet') + line('M118 70l12 12M130 70l-12 12', 'w hot') + server(190, 62) + tx(190, 96, 'DNS', 'mid tiny')],
  ],
};
