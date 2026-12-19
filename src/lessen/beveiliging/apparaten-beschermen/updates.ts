import { les } from '../../les';

export default les({
  slug: "net-updates",
  titel: ["Lekken dichten", "Closing holes"],
  doel: ["Ontdek waarom bijna elke update een lek dicht, en waarom snel installeren telt.", "Discover why almost every update closes a hole, and why installing quickly matters."],
  leer: ["Een lek is een fout in software waardoor je kunt inbreken; een update dicht het, maar alleen als je hem installeert.", "A hole is a mistake in software that lets you break in; an update closes it, but only if you install it."],
  kaarten: [
    {
      kop: ["Elk programma heeft fouten", "Every program has mistakes"],
      tekst: ["Een telefoon draait op tientallen miljoenen regels programma. Daar zitten altijd foutjes in. Meestal merk je er niets van, maar soms kun je via een fout iets laten doen wat de maker nooit bedoelde. Zo’n fout heet een lek (kwetsbaarheid).", "A phone runs on tens of millions of lines of code. There are always small mistakes in them. Usually you notice nothing, but sometimes a mistake lets you make it do something the maker never intended. Such a mistake is called a hole (vulnerability)."],
      bouwer: ["Een lek krijgt een nummer, zoals CVE-2024-3094, zodat iedereen weet over welke fout het gaat. Elk jaar worden er tienduizenden lekken gevonden en genummerd.", "A hole gets a number, such as CVE-2024-3094, so that everyone knows which fault is meant. Every year tens of thousands of holes are found and numbered."],
      maker: ["Elk lek krijgt ook een cijfer voor hoe erg het is, van 0 tot 10. Een 10 is een lek dat iedereen op afstand kan misbruiken zonder in te loggen. Bij zo’n lek brengen makers soms binnen een dag een update uit.", "Every hole also gets a score for how bad it is, from 0 to 10. A 10 is a hole anyone can abuse remotely without logging in. For such a hole makers sometimes release an update within a day."]
    },
    {
      kop: ["Een race", "A race"],
      tekst: ["Vindt een onderzoeker een lek, dan meldt die het bij de maker. Die repareert de fout en brengt een update uit. Vanaf dat moment weten ook aanvallers waar het lek zat. Dan is het een race: wie installeert de update eerder, jij of zij die het lek misbruiken?", "When a researcher finds a hole, they report it to the maker. The maker fixes the mistake and releases an update. From that moment attackers also know where the hole was. Then it is a race: who installs the update first, you or those who abuse the hole?"],
      bouwer: ["Een lek dat aanvallers al gebruiken voordat de maker het kent, heet een lek van dag nul: de maker heeft nul dagen gehad om het te repareren. Zulke lekken zijn zeldzaam en worden voor veel geld verhandeld.", "A hole that attackers already use before the maker knows about it is called a day-zero hole: the maker has had zero days to repair it. Such holes are rare and are traded for a lot of money."],
      maker: ["Aanvallers vergelijken een update met de oude versie om te zien wat er veranderde. Daaruit vinden ze het lek zelf, en soms hebben ze binnen een dag een werkende aanval. Vanaf dat moment is elke computer zonder de update een makkelijk doel.", "Attackers compare an update with the old version to see what changed. From that they find the hole itself, and sometimes they have a working attack within a day. From that moment every computer without the update is an easy target."]
    },
    {
      kop: ["Automatisch is beter", "Automatic is better"],
      tekst: ["Zet automatische updates aan op je telefoon, laptop en router. Herstart als erom gevraagd wordt: pas dan is de reparatie echt actief. Een update komt veilig binnen, want je apparaat controleert eerst de vingerafdruk en het bewijs van de maker.", "Switch on automatic updates on your phone, laptop and router. Restart when asked: only then is the fix really active. An update arrives safely, because your device first checks the fingerprint and the maker’s proof."],
      bouwer: ["Een update werkt pas echt als het programma opnieuw start, want het oude programma staat nog in het werkgeheugen. Daarom vraagt je telefoon om te herstarten. Veel telefoons zetten de update in een tweede deel van de opslag, zodat ze bij een fout terug kunnen.", "An update only really works once the program starts again, because the old program is still in working memory. That is why your phone asks you to restart. Many phones put the update in a second part of storage, so that they can go back if something goes wrong."],
      maker: ["Je telefoon controleert bij het opstarten met een ketting van handtekeningen dat elk stukje software van de maker komt, van de opstartchip tot het besturingssysteem. Heeft iemand onderweg iets veranderd, dan start hij niet. Dat heet veilig opstarten.", "When starting up, your phone uses a chain of signatures to check that every piece of software comes from the maker, from the start-up chip to the operating system. If someone has changed something along the way, it does not start. That is called secure start-up."]
    },
    {
      kop: ["Als de updates stoppen", "When the updates stop"],
      tekst: ["Makers stoppen na een paar jaar met updates voor oude apparaten. Nieuwe lekken blijven dan voor altijd open. Kijk bij het kopen hoe lang een apparaat updates krijgt, en gebruik een apparaat zonder updates niet meer voor je bank of mail.", "After a few years makers stop updating old devices. New holes then stay open forever. When buying, check how long a device gets updates, and stop using a device without updates for your bank or mail."],
      bouwer: ["Hoe lang een apparaat updates krijgt, verschilt veel: sommige telefoons vijf tot zeven jaar, goedkope apparaten soms maar twee. Sinds 2025 moeten nieuwe telefoons in Europa minstens vijf jaar updates krijgen.", "How long a device gets updates varies a lot: some phones five to seven years, cheap devices sometimes only two. Since 2025 new phones in Europe must get updates for at least five years."],
      maker: ["Ook programma’s en besturingssystemen hebben een einddatum. Na die datum worden lekken niet meer gedicht, ook niet als ze bekend zijn. Een computer met zo’n oud systeem op internet is als een huis waarvan iedereen weet welk raam niet sluit.", "Programs and operating systems have an end date too. After that date holes are no longer closed, not even when they are known. A computer with such an old system on the internet is like a house where everyone knows which window does not shut."]
    },
    {
      kop: ["Een voorbeeld: de race na een update", "An example: the race after an update"],
      tekst: ["Een onderzoeker meldt een lek in een router. Twee weken later brengt de maker een update uit. Een dag daarna hebben aanvallers al een aanval gemaakt. Wie de update automatisch kreeg, is veilig. Wie nooit bijwerkt, staat een jaar later nog steeds open.", "A researcher reports a hole in a router. Two weeks later the maker releases an update. A day after that attackers have already built an attack. Whoever got the update automatically is safe. Whoever never updates is still open a year later."],
      bouwer: ["Bij een melding spreken onderzoeker en maker vaak een termijn af, zoals 90 dagen. Daarna maakt de onderzoeker het lek openbaar, ook als de maker niets deed. Zo heeft de maker een reden om snel te repareren.", "With a report, researcher and maker often agree a deadline, such as 90 days. After that the researcher makes the hole public, even if the maker did nothing. That gives the maker a reason to repair it quickly."],
      maker: ["Grote bedrijven hebben soms duizenden computers en kunnen niet alles meteen bijwerken. Ze beginnen bij wat vanaf internet bereikbaar is en bij de lekken met het hoogste cijfer. Een lijst van alle apparaten en hun versies is daarvoor de eerste stap.", "Big companies sometimes have thousands of computers and cannot update everything at once. They start with what can be reached from the internet and with the holes with the highest score. A list of all devices and their versions is the first step for that."]
    }
  ],
  proef: {
    w: "lekdicht",
    kop: ["Proefje: van foutje tot dicht", "Try it: from mistake to closed"],
    tekst: ["Zet de vijf stappen van een lek in de goede volgorde.", "Put the five steps of a hole in the right order."],
    opdracht: ["Zet alle vijf de stappen goed.", "Put all five steps in the right order."]
  },
  vragen: [
    {
      q: ["Waarom moet je een update snel installeren?", "Why should you install an update quickly?"],
      opts: [
        ["Na de update weten ook aanvallers waar het lek zat", "After the update attackers also know where the hole was"],
        ["Anders verdwijnt de update weer van je apparaat", "Otherwise the update disappears from your device again"],
        ["Updates maken je telefoon altijd sneller en zuiniger", "Updates always make your phone faster and save power"],
        ["Anders werkt je wifi niet meer met de nieuwe router", "Otherwise your wifi stops working with the new router"]
      ],
      a: 0,
      why: ["Wie niet bijwerkt, heeft een lek dat iedereen nu kent.", "Whoever does not update has a hole that everyone now knows about."]
    },
    {
      q: ["Wat is een lek in software?", "What is a hole in software?"],
      opts: [
        ["Een fout waardoor het iets doet wat de maker niet bedoelde", "A mistake that makes it do what the maker never meant"],
        ["Een kapotte draad waardoor de gegevens weglekken", "A broken wire that lets the data leak out of the device"],
        ["Een programma dat stiekem te veel stroom gebruikt", "A program that secretly uses too much power"],
        ["Een geheugen dat vol is, zodat er niets meer bij past", "A memory that is full, so nothing more fits in"]
      ],
      a: 0,
      why: ["Het programma doet dan iets wat de maker nooit zo bedoelde.", "The program then does something the maker never meant it to."]
    },
    {
      q: ["Je oude tablet krijgt geen updates meer. Wat is verstandig?", "Your old tablet no longer gets updates. What is sensible?"],
      opts: [
        ["Er niet meer mee bankieren of mailen", "No longer use it for banking or mail"],
        ["Hem vaker herstarten", "Restart it more often"],
        ["Een langer wifi-wachtwoord kiezen", "Choose a longer wifi password"],
        ["Niets, oude apparaten zijn veiliger", "Nothing, old devices are safer"]
      ],
      a: 0,
      why: ["Nieuwe lekken worden op dat apparaat nooit meer gedicht.", "New holes are never closed on that device again."]
    }
  ],
  kern: [
    ["Een lek is een fout in software waardoor iemand iets kan laten doen wat niet bedoeld was.", "A hole is a mistake in software that lets someone make it do something not intended."],
    ["Na een update weten ook aanvallers waar het lek zat, dus installeer hem snel.", "After an update attackers also know where the hole was, so install it quickly."],
    ["Een apparaat zonder updates houdt nieuwe lekken voor altijd open.", "A device without updates keeps new holes open forever."]
  ]
});
