import { les } from '../../les';

export default les({
  slug: "ai-een-nepstem-bij-fraude",
  titel: ["Een nepstem of nepbeeld bij fraude", "A fake voice or video in fraud"],
  doel: ["Ontdek hoe oplichters met AI een stem of gezicht nadoen, en hoe je nagaat of iemand echt is wie hij zegt.", "Discover how fraudsters use AI to copy a voice or a face, and how you check whether someone really is who they say."],
  leer: ["Een stem, een gezicht en een nummer kun je met AI nadoen; herken fraude aan het verzoek, en ga het na via een weg die je zelf kiest.", "A voice, a face and a number can be copied with AI; recognise fraud by the request, and check it along a way you choose yourself."],
  kaarten: [
    {
      kop: ["Een bekende stem die geld vraagt", "A familiar voice asking for money"],
      tekst: ["Je telefoon gaat. Het is je baas, je hoort het meteen aan de stem. Hij zit in een vergadering en heeft haast: maak vandaag nog 9.800 euro over naar een nieuwe leverancier, en zeg er nog niets over. Thuis gaat het net zo: een spraakbericht van je moeder die haar telefoon kwijt is en snel geld nodig heeft. Maar de stem is nagemaakt door een AI, en het geld gaat naar een oplichter. Doet iemand zich zo voor als de baas, dan heet dat CEO-fraude.", "Your phone rings. It is your boss, you can tell straight away from the voice. He is in a meeting and in a hurry: transfer 9,800 euros to a new supplier today, and do not mention it to anyone yet. At home it goes the same way: a voice message from your mother who lost her phone and needs money quickly. But the voice was copied by an AI, and the money goes to a fraudster. When someone pretends to be the boss like this, it is called CEO fraud."],
      bouwer: ["Oplichting waarbij iemand zich voordoet als de baas en om een betaling vraagt, heet CEO-fraude. Vroeger ging dat per mail; nu kan het ook met een nagemaakte stem aan de telefoon. Bij familie heet het vaak vriend-in-noodfraude. Het is een vorm van social engineering: de oplichter laat jou zelf het geld overmaken.", "Fraud in which someone pretends to be the boss and asks for a payment is called CEO fraud. It used to go by email; now it can also come with a copied voice on the phone. With family it is often called friend-in-need fraud. It is a form of social engineering: the fraudster gets you to transfer the money yourself."],
      maker: ["Bij CEO-fraude zoekt de oplichter eerst uit wie er betalingen doet, wie de baas is en wanneer die weg is, vaak uit openbare profielen en de website van het bedrijf. Het verzoek komt op een moment dat nagaan lastig lijkt: vlak voor het weekend, of als de baas op reis is. In 2024 maakte een medewerker in Hongkong zo zo’n 25 miljoen dollar over na een videogesprek waarin alle collega’s nagemaakt waren.", "In CEO fraud the fraudster first finds out who makes payments, who the boss is and when they are away, often from public profiles and the company website. The request comes at a moment when checking seems hard: just before the weekend, or when the boss is travelling. In 2024 an employee in Hong Kong transferred about 25 million dollars this way after a video call in which all the colleagues were fakes."]
    },
    {
      kop: ["Hoe een stem wordt nagemaakt", "How a voice is copied"],
      tekst: ["Een AI hoeft een stem maar kort te horen: een filmpje op internet, een praatje op een bijeenkomst of de groet van je voicemail. Hij leert daaruit hoe die stem klinkt: hoe hoog, hoe snel en met welke klank. Daarna zegt hij elke zin die de oplichter typt, met die stem. Een nagemaakte stem heet een stemkloon. Ook een gezicht in een videogesprek kan nep zijn: een nepbeeld van AI, een deepfake.", "An AI only needs to hear a voice briefly: a video on the internet, a talk at a meeting or the greeting on your voicemail. From that it learns how the voice sounds: how high, how fast and with what tone. After that it says any sentence the fraudster types, in that voice. A copied voice is called a voice clone. A face in a video call can be fake too: a fake image made by AI, a deepfake."],
      bouwer: ["Voor een stemkloon zet een AI-model een opname om in getallen die de klankkleur, de toonhoogte en het tempo van iemand beschrijven. Een tweede model maakt van getypte tekst geluid met die getallen. Met een paar seconden opname klinkt het al bijna echt; met een paar minuten bijna niet te onderscheiden. Een deepfake-video doet hetzelfde met een gezicht, beeldje voor beeldje.", "For a voice clone an AI model turns a recording into numbers that describe someone’s tone, pitch and pace. A second model turns typed text into sound using those numbers. With a few seconds of recording it already sounds almost real; with a few minutes almost impossible to tell apart. A deepfake video does the same with a face, frame by frame."],
      maker: ["Een stemkloon is een tekst-naar-spraakmodel dat een stem-embedding meekrijgt: een rij getallen die de spreker beschrijft, uitgerekend uit een korte opname. Het model is vooraf getraind op duizenden uren van veel sprekers, dus het hoeft de nieuwe stem niet opnieuw te leren. Zulke modellen draaien snel genoeg om live te praten, ook in een gesprek dat heen en weer gaat.", "A voice clone is a text-to-speech model that is given a voice embedding: a row of numbers describing the speaker, worked out from a short recording. The model was trained beforehand on thousands of hours of many speakers, so it does not need to learn the new voice from scratch. Such models run fast enough to talk live, even in a conversation that goes back and forth."]
    },
    {
      kop: ["Ook het nummer kan nep zijn", "The number can be fake too"],
      tekst: ["Op je scherm staat het nummer van je baas, of het bericht komt met zijn foto erbij. Toch zegt dat niets. Een oplichter kan het nummer dat jij ziet zelf kiezen; dat heet nummervervalsing (spoofing). Een chatbericht kan van een nieuw nummer komen met een gestolen profielfoto, en een mail van een adres dat net één letter anders is. Wat je ziet en hoort, bewijst dus niet wie het is.", "Your boss’s number is on your screen, or the message comes with his photo. Still, that says nothing. A fraudster can choose the number you see; that is called number spoofing. A chat message can come from a new number with a stolen profile photo, and an email from an address that differs by just one letter. So what you see and hear does not prove who it is."],
      bouwer: ["Bij spoofing stuurt de beller een ander nummer mee dan het nummer waarvan hij echt belt. Het telefoonnet controleert dat niet overal. Banken en providers houden steeds meer vervalste nummers tegen, maar niet allemaal. Een bekende naam of foto in een chatapp zet de afzender er zelf bij.", "With spoofing the caller sends a different number from the one he is really calling from. The phone network does not check that everywhere. Banks and providers block more and more spoofed numbers, but not all of them. A familiar name or photo in a chat app is added by the sender themselves."],
      maker: ["Het nummer van de beller is een veld dat de beller zelf invult. Bij bellen via internet is dat makkelijk te veranderen, en het oude telefoonnet kan het niet nakijken. Sommige landen laten providers inmiddels met een digitale handtekening bevestigen dat een nummer echt is. Toch blijft de regel: nummer, naam, foto, stem en gezicht zijn allemaal na te maken.", "The caller’s number is a field the caller fills in themselves. With calls over the internet it is easy to change, and the old phone network cannot check it. Some countries now let providers confirm with a digital signature that a number is real. Still the rule stands: number, name, photo, voice and face can all be faked."]
    },
    {
      kop: ["Herken het aan het verzoek", "Recognise it by the request"],
      tekst: ["Je hoeft een nepstem niet te herkennen. Let op wat er gevraagd wordt. Oplichters maken haast, vragen om geheimhouding, gebruiken gezag (de baas) of liefde (een familielid), en vragen iets ongewoons: geld naar een nieuw rekeningnummer, cadeaukaarten, een inlogcode. Hoort het verzoek niet bij hoe het normaal gaat, dan ga je het na, hoe echt de stem ook klinkt.", "You do not need to recognise a fake voice. Pay attention to what is being asked. Fraudsters rush you, ask for secrecy, use authority (the boss) or love (a family member), and ask for something unusual: money to a new account number, gift cards, a login code. If the request does not fit how things normally go, you check it, however real the voice sounds."],
      bouwer: ["De vaste tekenen zijn haast, geheimhouding, gezag of emotie, en een betaalweg die anders is dan anders. Een echte baas begrijpt dat je een betaling nagaat. Een oplichter wordt juist boos of dringender als je vraagt om even te wachten.", "The usual signs are hurry, secrecy, authority or emotion, and a way of paying that differs from usual. A real boss understands that you check a payment. A fraudster gets angry or pushier when you ask to wait a moment."],
      maker: ["Mensen zijn slecht in het herkennen van nagemaakte stemmen: in proeven hoorden luisteraars een stemkloon vaak niet. Programma’s die nep herkennen, lopen steeds achter op nieuwe modellen. Daarom bouw je de controle in het verzoek en niet in de stem: een betaling of een nieuw rekeningnummer gaat altijd langs een vaste tweede weg.", "People are bad at recognising copied voices: in experiments listeners often did not notice a voice clone. Programs that detect fakes keep falling behind new models. That is why you build the check into the request and not into the voice: a payment or a new account number always goes through a fixed second route."]
    },
    {
      kop: ["Wat echt helpt", "What really helps"],
      tekst: ["Hang op en bel zelf terug, op het nummer dat je al had, niet op het nummer dat belde. Spreek met je familie een codewoord af dat niet online staat. Op het werk geldt een vaste regel: een betaling of een nieuw rekeningnummer kijkt altijd een tweede persoon na, via de gewone weg. Ben je toch ingetrapt, bel dan meteen je bank en meld het bij de politie. Hoe sneller, hoe meer kans dat het geld terugkomt.", "Hang up and call back yourself, on the number you already had, not the number that called. Agree a code word with your family that is not online. At work there is a fixed rule: a payment or a new account number is always checked by a second person, the usual way. If you did fall for it, call your bank straight away and report it to the police. The faster, the better the chance the money comes back."],
      bouwer: ["Zelf terugbellen op een bekend nummer heet verifiëren via een tweede kanaal: de oplichter beheert dat kanaal niet. Het vier-ogenprincipe betekent dat twee mensen een betaling goedkeuren. Een codewoord is een geheim dat een stemkloon niet kan weten, omdat het nergens is opgenomen.", "Calling back yourself on a known number is called verifying through a second channel: the fraudster does not control that channel. The four-eyes principle means two people approve a payment. A code word is a secret a voice clone cannot know, because it was never recorded anywhere."],
      maker: ["Organisaties leggen dit vast in een betaalprocedure: wijzigingen van rekeningnummers alleen na terugbellen naar een nummer uit het eigen systeem, grote betalingen met twee handtekeningen, en geen uitzonderingen op verzoek van wie dan ook. Een medewerker die zo’n verzoek weigert of meldt, krijgt gelijk, ook als het de echte baas bleek. Zo beschermt de regel de mens, en hoeft niemand een nepstem te herkennen.", "Organisations put this in a payment procedure: account number changes only after calling back a number from their own system, large payments with two signatures, and no exceptions at anyone’s request. An employee who refuses or reports such a request is in the right, even if it turned out to be the real boss. That way the rule protects the person, and nobody needs to recognise a fake voice."]
    },
    {
      kop: ["Een echt geval", "A real case"],
      tekst: ["Begin 2024 kreeg een medewerker van een groot bedrijf in Hongkong een uitnodiging voor een videogesprek. In beeld waren de financieel directeur en een paar collega’s, met hun eigen stemmen. Ze vroegen om geld over te maken. Er volgden 15 betalingen, samen zo’n 25 miljoen dollar. Iedereen in het gesprek was nep, gemaakt met AI van filmpjes die online stonden.", "In early 2024 an employee of a large company in Hong Kong got an invitation to a video call. On screen were the finance director and a few colleagues, with their own voices. They asked for money to be transferred. 15 payments followed, about 25 million dollars in total. Everyone in the call was fake, made with AI from videos that were online."],
      bouwer: ["Het bedrijf was het ingenieursbureau Arup. De oplichters gebruikten openbare filmpjes van echte medewerkers om nepbeelden en nepstemmen te maken. Er zat geen tweede controle via een andere weg tussen, en daar ging het mis.", "The company was the engineering firm Arup. The fraudsters used public videos of real employees to make fake images and fake voices. There was no second check through another route in between, and that is where it went wrong."],
      maker: ["Bij de Arup-zaak ging het om 200 miljoen Hongkongse dollar in 15 transacties. Het was een vorm van CEO-fraude (business email compromise) met deepfakes in plaats van alleen een mail. Out-of-band verificatie en een vierogenprincipe voor betalingen hadden het tegengehouden.", "The Arup case involved 200 million Hong Kong dollars in 15 transactions. It was a form of CEO fraud (business email compromise) with deepfakes instead of only an email. Out-of-band verification and a four-eyes principle for payments would have stopped it."]
    },
    {
      kop: ["Hoe weinig stem genoeg is", "How little voice is enough"],
      tekst: ["Vroeger had een computer uren opnames nodig om een stem na te doen. Nu kan het met een paar seconden tot een minuut, bijvoorbeeld uit een filmpje op sociale media. De nagemaakte stem klinkt niet altijd perfect, maar over de telefoon, met wat ruis en haast, valt dat nauwelijks op. Daarom is herkennen aan de stem geen goede bescherming meer.", "In the past a computer needed hours of recordings to imitate a voice. Now it can be done with a few seconds to a minute, for example from a video on social media. The cloned voice does not always sound perfect, but over the phone, with some noise and hurry, that hardly shows. That is why recognising someone by their voice is no longer good protection."],
      bouwer: ["Een stemmodel heeft al heel veel stemmen gehoord en weet hoe spraak werkt. Van de nieuwe stem hoeft het alleen de eigen klank te leren. Daardoor is een kort fragment genoeg, en is elke opname online bruikbaar voor oplichters.", "A voice model has already heard a great many voices and knows how speech works. From the new voice it only needs to learn its own sound. That is why a short fragment is enough, and every recording online can be used by fraudsters."],
      maker: ["Moderne tekst-naar-spraakmodellen doen zero-shot stemklonen: een spreker-embedding uit enkele seconden audio stuurt een model dat op tienduizenden uren spraak is voorgetraind. Detectie van synthetische spraak loopt achter, dus verificatie moet via een ander kanaal.", "Modern text-to-speech models do zero-shot voice cloning: a speaker embedding from a few seconds of audio steers a model pretrained on tens of thousands of hours of speech. Detection of synthetic speech lags behind, so verification has to go through another channel."]
    }
  ],
  proef: {
    w: "nepstem",
    kop: ["Proefje: helpt dit nagaan?", "Try it: does this help you check?"],
    tekst: ["Je baas belt en vraagt je snel geld over te maken. Kies bij elk punt of het helpt om na te gaan of hij het echt is, of niets bewijst.", "Your boss calls and asks you to transfer money quickly. For each point, choose whether it helps you check that it really is him, or proves nothing."],
    opdracht: ["Beoordeel alle zes de punten goed.", "Judge all six points correctly."]
  },
  vragen: [
    {
      q: ["Hoe kan een oplichter de stem van je baas laten praten?", "How can a fraudster make your boss’s voice speak?"],
      opts: [
        ["Een AI leert de stem uit een korte opname", "An AI learns the voice from a short recording"],
        ["Hij moet je baas eerst lang laten oefenen", "He first has to make your boss practise for a long time"],
        ["Dat kan alleen met de telefoon van je baas", "That only works with your boss’s own phone"],
        ["Hij huurt iemand in die hetzelfde klinkt", "He hires someone who sounds the same"]
      ],
      a: 0,
      why: ["Een paar seconden of minuten uit een filmpje of voicemail zijn al genoeg voor een stemkloon.", "A few seconds or minutes from a video or voicemail are already enough for a voice clone."]
    },
    {
      q: ["Op je scherm staat het nummer van je moeder. Wat weet je dan?", "Your mother’s number is on your screen. What do you know then?"],
      opts: [
        ["Nog niets: een nummer is na te maken", "Nothing yet: a number can be faked"],
        ["Dat zij het zeker zelf is die belt", "That it is certainly her calling"],
        ["Dat haar telefoon gestolen is", "That her phone has been stolen"],
        ["Dat het gesprek versleuteld is", "That the call is encrypted"]
      ],
      a: 0,
      why: ["Met spoofing kiest de beller zelf welk nummer jij ziet.", "With spoofing the caller chooses which number you see."]
    },
    {
      q: ["Je twijfelt of het echt je baas is. Wat doe je?", "You doubt whether it really is your boss. What do you do?"],
      opts: [
        ["Ophangen en zelf bellen op zijn bekende nummer", "Hang up and call his known number yourself"],
        ["Terugbellen op het nummer dat net belde", "Call back the number that just called"],
        ["Goed luisteren of de stem echt klinkt", "Listen carefully whether the voice sounds real"],
        ["Vragen of hij het nog een keer wil zeggen", "Ask him to say it once more"]
      ],
      a: 0,
      why: ["Via een weg die jij zelf kiest, kan de oplichter niet meepraten.", "Along a route you choose yourself, the fraudster cannot join in."]
    },
    {
      q: ["Aan welke tekenen herken je een fraudeverzoek?", "Which signs tell you a request is fraud?"],
      opts: [
        ["Er is veel haast bij", "There is a lot of hurry"],
        ["Je mag het aan niemand vertellen", "You may not tell anyone"],
        ["Het geld moet naar een nieuw rekeningnummer", "The money must go to a new account number"],
        ["De stem klinkt een beetje hees", "The voice sounds a bit hoarse"],
        ["Het verzoek komt op een maandag", "The request comes on a Monday"]
      ],
      a: [0, 1, 2],
      why: ["Haast, geheimhouding en een andere betaalweg dan anders zijn de vaste trucs. Aan de stem of de dag herken je het niet: een stemkloon klinkt gewoon echt.", "Hurry, secrecy and a different way of paying than usual are the usual tricks. You cannot tell from the voice or the day: a voice clone simply sounds real."],
      kind: "multiple"
    }
  ],
  kern: [
    ["Een AI kan een stem of gezicht nadoen uit een korte opname, en het nummer op je scherm is ook na te maken.", "An AI can copy a voice or a face from a short recording, and the number on your screen can be faked too."],
    ["Herken fraude aan het verzoek: haast, geheimhouding en geld naar een nieuw rekeningnummer.", "Recognise fraud by the request: hurry, secrecy and money to a new account number."],
    ["Ga het na via een weg die jij kiest: zelf terugbellen, een codewoord of een tweede persoon.", "Check it along a route you choose: call back yourself, a code word or a second person."]
  ]
});
