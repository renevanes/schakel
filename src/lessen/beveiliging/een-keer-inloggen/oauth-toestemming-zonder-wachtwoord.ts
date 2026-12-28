import { les } from '../../les.ts';

export default les({
  slug: "bev-oauth-toestemming-zonder-wachtwoord",
  titel: ["OAuth: toestemming zonder wachtwoord", "OAuth: permission without a password"],
  doel: ["Ontdek hoe je een app toegang geeft tot een deel van je gegevens, zonder hem je wachtwoord te geven.", "Discover how you give an app access to part of your data, without giving it your password."],
  leer: ["Wil een app iets met je agenda of je foto’s doen, dan moet hij niet je wachtwoord krijgen. Met OAuth stuurt de app je naar de dienst waar je gegevens staan. Daar log je zelf in en geef je toestemming voor precies wat de app vraagt. De app krijgt een toegangstoken: een sleutel die alleen voor die rechten werkt, kort geldig is en die je zelf weer kunt intrekken.", "If an app wants to do something with your calendar or your photos, it should not get your password. With OAuth the app sends you to the service where your data lives. There you log in yourself and give permission for exactly what the app asks. The app gets an access token: a key that only works for those rights, is valid briefly and that you can revoke yourself."],
  kaarten: [
    {
      kop: ["De parkeersleutel", "The valet key"],
      tekst: ["Sommige auto’s hebben een parkeersleutel: daarmee kan de parkeerhulp de auto starten en parkeren, maar niet de kofferbak openen of harder dan 50 rijden. Je geeft hem die sleutel, niet je eigen sleutelbos. Raak je hem kwijt, dan vervang je alleen die ene. Zo’n beperkte sleutel voor een app heet een toegangstoken. Vroeger vroegen apps gewoon je wachtwoord, en dan konden ze alles, ook je account opheffen.", "Some cars have a valet key: with it the parking attendant can start and park the car, but not open the boot or drive faster than 50. You give them that key, not your own bunch of keys. If you lose it, you only replace that one. Such a limited key for an app is called an access token. In the past apps simply asked for your password, and then they could do anything, even close your account."],
      bouwer: ["OAuth werkt zo. In plaats van je wachtwoord krijgt een app een toegangstoken (access token) met beperkte rechten. Vroeger gaven mensen apps gewoon hun wachtwoord; dan kon de app alles, voor altijd, en kon je dat alleen stoppen door je wachtwoord te veranderen.", "OAuth works like that. Instead of your password an app gets an access token with limited rights. In the past people simply gave apps their password; then the app could do everything, forever, and you could only stop it by changing your password."],
      maker: ["OAuth 2.0 is van 2012 (RFC 6749). Er zijn vier partijen: de eigenaar (jij), de app (client), de autorisatieserver die toegangstokens uitgeeft, en de server met je gegevens (resource server). Vaak horen de laatste twee bij hetzelfde bedrijf.", "OAuth 2.0 dates from 2012 (RFC 6749). There are four parties: the owner (you), the app (client), the authorization server that issues access tokens, and the server with your data (resource server). Often the last two belong to the same company."]
    },
    {
      kop: ["Precies wat nodig is", "Exactly what is needed"],
      tekst: ["Een app vraagt niet om alles, maar om bepaalde dingen: je agenda lezen, of foto’s uploaden. Op het toestemmingsscherm zie je die lijst. Wat je goedkeurt, mag de app; de rest niet. Lees dat schermpje dus echt. Een app die foto’s afdrukt en ook je mail wil versturen, vraagt te veel. Je kunt later altijd terug: in je account staat een lijst met alle apps die iets mogen, met een knop om het in te trekken.", "An app does not ask for everything, but for particular things: read your calendar, or upload photos. On the consent screen you see that list. What you approve, the app may do; the rest not. So really read that screen. An app that prints photos and also wants to send email is asking too much. You can always go back later: your account has a list of all apps that may do something, with a button to withdraw it."],
      bouwer: ["Die rechten heten scopes, bijvoorbeeld calendar.read of photos.upload. De autorisatieserver zet de goedgekeurde scopes in het toegangstoken, en de server met je gegevens controleert bij elke vraag of de scope erin staat.", "Those rights are called scopes, for example calendar.read or photos.upload. The authorization server puts the approved scopes in the access token, and the server with your data checks at every request whether the scope is in it."],
      maker: ["Een bekende aanval is een nep-app met een betrouwbare naam die veel scopes vraagt (consent phishing). Je logt in bij de echte dienst, dus alles ziet er echt uit, maar je geeft een vreemde app toegang tot je mail. Organisaties laten daarom alleen apps toe die een beheerder heeft goedgekeurd.", "A well-known attack is a fake app with a trustworthy name that asks for many scopes (consent phishing). You log in at the real service, so everything looks real, but you give a strange app access to your mail. Organisations therefore only allow apps an administrator has approved."]
    },
    {
      kop: ["Kort geldig, en een tweede sleutel", "Valid briefly, and a second key"],
      tekst: ["Een toegangstoken is meestal maar een uur geldig. Lekt hij uit, dan is de schade beperkt. Om je niet elk uur opnieuw te laten inloggen, krijgt de app ook een tweede sleutel waarmee hij een nieuw toegangstoken kan halen. Die tweede heet een verversingstoken en wordt veel zuiniger bewaard. Daarom heeft het zin om een app te ontkoppelen: dan werkt die ook niet meer, en is het binnen een uur afgelopen.", "An access token is usually only valid for an hour. If it leaks, the damage is limited. To avoid making you log in again every hour, the app also gets a second key with which it can fetch a new access token. That second one is called a refresh token and is kept much more carefully. That is why it makes sense to disconnect an app: it then stops working too, and within an hour it is over."],
      bouwer: ["Die tweede sleutel heet een verversingstoken (refresh token). Het gaat alleen naar de autorisatieserver, nooit naar de server met je gegevens. Trek je de toestemming in bij je accountinstellingen, dan wordt het verversingstoken ongeldig en houdt de app na hooguit een uur op.", "That second key is called a refresh token. It only goes to the authorization server, never to the server with your data. If you revoke permission in your account settings, the refresh token becomes invalid and the app stops within an hour at most."],
      maker: ["Een toegangstoken is meestal een bearer token: wie hem heeft, mag hem gebruiken, net als contant geld. Daarom moet hij altijd over https en nooit in een adres. Nieuwere afspraken binden toegangstokens aan een sleutel van de app (DPoP, mTLS), zodat een gestolen kopie niet werkt.", "An access token is usually a bearer token: whoever has it may use it, like cash. That is why it must always travel over https and never in an address. Newer standards bind access tokens to a key of the app (DPoP, mTLS), so a stolen copy does not work."]
    },
    {
      kop: ["Via een code", "Via a code"],
      tekst: ["Het toegangstoken gaat niet rechtstreeks via je browser naar de app. De dienst geeft je browser eerst een eenmalige code mee. De app ruilt die code daarna zelf in voor het toegangstoken, via een directe verbinding. Zo komt het token nooit in de adresbalk of in je geschiedenis te staan. Vangt iemand die code op, dan is die al gebruikt, of binnen een minuut verlopen. Het is als een garderobebonnetje dat je maar één keer kunt inleveren.", "The access token does not go straight to the app via your browser. The service first gives your browser a one-time code. The app then exchanges that code itself for the access token, over a direct connection. That way the token never ends up in the address bar or in your history. If someone catches that code, it has already been used, or expires within a minute. It is like a cloakroom ticket that you can hand in only once."],
      bouwer: ["Dit heet de code-stroom (authorization code flow). De code staat in het adres waarnaar je browser terugspringt, en kan dus in een logboek of geschiedenis belanden. Daarom is hij maar kort geldig, werkt hij één keer en alleen samen met een bewijs van de app.", "This is called the authorization code flow. The code is in the address your browser jumps back to, and can therefore end up in a log or history. That is why it is only valid briefly, works once and only together with proof from the app."],
      maker: ["Dat bewijs heet PKCE. De app bedenkt een geheim (code verifier) en stuurt eerst alleen de hash ervan mee (code challenge). Bij het inruilen toont hij het geheim zelf. Wie onderweg de code onderschept, heeft het geheim niet. Vroeger gaf een kortere stroom het toegangstoken direct in het adres (implicit flow); die is nu afgeraden.", "That proof is called PKCE. The app makes up a secret (code verifier) and first only sends its hash (code challenge). When exchanging it shows the secret itself. Whoever intercepts the code on the way does not have the secret. In the past a shorter flow gave the access token directly in the address (implicit flow); that is now discouraged."]
    },
    {
      kop: ["Een voorbeeld: de fotoprinter", "An example: the photo printer"],
      tekst: ["Een website voor fotoafdrukken wil je vakantiefoto’s uit je cloud halen. Je klikt op Foto’s kiezen uit de cloud, logt in bij je cloud en ziet: Fotoprint wil je foto’s bekijken. Je klikt op Toestaan. Fotoprint ziet je foto’s, maar niet je mail of je wachtwoord. Zijn de afdrukken binnen, ga dan nog even terug en trek de toestemming in: ze hebben hem niet meer nodig.", "A photo print website wants to fetch your holiday photos from your cloud. You click Choose photos from the cloud, log in at your cloud and see: PhotoPrint wants to view your photos. You click Allow. PhotoPrint sees your photos, but not your mail or your password. Once your prints have arrived, go back and withdraw the permission: they no longer need it."],
      bouwer: ["Fotoprint vraagt alleen de scope om foto’s te lezen. Na het afdrukken heeft het eigenlijk niets meer nodig; in je accountinstellingen onder Apps met toegang kun je het verwijderen, en dan werkt het verversingstoken niet meer.", "PhotoPrint only asks for the scope to read photos. After printing it does not really need anything any more; in your account settings under Apps with access you can remove it, and then the refresh token no longer works."],
      maker: ["Let op het verschil: OAuth zegt alleen dat de app iets mag, niet wie jij bent. Een app die het toegangstoken gebruikt om te beslissen dat jij ingelogd bent, kan voor de gek gehouden worden met een toegangstoken dat voor een andere app was. Voor inloggen is er een laag erbovenop: OpenID Connect.", "Mind the difference: OAuth only says that the app may do something, not who you are. An app that uses the access token to decide you are logged in can be fooled with an access token meant for another app. For logging in there is a layer on top: OpenID Connect."]
    },
    {
      kop: ["Toestemming als lokaas", "Permission as bait"],
      tekst: ["Aanvallers hoeven je wachtwoord niet te stelen als jij zelf toestemming geeft. Je krijgt een mail met een link naar een echt toestemmingsscherm, bij je echte mailprovider. Een app met een betrouwbare naam vraagt om je mail te lezen en te versturen. Klik je op Toestaan, dan heeft de aanvaller toegang, ook als je daarna je wachtwoord verandert.", "Attackers do not need to steal your password if you give permission yourself. You get an email with a link to a real permission screen, at your real mail provider. An app with a trustworthy name asks to read and send your mail. If you click Allow, the attacker has access, even if you change your password afterwards."],
      bouwer: ["Het toegangstoken staat namelijk los van je wachtwoord. Daarom kijk je bij elk toestemmingsscherm goed wat een app vraagt, en of dat past bij wat hij doet. Een fotoprinter hoeft je mail niet te lezen. Op je werk mogen gewone medewerkers vaak geen toestemming geven aan onbekende apps; een beheerder moet die eerst goedkeuren.", "The access token is separate from your password. So on every permission screen look carefully at what an app asks, and whether that fits what it does. A photo printer does not need to read your mail. At work ordinary employees are often not allowed to give permission to unknown apps; an admin must approve them first."],
      maker: ["Consent phishing (illicit consent grant) registreert een multi-tenant app met een misleidende naam en vraagt scopes als Mail.ReadWrite en offline_access. Het refresh-token overleeft een wachtwoordreset; intrekken gebeurt door de grant of de service principal te verwijderen. Mitigatie: user consent beperken tot geverifieerde uitgevers en lage-risico-scopes, met een admin-consent-workflow.", "Consent phishing (illicit consent grant) registers a multi-tenant app with a misleading name and asks for scopes such as Mail.ReadWrite and offline_access. The refresh token survives a password reset; revoking happens by removing the grant or the service principal. Mitigation: limit user consent to verified publishers and low-risk scopes, with an admin consent workflow."]
    },
    {
      kop: ["Een geheim dat alleen de app kent", "A secret only the app knows"],
      tekst: ["Een app op je telefoon kan geen geheim bewaren: iedereen kan de app uit elkaar halen. Toch moet alleen de echte app de eenmalige code kunnen inruilen. Daarom bedenkt de app bij elke inlog een vers, willekeurig geheim. Hij stuurt er eerst alleen een vingerafdruk van mee, en pas bij het inruilen het geheim zelf. Alleen wie begon, kan het dus afmaken.", "An app on your phone cannot keep a secret: anyone can take the app apart. Still, only the real app may exchange the one-time code. So with every login the app makes up a fresh, random secret. First it only sends a fingerprint of it along, and only when exchanging does it send the secret itself. So only the one who started can finish it."],
      bouwer: ["Onderschept een andere app op je telefoon de eenmalige code, dan heeft die niets aan. De dienst vraagt bij het inruilen het geheim, en dat past alleen bij de vingerafdruk die de echte app eerder stuurde. Inmiddels geldt deze truc voor alle apps, ook voor websites met een eigen server, omdat hij weinig kost en veel tegenhoudt.", "If another app on your phone intercepts the one-time code, it cannot use it. When exchanging, the service asks for the secret, and that only matches the fingerprint the real app sent earlier. By now this trick applies to all apps, including websites with their own server, because it costs little and stops a lot."],
      maker: ["PKCE (RFC 7636): de client genereert een code_verifier (43 tot 128 tekens) en stuurt code_challenge = BASE64URL(SHA256(verifier)) met method S256 in het autorisatieverzoek. Bij de tokenaanvraag stuurt hij de verifier; de server vergelijkt. OAuth 2.1 maakt PKCE verplicht voor alle clients en schrapt de implicit flow en password grant.", "PKCE (RFC 7636): the client generates a code_verifier (43 to 128 characters) and sends code_challenge = BASE64URL(SHA256(verifier)) with method S256 in the authorisation request. In the token request it sends the verifier; the server compares. OAuth 2.1 makes PKCE mandatory for all clients and drops the implicit flow and password grant."]
    }
  ],
  proef: {
    w: "oauth",
    kop: ["Proefje: geef alleen wat nodig is", "Try it: give only what is needed"],
    tekst: ["Een app die je agenda op je horloge laat zien, vraagt toestemming. Zeg bij elk recht of je het geeft of weigert.", "An app that shows your calendar on your watch asks for permission. Say for each right whether you give or refuse it."],
    opdracht: ["Geef de app alleen de rechten die hij nodig heeft.", "Give the app only the rights it needs."]
  },
  vragen: [
    {
      q: ["Waarom geef je een app een toegangstoken en niet je wachtwoord?", "Why give an app an access token and not your password?"],
      opts: [
        ["Het werkt alleen voor bepaalde rechten en je kunt het intrekken", "It only works for certain rights and you can revoke it"],
        ["Een toegangstoken is korter en dus makkelijker te onthouden", "An access token is shorter and thus easier to remember"],
        ["Apps kunnen geen wachtwoorden opslaan", "Apps cannot store passwords"],
        ["Met een toegangstoken is internet sneller", "With an access token the internet is faster"]
      ],
      a: 0,
      why: ["Een wachtwoord geeft alles, voor altijd.", "A password gives everything, forever."]
    },
    {
      q: ["Wat doet een verversingstoken?", "What does a refresh token do?"],
      opts: [
        ["Een nieuw toegangstoken halen als het oude verloopt", "Fetch a new access token when the old one expires"],
        ["Je wachtwoord elke maand vanzelf vernieuwen", "Renew your password automatically every month"],
        ["De pagina van de app op je scherm herladen", "Reload the app’s page on your screen"],
        ["Je foto’s in één keer naar de app sturen", "Send your photos to the app in one go"]
      ],
      a: 0,
      why: ["Zo hoef je niet elk uur opnieuw in te loggen.", "That way you do not have to log in again every hour."]
    },
    {
      q: ["Wat beschermt PKCE?", "What does PKCE protect?"],
      opts: [
        ["Een onderschepte code is niets waard zonder het geheim van de app", "An intercepted code is worthless without the app’s secret"],
        ["Je wachtwoord tegen raden met een lijst van woorden", "Your password against guessing with a list of words"],
        ["De foto’s in de cloud tegen virussen en wormen", "The photos in the cloud against viruses and worms"],
        ["Het toestemmingsscherm tegen typefouten van de gebruiker", "The consent screen against typing errors by the user"]
      ],
      a: 0,
      why: ["Alleen de app kent het geheim achter de hash.", "Only the app knows the secret behind the hash."]
    }
  ],
  kern: [
    ["Met OAuth krijgt een app een toegangstoken in plaats van je wachtwoord.", "With OAuth an app gets an access token instead of your password."],
    ["Scopes bepalen wat de app mag, en jij keurt ze goed.", "Scopes decide what the app may do, and you approve them."],
    ["Een toegangstoken is kort geldig; een verversingstoken haalt een nieuw en kun je intrekken.", "An access token is valid briefly; a refresh token fetches a new one and can be revoked."]
  ]
});
