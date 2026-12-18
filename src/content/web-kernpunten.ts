/** De kernpunten van Het web en je apps en Je netwerk thuis (Netwerk delen 11 en 12). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const WEB_KERNPUNTEN: Record<string, Point[]> = {
  'net-een-adres-opzoeken': [
    ['DNS vertaalt de naam van een website naar het IP-adres van de server.', 'DNS translates a website’s name into the IP address of the server.'],
    ['Een opzoekserver zoekt het stap voor stap uit: wortelserver, de server van .nl, dan de server van het domein.', 'A lookup server works it out step by step: root server, the .nl server, then the domain’s own server.'],
    ['Het antwoord wordt een tijdje onthouden, zodat de volgende keer meteen goed gaat.', 'The answer is remembered for a while, so the next time is instant.'],
  ],
  'net-een-pagina-opvragen': [
    ['De browser vraagt een pagina op, en de server antwoordt met een statuscode en de pagina zelf.', 'The browser requests a page, and the server answers with a status code and the page itself.'],
    ['Aan het eerste cijfer zie je hoe het ging: 2 goed, 3 verhuisd, 4 jouw kant, 5 de kant van de server.', 'The first digit shows how it went: 2 fine, 3 moved, 4 your side, 5 the server’s side.'],
    ['Voor elk plaatje en elk stukje opmaak stelt de browser een nieuwe vraag.', 'For every picture and every piece of styling the browser asks a new question.'],
  ],
  'net-wat-een-cookie-onthoudt': [
    ['Een cookie is een briefje dat de site in je browser zet, en dat je browser bij elke vraag meestuurt.', 'A cookie is a note the site puts in your browser, which your browser sends along with every request.'],
    ['Zo blijft je winkelmandje gevuld en blijf je ingelogd.', 'That way your shopping basket stays full and you stay logged in.'],
    ['Cookies van andere bedrijven kunnen je over veel sites volgen; die mag je weigeren.', 'Cookies from other companies can follow you across many sites; you may refuse those.'],
  ],
  'net-een-email-reist': [
    ['Een e-mail gaat van de verzendserver van je provider naar de server die post krijgt voor het domein achter de @.', 'An email goes from your provider’s sending server to the server that receives mail for the domain after the @.'],
    ['Daar wacht hij in een postbus tot de ontvanger hem ophaalt.', 'There it waits in a mailbox until the recipient fetches it.'],
    ['Het afzenderadres is makkelijk na te maken; de ontvangende server kijkt of de afzender echt mag sturen.', 'The sender address is easy to fake; the receiving server checks whether the sender may really send.'],
  ],
  'net-een-chatbericht-via-de-server': [
    ['Een chatbericht gaat via de server van de app, die het bewaart tot de ander bereikbaar is.', 'A chat message goes via the app’s server, which keeps it until the other person is reachable.'],
    ['De vinkjes laten zien hoe ver het is: verstuurd, aangekomen, gelezen.', 'The ticks show how far it is: sent, arrived, read.'],
    ['Met versleuteling van begin tot eind leest de server de inhoud niet, maar ziet hij wel wie met wie praat en wanneer.', 'With end-to-end encryption the server cannot read the content, but does see who talks to whom and when.'],
  ],
  'net-een-melding-terwijl-de-app-dicht-is': [
    ['Je telefoon houdt één verbinding open naar de meldingendienst van Apple of Google.', 'Your phone keeps one connection open to Apple’s or Google’s notification service.'],
    ['De server van een app stuurt een seintje naar die dienst, en die geeft het door aan je telefoon.', 'An app’s server sends a signal to that service, which passes it on to your phone.'],
    ['Eén open lijntje voor alle apps samen spaart je accu.', 'One open line for all apps together saves your battery.'],
  ],
  'net-wat-je-router-doet': [
    ['Het kastje thuis stuurt pakketjes door, geeft adressen uit, zendt wifi uit en houdt vreemde verbindingen tegen.', 'The box at home forwards packets, hands out addresses, sends out wifi and stops strange connections.'],
    ['Alles buiten je huis, zoals de kabels naar de wijk en je snelheid, regelt de provider.', 'Everything outside your house, such as the cables to the neighbourhood and your speed, the provider runs.'],
    ['Als portier laat de router antwoorden binnen op gesprekken die jij begon, en houdt hij de rest buiten.', 'As doorkeeper the router lets in answers to conversations you started, and keeps the rest out.'],
  ],
  'net-adressen-in-huis': [
    ['De router geeft elk nieuw apparaat een thuisadres uit een vaste reeks, zoals 192.168.1.23.', 'The router gives every new device a home address from a fixed range, such as 192.168.1.23.'],
    ['Thuisadressen gelden alleen binnenshuis; de buren gebruiken dezelfde reeks.', 'Home addresses are only valid indoors; the neighbours use the same range.'],
    ['Naar buiten heeft je hele huis één openbaar adres, en de router houdt bij welk gesprek bij welk apparaat hoort.', 'To the outside your whole house has one public address, and the router keeps track of which conversation belongs to which device.'],
  ],
  'net-wifi-in-elke-kamer': [
    ['Wifi is radio en wordt zwakker met afstand en door muren, vloeren, metaal en water.', 'Wifi is radio and gets weaker with distance and through walls, floors, metal and water.'],
    ['Zet de router midden in huis en hoog, niet in een kast of achter metaal.', 'Put the router in the middle of the house and high up, not in a cupboard or behind metal.'],
    ['Een tweede wifipunt werkt het best met een kabel; mesh verdeelt punten die samen één netwerk vormen.', 'A second wifi point works best with a cable; mesh spreads points that together form one network.'],
  ],
  'net-een-netwerk-voor-gasten': [
    ['Een gastnetwerk is een tweede wifinetwerk uit dezelfde router dat alleen naar internet mag.', 'A guest network is a second wifi network from the same router that may only go to the internet.'],
    ['Zet bezoek en slimme apparaten die je niet vertrouwt op het gastnetwerk.', 'Put visitors and smart devices you do not trust on the guest network.'],
    ['Eigen apparaten die elkaar moeten vinden, zoals laptop en printer, horen samen op je eigen netwerk.', 'Your own devices that must find each other, such as laptop and printer, belong together on your own network.'],
  ],
  'net-zoeken-als-het-niet-werkt': [
    ['Zoek een storing schakel voor schakel: lijn, router, je apparaat, dan het opzoeken van namen.', 'Find an outage link by link: line, router, your device, then the lookup of names.'],
    ['Een adres dat begint met 169.254 betekent dat je apparaat geen adres van de router kreeg.', 'An address starting with 169.254 means your device got no address from the router.'],
    ['Werkt ping naar 1.1.1.1 wel en een websitenaam niet, dan ligt het aan het opzoeken van namen.', 'If ping to 1.1.1.1 works but a website name does not, the lookup of names is to blame.'],
  ],
};
