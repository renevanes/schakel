import { les } from '../../les.ts';

export default les({
  slug: "net-een-email-reist",
  titel: ["Een e-mail van verzender tot inbox", "An email from sender to inbox"],
  doel: ["Volg een e-mail van jouw mailprogramma tot de telefoon van de ontvanger, en ontdek hoe servers nepafzenders proberen te herkennen.", "Follow an email from your mail program to the recipient’s phone, and discover how servers try to recognise fake senders."],
  leer: ["Een e-mail gaat niet rechtstreeks naar de ontvanger. Je mailprogramma geeft hem aan de verzendserver van jouw provider. Die zoekt op welke server post krijgt voor het domein achter de @, en geeft hem daar af. Daar wacht hij in een postbus tot de telefoon van de ontvanger hem ophaalt. Onderweg kijkt de ontvangende server of de afzender echt mag sturen namens dat domein, want het afzenderadres zelf is makkelijk na te maken. Servers geven elkaar de mail af met een vaste afspraak: SMTP.", "An email does not go straight to the recipient. Your email program hands it to your provider’s sending server. That server looks up which server receives post for the domain after the @, and delivers it there. There it waits in a mailbox until the recipient’s phone fetches it. On the way, the receiving server checks whether the sender may really send for that domain, because the sender address itself is easy to fake. Servers hand each other the email with a fixed agreement: SMTP."],
  kaarten: [
    {
      kop: ["Post via twee postkantoren", "Post via two post offices"],
      tekst: ["Een e-mail werkt als een brief via twee postkantoren. Jouw provider neemt hem aan, brengt hem naar het postkantoor van de ontvanger, en daar ligt hij in een postbus. De ontvanger haalt hem op wanneer hij wil, ook als jij al lang offline bent. Dat is het verschil met bellen: niemand hoeft tegelijk klaar te zitten. Een mail kan daardoor een seconde onderweg zijn, of een paar uur als een server het druk heeft.", "An email works like a letter via two post offices. Your provider accepts it, takes it to the recipient’s post office, and there it lies in a mailbox. The recipient fetches it whenever they like, even if you have long been offline. That is the difference with phoning: nobody has to be ready at the same time. So an email can take a second, or a few hours when a server is busy."],
      bouwer: ["Versturen tussen servers gaat met SMTP. Ophalen gaat met IMAP, dat alles op de server laat staan, zodat je telefoon en laptop hetzelfde zien. Webmail zoals Gmail doet beide achter de schermen.", "Sending between servers goes with SMTP. Fetching goes with IMAP, which leaves everything on the server, so your phone and laptop see the same. Webmail such as Gmail does both behind the scenes."],
      maker: ["SMTP is uit 1982 en nog steeds gewone tekst met opdrachten als HELO, MAIL FROM, RCPT TO en DATA. Servers spreken met STARTTLS af om versleuteld verder te praten, maar elke server onderweg kan de mail lezen. Alleen versleuteling van begin tot eind (PGP, S/MIME) voorkomt dat.", "SMTP is from 1982 and is still plain text with commands such as HELO, MAIL FROM, RCPT TO and DATA. Servers agree with STARTTLS to continue encrypted, but every server on the way can read the email. Only end-to-end encryption (PGP, S/MIME) prevents that."]
    },
    {
      kop: ["Welke server krijgt de post?", "Which server gets the post?"],
      tekst: ["Stuur je naar noor@voorbeeld.nl, dan moet jouw server weten waar de post van voorbeeld.nl heen moet. Dat zoekt hij op in DNS. Daar staat bij elk domein welke server de mail aanneemt, net zoals bij een website het adres van de webserver. Het stuk vóór het apenstaartje doet er op dat moment nog niet toe. Pas als de mail op de goede server is, kijkt die bij wie van zijn gebruikers hij hoort.", "If you send to noor@example.nl, your server must know where post for example.nl should go. It looks that up in DNS. There it says for every domain which server accepts mail, just as for a website the address of the web server. The part before the at sign does not matter yet at that point. Only when the email is on the right server does that server see which of its users it belongs to."],
      bouwer: ["Die regel heet een MX-record (mail exchanger). Een domein kan meerdere mailservers hebben, met een voorkeursnummer: lukt de eerste niet, dan probeert de verzender de tweede. Een mail blijft dagen in de wachtrij als niemand antwoordt.", "That entry is called an MX record (mail exchanger). A domain can have several mail servers, with a preference number: if the first fails, the sender tries the second. An email stays in the queue for days if nobody answers."],
      maker: ["Lukt het na een paar dagen nog niet, dan krijg je een bericht terug (bounce) met een code. Codes met een 5 zijn blijvend, zoals 550 (deze postbus bestaat niet); met een 4 zijn tijdelijk, en dan probeert de server het later opnieuw.", "If it still fails after a few days, you get a message back (bounce) with a code. Codes with a 5 are permanent, such as 550 (this mailbox does not exist); with a 4 they are temporary, and then the server tries again later."]
    },
    {
      kop: ["Iedereen kan elke afzender typen", "Anyone can type any sender"],
      tekst: ["Het afzenderadres van een mail is gewoon tekst die de verzender zelf invult. Een oplichter kan dus bank@jouwbank.nl als afzender zetten. Daarom kijken ontvangende servers op andere manieren of een mail echt van dat domein komt. Het is als een brief: op de achterkant kun je elke afzender schrijven die je wilt, en de brievenbus slikt hem gewoon. Vertrouw daarom nooit alleen op de naam die bovenaan een mail staat.", "The sender address of an email is just text the sender fills in themselves. So a crook can put bank@yourbank.nl as the sender. That is why receiving servers check in other ways whether an email really comes from that domain. It is like a letter: on the back you can write any sender you like, and the letterbox simply swallows it. So never trust only the name at the top of an email."],
      bouwer: ["Drie controles: SPF (welke servers mogen namens dit domein sturen?), DKIM (een handtekening van het domein in de mail) en DMARC (wat doe je als die controles falen: niets, spam of weigeren?). Alle drie staan in de DNS van het domein.", "Three checks: SPF (which servers may send for this domain?), DKIM (a signature of the domain in the email) and DMARC (what do you do if those checks fail: nothing, spam or refuse?). All three are in the domain’s DNS."],
      maker: ["DKIM tekent de kopregels en de inhoud met een geheime sleutel; de openbare sleutel staat in DNS. DMARC eist dat het zichtbare afzenderdomein klopt met wat SPF of DKIM controleerde. Gmail en Yahoo eisen sinds 2024 alle drie van wie veel mail stuurt.", "DKIM signs the headers and content with a secret key; the public key is in DNS. DMARC requires that the visible sender domain matches what SPF or DKIM checked. Since 2024 Gmail and Yahoo require all three from anyone who sends a lot of mail."]
    },
    {
      kop: ["Spam eruit zeven", "Filtering out spam"],
      tekst: ["Bijna de helft van alle mail is ongewenst. De ontvangende server weegt daarom elke mail: klopt de afzender, staat de verzendserver bekend als spammer, lijkt de tekst op bekende spam? Valt het oordeel slecht uit, dan gaat de mail naar de map Spam. Soms gaat het mis en belandt er een echte mail tussen. Mis je iets waar je op wacht, kijk dan ook daar. En klik in die map nergens op.", "Almost half of all email is unwanted. The receiving server therefore weighs every email: does the sender check out, is the sending server known as a spammer, does the text look like known spam? If the verdict is bad, the email goes to the Spam folder. Sometimes it goes wrong and a real email ends up there. If you are missing something you expected, look there too. And do not click on anything in that folder."],
      bouwer: ["Een spamfilter geeft punten voor kenmerken en telt die op. Lijsten van bekende spamservers (blocklists) helpen veel. Grote mailbedrijven gebruiken ook wat miljoenen gebruikers als spam markeren: een vorm van leren van voorbeelden.", "A spam filter gives points for features and adds them up. Lists of known spam servers (blocklists) help a lot. Big mail companies also use what millions of users mark as spam: a form of learning from examples."],
      maker: ["Rspamd en SpamAssassin zijn bekende open filters. Een bedrijf dat legaal veel mail stuurt, bouwt reputatie op met een vast adres, nette DMARC en een makkelijke uitschrijfknop (de kopregel List-Unsubscribe).", "Rspamd and SpamAssassin are well-known open filters. A company that legally sends a lot of mail builds up reputation with a fixed address, proper DMARC and an easy unsubscribe button (the List-Unsubscribe header)."]
    },
    {
      kop: ["Een voorbeeld: een mail aan je oma", "An example: an email to your grandma"],
      tekst: ["Je stuurt je oma een foto vanaf je telefoon. Je provider geeft de mail af bij de server van haar provider. Die ziet dat de handtekening klopt en legt hem in haar postbus. Zodra haar tablet wifi heeft, haalt hij de mail op en hoort ze een plingetje. Voor haar lijkt het of de foto rechtstreeks van jou kwam, maar hij is dus twee keer onderweg geweest en ergens een tijdje blijven liggen.", "You send your grandma a photo from your phone. Your provider delivers the email to her provider’s server. That server sees that the signature checks out and puts it in her mailbox. As soon as her tablet has wifi, it fetches the email and she hears a ping. To her it seems the photo came straight from you, but it made two trips and lay waiting somewhere for a while."],
      bouwer: ["Staat de foto als bijlage in de mail, dan wordt hij omgezet in gewone tekens (base64) en daardoor een derde groter. Veel servers weigeren mails boven de 25 tot 50 megabyte; grote bestanden gaan daarom beter als link.", "If the photo is an attachment, it is converted into plain characters (base64) and so becomes a third bigger. Many servers refuse emails above 25 to 50 megabytes; large files are therefore better sent as a link."],
      maker: ["In de volledige kopregels van een mail (bij Gmail: Origineel weergeven) zie je elke server onderweg in een Received-regel, met tijd, en de uitslag van SPF, DKIM en DMARC. Zo zoek je uit waar een mail vertraagde of waarom hij in Spam belandde.", "In an email’s full headers (in Gmail: Show original) you see every server on the way in a Received line, with time, and the results of SPF, DKIM and DMARC. That way you find out where an email was delayed or why it ended up in Spam."]
    },
    {
      kop: ["Een handtekening van het domein", "A signature from the domain"],
      tekst: ["De handtekening onder een mail is geen krabbel, maar een lang getal. De verzendserver rekent het uit met de tekst van de mail en een geheime sleutel die alleen hij heeft. In het telefoonboek van het internet staat een tweede sleutel, waarmee iedereen het getal kan nakijken. Het lijkt op een lakzegel op een brief: iedereen kan zien of het heel is, maar alleen de eigenaar kan het maken.", "The signature under an email is not a scribble, but a long number. The sending server works it out with the text of the email and a secret key that only it has. The internet’s phone book holds a second key, with which anyone can check the number. It is like a wax seal on a letter: anyone can see whether it is intact, but only the owner can make it."],
      bouwer: ["Is er onderweg één letter veranderd, dan past de handtekening niet meer bij de tekst. De eigenaar van het domein bepaalt wat er dan gebeurt: niets, apart zetten of weigeren. Banken en overheden kiezen meestal weigeren. Daarom komen valse mails die precies het adres van je bank gebruiken, steeds minder vaak door.", "If even one letter was changed along the way, the signature no longer fits the text. The owner of the domain decides what happens then: nothing, set aside or refuse. Banks and governments usually choose refuse. That is why fake emails that use your bank’s exact address get through less and less often."],
      maker: ["Stuurt iemand een mail door, dan komt hij van een andere server en faalt SPF (Sender Policy Framework). De handtekening van DKIM (DomainKeys Identified Mail) blijft dan wel heel. Daarom is voor DMARC één van de twee genoeg. Het beleid heet none, quarantine of reject, en ontvangers sturen de eigenaar rapporten over wat er misging.", "If someone forwards an email, it comes from a different server and SPF (Sender Policy Framework) fails. The signature of DKIM (DomainKeys Identified Mail) does stay intact. That is why one of the two is enough for DMARC. The policy is called none, quarantine or reject, and receivers send the owner reports about what went wrong."]
    },
    {
      kop: ["Een dichte envelop onderweg?", "A sealed envelope along the way?"],
      tekst: ["Tussen de postkantoren gaat een mail tegenwoordig meestal versleuteld over de lijn. Wie onderweg meekijkt, ziet dan niets. Maar bij elk postkantoor wordt de mail weer opengemaakt en in gewone tekst bewaard. Je provider en die van de ontvanger kunnen hem dus lezen, anders dan bij een chat-app met versleuteling van begin tot eind. Zet dus geen wachtwoord in een mail.", "Between the post offices an email nowadays usually travels encrypted over the line. Anyone watching along the way then sees nothing. But at each post office the email is opened again and stored as ordinary text. So your provider and the receiver’s can read it, unlike a chat app with end-to-end encryption. So never put a password in an email."],
      bouwer: ["Wil je dat alleen de ontvanger hem kan lezen, dan moet je de mail zelf versleutelen voordat hij weggaat. Dat kan, maar dan moeten jij en de ontvanger allebei een sleutelpaar hebben en elkaars openbare sleutel kennen. Dat is lastig, en daarom doet bijna niemand het. Stuur iets geheims daarom liever met een chat-app die van begin tot eind versleutelt.", "If you want only the receiver to be able to read it, you have to encrypt the email itself before it leaves. That is possible, but then you and the receiver both need a key pair and must know each other’s public key. That is awkward, which is why hardly anyone does it. So send something secret with a chat app that encrypts end to end instead."],
      maker: ["Tussen servers gebruikt SMTP (Simple Mail Transfer Protocol) STARTTLS: transportversleuteling per hop, vaak zonder strikte controle van de servernaam. Twee nieuwere afspraken dwingen geldige versleuteling af, via het domein zelf of via ondertekende DNS-gegevens. Inhoudsversleuteling gebeurt met PGP (Pretty Good Privacy) of S/MIME, die beide sleutelbeheer bij de gebruiker leggen.", "Between servers SMTP (Simple Mail Transfer Protocol) uses STARTTLS: transport encryption per hop, often without strict checking of the server name. Two newer standards enforce valid encryption, through the domain itself or through signed DNS data. Content encryption is done with PGP (Pretty Good Privacy) or S/MIME, both of which put key management on the user."]
    }
  ],
  proef: {
    w: "mailweg",
    kop: ["Proefje: de weg van een e-mail", "Try it: the route of an email"],
    tekst: ["Zet de stappen van een e-mail in de goede volgorde.", "Put the steps of an email in the right order."],
    opdracht: ["Zet de stappen in de goede volgorde.", "Put the steps in the right order."]
  },
  vragen: [
    {
      q: ["Waar wacht een e-mail als de ontvanger offline is?", "Where does an email wait if the recipient is offline?"],
      opts: [
        ["In een postbus op de server van de ontvanger", "In a mailbox on the recipient’s server"],
        ["Op de telefoon van de verzender", "On the sender’s phone"],
        ["In een zeekabel onderweg", "In a sea cable on the way"],
        ["Nergens: de mail gaat dan verloren", "Nowhere: the email is then lost"]
      ],
      a: 0,
      why: ["De ontvanger haalt hem op wanneer hij wil.", "The recipient fetches it whenever they like."]
    },
    {
      q: ["Waarom kijkt een ontvangende server of de afzender echt mag sturen?", "Why does a receiving server check whether the sender may really send?"],
      opts: [
        ["Het afzenderadres kan iedereen zelf invullen", "Anyone can fill in the sender address themselves"],
        ["Anders komt dezelfde e-mail twee keer in de postbus aan", "Otherwise the same email lands in the mailbox twice"],
        ["E-mails zonder controle worden te groot om te bezorgen", "Emails without a check become too big to deliver"],
        ["De verzender betaalt per controle", "The sender pays per check"]
      ],
      a: 0,
      why: ["Zonder controle kan een oplichter elke afzender gebruiken.", "Without a check a crook can use any sender."]
    },
    {
      q: ["Zet de weg van een e-mail in de goede volgorde.", "Put the route of an email in the right order."],
      opts: [
        ["Verzendserver van jouw provider", "Your provider’s sending server"],
        ["Server van de ontvanger", "The recipient’s server"],
        ["Postbus van de ontvanger", "The recipient’s mailbox"],
        ["Telefoon van de ontvanger", "The recipient’s phone"]
      ],
      why: ["Eerst jouw postkantoor, dan dat van de ontvanger, dan ophalen.", "First your post office, then the recipient’s, then fetching."],
      kind: "order"
    }
  ],
  kern: [
    ["Een e-mail gaat van de verzendserver van je provider naar de server die post krijgt voor het domein achter de @.", "An email goes from your provider’s sending server to the server that receives mail for the domain after the @."],
    ["Daar wacht hij in een postbus tot de ontvanger hem ophaalt.", "There it waits in a mailbox until the recipient fetches it."],
    ["Het afzenderadres is makkelijk na te maken; de ontvangende server kijkt of de afzender echt mag sturen.", "The sender address is easy to fake; the receiving server checks whether the sender may really send."]
  ]
});
