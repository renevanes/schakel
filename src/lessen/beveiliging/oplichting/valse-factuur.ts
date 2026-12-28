import { les } from '../../les.ts';

export default les({
  slug: "net-valse-factuur",
  titel: ["De valse factuur op het werk", "The fake invoice at work"],
  doel: ["Ontdek hoe criminelen een rekeningnummer verwisselen, en hoe een telefoontje van een minuut dat stopt.", "Discover how criminals swap an account number, and how a one-minute phone call stops it."],
  leer: ["Een rekening lijkt van een bekende leverancier te komen, maar het rekeningnummer is veranderd. Of de baas mailt dat er snel betaald moet worden. Bel bij elke wijziging een nummer dat je al had, en laat grote betalingen door twee mensen goedkeuren.", "An invoice seems to come from a known supplier, but the account number has been changed. Or the boss emails that something must be paid quickly. For every change, call a number you already had, and let two people approve large payments."],
  kaarten: [
    {
      kop: ["Een rekening die bijna klopt", "An invoice that is almost right"],
      tekst: ["Een bedrijf krijgt elke maand een rekening van dezelfde schilder. Deze maand ziet hij er weer net zo uit, met hetzelfde plaatje en hetzelfde bedrag. Maar het rekeningnummer is nieuw. Wie niet oplet, betaalt een crimineel. Dat heet factuurfraude. Vaak heeft de crimineel eerst weken meegelezen in de mail van de schilder, en daarom klopt de rest zo goed.", "A company gets an invoice from the same painter every month. This month it looks just the same again, with the same picture and the same amount. But the account number is new. If you are not careful, you pay a criminal. That is called invoice fraud. Often the criminal has first read along in the painter’s email for weeks, and that is why the rest is so right."],
      bouwer: ["Soms is de hele rekening verzonnen, en soms is een echte rekening onderweg aangepast. Die tweede soort is gemeen, want je verwachtte de rekening en het bedrag klopt precies. Alleen het geld gaat ergens anders heen.", "Sometimes the whole invoice is made up, and sometimes a real invoice was changed on the way. The second kind is nasty, because you expected the invoice and the amount is exactly right. Only the money goes somewhere else."],
      maker: ["Vaak zit de aanvaller al weken in een mailbox mee te lezen, met een gestolen wachtwoord. Hij ziet wie wat levert en wanneer er betaald wordt, en stuurt op het goede moment een aangepaste pdf. Een stille doorstuurregel in de mailbox houdt hem op de hoogte.", "Often the attacker has been reading along in a mailbox for weeks, with a stolen password. They see who supplies what and when payments are made, and send an altered PDF at the right moment. A silent forwarding rule in the mailbox keeps them informed."]
    },
    {
      kop: ["De baas die haast heeft", "The boss in a hurry"],
      tekst: ["Een mailtje van de directeur: er moet vandaag nog 40.000 euro weg, het is geheim, en hij zit in een vergadering. Zo’n mail is bijna altijd nep. Weer zie je dezelfde trucs: iemand met gezag, haast, en vertel het aan niemand. Tegenwoordig komt er soms zelfs een belletje achteraan met een nagemaakte stem. Een goede baas zegt dus vooraf: je mag mij altijd terugbellen, ook als ik haast heb.", "An email from the director: 40,000 euros must go out today, it is secret, and he is in a meeting. An email like that is almost always fake. You see the same tricks again: someone with authority, haste, and tell nobody. These days there is sometimes even a call afterwards with a faked voice. So a good boss says beforehand: you may always call me back, even when I am in a hurry."],
      bouwer: ["Dit heet CEO-fraude, naar het Engelse woord voor de hoogste baas. Bioscoopbedrijf Pathé raakte er in 2018 ruim 19 miljoen euro mee kwijt. Oplichters kiezen graag een vakantieweek of vrijdagmiddag, want dan is er niemand om het aan te vragen.", "This is called CEO fraud. Cinema company Pathé lost over 19 million euros to it in 2018. Scammers like to choose a holiday week or a Friday afternoon, because then there is nobody around to ask."],
      maker: ["Beide vormen vallen onder business email compromise (BEC). Het is gericht werk: namen, functies en reisplannen haalt de aanvaller van de website en van sociale media. Een overtuigende stem of een videogesprek kan tegenwoordig nagemaakt zijn, dus ook dat is geen bewijs.", "Both forms fall under business email compromise (BEC). It is targeted work: the attacker gets names, roles and travel plans from the website and from social media. A convincing voice or a video call can be faked nowadays, so that is no proof either."]
    },
    {
      kop: ["Eén letter verschil", "One letter different"],
      tekst: ["Kijk goed naar het mailadres. Tussen een echte en een valse zit soms maar één letter. Een m lijkt op een r en een n naast elkaar. Een l lijkt op een 1. Zeker op een klein telefoonscherm zie je dat bijna niet. Kijk daarom ook niet alleen naar de naam die erboven staat, want die mag de afzender zelf invullen. Tik erop, dan zie je het echte adres. En soms klopt zelfs dat, als er iemand in de mailbox zit.", "Look closely at the email address. Between a real one and a fake one there is sometimes only one letter. An m looks like an r and an n side by side. An l looks like a 1. Especially on a small phone screen you hardly see it. So do not just look at the name above it, because senders can fill that in themselves. Tap on it, and you see the real address. And sometimes even that is right, if someone is inside the mailbox."],
      bouwer: ["De oplichter koopt een adres dat er bijna hetzelfde uitziet, bijvoorbeeld met een streepje extra. Vaak toont je mailprogramma alleen de naam. Tik op die naam om het echte adres te zien. Klopt het adres wel, dan kan de mailbox zelf gestolen zijn.", "The scammer buys an address that looks almost the same, for example with an extra hyphen. Your mail program often shows only the name. Tap that name to see the real address. If the address is right, the mailbox itself may have been stolen."],
      maker: ["Zo’n domein heet een lookalike. Tegen het vervalsen van je eigen adres helpen SPF, DKIM en DMARC: daarmee controleert de ontvanger of een mail echt van dat domein komt. Tegen een lookalike of een gestolen mailbox helpen ze niet, want die mail is technisch gewoon geldig.", "A domain like that is called a lookalike. SPF, DKIM and DMARC help against forging your own address: with them the receiver checks whether an email really comes from that domain. They do not help against a lookalike or a stolen mailbox, because technically that email is simply valid."]
    },
    {
      kop: ["Bel een nummer dat je al had", "Call a number you already had"],
      tekst: ["Verandert een rekeningnummer, dan bel je de leverancier. Niet met het nummer uit de mail, maar met een nummer dat je al langer hebt. Dat kost één minuut. Het is de allerbeste bescherming, en je hebt er geen speciaal programma voor nodig. Spreek af dat niemand daar ooit om hoeft te lachen of zich voor hoeft te schamen. De meeste leveranciers vinden het juist prettig.", "If an account number changes, you call the supplier. Not with the number in the email, but with a number you have had for longer. It takes one minute. It is the very best protection, and you need no special program for it. Agree that nobody should ever laugh about it or feel embarrassed. Most suppliers actually appreciate it."],
      bouwer: ["Je bank helpt mee: bij een overboeking zie je of de naam bij het rekeningnummer hoort. Neem een waarschuwing daarbij serieus. Mailen om te controleren heeft geen zin, want als de mailbox gestolen is, antwoordt de oplichter zelf dat alles klopt.", "Your bank helps too: with a transfer you see whether the name matches the account number. Take a warning there seriously. Checking by email makes no sense, because if the mailbox has been stolen, the scammer replies that everything is fine."],
      maker: ["De naamcontrole heet in Nederland de IBAN-Naam Check en is sinds oktober 2025 in het hele eurogebied verplicht. Ze vergelijkt naam en rekening, maar kent de afspraak niet: een oplichter met een bedrijfsnaam die erop lijkt, kan een groen vinkje krijgen.", "In the Netherlands the name check is called the IBAN Name Check, and since October 2025 it has been mandatory throughout the euro area. It compares name and account, but does not know the agreement: a scammer with a similar company name may get a green tick."]
    },
    {
      kop: ["Twee mensen zien meer dan één", "Two people see more than one"],
      tekst: ["Bij grote bedragen helpt een simpele afspraak: twee mensen moeten de betaling goedkeuren. De één voert hem in, de ander kijkt ernaar. Dat heet het vier-ogenprincipe. De oplichter moet dan twee mensen tegelijk bang maken, en dat lukt bijna nooit. Het werkt alleen als de tweede ook echt kijkt. Wie elke dag vijftig keer blind op akkoord drukt, voegt niets toe.", "For large amounts a simple agreement helps: two people must approve the payment. One enters it, the other looks at it. That is called the four-eyes principle. The scammer then has to scare two people at the same time, and that almost never works. It only works if the second person really looks. Someone who blindly presses approve fifty times a day adds nothing."],
      bouwer: ["De afspraak werkt alleen als de tweede echt kijkt en ook nee mag zeggen tegen de baas. Spreek dat hardop af. Een collega die een dag te laat betaalt, kost minder dan één die uit angst te snel betaalt.", "The agreement only works if the second person really looks and may also say no to the boss. Agree on that out loud. A colleague who pays a day late costs less than one who pays too fast out of fear."],
      maker: ["Je kunt het in de software afdwingen: invoeren en vrijgeven zijn dan twee verschillende rechten, en niemand heeft ze allebei. Dat heet functiescheiding. Leg ook vast dat een nieuw rekeningnummer pas geldt na een telefoontje, met de naam en de tijd van wie er belde.", "You can enforce it in the software: entering and releasing are then two different permissions, and nobody has both. That is called separation of duties. Also record that a new account number only counts after a phone call, with the name and time of who called."]
    }
  ],
  proef: {
    w: "net-valse-factuur-p",
    kop: ["Proefje: het nummer is veranderd", "Try it: the number has changed"],
    tekst: ["Je krijgt een rekening van een bekende leverancier met een nieuw rekeningnummer. Wat doe je, en in welke volgorde?", "You get an invoice from a known supplier with a new account number. What do you do, and in which order?"],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Een leverancier mailt een nieuw rekeningnummer. Hoe controleer je dat het best?", "A supplier emails a new account number. How do you check that best?"],
      opts: [
        ["Bellen met een nummer dat je al had", "Call a number you already had"],
        ["Terugmailen en om bevestiging vragen", "Email back and ask for confirmation"],
        ["Bellen met het nummer onder aan de mail", "Call the number at the bottom of the email"],
        ["Eerst een klein bedrag overmaken en dan afwachten", "Transfer a small amount first and then wait"]
      ],
      a: 0,
      why: ["Als de mailbox gestolen is, leest de oplichter mee en antwoordt hij zelf. Alleen een nummer van eerder is te vertrouwen.", "If the mailbox has been stolen, the scammer reads along and replies himself. Only a number from earlier can be trusted."]
    },
    {
      q: ["Welke twee dingen maken een mail van de baas verdacht?", "Which two things make an email from the boss suspicious?"],
      opts: [
        ["Er is haast en het is geheim", "It is urgent and secret"],
        ["Je mag niet bellen", "You may not call"],
        ["Er staat een groet en een naam onder", "There is a greeting and a name at the bottom"],
        ["Hij is op dinsdagochtend verstuurd", "It was sent on a Tuesday morning"]
      ],
      a: [0, 1],
      why: ["Haast, geheimhouding en niet mogen bellen houden je weg van iemand die het nep zou vinden.", "Haste, secrecy and not being allowed to call keep you away from someone who would see it is fake."],
      kind: "multiple"
    },
    {
      q: ["Waarom werkt het als twee mensen een betaling moeten goedkeuren?", "Why does it work when two people must approve a payment?"],
      opts: [
        ["De oplichter moet er dan twee tegelijk misleiden", "The scammer then has to mislead two at once"],
        ["De betaling gaat dan een stuk sneller", "The payment then goes a lot faster"],
        ["De bank betaalt dan altijd de schade", "The bank then always pays the damage"],
        ["Het rekeningnummer wordt dan geheim", "The account number then becomes secret"]
      ],
      a: 0,
      why: ["De tweede is niet opgejaagd en kijkt met een rustige blik. Die ziet vaak wat de eerste miste.", "The second person has not been rushed and looks calmly. They often see what the first one missed."]
    }
  ],
  kern: [
    ["Een valse factuur ziet er vaak precies goed uit, behalve het rekeningnummer.", "A fake invoice often looks exactly right, except for the account number."],
    ["Bel bij elke wijziging een nummer dat je al had.", "For every change, call a number you already had."],
    ["Laat grote betalingen door twee mensen goedkeuren.", "Have large payments approved by two people."]
  ]
});
