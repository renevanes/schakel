import { les } from '../../les';

export default les({
  slug: "verhaal-beveiliging-wie-ben-jij",
  titel: ["Wie ben jij op internet?", "Who are you on the internet?"],
  doel: ["Ontdek waarom bewijzen wie je bent op internet lastiger is dan aan een balie, en hoe dat toch lukt.", "Discover why proving who you are on the internet is harder than at a counter, and how it works anyway."],
  leer: ["Aan een balie laat je je gezicht en een paspoort zien. Op internet ziet niemand je. Je bewijst wie je bent met iets wat je weet, iets wat je hebt of iets wat je bent. Op het werk hoef je dat vaak maar één keer te doen: één dienst bewijst het voor alle andere.", "At a counter you show your face and a passport. On the internet nobody sees you. You prove who you are with something you know, something you have or something you are. At work you often only have to do that once: one service proves it for all the others."],
  kaarten: [
    {
      kop: ["Niemand ziet je", "Nobody sees you"],
      tekst: ["Op internet komt er alleen een rij bits binnen. Een website kan niet zien of jij het bent of iemand die jouw wachtwoord heeft. Daarom moet je op een andere manier bewijzen dat jij het bent. Aan de telefoon herken je je moeder aan haar stem, op straat een vriend aan zijn loop. Zulke aanwijzingen heeft een website niet. Er komt een naam binnen, en daarna moet er nog iets bij wat een ander niet zomaar kan namaken.", "On the internet only a row of bits comes in. A website cannot see whether it is you or someone who has your password. That is why you have to prove it is you in another way. On the phone you recognise your mother by her voice, in the street a friend by their walk. A website has no such clues. A name comes in, and then something more is needed that someone else cannot simply copy."],
      bouwer: ["Dat bewijzen heet authenticatie. Daarna volgt de vraag wat je mag: lezen, betalen, beheren. Dat heet autorisatie. Het zijn twee verschillende stappen, en ze gaan vaak los van elkaar mis.", "That proving is called authentication. After it comes the question of what you may do: read, pay, manage. That is called authorisation. They are two different steps, and they often go wrong separately."],
      maker: ["Daar gaat nog een stap aan vooraf: zeggen wie je bent (identificatie), meestal met een gebruikersnaam of e-mailadres. Dat is geen geheim. Het bewijs is het geheime deel.", "There is one step before that: saying who you are (identification), usually with a username or email address. That is not a secret. The proof is the secret part."]
    },
    {
      kop: ["Weten, hebben, zijn", "Know, have, are"],
      tekst: ["Er zijn drie soorten bewijs. Iets wat je weet, zoals een wachtwoord. Iets wat je hebt, zoals je telefoon of een bankpas. En iets wat je bent, zoals je vingerafdruk of je gezicht. Twee soorten samen is veel sterker dan één. Bij de geldautomaat doe je dat al jaren: je pas is wat je hebt, de pincode is wat je weet. Alleen de pas stelen is niet genoeg, en alleen de code afkijken ook niet.", "There are three kinds of proof. Something you know, like a password. Something you have, like your phone or a bank card. And something you are, like your fingerprint or your face. Two kinds together is much stronger than one. At the cash machine you have done this for years: your card is what you have, the PIN is what you know. Stealing just the card is not enough, and neither is just spying on the code."],
      heel: ['bouwer'], bouwer: ["Twee soorten samen heet tweestapsverificatie. Twee wachtwoorden zijn geen twee soorten: wie het ene kan stelen, kan vaak ook het andere stelen.", "Two kinds together is called two-step verification. Two passwords are not two kinds: whoever can steal one can often steal the other too."],
      maker: ["Een vingerafdruk verlaat je telefoon niet. Hij ontgrendelt een geheime sleutel in een afgeschermd chipje, en die sleutel bewijst het tegenover de website. Zo werkt een toegangssleutel (passkey): iets wat je hebt, ontgrendeld met iets wat je bent.", "A fingerprint does not leave your phone. It unlocks a secret key in a shielded chip, and that key does the proving towards the website. That is how a passkey works: something you have, unlocked with something you are."]
    },
    {
      kop: ["Eén keer inloggen voor alles", "Log in once for everything"],
      tekst: ["Op het werk gebruik je misschien twintig programma’s: mail, agenda, een leeromgeving, het rooster. Als elk een eigen wachtwoord had, schreef iedereen ze op een briefje. Daarom log je vaak één keer in, en die ene inlog werkt overal. Dat is fijn, maar het maakt die ene inlog ook heel belangrijk: gaat die verloren, dan ligt alles open. Daarom hoort daar altijd een tweede stap bij.", "At work you might use twenty programs: mail, calendar, a learning environment, the rota. If each had its own password, everyone would write them on a note. That is why you often log in once, and that one login works everywhere. That is pleasant, but it also makes that one login very important: if it is lost, everything is open. That is why a second step always belongs with it."],
      bouwer: ["Dat heet single sign-on (SSO). Eén dienst, de identiteitsleverancier, controleert wie je bent. De andere programma’s vertrouwen op een getekende verklaring van die dienst. Vaste afspraken regelen hoe die verklaring eruitziet, zodat elk programma hem kan lezen.", "That is called single sign-on (SSO). One service, the identity provider, checks who you are. The other programs rely on a signed statement from that service. Fixed agreements settle what that statement looks like, so every program can read it."],
      maker: ["Het voordeel: één plek om sterk in te loggen, en één plek om alles dicht te zetten als iemand vertrekt. Het nadeel: wie die ene plek binnenkomt, komt overal binnen. Daarom krijgt die plek de zwaarste beveiliging.", "The advantage: one place to log in strongly, and one place to shut everything when someone leaves. The drawback: whoever gets into that one place gets in everywhere. That is why that place gets the heaviest protection."]
    },
    {
      kop: ["Een voorbeeld: het poortje", "An example: the gate"],
      tekst: ["Bij een kantoor met een poortje laat je je pasje zien. Het poortje weet niet wie je bent, het vraagt het aan de centrale computer. Die zegt: deze pas hoort bij Sam, en Sam mag naar binnen. Op internet werkt het precies zo, alleen met berichten in plaats van een pasje. Ben je weg bij het bedrijf, dan hoeft er maar op één plek iets te veranderen.", "At an office with a gate you show your card. The gate does not know who you are, it asks the central computer. That says: this card belongs to Sam, and Sam may come in. On the internet it works exactly like that, only with messages instead of a card. If you leave the company, only one place has to change."],
      bouwer: ["Het poortje is de dienst die je wilt gebruiken, de centrale computer is de identiteitsleverancier. Het poortje hoeft je wachtwoord nooit te zien: het krijgt alleen het antwoord ja of nee, met een handtekening.", "The gate is the service you want to use, the central computer is the identity provider. The gate never needs to see your password: it only gets the answer yes or no, with a signature."],
      maker: ["De handtekening is het belangrijkste deel. Zonder kon iedereen een bericht maken met ja, Sam mag erin. Het poortje controleert de handtekening met de openbare sleutel van de identiteitsleverancier, die het van tevoren kreeg.", "The signature is the most important part. Without it anyone could make a message saying yes, Sam may come in. The gate checks the signature with the public key of the identity provider, which it received beforehand."]
    },
    {
      kop: ["Een voorbeeld: inloggen met je telefoon erbij", "An example: logging in with your phone as well"],
      tekst: ["Je logt in met je wachtwoord. Daarna vraagt de site om een code van zes cijfers uit een app op je telefoon. Die code verandert elke 30 seconden. Steelt iemand je wachtwoord, dan heeft hij je telefoon nog steeds niet. Zo wordt één gestolen bewijs bijna waardeloos. Geef die code dus nooit door, ook niet aan iemand die zegt van de helpdesk te zijn.", "You log in with your password. Then the site asks for a six-digit code from an app on your phone. That code changes every 30 seconds. If someone steals your password, they still do not have your phone. That makes one stolen proof almost worthless. So never pass that code on, not even to someone who says they are from the helpdesk."],
      bouwer: ["Twee soorten bewijs samen heet tweestapsverificatie. De app en de site kennen hetzelfde geheim en rekenen er allebei met de tijd dezelfde code uit. Er gaat dus niets over het internet behalve de code zelf.", "Two kinds of proof together is called two-step verification. The app and the site know the same secret and both work out the same code from it using the time. So nothing goes over the internet except the code itself."],
      maker: ["De code is een vingerafdruk van het geheim en de tijd gedeeld door 30, ingekort tot zes cijfers. Een nepsite kan zo’n code nog wel meteen doorsturen naar de echte site. Een toegangssleutel (passkey) is sterker, omdat die alleen werkt op de echte naam van de site.", "The code is a fingerprint of the secret and the time divided by 30, shortened to six digits. A fake site can still pass such a code straight on to the real site. A passkey is stronger, because it only works on the real name of the site."]
    }
  ],
  proef: {
    w: "pv-bev-bewijzen",
    kop: ["Weten, hebben of zijn?", "Know, have or are?"],
    tekst: ["Hier zie je zes manieren om te bewijzen wie je bent. Kies bij elk of het iets is wat je weet, hebt of bent.", "Here you see six ways to prove who you are. For each, choose whether it is something you know, have or are."],
    opdracht: ["Zet alle zes goed.", "Get all six right."]
  },
  vragen: [
    {
      q: ["Wat is het verschil tussen bewijzen wie je bent en wat je mag?", "What is the difference between proving who you are and what you may do?"],
      opts: [
        ["Eerst bewijs je wie je bent, daarna bepaalt de dienst wat je mag", "First you prove who you are, then the service decides what you may do"],
        ["Het is hetzelfde, alleen met een ander woord gezegd", "It is the same, only said with a different word"],
        ["Wat je mag bepaal je zelf, wie je bent bepaalt de dienst", "You decide what you may do, the service decides who you are"],
        ["Wat je mag hangt af van hoe sterk je wachtwoord is", "What you may do depends on how strong your password is"]
      ],
      a: 0,
      why: ["Authenticatie, daarna autorisatie.", "Authentication, then authorisation."]
    },
    {
      q: ["Waarom zijn twee wachtwoorden geen echte tweede stap?", "Why are two passwords not a real second step?"],
      opts: [
        ["Wie het ene kan stelen, kan vaak ook het andere stelen", "Whoever can steal one can often steal the other too"],
        ["Twee wachtwoorden passen niet in één inlogscherm", "Two passwords do not fit into one login screen"],
        ["Een website onthoudt maar één wachtwoord per persoon", "A website only remembers one password per person"],
        ["Twee wachtwoorden zijn altijd korter dan één goede", "Two passwords are always shorter than one good one"]
      ],
      a: 0,
      why: ["Een tweede stap moet een andere soort bewijs zijn.", "A second step must be a different kind of proof."]
    },
    {
      q: ["Wat krijgt een dienst te zien als je met één inlog voor alles binnenkomt?", "What does a service get to see when you come in with one login for everything?"],
      opts: [
        ["Een getekende verklaring dat jij het bent", "A signed statement that it is you"],
        ["Je wachtwoord, zodat hij het zelf kan nakijken", "Your password, so it can check it itself"],
        ["Een foto van je gezicht van de camera", "A photo of your face from the camera"],
        ["Een lijst van alle andere diensten die je gebruikt", "A list of all other services you use"]
      ],
      a: 0,
      why: ["De identiteitsleverancier kijkt je wachtwoord na, de dienst ziet alleen de verklaring.", "The identity provider checks your password, the service only sees the statement."]
    }
  ],
  kern: [
    ["Op internet ziet niemand je, dus je moet bewijzen dat jij het bent.", "On the internet nobody sees you, so you have to prove it is you."],
    ["Er zijn drie soorten bewijs: iets wat je weet, iets wat je hebt en iets wat je bent.", "There are three kinds of proof: something you know, something you have and something you are."],
    ["Met één keer inloggen voor alles vraagt elk programma aan één centrale plek wie je bent.", "With one login for everything, each program asks one central place who you are."]
  ]
});
