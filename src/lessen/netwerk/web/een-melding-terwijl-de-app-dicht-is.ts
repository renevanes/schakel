import { les } from '../../les.ts';

export default les({
  slug: "net-een-melding-terwijl-de-app-dicht-is",
  titel: ["Een melding terwijl de app dicht is", "A notification while the app is closed"],
  doel: ["Ontdek hoe je telefoon een melding laat zien van een app die niet draait, zonder dat je accu leegloopt.", "Discover how your phone shows a notification from an app that is not running, without draining your battery."],
  leer: ["Als elke app zelf steeds zou vragen of er iets nieuws is, liep je accu in een paar uur leeg. Daarom houdt je telefoon maar één verbinding open: naar de meldingendienst van Apple of Google. Heeft een app iets voor je, dan stuurt de server van die app een seintje naar die dienst, en die geeft het over de open verbinding door. Je telefoon laat de melding zien en maakt de app pas dan wakker.", "If every app kept asking for itself whether there is anything new, your battery would be empty in a few hours. That is why your phone keeps only one connection open: to Apple’s or Google’s notification service. If an app has something for you, that app’s server sends a signal to that service, which passes it on over the open connection. Your phone shows the notification and only then wakes the app."],
  kaarten: [
    {
      kop: ["Steeds vragen kost stroom", "Asking all the time costs power"],
      tekst: ["Stel dat elke app elke minuut zijn server vraagt: is er iets nieuws? Bij dertig apps is de radio van je telefoon dan bijna nooit uit. Juist het aanzetten van die radio kost veel stroom, en je accu zou in een paar uur leeg zijn. Het is als een kind op de achterbank dat elke minuut vraagt of je er al bent. Het antwoord is bijna altijd nee, maar het houdt je wel de hele rit bezig.", "Suppose every app asks its server every minute: is there anything new? With thirty apps your phone’s radio is then almost never off. Switching that radio on is exactly what costs a lot of power, and your battery would be empty in a few hours. It is like a child in the back seat asking every minute whether you are there yet. The answer is almost always no, but it keeps you busy the whole ride."],
      bouwer: ["Steeds vragen heet pollen. De radio van een telefoon blijft na elk beetje verkeer nog een paar seconden in een stand met veel verbruik (tail energy). Veel kleine vragen kosten daarom veel meer dan één grote.", "Asking all the time is called polling. After each bit of traffic a phone’s radio stays in a high-consumption state for a few seconds (tail energy). Many small requests therefore cost far more than one big one."],
      maker: ["Daarom zetten iOS en Android apps op de achtergrond bijna stil. Een app mag alleen af en toe kort wakker worden, op momenten die het systeem kiest. Voor alles wat meteen moet komen, is er de meldingendienst.", "That is why iOS and Android almost freeze apps in the background. An app may only wake briefly now and then, at moments the system chooses. For everything that must come straight away, there is the notification service."]
    },
    {
      kop: ["Eén lijntje voor alle apps", "One line for all apps"],
      tekst: ["Je telefoon houdt één verbinding open naar de meldingendienst van Apple (iPhone) of Google (Android). Over dat ene lijntje komen de seintjes van alle apps binnen. De telefoon hoeft dus maar één ding in de gaten te houden. Vergelijk het met één portier voor een heel flatgebouw. Bewoners hoeven niet zelf bij de deur te staan: de portier belt alleen als er echt iemand voor hen is.", "Your phone keeps one connection open to Apple’s (iPhone) or Google’s (Android) notification service. Over that one line the signals of all apps come in. So the phone only has to keep an eye on one thing. Compare it with one doorman for a whole block of flats. Residents do not have to stand at the door themselves: the doorman only calls when there really is someone for them."],
      bouwer: ["De diensten heten APNs (Apple Push Notification service) en FCM (Firebase Cloud Messaging). Als je een app voor het eerst toestaat meldingen te sturen, krijgt die app een eigen adres voor jouw telefoon, dat hij aan zijn server doorgeeft.", "The services are called APNs (Apple Push Notification service) and FCM (Firebase Cloud Messaging). When you first allow an app to send notifications, that app gets its own address for your phone, which it passes to its server."],
      maker: ["Die verbinding blijft open met af en toe een klein teken van leven (keepalive), zo zelden als de router en de provider toestaan, vaak elke paar minuten tot een half uur. Een meldingadres (device token) werkt alleen voor die ene app op die ene telefoon.", "That connection stays open with an occasional small sign of life (keepalive), as rarely as the router and provider allow, often every few minutes to half an hour. A notification address (device token) only works for that one app on that one phone."]
    },
    {
      kop: ["Van server naar scherm", "From server to screen"],
      tekst: ["Krijg je een bericht, dan stuurt de server van de app een seintje naar de meldingendienst: voor dit adres, deze tekst. De dienst zoekt jouw telefoon op en stuurt het over het open lijntje. Je telefoon toont de melding, ook als de app dicht is. Dat duurt samen meestal minder dan een seconde. Staat je telefoon uit, dan bewaart de dienst het laatste seintje en krijg je het zodra je weer aan bent.", "If you get a message, the app’s server sends a signal to the notification service: for this address, this text. The service looks up your phone and sends it over the open line. Your phone shows the notification, even if the app is closed. Together that usually takes less than a second. If your phone is off, the service keeps the last signal and you get it as soon as you are back on."],
      bouwer: ["Zo’n seintje is klein: hooguit 4 kilobyte, ofwel zo’n 4000 tekens. Een foto past er niet in. Daarom staat er vaak alleen in wie iets stuurde en de eerste regels tekst. De foto of het hele bericht haalt de app pas daarna zelf op bij zijn eigen server.", "Such a signal is small: at most 4 kilobytes, or about 4000 characters. A photo does not fit in it. That is why it often only says who sent something, with the first lines of text. The photo or the whole message the app then fetches itself from its own server."],
      maker: ["Een versleutelde chat-app zet de tekst niet in het seintje, want dan leest Apple of Google mee. Hij stuurt een leeg seintje, of een versleutelde tekst die de app op je telefoon zelf ontsleutelt voordat de melding verschijnt (notification service extension).", "An encrypted chat app does not put the text in the signal, because then Apple or Google would read along. It sends an empty signal, or an encrypted text that the app on your phone decrypts itself before the notification appears (notification service extension)."]
    },
    {
      kop: ["Wie wat ziet", "Who sees what"],
      tekst: ["De meldingendienst ziet welke apps jou wanneer een seintje sturen. Staat er tekst in de melding, dan gaat die ook langs Apple of Google. Je kunt per app kiezen of hij meldingen mag sturen, en of de tekst op je vergrendelscherm komt. Ligt je telefoon vaak op tafel, zet die tekst dan uit. Je ziet dan alleen dat er iets is, en leest het pas als je hem ontgrendeld hebt.", "The notification service sees which apps send you a signal and when. If the notification contains text, that also passes Apple or Google. You can choose per app whether it may send notifications, and whether the text appears on your lock screen. If your phone often lies on the table, turn that text off. You then only see that there is something, and read it once you have unlocked the phone."],
      bouwer: ["In 2023 werd bekend dat overheden bij Apple en Google meldinggegevens opvroegen. Sindsdien vragen die bedrijven daarvoor een rechterlijk bevel. Apps die om privacy geven, sturen daarom zo weinig mogelijk inhoud via de meldingendienst.", "In 2023 it became known that governments requested notification data from Apple and Google. Since then those companies require a court order for it. Apps that care about privacy therefore send as little content as possible via the notification service."],
      maker: ["Android zonder Google-diensten (zoals GrapheneOS of /e/OS) kan geen FCM gebruiken. Daar houdt een app zelf een verbinding open, of gebruikt een open dienst als UnifiedPush. Dat kost iets meer stroom, maar geen gegevens bij Google.", "Android without Google services (such as GrapheneOS or /e/OS) cannot use FCM. There an app keeps its own connection open, or uses an open service such as UnifiedPush. That costs a little more power, but no data at Google."]
    },
    {
      kop: ["Een voorbeeld: je pakketje komt eraan", "An example: your parcel is on its way"],
      tekst: ["De bezorger scant je pakketje. De server van de bezorgdienst stuurt een seintje naar de meldingendienst met je meldingadres en de tekst Je pakketje komt vandaag. Een seconde later trilt je telefoon, terwijl de app van de bezorger al dagen dicht is. Zo zijn er bij één trilling drie bedrijven betrokken: de bezorger, de maker van je telefoon en je provider.", "The courier scans your parcel. The delivery service’s server sends a signal to the notification service with your notification address and the text Your parcel arrives today. A second later your phone buzzes, while the courier’s app has been closed for days. So three companies are involved in one buzz: the delivery firm, the maker of your phone and your provider."],
      bouwer: ["Tik je op de melding, dan opent de app en haalt hij pas dan de kaart met de bezorger op. Zo kost de melding zelf bijna geen stroom, en het zware werk gebeurt alleen als jij het wilt zien.", "If you tap the notification, the app opens and only then fetches the map with the courier. That way the notification itself costs hardly any power, and the heavy work only happens when you want to see it."],
      maker: ["Komt een melding niet, dan ligt het vaak aan de stroombesparing: sommige Android-telefoons doden apps op de achtergrond strenger dan nodig. Een meldingadres verloopt ook als je de app opnieuw installeert; de server moet dan het nieuwe adres krijgen.", "If a notification does not arrive, battery saving is often to blame: some Android phones kill background apps more strictly than needed. A notification address also expires when you reinstall the app; the server must then get the new address."]
    },
    {
      kop: ["Een stille melding", "A silent notification"],
      tekst: ["Niet elk seintje wordt een melding op je scherm. Een app kan ook een stil seintje krijgen: er is iets nieuws, haal het even op. Je telefoon maakt de app dan heel kort wakker. Daarom staan je nieuwe mails of chats er al als je de app opent, ook al had je geen melding gezien. Het is als een buur die je post vast binnenlegt terwijl jij weg bent.", "Not every signal becomes a notification on your screen. An app can also get a silent signal: there is something new, go and fetch it. Your phone then wakes the app very briefly. That is why your new emails or chats are already there when you open the app, even though you saw no notification. It is like a neighbour who puts your post inside while you are out."],
      bouwer: ["Je telefoon is daar zuinig mee. Hij geeft de app maar een paar seconden, en stuurt een app die te vaak stil gewekt wil worden, minder seintjes door. Bij versleutelde chats gebruikt de app dat korte moment ook om de tekst van de melding zelf open te maken. Zo leest Apple of Google de inhoud niet mee.", "Your phone is stingy with that. It gives the app only a few seconds, and passes fewer signals to an app that wants to be woken silently too often. With encrypted chats the app also uses that short moment to decrypt the notification text itself. That way Apple or Google does not read the content."],
      maker: ["Op iOS is dit een push met content-available (achtergrondmelding), op Android een data-bericht via Firebase Cloud Messaging. Het systeem beperkt de budgetten. Voor versleutelde inhoud bestaat op iOS de Notification Service Extension, die de melding vóór weergave mag aanpassen, met ongeveer dertig seconden rekentijd.", "On iOS this is a push with content-available (background notification), on Android a data message through Firebase Cloud Messaging. The system limits the budgets. For encrypted content iOS has the Notification Service Extension, which may change the notification before it is shown, with about thirty seconds of computing time."]
    },
    {
      kop: ["Te laat of helemaal niet", "Late or not at all"],
      tekst: ["Meldingen komen bijna altijd binnen een paar seconden, maar niemand belooft dat. Ligt je telefoon stil op tafel met het scherm uit, dan gaat hij in een diepe slaap. Minder belangrijke seintjes spaart hij op en levert hij af als hij toch even wakker is. Komen er tien seintjes van dezelfde soort, dan bewaart de dienst soms alleen de laatste.", "Notifications almost always arrive within a few seconds, but nobody promises that. If your phone lies still on the table with the screen off, it goes into a deep sleep. Less important signals are saved up and delivered when it wakes anyway. If ten signals of the same kind come in, the service sometimes keeps only the last one."],
      bouwer: ["Daarom zetten apps bij een seintje hoe dringend het is. Een binnenkomend gesprek of een wekker mag de telefoon direct wekken; een nieuwsbericht niet. Sommige telefoons zijn extra streng en sluiten apps hard af om stroom te sparen. Dan komen meldingen van die app soms helemaal niet, tot je hem weer opent.", "That is why apps state with a signal how urgent it is. An incoming call or an alarm may wake the phone straight away; a news item may not. Some phones are extra strict and close apps hard to save power. Then notifications from that app sometimes do not come at all, until you open it again."],
      maker: ["Android kent Doze en app-standby-buckets; FCM-berichten hebben prioriteit high of normal, en high mag Doze doorbreken als het tot een zichtbare melding leidt. APNs (Apple Push Notification service) kent apns-priority 10 of 5 en apns-collapse-id om berichten samen te voegen. Sommige fabrikanten voegen eigen accubeheer toe dat pushes kan blokkeren.", "Android has Doze and app standby buckets; FCM messages have priority high or normal, and high may break through Doze if it leads to a visible notification. APNs (Apple Push Notification service) has apns-priority 10 or 5 and apns-collapse-id to merge messages. Some manufacturers add their own battery management that can block pushes."]
    }
  ],
  proef: {
    w: "push",
    kop: ["Proefje: de weg van een melding", "Try it: the route of a notification"],
    tekst: ["Zet de stappen van een melding in de goede volgorde.", "Put the steps of a notification in the right order."],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom vraagt niet elke app zelf steeds of er iets nieuws is?", "Why does not every app keep asking for itself whether there is anything new?"],
      opts: [
        ["Dan staat de radio bijna altijd aan en is je accu snel leeg", "Then the radio is almost always on and your battery is soon empty"],
        ["Apps mogen zonder toestemming geen internet gebruiken", "Apps are not allowed to use the internet without permission"],
        ["De server zou dan te veel berichten weggooien", "The server would then throw away too many messages"],
        ["Dan komen berichten in de verkeerde volgorde", "Then messages arrive in the wrong order"]
      ],
      a: 0,
      why: ["Eén open lijntje voor alle apps kost veel minder stroom.", "One open line for all apps costs far less power."]
    },
    {
      q: ["Waarom zet een versleutelde chat-app de tekst niet in het seintje?", "Why does an encrypted chat app not put the text in the signal?"],
      opts: [
        ["Dan leest de meldingendienst mee", "Then the notification service reads along"],
        ["Seintjes mogen geen letters bevatten", "Signals may not contain letters"],
        ["De tekst komt dan te laat aan", "The text then arrives too late"],
        ["Het seintje wordt dan te zwaar voor de telefoon", "The signal then becomes too heavy for the phone"]
      ],
      a: 0,
      why: ["Het seintje gaat langs Apple of Google.", "The signal passes Apple or Google."]
    },
    {
      q: ["Zet de weg van een melding in de goede volgorde.", "Put the route of a notification in the right order."],
      opts: [
        ["Server van de app", "The app’s server"],
        ["Meldingendienst van Apple of Google", "Apple’s or Google’s notification service"],
        ["Open lijntje naar je telefoon", "Open line to your phone"],
        ["Melding op je scherm", "Notification on your screen"]
      ],
      why: ["Van de app naar de dienst, en over het ene lijntje naar je scherm.", "From the app to the service, and over the one line to your screen."],
      kind: "order"
    }
  ],
  kern: [
    ["Je telefoon houdt één verbinding open naar de meldingendienst van Apple of Google.", "Your phone keeps one connection open to Apple’s or Google’s notification service."],
    ["De server van een app stuurt een seintje naar die dienst, en die geeft het door aan je telefoon.", "An app’s server sends a signal to that service, which passes it on to your phone."],
    ["Eén open lijntje voor alle apps samen spaart je accu.", "One open line for all apps together saves your battery."]
  ]
});
