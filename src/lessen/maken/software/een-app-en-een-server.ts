import { les } from '../../les.ts';

export default les({
  slug: "prog-een-app-en-een-server",
  titel: ["Een app en een server", "An app and a server"],
  doel: ["Ontdek wat er gebeurt tussen je tik op Ververs en het weer op je scherm.", "Discover what happens between your tap on Refresh and the weather on your screen."],
  leer: ["Een app op je telefoon vraagt gegevens op bij een server; de server zoekt ze op en stuurt ze terug, de app maakt er een scherm van.", "An app on your phone asks a server for data; the server looks it up and sends it back, the app turns it into a screen."],
  kaarten: [
    {
      kop: ["Twee programma’s", "Two programs"],
      tekst: ["De weer-app op je telefoon weet zelf niet wat voor weer het wordt. Hij vraagt het aan een ander programma, op een computer ergens in een datacenter. Dat programma heet de server: hij bedient de apps die iets vragen. Je telefoon zou het ook niet zelf kunnen: het weer uitrekenen vraagt metingen uit de hele wereld. Zo hoeft de app alleen te weten bij wie hij moet zijn, en hoe hij het netjes laat zien.", "The weather app on your phone does not know itself what the weather will be. It asks another program, on a computer somewhere in a data centre. That program is called the server: it serves the apps that ask for something. Your phone could not do it itself either: working out the weather takes measurements from all over the world. So the app only needs to know who to ask, and how to show it neatly."],
      bouwer: ["De app op je telefoon heet de client: hij vraagt. De server antwoordt. Eén server bedient vaak duizenden clients tegelijk, en een groot bedrijf heeft er duizenden servers voor.", "The app on your phone is called the client: it asks. The server answers. One server often serves thousands of clients at once, and a big company has thousands of servers for it."],
      maker: ["Een server is meestal een gewone computer zonder scherm, in een rek in een datacenter. Vraagt een app iets, dan stuurt een verdeler het verzoek naar een server die tijd heeft. Valt er een uit, dan nemen de andere het over.", "A server is usually an ordinary computer without a screen, in a rack in a data centre. When an app asks something, a distributor sends the request to a server that has time. If one fails, the others take over."]
    },
    {
      kop: ["Vraag en antwoord", "Question and answer"],
      tekst: ["De app stuurt een verzoek over internet: geef het weer voor Utrecht. De server zoekt de gegevens op in zijn databank (een grote, geordende verzameling gegevens) en stuurt een antwoord terug. Dat antwoord is meestal alleen tekst en getallen, zonder plaatjes. De app maakt er zelf iets moois van. Daarom kan een app er heel anders uitzien na een update, terwijl de server gewoon hetzelfde bleef sturen.", "The app sends a request over the internet: give me the weather for Utrecht. The server looks the data up in its database (a large, ordered collection of data) and sends an answer back. That answer is usually just text and numbers, without pictures. The app turns it into something nice itself. That is why an app can look very different after an update, while the server simply kept sending the same."],
      bouwer: ["Het verzoek gaat via HTTP, dezelfde afspraak die je browser gebruikt. Het antwoord is vaak JSON: tekst met namen en waarden, zoals temperatuur: 7. Een databank haalt in een fractie van een seconde de juiste regel uit miljoenen.", "The request goes over HTTP, the same agreement your browser uses. The answer is often JSON: text with names and values, like temperature: 7. A database picks the right row out of millions in a fraction of a second."],
      maker: ["De databank houdt een index bij, net als achter in een boek: een gesorteerde lijst die zegt waar elke plaats staat. Zonder index moet hij alle regels doorzoeken. Veel gevraagde antwoorden bewaart de server ook even in het werkgeheugen, zodat hij niet steeds hoeft te zoeken.", "The database keeps an index, like at the back of a book: a sorted list that says where every place is. Without an index it has to search all the rows. Answers asked for a lot are also kept in working memory for a while, so the server does not have to search every time."]
    },
    {
      kop: ["Afspraken tussen app en server", "Agreements between app and server"],
      tekst: ["App en server moeten precies afspreken hoe een verzoek en een antwoord eruitzien: welke woorden, in welke volgorde. Zo’n afspraak heet een koppeling (API). Andere apps mogen dezelfde koppeling vaak ook gebruiken, zodat één server duizenden apps bedient. Het is als een bestelformulier: vul je het goed in, dan krijg je wat je vroeg, en hoe ze het in de keuken maken hoef je niet te weten.", "App and server must agree exactly what a request and an answer look like: which words, in which order. Such an agreement is called an interface (API). Other apps may often use the same interface, so one server serves thousands of apps. It is like an order form: fill it in properly and you get what you asked for, and you do not need to know how they make it in the kitchen."],
      bouwer: ["API staat voor application programming interface: de afspraak over welke vragen je mag stellen. Een vraag gaat naar een adres, zoals /weer?plaats=Utrecht. Vaak heb je een sleutel nodig, zodat de server weet wie er vraagt.", "API stands for application programming interface: the agreement about which questions you may ask. A question goes to an address, like /weather?place=Utrecht. Often you need a key, so the server knows who is asking."],
      maker: ["Een koppeling verandert liever niet, want duizenden apps rekenen erop. Daarom krijgt hij een versienummer: oude apps blijven de oude versie gebruiken tot ze zijn bijgewerkt. Met de sleutel kan de server ook tellen hoe vaak iemand vraagt, en te veel vragen weigeren.", "An interface would rather not change, because thousands of apps rely on it. That is why it gets a version number: old apps keep using the old version until they are updated. With the key the server can also count how often someone asks, and refuse too many questions."]
    },
    {
      kop: ["Wat waar gebeurt", "What happens where"],
      tekst: ["De app regelt wat je ziet en waar je op tikt. De server bewaart de gegevens en doet het zware werk. Daarom werkt een app zonder internet vaak maar half, en daarom kan een storing bij de server duizenden apps tegelijk platleggen. Ook een melding op je telefoon, zoals een nieuw bericht, komt van de server: die stuurt een seintje, ook als de app dicht is.", "The app handles what you see and what you tap. The server keeps the data and does the heavy work. That is why an app often only half works without internet, and why a fault at the server can take thousands of apps down at once. A notification on your phone, like a new message, also comes from the server: it sends a signal, even when the app is closed."],
      bouwer: ["Wat in de app gebeurt, heet de voorkant (front-end). Wat op de server gebeurt, heet de achterkant (back-end). Een app kan wat gegevens op de telefoon bewaren, zodat hij zonder internet het laatste weerbericht nog laat zien.", "What happens in the app is called the front end. What happens on the server is called the back end. An app can keep some data on the phone, so without internet it still shows the last weather report."],
      maker: ["Wat geheim moet blijven of moet kloppen, controleert de achterkant. Een app kun je namelijk aanpassen: een slimme gebruiker kan zelf verzoeken sturen. De server mag een app dus nooit blind geloven, ook niet als de knop in de app grijs was.", "Anything that must stay secret or must be correct is checked by the back end. An app can be modified, after all: a clever user can send requests themselves. So the server must never blindly trust an app, not even when the button in the app was greyed out."]
    },
    {
      kop: ["Een voorbeeld: het weer voor Utrecht", "An example: the weather for Utrecht"],
      tekst: ["Je opent de weer-app. Hij stuurt: geef het weer voor Utrecht. Na een tiende seconde komt het antwoord: 7 graden, regen, wind 4. De app kiest bij regen het plaatje van een wolk met druppels, en zet de getallen eronder. De tekening zelf kwam nooit van de server. Kijk je een uur later weer, dan begint hetzelfde rondje opnieuw, met verse getallen.", "You open the weather app. It sends: give the weather for Utrecht. After a tenth of a second the answer arrives: 7 degrees, rain, wind 4. For rain the app picks the picture of a cloud with drops, and puts the numbers below it. The drawing itself never came from the server. If you look again an hour later, the same round starts anew, with fresh numbers."],
      bouwer: ["Het antwoord is in JSON een paar regels tekst: plaats Utrecht, temperatuur 7, weer regen, wind 4. Dat zijn een paar honderd bytes. De plaatjes staan al in de app, daarom is het antwoord zo klein en snel.", "The answer in JSON is a few lines of text: place Utrecht, temperature 7, weather rain, wind 4. That is a few hundred bytes. The pictures are already in the app, which is why the answer is so small and fast."],
      maker: ["Eerst zoekt de telefoon het adres van de server op (DNS), dan maakt hij een versleutelde verbinding (TLS) en stuurt hij het HTTP-verzoek. De server zoekt in de databank en stuurt JSON terug. Het grootste deel van die tiende seconde gaat op aan de reis heen en terug.", "First the phone looks up the server’s address (DNS), then it makes an encrypted connection (TLS) and sends the HTTP request. The server looks in the database and sends back JSON. Most of that tenth of a second goes into the trip there and back."]
    },
    {
      kop: ["Als de server even niet antwoordt", "When the server does not answer"],
      tekst: ["Soms komt er geen antwoord: je zit in de trein zonder bereik, of de server is druk. Een goede app wacht dan niet eeuwig. Na een paar seconden geeft hij het op en laat hij iets zien, zoals de laatste bekende gegevens met de tijd erbij. Later probeert hij het gewoon opnieuw. Zo blijft de app bruikbaar, ook als het internet even hapert. Dat gaat niet vanzelf: de maker moet het vooraf bedenken.", "Sometimes no answer comes: you are on a train without signal, or the server is busy. A good app does not wait forever then. After a few seconds it gives up and shows something, like the last known data with the time next to it. Later it simply tries again. That way the app stays usable, even when the internet stutters. That does not happen by itself: the maker has to plan it in advance."],
      bouwer: ["De app zet een wachttijd op elk verzoek. Gaat het mis, dan probeert hij het opnieuw, maar steeds wat later: na 1, dan 2, dan 4 seconden. Zo krijgt een drukke server lucht. De laatste antwoorden bewaart de app zelf, zodat hij iets kan tonen zonder verbinding.", "The app sets a waiting time on every request. If it fails, it tries again, but each time a bit later: after 1, then 2, then 4 seconds. That gives a busy server room to breathe. The app keeps the last answers itself, so it can show something without a connection."],
      maker: ["Dat steeds langer wachten heet exponential backoff, vaak met een beetje toeval erbij (jitter), zodat niet alle apps op dezelfde seconde terugkomen. Zonder dat kan een server die net weer opstart meteen bezwijken onder alle apps die tegelijk opnieuw proberen. Bewaarde antwoorden krijgen een vervaltijd, zodat de app weet wanneer hij ze niet meer als nieuw mag tonen.", "Waiting longer and longer is called exponential backoff, often with a bit of randomness (jitter) so not all apps come back in the same second. Without it, a server that has just restarted can collapse at once under all the apps retrying together. Stored answers get an expiry time, so the app knows when it may no longer show them as fresh."]
    }
  ],
  proef: {
    w: "appserver",
    kop: ["Proefje: van tik tot scherm", "Try it: from tap to screen"],
    tekst: ["Zet de vijf stappen in de goede volgorde.", "Put the five steps in the right order."],
    opdracht: ["Zet alle vijf de stappen goed.", "Put all five steps in the right order."]
  },
  vragen: [
    {
      q: ["Wat doet een server?", "What does a server do?"],
      opts: [
        ["Hij beantwoordt verzoeken van apps", "It answers requests from apps"],
        ["Hij tekent het scherm van je telefoon", "It draws your phone’s screen"],
        ["Hij laadt je telefoon op", "It charges your phone"],
        ["Hij is een soort wifi", "It is a kind of wifi"]
      ],
      a: 0,
      why: ["De server bewaart de gegevens en stuurt ze op verzoek terug.", "The server keeps the data and sends it back on request."]
    },
    {
      q: ["Wat stuurt de server meestal terug?", "What does the server usually send back?"],
      opts: [
        ["Alleen de gegevens, zoals getallen en tekst", "Only the data, such as numbers and text"],
        ["Een kant-en-klaar plaatje van het scherm", "A ready-made picture of the screen"],
        ["Een nieuwe app", "A new app"],
        ["Niets, de app weet het zelf", "Nothing, the app knows it itself"]
      ],
      a: 0,
      why: ["De app maakt er zelf een mooi scherm van.", "The app turns it into a nice screen itself."]
    },
    {
      q: ["Waarom kan een storing bij één server veel apps platleggen?", "Why can a fault at one server take many apps down?"],
      opts: [
        ["Veel apps vragen hun gegevens bij dezelfde server op", "Many apps get their data from the same server"],
        ["De server zet dan alle telefoons op afstand uit", "The server then switches all phones off from afar"],
        ["De fout reist over internet mee naar elke telefoon", "The fault travels over the internet to every phone"],
        ["Zonder server kan een telefoon geen wifi vinden", "Without the server a phone cannot find wifi"]
      ],
      a: 0,
      why: ["Zonder antwoord van de server heeft de app niets om te tonen.", "Without an answer from the server the app has nothing to show."]
    }
  ],
  kern: [
    ["Een app vraagt gegevens op bij een server, de server zoekt ze op en stuurt ze terug.", "An app asks a server for data, the server looks it up and sends it back."],
    ["App en server spreken precies af hoe vraag en antwoord eruitzien: de koppeling.", "App and server agree exactly what question and answer look like: the interface."],
    ["De app maakt het scherm, de server bewaart de gegevens en doet het zware werk.", "The app makes the screen, the server keeps the data and does the heavy work."]
  ]
});
