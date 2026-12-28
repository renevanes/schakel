import { les } from '../../les.ts';

export default les({
  slug: "net-wat-een-app-mag",
  titel: ["Wat een app mag", "What an app is allowed to do"],
  doel: ["Ontdek hoe je telefoon apps uit elkaar houdt, en hoe jij bepaalt waar ze bij mogen.", "Discover how your phone keeps apps apart, and how you decide what they can reach."],
  leer: ["Elke app zit in zijn eigen afgesloten kamer. Wil hij bij je camera, je plek of je contacten, dan moet hij dat vragen. Zeg alleen ja als het past bij wat de app doet, en kies liever even dan altijd.", "Every app sits in its own closed room. If it wants your camera, your location or your contacts, it has to ask. Only say yes if it fits what the app does, and choose for now rather than always."],
  kaarten: [
    {
      kop: ["Elke app in een eigen kamer", "Every app in its own room"],
      tekst: ["Je telefoon geeft elke app een eigen kamer met een dichte deur. Een spelletje kan dus niet zomaar in je foto’s kijken of je berichten lezen. Wil het iets van buiten die kamer, dan moet het eerst aankloppen bij jou. Dat kloppen zie je als een vraag op je scherm. Op een gewone computer is dat vaak minder streng: daar kan een programma veel meer zien. Zeg je nee, dan werkt de app meestal gewoon verder.", "Your phone gives every app its own room with a closed door. So a game cannot simply look at your photos or read your messages. If it wants something from outside that room, it first has to knock and ask you. You see that knock as a question on your screen. On an ordinary computer it is often less strict: a program can see much more there. If you say no, the app usually simply carries on."],
      bouwer: ["Die afgesloten kamer heet een zandbak (sandbox). Op een gewone computer is dat vaak minder streng: daar kan een programma dikwijls bij al jouw bestanden. Daarom richt een foute app op een telefoon meestal minder schade aan dan een fout programma op een laptop.", "That closed room is called a sandbox. On an ordinary computer it is often less strict: there a program can often reach all your files. That is why a bad app on a phone usually does less damage than a bad program on a laptop."],
      maker: ["Op Android krijgt elke app een eigen gebruikersnummer van Linux, zodat het systeem de bestanden scheidt. iOS doet het met een profiel per app. Toegang tot camera of contacten loopt via een systeemdienst, en die kijkt bij elk verzoek of jij toestemming gaf.", "On Android every app gets its own Linux user number, so the system keeps the files apart. iOS does it with a profile per app. Access to the camera or contacts goes through a system service, which checks with every request whether you gave permission."]
    },
    {
      kop: ["Past de vraag bij de app?", "Does the question fit the app?"],
      tekst: ["Een kaartenapp vraagt waar je bent. Logisch, anders kan hij de weg niet wijzen. Maar waarom wil een zaklamp je contacten zien? Dat past niet. Stel jezelf bij elke vraag één ding: heeft hij dit nodig voor wat ik nu doe? Twijfel je, zeg dan nee: heeft hij het later echt nodig, dan vraagt hij het opnieuw. Gratis apps verdienen soms geld met wat ze over je weten, en dat verklaart veel vreemde vragen.", "A map app asks where you are. Logical, or it could not show the way. But why does a torch want to see your contacts? That does not fit. With every request ask yourself one thing: does it need this for what I am doing now? If in doubt, say no: if it really needs it later, it will ask again. Free apps sometimes earn money with what they know about you, and that explains many odd questions."],
      bouwer: ["Zeg gerust nee. Een goed gemaakte app werkt dan gewoon door, alleen zonder dat ene ding. Heb je het later toch nodig, dan kun je het alsnog aanzetten. Een app die weigert te werken zonder iets vreemds, kun je beter weggooien.", "Feel free to say no. A well-made app then simply keeps working, only without that one thing. If you do need it later, you can still turn it on. An app that refuses to work without something odd is better deleted."],
      maker: ["In het vak heet dit het principe van de minste rechten (least privilege): geef precies genoeg en niet meer. In de appwinkel kun je vooraf zien welke gegevens een maker zegt te verzamelen. Dat lijstje vult de maker zelf in, dus het is een aanwijzing en geen bewijs.", "In the trade this is called the principle of least privilege: give exactly enough and no more. In the app store you can see beforehand which data a maker says it collects. The maker fills in that list themselves, so it is a clue and not proof."]
    },
    {
      kop: ["Even, altijd of ongeveer", "For now, always or roughly"],
      tekst: ["Je hoeft niet ja of nee te kiezen. Vaak kun je ook zeggen: alleen als ik de app gebruik, of alleen deze keer. En bij je plek kun je kiezen voor ongeveer. Voor het weer is de stad genoeg; daar hoeft niemand je huisnummer voor te weten. Bij foto’s kun je er vaak zelf een paar aanwijzen in plaats van alles vrij te geven. Zo geef je precies genoeg.", "You do not have to choose yes or no. Often you can also say: only while I use the app, or only this time. And for your location you can choose roughly. For the weather, the town is enough; nobody needs your house number for that. With photos you can often pick a few yourself instead of opening up everything. That way you give exactly enough."],
      bouwer: ["Kies zelden altijd. Een app die altijd je plek ziet, weet na een week waar je woont, werkt en sport. Bij foto’s kun je losse plaatjes aanwijzen in plaats van alles te geven. Die twee keuzes schelen het meest, en je merkt er bijna niets van.", "Rarely choose always. An app that always sees your location knows after a week where you live, work and do sports. For photos you can pick single pictures instead of giving everything. Those two choices make the biggest difference, and you hardly notice them."],
      maker: ["Een precieze plek klopt vaak tot op enkele meters, een geschatte tot op een paar kilometer. Vier tijdstippen met een plek zijn bij de meeste mensen al genoeg om hen uit een grote groep te halen, ook zonder naam erbij. Daarom zijn plaatsgegevens zelden echt anoniem.", "A precise location is often right to within a few metres, an approximate one to within a few kilometres. For most people four moments with a place are already enough to pick them out of a large group, even without a name. That is why location data is rarely truly anonymous."]
    },
    {
      kop: ["Een lampje dat je waarschuwt", "A light that warns you"],
      tekst: ["Zie je boven in je scherm een groen of oranje stipje? Dan gebruikt een app op dit moment je camera of je microfoon. Ben je aan het videobellen, dan is dat gewoon. Zie je het stipje terwijl je niets doet, zoek dan uit welke app het is. Je kunt een app daarna de toegang afnemen, of hem weghalen. Loop zo eens per jaar door de lijst: vaak staat er iets bij wat je allang vergeten was.", "Do you see a green or orange dot at the top of your screen? Then an app is using your camera or microphone right now. If you are on a video call, that is normal. If you see the dot while you are doing nothing, find out which app it is. You can then take away an app’s access, or remove it. Go through the list like this once a year: there is often something on it that you had long forgotten."],
      bouwer: ["Veeg naar beneden voor de naam van de app. In de instellingen staat een overzicht per dag: welke app keek wanneer naar je plek, camera of microfoon. Apps die je maanden niet gebruikt, raken hun toestemmingen op veel telefoons vanzelf kwijt.", "Swipe down for the name of the app. In the settings there is an overview per day: which app looked at your location, camera or microphone, and when. Apps you have not used for months lose their permissions by themselves on many phones."],
      maker: ["Het stipje wordt door het systeem getekend en niet door de app, dus een app kan het niet uitzetten. Op Android heet het overzicht het privacydashboard, op een iPhone het app-privacyrapport. Dat laatste laat ook zien met welke webadressen een app contact zoekt.", "The dot is drawn by the system and not by the app, so an app cannot turn it off. On Android the overview is called the privacy dashboard, on an iPhone the app privacy report. The latter also shows which web addresses an app contacts."]
    },
    {
      kop: ["De vragen met grote gevolgen", "The questions with big consequences"],
      tekst: ["Pas extra op bij apps van buiten de officiële winkel. En één toestemming is gevaarlijker dan alle andere: je scherm mogen lezen en bedienen. Die is bedoeld voor mensen met een beperking. Een foute app gebruikt hem om je bankapp te besturen. Vraagt iemand je aan de telefoon om dit aan te zetten, dan is het altijd oplichting. Hang op. Bel zelf je bank.", "Be extra careful with apps from outside the official store. And one permission is more dangerous than all others: being allowed to read and control your screen. It is meant for people with a disability. A bad app uses it to operate your banking app. If someone on the phone asks you to switch this on, it is always a scam. Hang up. Call your bank yourself."],
      bouwer: ["Op Android heet die toestemming toegankelijkheid. Ook meldingen lezen is gevoelig, want daar staan je codes in. Vraagt een spelletje of een zogenaamde update hierom, haal de app dan weg. Kijk twee keer per jaar in de instellingen welke apps wat mogen.", "On Android that permission is called accessibility. Reading notifications is sensitive too, because your codes are in there. If a game or a so-called update asks for this, remove the app. Check in the settings twice a year which apps may do what."],
      maker: ["Kwaadaardige bankapps leggen een vals inlogscherm over het echte heen (overlay) en tikken met de toegankelijkheidsrechten zelf op de knoppen. De bank ziet dan een gewone betaling vanaf jouw eigen toestel. Nieuwere Androidversies blokkeren dit recht voor apps die je zelf van het web haalde.", "Malicious banking apps lay a fake login screen over the real one (overlay) and use the accessibility rights to tap the buttons themselves. The bank then sees an ordinary payment from your own device. Newer Android versions block this right for apps you downloaded from the web yourself."]
    }
  ],
  proef: {
    w: "net-wat-een-app-mag-p",
    kop: ["Proefje: mag deze app dit?", "Try it: may this app have this?"],
    tekst: ["Zes apps vragen iets van je. Past de vraag bij wat de app doet?", "Six apps ask you for something. Does the question fit what the app does?"],
    opdracht: ["Kies bij elke app of de vraag logisch is.", "For each app choose whether the question makes sense."]
  },
  vragen: [
    {
      q: ["Waarom kan een spelletje niet zomaar je berichten lezen?", "Why can a game not simply read your messages?"],
      opts: [
        ["Elke app zit in zijn eigen kamer", "Every app sits in its own room"],
        ["Spelletjes kunnen geen letters lezen", "Games are not able to read letters"],
        ["Berichten staan niet op je telefoon", "Messages are not kept on your phone"],
        ["Daar is het spel te klein voor", "The game is too small for that"]
      ],
      a: 0,
      why: ["De telefoon houdt apps uit elkaar. Wil een app iets van buiten zijn deel, dan moet hij het vragen.", "The phone keeps apps apart. If an app wants something from outside its section, it has to ask."]
    },
    {
      q: ["Een weerapp vraagt je plek. Wat geef je het best?", "A weather app asks for your location. What is best to give?"],
      opts: [
        ["Ongeveer, en alleen tijdens gebruik", "Roughly, and only while in use"],
        ["Precies, en ook als de app dicht is", "Precisely, and also when the app is closed"],
        ["Ongeveer, maar dan wel de hele dag", "Roughly, but then the whole day"],
        ["Precies, en alleen deze maand", "Precisely, and only for this month"]
      ],
      a: 0,
      why: ["Voor het weer is de stad genoeg, en alleen op het moment dat je kijkt.", "For the weather the town is enough, and only at the moment you look."]
    },
    {
      q: ["Welke twee vragen zijn het gevaarlijkst als een onbekende app ze stelt?", "Which two requests are most dangerous when an unknown app makes them?"],
      opts: [
        ["Je scherm lezen en bedienen", "Reading and controlling your screen"],
        ["Al je meldingen lezen", "Reading all your notifications"],
        ["Een geluidje mogen afspelen", "Being allowed to play a sound"],
        ["Het scherm donkerder zetten", "Making the screen darker"]
      ],
      a: [0, 1],
      why: ["Met je scherm en je meldingen kan een app je bankapp bedienen en je codes zien.", "With your screen and your notifications an app can operate your banking app and see your codes."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Elke app zit in een eigen afgesloten deel en moet vragen om meer.", "Every app sits in its own closed section and has to ask for more."],
    ["Zeg alleen ja als de vraag past bij wat de app doet, en liever even dan altijd.", "Only say yes if the request fits what the app does, and for now rather than always."],
    ["Laat een onbekende app nooit je scherm bedienen.", "Never let an unknown app control your screen."]
  ]
});
