import { codeles } from '../../codeles.ts';
import { LED_WHY, P, REMOTE, WIFI_WHY, lv, num, off, on, set, tap, val } from './hulp.ts';

export default codeles({
  slug: 'lamp-via-telefoon', hoofdstuk: 'slimhuis', kit: REMOTE, invoer: [],
  titel: ['De lamp op je telefoon', 'The light on your phone'],
  doel: ['Zet het lampje aan en uit met twee knoppen op een webpagina die de ESP32 zelf maakt.', 'Switch the light on and off with two buttons on a web page that the ESP32 makes itself.'],
  wat: ['De ESP32 meldt zich aan op je thuis-wifi en wordt een kleine webserver. In de shell staat het adres, zoals http://192.168.1.23. Open dat op je telefoon, in hetzelfde wifi: je ziet de knoppen Lamp aan en Lamp uit. Op het scherm hiernaast speelt de telefoon mee.', 'The ESP32 joins your home wifi and becomes a small web server. The shell shows the address, such as http://192.168.1.23. Open it on your phone, on the same wifi: you see the buttons Light on and Light off. On the screen next to this, the phone plays along.'],
  leer: ['Een webpagina is gewoon tekst die een computer op verzoek terugstuurt. Een knop op de pagina is een verzoek naar een ander adres, zoals /a.', 'A web page is just text that a computer sends back on request. A button on the page is a request to another address, such as /a.'],
  stappen: [
    { text: ['Laat het rode lampje op GPIO5 zitten.', 'Leave the red light on GPIO5.'], why: LED_WHY },
    { text: ['Zet in Bij knop A: Zet lampje rood aan, en Zet lamp op 1. Zet in Bij knop B: Zet lampje rood uit, en Zet lamp op 0.', 'Put in On button A: Switch red light on, and Set lamp to 1. Put in On button B: Switch red light off, and Set lamp to 0.'], why: ['Knop A en B zijn hier de knoppen op de webpagina. De variabele lamp staat op de pagina, zodat je ziet hoe het lampje staat. Tik je op de pagina, dan stuurt je telefoon via de wifi een berichtje naar het bordje. Dat doet dan wat er in het rijtje staat.', 'Buttons A and B are the buttons on the web page here. The variable lamp is shown on the page, so you see how the light is set. When you tap on the page, your phone sends a message to the board over the wifi. The board then does what the list says.'] },
    { text: ['Druk op Starten en tik op de telefoon op Lamp aan en Lamp uit.', 'Press Start and tap Light on and Light off on the phone.'], why: WIFI_WHY },
  ],
  snap: ['Je telefoon vraagt de pagina op bij de ESP32, en de ESP32 stuurt hem terug. Tik je op Lamp aan, dan vraagt je telefoon het adres /a op. De ESP32 ziet dat, doet wat bij knop A staat en stuurt je terug naar de pagina. Alles blijft in je eigen wifi.', 'Your phone requests the page from the ESP32, and the ESP32 sends it back. When you tap Light on, your phone requests the address /a. The ESP32 sees that, does what is under button A and sends you back to the page. Everything stays on your own wifi.'],
  uitdaging: ['Tel hoe vaak de lamp is aangezet, en laat dat getal ook op de pagina zien.', 'Count how often the light has been switched on, and show that number on the page too.'],
  echt: ['In de shell staat Open op je telefoon: http://… Open dat adres op je telefoon in hetzelfde wifi en tik op Lamp aan: het rode lampje gaat aan.', 'The shell says Open op je telefoon: http://… Open that address on your phone on the same wifi and tap Light on: the red light comes on.'],
  niveaus: lv(
    ['Een webserver beantwoordt verzoeken. Je telefoon is de klant, de ESP32 de server.', 'A web server answers requests. Your phone is the client, the ESP32 the server.'],
    ['network.WLAN maakt verbinding met je wifi. socket maakt de server op poort 80. Elke ronde kijkt web() of er een verzoek is, zonder te wachten. GET /a betekent knop A, GET /b knop B; daarna stuurt de ESP32 je met een 303 terug naar de pagina.', 'network.WLAN connects to your wifi. socket makes the server on port 80. Every round web() checks whether there is a request, without waiting. GET /a means button A, GET /b button B; then the ESP32 sends you back to the page with a 303.'],
    ['HTTP/1.0 over een niet-blokkerende TCP-socket; na een knop stuurt een 303 de browser terug naar de pagina.', 'HTTP/1.0 over a non-blocking TCP socket; after a button a 303 sends the browser back to the page.'],
    ['Een niet-blokkerende accept() houdt de lus vrij voor knoppen en sensoren. Voor meer tegelijk gebruik je asyncio met asyncio.start_server. Er is geen wachtwoord op de pagina: iedereen in je wifi kan hem openen. Zet hem dus nooit open naar internet.', 'A non-blocking accept() keeps the loop free for buttons and sensors. For more at once, use asyncio with asyncio.start_server. There is no password on the page: anyone on your wifi can open it. So never expose it to the internet.'],
  ),
  oplossing: P({ knopA: [on(0), set('lamp', num(1))], knopB: [off(0), set('lamp', num(0))] }),
  controle: (fresh) => {
    const r = fresh();
    r.advance(200);
    tap(r, 'A');
    if (!r.board.out[0]) return ['Ik tik op Lamp aan, maar het lampje blijft uit. Zet je bij knop A het lampje aan?', 'I tap Light on, but the light stays off. Do you switch the light on under button A?'];
    if (val(r, 'lamp') !== 1) return ['Het lampje gaat aan, maar op de pagina staat lamp niet op 1. Zet lamp op 1 bij knop A.', 'The light comes on, but the page does not show lamp as 1. Set lamp to 1 under button A.'];
    tap(r, 'B');
    if (r.board.out[0]) return ['Ik tik op Lamp uit, maar het lampje blijft aan. Zet je bij knop B het lampje uit?', 'I tap Light off, but the light stays on. Do you switch the light off under button B?'];
    return val(r, 'lamp') === 0 ? null : ['Op de pagina blijft lamp op 1 staan. Zet lamp op 0 bij knop B.', 'The page keeps showing lamp as 1. Set lamp to 0 under button B.'];
  },
  kern: [
    ["Een webpagina is tekst die een computer op verzoek terugstuurt.","A web page is text that a computer sends back on request."],
    ["Een knop op de pagina is een verzoek naar een ander adres, zoals /a.","A button on the page is a request to another address, such as /a."],
    ["Het bordje kijkt welk adres wordt gevraagd en zet het lampje aan of uit.","The board looks at which address is requested and switches the light on or off."],
  ],
});
