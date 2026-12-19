import { les } from '../../les';

export default les({
  slug: "bev-inloggen-met-google-of-apple",
  titel: ["Inloggen met Google of Apple", "Log in with Google or Apple"],
  doel: ["Ontdek wat er gebeurt als je op Inloggen met Google tikt, en wanneer je SAML, OAuth of OpenID Connect gebruikt.", "Discover what happens when you tap Log in with Google, and when to use SAML, OAuth or OpenID Connect."],
  leer: ["OpenID Connect is een laag bovenop OAuth die wel zegt wie je bent. Naast het toegangstoken krijgt de app een ID-token: een ondertekende verklaring met wie je bent, wie hem uitgaf, voor welke app en tot wanneer. Zo werkt Inloggen met Google of Apple. SAML doet hetzelfde voor oudere zakelijke software, OAuth alleen voor toestemming.", "OpenID Connect is a layer on top of OAuth that does say who you are. Besides the access token the app gets an ID token: a signed statement with who you are, who issued it, for which app and until when. That is how Log in with Google or Apple works. SAML does the same for older business software, OAuth only for permission."],
  kaarten: [
    {
      kop: ["Wie ben je, bovenop OAuth", "Who you are, on top of OAuth"],
      tekst: ["OAuth geeft een app toestemming, maar zegt niet wie je bent. Toch wilden veel apps OAuth gebruiken om je te laten inloggen. Daarom kwam er een afspraak bovenop die er een stukje bij doet: een bewijs van wie er inlogde.", "OAuth gives an app permission, but does not say who you are. Yet many apps wanted to use OAuth to log you in. So an agreement came on top that adds one piece: proof of who logged in."],
      bouwer: ["Die afspraak heet OpenID Connect (OIDC), uit 2014. De app vraagt de scope openid erbij, en krijgt dan naast het toegangstoken ook een ID-token. De identiteitsleverancier heet hier OpenID-provider.", "That agreement is called OpenID Connect (OIDC), from 2014. The app also requests the scope openid, and then gets an ID token besides the access token. The identity provider is called the OpenID provider here."],
      maker: ["Een OpenID-provider publiceert op een vast adres (/.well-known/openid-configuration) waar alles staat: het adres om in te loggen, om codes in te ruilen en de openbare sleutels (JWKS). Een app hoeft alleen dat ene adres te kennen; sleutels kunnen daardoor ongemerkt vervangen worden.", "An OpenID provider publishes at a fixed address (/.well-known/openid-configuration) where everything is: the address to log in, to exchange codes and the public keys (JWKS). An app only needs to know that one address; keys can therefore be replaced without anyone noticing."]
    },
    {
      kop: ["Het ID-token", "The ID token"],
      tekst: ["In het ID-token staat wie je bent, wie het uitgaf, voor welke app het bedoeld is, wanneer je inlogde en tot wanneer het geldig is. Het is ondertekend, net als een SAML-bewering, maar korter en in een andere vorm.", "The ID token says who you are, who issued it, which app it is meant for, when you logged in and until when it is valid. It is signed, just like a SAML assertion, but shorter and in a different form."],
      bouwer: ["Het ID-token is een webtoken (JWT) met velden als iss (uitgever), sub (een vast nummer voor jou), aud (de app), iat (uitgegeven op) en exp (verloopt op). De app moet ze allemaal controleren, net als bij SAML: handtekening, uitgever, ontvanger en tijd.", "The ID token is a web token (JWT) with fields such as iss (issuer), sub (a fixed number for you), aud (the app), iat (issued at) and exp (expires at). The app must check them all, just like with SAML: signature, issuer, audience and time."],
      maker: ["Gebruik sub, niet je e-mailadres, als vaste sleutel voor je account. Een e-mailadres kan veranderen of bij een andere dienst opnieuw worden uitgegeven. De app stuurt ook een willekeurig getal mee (nonce) dat terug moet komen in het ID-token, zodat een oud ID-token niet opnieuw kan worden ingeschoten.", "Use sub, not your email address, as the fixed key for your account. An email address can change or be issued again by another service. The app also sends a random number (nonce) that must come back in the ID token, so an old ID token cannot be replayed."]
    },
    {
      kop: ["SAML, OAuth of OpenID Connect?", "SAML, OAuth or OpenID Connect?"],
      tekst: ["Er zijn dus drie afspraken. SAML is ouder en zit in veel zakelijke software. OAuth geeft een app toestemming om iets namens jou te doen. OpenID Connect laat je inloggen, en is moderner en handiger voor apps op je telefoon.", "So there are three agreements. SAML is older and is in a lot of business software. OAuth gives an app permission to do something on your behalf. OpenID Connect logs you in, and is more modern and handier for apps on your phone."],
      bouwer: ["Vuistregel: wil je weten wie iemand is, gebruik dan OpenID Connect of SAML. Moet een app namens iemand een API aanroepen, gebruik dan OAuth. Moet een programma zonder mens een API aanroepen, bijvoorbeeld een nachtelijk script, gebruik dan OAuth met de eigen sleutel van dat programma (client credentials).", "Rule of thumb: if you want to know who someone is, use OpenID Connect or SAML. If an app must call an API on someone’s behalf, use OAuth. If a program without a person must call an API, for example a nightly script, use OAuth with that program’s own key (client credentials)."],
      maker: ["Veel identiteitsleveranciers spreken alle drie, zodat een organisatie voor elk programma kan kiezen wat dat programma ondersteunt. De onderliggende vragen zijn overal gelijk: wie gaf het uit, voor wie is het bedoeld, is het nog geldig, en klopt de handtekening.", "Many identity providers speak all three, so an organisation can choose for each program what that program supports. The underlying questions are the same everywhere: who issued it, who is it meant for, is it still valid, and does the signature match."]
    },
    {
      kop: ["Inloggen met een groot bedrijf", "Logging in with a big company"],
      tekst: ["Met Inloggen met Google of Apple hoef je bij een webwinkel geen nieuw wachtwoord te maken. Maar het grote bedrijf ziet dan wel bij welke winkels je inlogt. En verlies je je account bij dat bedrijf, dan kom je ook niet meer bij die winkels.", "With Log in with Google or Apple you do not need to create a new password at a web shop. But the big company then sees at which shops you log in. And if you lose your account at that company, you can no longer get into those shops either."],
      bouwer: ["Apple geeft winkels op verzoek een doorstuuradres in plaats van je echte e-mailadres, zodat elke winkel een ander adres krijgt. De winkel krijgt alleen wat in de scopes staat, zoals naam en e-mailadres.", "On request Apple gives shops a forwarding address instead of your real email address, so each shop gets a different address. The shop only gets what is in the scopes, such as name and email address."],
      maker: ["Een bekende fout: een app die het ID-token van een andere app accepteert omdat de handtekening van Google klopt, maar die aud niet controleert. Elke app die Inloggen met Google gebruikt, krijgt geldig ondertekende ID-tokens; alleen aud zegt voor wie.", "A well-known mistake: an app that accepts another app’s ID token because Google’s signature is valid, but does not check aud. Every app using Log in with Google gets validly signed ID tokens; only aud says for whom."]
    },
    {
      kop: ["Een voorbeeld: drie situaties", "An example: three situations"],
      tekst: ["Noor logt op haar werk in bij het oude salarispakket: dat gaat met SAML. Thuis koppelt Noor een printapp aan haar fotomap in de cloud: dat is OAuth. En in een nieuwe sportapp tikt Noor op Inloggen met Google: dat is OpenID Connect.", "At work Noor logs in to the old payroll package: that uses SAML. At home Noor connects a print app to her photo folder in the cloud: that is OAuth. And in a new sports app Noor taps Log in with Google: that is OpenID Connect."],
      bouwer: ["In alle drie stuurt het programma je browser naar de identiteitsleverancier, en komt je browser terug met iets ondertekends. Het verschil zit in wat er terugkomt: een SAML-bewering in XML, een toegangstoken met scopes, of een ID-token met wie je bent.", "In all three the program sends your browser to the identity provider, and your browser comes back with something signed. The difference is in what comes back: a SAML assertion in XML, an access token with scopes, or an ID token with who you are."],
      maker: ["Voor apps op een telefoon openen goede apps de inlogpagina in de systeembrowser en niet in een eigen venster in de app. Alleen dan weet je zeker dat je wachtwoord naar de echte identiteitsleverancier gaat en niet naar een nagemaakt venster van de app zelf.", "For apps on a phone, good apps open the login page in the system browser and not in their own window inside the app. Only then do you know for sure your password goes to the real identity provider and not to a lookalike window of the app itself."]
    }
  ],
  proef: {
    w: "oidc",
    kop: ["Proefje: welke afspraak past?", "Try it: which agreement fits?"],
    tekst: ["Kies bij elke situatie of SAML, OAuth of OpenID Connect het beste past.", "Choose for each situation whether SAML, OAuth or OpenID Connect fits best."],
    opdracht: ["Kies bij elke situatie de afspraak die past.", "Choose the agreement that fits each situation."]
  },
  vragen: [
    {
      q: ["Wat voegt OpenID Connect toe aan OAuth?", "What does OpenID Connect add to OAuth?"],
      opts: [
        ["Een ID-token dat zegt wie er inlogde", "An ID token that says who logged in"],
        ["Snellere versleuteling van het verkeer", "Faster encryption of the traffic"],
        ["Een wachtwoord voor elke app", "A password for every app"],
        ["Een manier om bestanden te delen", "A way to share files"]
      ],
      a: 0,
      why: ["OAuth zegt wat een app mag, niet wie je bent.", "OAuth says what an app may do, not who you are."]
    },
    {
      q: ["Een nachtelijk script haalt cijfers op uit een API. Wat past?", "A nightly script fetches numbers from an API. What fits?"],
      opts: [
        ["OAuth met de eigen sleutel van het script", "OAuth with the script’s own key"],
        ["SAML met een formulier in de browser", "SAML with a form in the browser"],
        ["Inloggen met Google", "Log in with Google"],
        ["Het wachtwoord van een medewerker", "An employee’s password"]
      ],
      a: 0,
      why: ["Er is geen mens bij, dus geen inlog.", "There is no person involved, so no login."]
    },
    {
      q: ["Waarom moet een app het veld aud in het ID-token controleren?", "Why must an app check the aud field in the ID token?"],
      opts: [
        ["Anders werkt een ID-token voor een andere app ook", "Otherwise an ID token for another app works too"],
        ["Omdat de handtekening van Google daar in staat", "Because Google’s signature is in that field"],
        ["Omdat daar je wachtwoord versleuteld in staat", "Because your password is in it, encrypted"],
        ["Omdat aud zegt hoe laat het nu precies is", "Because aud says exactly what time it is now"]
      ],
      a: 0,
      why: ["De handtekening van Google klopt voor elke app.", "Google’s signature is valid for every app."]
    }
  ],
  kern: [
    ["OpenID Connect voegt aan OAuth een ID-token toe dat zegt wie er inlogde.", "OpenID Connect adds an ID token to OAuth that says who logged in."],
    ["OAuth is voor toestemming; SAML en OpenID Connect zijn voor inloggen.", "OAuth is for permission; SAML and OpenID Connect are for logging in."],
    ["Een app moet controleren dat het ID-token voor hem bedoeld is.", "An app must check that the ID token is meant for it."]
  ]
});
