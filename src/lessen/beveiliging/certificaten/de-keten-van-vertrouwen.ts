import { les } from '../../les';

export default les({
  slug: "bev-de-keten-van-vertrouwen",
  titel: ["De keten van vertrouwen", "The chain of trust"],
  doel: ["Volg een keten van certificaten van een website tot de wortel die je browser vertrouwt.", "Follow a chain of certificates from a website to the root your browser trusts."],
  leer: ["Je browser kent een paar honderd wortelcertificaten van uitgevers (CA’s). Die ondertekenen bijna nooit zelf een website, maar een tussencertificaat, en dat ondertekent de website. Je browser volgt de keten van handtekeningen omhoog tot een wortel die hij kent. Klopt één schakel niet, dan vertrouwt hij de hele keten niet.", "Your browser knows a few hundred root certificates from issuers (CAs). They almost never sign a website themselves, but an intermediate certificate, and that signs the website. Your browser follows the chain of signatures upwards to a root it knows. If one link is wrong, it does not trust the whole chain."],
  kaarten: [
    {
      kop: ["Wie vertrouw je?", "Whom do you trust?"],
      tekst: ["Je kent niet elke website, maar je browser kent wel een korte lijst met uitgevers die hij vertrouwt. Die uitgevers controleren websites, en hun handtekening is genoeg. Zoals je een paspoort vertrouwt omdat je de overheid vertrouwt die het uitgaf. Zonder zo’n lijst zou je bij elke webwinkel zelf moeten bellen of het adres wel klopt. Een paar honderd namen zijn genoeg voor het hele internet.", "You do not know every website, but your browser knows a short list of issuers it trusts. Those issuers check websites, and their signature is enough. Just as you trust a passport because you trust the government that issued it. Without such a list you would have to call every web shop yourself to ask whether the address is right. A few hundred names are enough for the whole internet."],
      bouwer: ["Zo’n uitgever heet een certificaatautoriteit (CA). De lijst met vertrouwde wortelcertificaten (root store) wordt bijgehouden door Apple, Google, Microsoft en Mozilla. Elke CA moet voldoen aan de regels van het CA/Browser Forum en laat zich elk jaar controleren.", "Such an issuer is called a certificate authority (CA). The list of trusted root certificates (root store) is kept by Apple, Google, Microsoft and Mozilla. Every CA must follow the rules of the CA/Browser Forum and is audited every year."],
      maker: ["Een wortelcertificaat is door zichzelf ondertekend: zijn uitgever is hijzelf. Die handtekening bewijst niets; het vertrouwen komt alleen uit het feit dat hij in de lijst staat. Wie een wortel in jouw lijst krijgt, kan voor elke naam een certificaat maken dat je browser accepteert.", "A root certificate is signed by itself: its issuer is itself. That signature proves nothing; the trust comes only from being on the list. Whoever gets a root into your list can make a certificate for any name that your browser accepts."]
    },
    {
      kop: ["Wortel, tussenschakel, website", "Root, intermediate, website"],
      tekst: ["De wortel is zo belangrijk dat zijn geheime sleutel in een kluis blijft en bijna nooit gebruikt wordt. Hij ondertekent een paar tussenschakels, en die ondertekenen elke dag duizenden websites. Gaat er iets mis bij een tussenschakel, dan vervang je alleen die, en blijft de wortel heel. Zou de wortel zelf uitlekken, dan moest elke telefoon en computer ter wereld worden bijgewerkt. Vandaar die kluis.", "The root is so important that its secret key stays in a vault and is hardly ever used. It signs a few intermediates, and those sign thousands of websites every day. If something goes wrong at an intermediate, you only replace that one, and the root stays intact. If the root itself leaked, every phone and computer in the world would have to be updated. Hence the vault."],
      bouwer: ["De keten heet wortelcertificaat (root), tussencertificaat (intermediate) en eindcertificaat (leaf). De website stuurt zijn eigen certificaat en het tussencertificaat mee; de wortel heeft je browser al. Vergeet een website het tussencertificaat, dan werkt hij op sommige apparaten niet.", "The chain is called root certificate, intermediate certificate and leaf certificate. The website sends its own certificate and the intermediate; your browser already has the root. If a website forgets the intermediate, it does not work on some devices."],
      maker: ["De geheime sleutel van een wortel staat in een hardwarekluis (HSM) zonder netwerk en wordt alleen in een sleutelceremonie met meerdere mensen en camera’s gebruikt. Lekt een tussencertificaat, dan trekt de wortel het in en maakt een nieuw, zonder dat de wortel in alle browsers vervangen hoeft te worden.", "The root’s secret key sits in a hardware vault (HSM) with no network and is only used in a key ceremony with several people and cameras. If an intermediate leaks, the root revokes it and makes a new one, without the root having to be replaced in every browser."]
    },
    {
      kop: ["De keten nalopen", "Walking the chain"],
      tekst: ["Je browser begint bij het certificaat van de website. Hij kijkt wie de uitgever is, zoekt dat certificaat, en controleert de handtekening met de openbare sleutel daarin. Zo gaat hij omhoog tot hij bij een wortel uit zijn lijst komt. Mist er een schakel, dan kan hij niet verder. Dat is een bekende fout van beheerders: op de ene computer werkt de site, en op de andere niet.", "Your browser starts at the website’s certificate. It looks at who the issuer is, finds that certificate, and checks the signature with the public key in it. That way it goes up until it reaches a root on its list. If a link is missing, it cannot go on. That is a well-known mistake by administrators: the site works on one computer, and not on another."],
      bouwer: ["Bij elke schakel controleert hij ook de tijd, of de uitgever wel uitgever mag zijn (CA:TRUE), en of de namen binnen de grenzen vallen die de uitgever mag gebruiken. Faalt er één, dan is de hele keten ongeldig.", "At each link it also checks the time, whether the issuer is allowed to be an issuer (CA:TRUE), and whether the names fall within the limits the issuer may use. If one fails, the whole chain is invalid."],
      maker: ["Dit heet padvalidatie (path validation, RFC 5280). Er kunnen meerdere paden zijn, bijvoorbeeld via een kruiscertificaat waarmee een nieuwe wortel zich door een oude laat ondertekenen. Zo werkte Let’s Encrypt in het begin op oude apparaten via een handtekening van IdenTrust.", "This is called path validation (RFC 5280). There can be several paths, for example through a cross-certificate in which a new root has itself signed by an old one. That is how Let’s Encrypt worked on old devices at first, through a signature from IdenTrust."]
    },
    {
      kop: ["Uit de lijst gezet", "Removed from the list"],
      tekst: ["Een uitgever die slordig werkt, kan uit de lijst van browsers gezet worden. Dan werken al zijn certificaten niet meer. Dat is de zwaarste straf die er is, en het gebeurt echt. Voor websites betekent het dat ze snel een certificaat bij een ander moeten halen, anders ziet elke bezoeker een waarschuwing. Browsers kondigen het daarom meestal een paar maanden vooruit aan. Alleen bij een echte inbraak gaat het van de ene op de andere dag.", "An issuer that works sloppily can be removed from the browsers’ list. Then none of its certificates work any more. That is the heaviest punishment there is, and it really happens. For websites it means that they quickly have to get a certificate elsewhere, or every visitor sees a warning. That is why browsers usually announce it a few months ahead. Only after a real break-in does it happen overnight."],
      bouwer: ["Symantec, ooit een van de grootste, werd in 2018 uit de lijsten gezet na jaren van fouten. Het Chinese CNNIC en Entrust volgden. De lijsthouders lezen elke fout die een CA meldt in een openbaar overzicht.", "Symantec, once one of the largest, was removed from the lists in 2018 after years of mistakes. The Chinese CNNIC and Entrust followed. The list keepers read every mistake a CA reports in a public tracker."],
      maker: ["Browsers wantrouwen een CA vaak geleidelijk: certificaten die al bestaan blijven geldig, maar nieuwe na een bepaalde datum niet meer. Zo krijgen websites tijd om over te stappen. Chrome deed dat bij Entrust in november 2024.", "Browsers often distrust a CA gradually: certificates that already exist stay valid, but new ones after a certain date no longer do. That gives websites time to move. Chrome did that with Entrust in November 2024."]
    },
    {
      kop: ["Een voorbeeld: drie schakels", "An example: three links"],
      tekst: ["www.bank.nl heeft een certificaat van Tussen CA 7. Tussen CA 7 is ondertekend door Wortel CA, en Wortel CA staat in je browser. Drie handtekeningen kloppen, dus je ziet een slotje. Je kunt dit zelf bekijken: klik op het slotje en zoek naar het certificaat, dan zie je de namen onder elkaar staan. Op je werk staat er soms een naam van je eigen bedrijf bij, omdat dat zelf meekijkt in het verkeer.", "www.bank.nl has a certificate from Intermediate CA 7. Intermediate CA 7 is signed by Root CA, and Root CA is in your browser. Three signatures match, so you see a padlock. You can look at this yourself: click on the padlock and look for the certificate, and you will see the names listed. At work you sometimes see your own company’s name there, because it checks the traffic itself."],
      heel: ['bouwer'], bouwer: ["Stel dat Tussen CA 7 al verlopen is. Dan klopt de handtekening wel, maar de schakel is ongeldig. Of het certificaat van de bank is ondertekend door een andere tussenschakel dan het zegt: dan klopt de handtekening niet. In beide gevallen waarschuwt je browser.", "Suppose Intermediate CA 7 has already expired. Then the signature matches, but the link is invalid. Or the bank’s certificate was signed by another intermediate than it says: then the signature does not match. In both cases your browser warns you."],
      maker: ["In code ziet het nalopen er zo uit: voor elk paar (kind, ouder) controleer je verify(ouder.publicKey, kind.tbs, kind.signature), ouder.basicConstraints.ca, de tijd en de naamgrenzen. Het laatste certificaat moet byte voor byte in de root store staan.", "In code walking it looks like this: for each pair (child, parent) you check verify(parent.publicKey, child.tbs, child.signature), parent.basicConstraints.ca, the time and the name constraints. The last certificate must be in the root store byte for byte."]
    },
    {
      kop: ["Hoeveel wortels er zijn", "How many roots there are"],
      tekst: ["In je telefoon en browser staan ongeveer honderdvijftig wortelcertificaten, van een paar tientallen bedrijven en overheden over de hele wereld. Elk ervan kan een certificaat voor elke website maken. Daarom kijken de makers van browsers en besturingssystemen streng wie erin mag. Een uitgever moet jaarlijks worden gecontroleerd door een onafhankelijke keurder, en zich aan openbare regels houden.", "Your phone and browser contain about a hundred and fifty root certificates, from a few dozen companies and governments around the world. Each of them can make a certificate for any website. That is why the makers of browsers and operating systems strictly control who gets in. An issuer must be checked every year by an independent auditor, and follow public rules."],
      bouwer: ["De regels worden samen gemaakt door de uitgevers en de browsermakers. Maar het laatste woord hebben de browsermakers: zij bepalen wat in hun lijst staat. Een uitgever die een fout maakt, moet die openbaar melden en uitleggen. Herhaalt het zich, of liegt de uitgever, dan volgt verwijdering. Zo ging het in 2018 met een van de grootste uitgevers ter wereld, na jaren van slordigheid.", "The rules are made together by the issuers and the browser makers. But the browser makers have the last word: they decide what is on their list. An issuer that makes a mistake must report and explain it publicly. If it happens again, or the issuer lies, removal follows. That is what happened in 2018 to one of the largest issuers in the world, after years of sloppiness."],
      maker: ["Mozilla’s rootprogramma bevat circa 150 rootcertificaten; Apple, Microsoft en Google (Chrome Root Store, sinds 2022) hebben eigen programma’s. Eisen staan in de CA/Browser Forum Baseline Requirements plus WebTrust- of ETSI-audits. Na misuitgifte trokken Google en Mozilla in 2017-2018 het vertrouwen in Symantec-roots stapsgewijs in; de CA-tak werd verkocht aan DigiCert.", "Mozilla’s root programme contains about 150 root certificates; Apple, Microsoft and Google (Chrome Root Store, since 2022) have their own programmes. Requirements are in the CA/Browser Forum Baseline Requirements plus WebTrust or ETSI audits. After misissuance, Google and Mozilla withdrew trust in Symantec roots step by step in 2017-2018; the CA business was sold to DigiCert."]
    },
    {
      kop: ["Als een wortel verloopt", "When a root expires"],
      tekst: ["Ook een wortelcertificaat verloopt, na twintig of vijfentwintig jaar. Op 30 september 2021 verliep een oude wortel waar een grote gratis uitgever op leunde. Nieuwe apparaten hadden allang een nieuwere wortel, maar oude telefoons, tv’s en kastjes die nooit updates kregen niet. Op die apparaten werkten van de ene op de andere dag miljoenen websites niet meer.", "A root certificate also expires, after twenty or twenty-five years. On 30 September 2021 an old root expired that a big free issuer relied on. New devices had long had a newer root, but old phones, TVs and boxes that never got updates did not. On those devices millions of websites stopped working from one day to the next."],
      bouwer: ["De gratis uitgever had in het begin geen eigen wortel in de lijsten, want dat duurt jaren. Daarom liet hij zijn tussenschakel ondertekenen door een oude, bekende wortel. Toen die verliep, werkte de keten alleen nog via de eigen wortel van de uitgever. Het laat zien waarom updates zo belangrijk zijn: niet alleen voor lekken, maar ook voor de lijst met wortels die je apparaat vertrouwt.", "At the start the free issuer had no root of its own in the lists, because that takes years. So it had its intermediate signed by an old, well-known root. When that one expired, the chain only worked via the issuer’s own root. It shows why updates matter so much: not only for leaks, but also for the list of roots your device trusts."],
      maker: ["Let’s Encrypt werd aanvankelijk cross-signed door IdenTrust DST Root CA X3, die op 30 september 2021 verliep; ISRG Root X1 (2015) moest dan in de trust store staan. Clients met OpenSSL 1.0.x faalden zelfs als X1 aanwezig was, door het bouwen van de verlopen keten. Een tijdelijke cross-sign tot 2024 hield Android vóór 7.1 werkend, omdat Android de vervaldatum van roots niet controleert.", "Let’s Encrypt was initially cross-signed by IdenTrust DST Root CA X3, which expired on 30 September 2021; ISRG Root X1 (2015) then had to be in the trust store. Clients with OpenSSL 1.0.x failed even when X1 was present, because they built the expired chain. A temporary cross-sign until 2024 kept Android before 7.1 working, because Android does not check the expiry date of roots."]
    }
  ],
  proef: {
    w: "keten",
    kop: ["Proefje: welke schakel is kapot?", "Try it: which link is broken?"],
    tekst: ["Je browser loopt vier ketens na. Zeg bij elke keten of je browser hem vertrouwt.", "Your browser walks four chains. Say for each chain whether your browser trusts it."],
    opdracht: ["Zeg bij elke keten of je browser hem vertrouwt.", "Say for each chain whether your browser trusts it."]
  },
  vragen: [
    {
      q: ["Waarom vertrouwt je browser een wortelcertificaat?", "Why does your browser trust a root certificate?"],
      opts: [
        ["Het staat in de ingebouwde lijst van je browser of systeem", "It is in the built-in list of your browser or system"],
        ["Het heeft een handtekening van zichzelf", "It has a signature from itself"],
        ["Het is langer geldig dan andere certificaten", "It is valid for longer than other certificates"],
        ["Het wordt elke dag opnieuw opgehaald van internet", "It is fetched from the internet again every day"]
      ],
      a: 0,
      why: ["Een eigen handtekening bewijst niets; de lijst wel.", "A self-signature proves nothing; the list does."]
    },
    {
      q: ["Zet op volgorde hoe je browser een keten naloopt.", "Put in order how your browser walks a chain."],
      opts: [
        ["Hij krijgt het certificaat van de website", "It gets the website’s certificate"],
        ["Hij controleert de handtekening met het tussencertificaat", "It checks the signature with the intermediate"],
        ["Hij controleert het tussencertificaat met de wortel", "It checks the intermediate with the root"],
        ["Hij ziet dat de wortel in zijn lijst staat", "It sees the root is on its list"]
      ],
      why: ["Van de website omhoog naar de wortel.", "From the website up to the root."],
      kind: "order"
    },
    {
      q: ["Waarom ondertekent een wortel bijna nooit zelf een website?", "Why does a root almost never sign a website itself?"],
      opts: [
        ["Zijn geheime sleutel blijft veilig in een kluis", "Its secret key stays safe in a vault"],
        ["Een wortel mag alleen namen uit één land ondertekenen", "A root may only sign names from one country"],
        ["Websites willen liever een jonger certificaat", "Websites prefer a younger certificate"],
        ["Een wortel heeft geen openbare sleutel", "A root has no public key"]
      ],
      a: 0,
      why: ["Lekt een tussenschakel, dan is dat te herstellen.", "If an intermediate leaks, that can be repaired."]
    }
  ],
  kern: [
    ["Je browser vertrouwt een korte lijst met wortelcertificaten van uitgevers (CA’s).", "Your browser trusts a short list of root certificates from issuers (CAs)."],
    ["Een wortel ondertekent een tussencertificaat, en dat ondertekent de website.", "A root signs an intermediate certificate, and that signs the website."],
    ["Klopt één schakel niet, dan vertrouwt je browser de hele keten niet.", "If one link is wrong, your browser does not trust the whole chain."]
  ]
});
