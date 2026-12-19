/**
 * Verdieping op alledaags vertrouwen en moderne software:
 * - net-inloggen-zonder-wachtwoord (passkeys en biometrie, in Netwerk en veiligheid)
 * - net-digitaal-bewijzen (digitale handtekening en paspoortchip, in Netwerk en veiligheid)
 * - prog-code-van-anderen (open source, bibliotheken en ketenveiligheid, in Hoe software werkt)
 * Teksten staan als [Nederlands, Engels].
 */
import type { PcLesson, PcQuestion, Words } from './pc-lessen';
import { multi } from './kijk-vragen';

const q = (qq: Words, opts: Words[], why: Words): PcQuestion => ({ q: qq, opts, a: 0, why });
type Card = PcLesson['cards'][number];
const card = (h: Words, p: Words, bouwer: Words, maker: Words): Card => ({ h, p, levels: { bouwer, maker } });

/** Proefje passkey: houdt een passkey deze aanval tegen? */
export const PASSKEY_SITUATIES: { what: Words; veilig: boolean }[] = [
  { what: ['Een nepsite met een bijna echt webadres vraagt je om in te loggen', 'A fake site with an almost real web address asks you to sign in'], veilig: true },
  { what: ['De databank met inloggegevens van een webwinkel wordt gestolen', 'A web shop’s database of login details is stolen'], veilig: true },
  { what: ['Iemand kijkt over je schouder mee terwijl je met je gezicht ontgrendelt', 'Someone looks over your shoulder while you unlock with your face'], veilig: true },
  { what: ['Je geeft iemand zelf je ontgrendelde telefoon met je schermcode erbij', 'You hand someone your unlocked phone together with your screen code'], veilig: false },
  { what: ['Je keurt op je telefoon een vreemde inlogvraag goed zonder te lezen van welke site die komt', 'You approve a strange login prompt on your phone without reading which site it is from'], veilig: false },
];

/** Proefje digitaal ondertekenen: klopt het digitale bewijs of is er geknoeid? */
export const BEWIJS_CASES: { what: Words; echt: boolean }[] = [
  { what: ['De vingerafdruk van het bestand klopt en de handtekening past bij de open sleutel van de afzender', 'The file’s fingerprint matches and the signature fits the sender’s open key'], echt: true },
  { what: ['Eén bedrag in het contract is later aangepast, waardoor de nieuwe vingerafdruk afwijkt', 'One amount in the contract was changed later, so the new fingerprint differs'], echt: false },
  { what: ['De chip in een paspoort beantwoordt een eenmalige vraag met zijn geheime sleutel', 'The chip in a passport answers a one-time challenge with its secret key'], echt: true },
  { what: ['Een bestand heeft wel een plaatje van een handtekening, maar geen controleerbare sleutel', 'A file has a picture of a signature, yet no checkable key'], echt: false },
  { what: ['De bank-app controleert de digitale handtekening van een betaalopdracht met de sleutel op jouw toestel', 'The banking app checks the digital signature of a payment order with the key on your device'], echt: true },
];

/** Proefje bouwen op code van anderen: helpt deze gewoonte om software veilig te houden? */
export const KETEN_STAPPEN: { what: Words; helpt: boolean }[] = [
  { what: ['Bijhouden welke bibliotheken en versies je app gebruikt', 'Keeping track of which libraries and versions your app uses'], helpt: true },
  { what: ['Beveiligingsupdates van gebruikte bouwstenen snel installeren', 'Installing security updates for used building blocks quickly'], helpt: true },
  { what: ['Een onbekend pakketje met een tikfout in de naam blind toevoegen', 'Blindly adding an unknown package with a typo in its name'], helpt: false },
  { what: ['Oude bouwstenen jarenlang laten staan omdat alles nog lijkt te werken', 'Leaving old building blocks untouched for years because everything still seems to work'], helpt: false },
  { what: ['Liever één kleine, goed onderhouden bibliotheek kiezen dan tien onbekende', 'Preferring one small, well-maintained library over ten unknown ones'], helpt: true },
];

export const KETEN_SOFTWARE_LES: PcLesson = {
  slug: 'prog-code-van-anderen',
  title: ['Bouwen op code van anderen', 'Building on code from others'],
  goal: ['Ontdek waarom bijna elke app en website op open-source bibliotheken draait, en hoe je die veilig houdt.', 'Discover why almost every app and website runs on open-source libraries, and how to keep them safe.'],
  learn: ['Software bouwt voort op bestaande bibliotheken van anderen; dat scheelt enorm veel werk, maar vraagt om overzicht en snelle updates.', 'Software builds on existing libraries made by others; that saves huge effort, yet calls for oversight and timely updates.'],
  cards: [
    card(
      ['Niemand begint helemaal opnieuw', 'Nobody starts completely from scratch'],
      ['Als iemand een webwinkel of een app bouwt, schrijft hij niet zelf de code om plaatjes te openen, datums uit te rekenen of berichten te versleutelen. Daarvoor gebruikt hij kant-en-klare bouwstenen die anderen al maakten en testten: een bibliotheek. Vaak bestaat een moderne app voor het grootste deel uit zulke gedeelde bouwstenen.', 'When someone builds a web shop or an app, they do not write the code to open pictures, calculate dates or encrypt messages from scratch. Instead they use ready-made building blocks that others already wrote and tested: a library. Often most of a modern app consists of such shared building blocks.'],
      ['Veel van die bouwstenen zijn open source: iedereen mag de broncode lezen, gebruiken en verbeteren volgens een licentie. Een pakketbeheerder haalt die bibliotheken met één commando binnen.', 'Many of those building blocks are open source: anyone may read, use and improve the source code under a licence. A package manager fetches those libraries with a single command.'],
      ['Een bibliotheek gebruikt vaak weer andere bibliotheken, waardoor een hele boom van afhankelijkheden ontstaat. Zo rust een kleine webdienst al snel op tientallen of honderden pakketten van verschillende makers.', 'A library often uses other libraries in turn, creating a whole tree of dependencies. A small web service can therefore quickly rest on dozens or hundreds of packages from different makers.'],
    ),
    card(
      ['Waarom delen zo sterk is', 'Why sharing is so strong'],
      ['Gedeelde code heeft grote voordelen. Een klein team kan iets bouwen dat anders jaren zou kosten. Omdat duizenden programmeurs dezelfde open bouwsteen gebruiken en kunnen meelezen, worden fouten vaak sneller gevonden en opgelost dan in gesloten code waar niemand naar kijkt.', 'Shared code has big advantages. A small team can build something that would otherwise take years. Because thousands of programmers use the same open building block and can read along, mistakes are often found and fixed faster than in closed code nobody inspects.'],
      ['Standaardtaken zoals versleuteling of het lezen van bestanden zijn berucht lastig om zelf foutloos te schrijven. Door een bekende, veel geteste bibliotheek te gebruiken, voorkom je veel beginnersfouten.', 'Standard tasks such as encryption or reading files are notoriously hard to write without mistakes. By using a well-known, heavily tested library, you avoid many common bugs.'],
      ['Vrije en open-source software vormt de stille onderlaag van het hele internet: van besturingssystemen op servers tot browsers en wetenschappelijke hulpmiddelen. Organisaties dragen soms zelf verbeteringen terug aan de projecten waar ze op leunen.', 'Free and open-source software forms the quiet foundation of the entire internet: from server operating systems to browsers and scientific tools. Organisations sometimes contribute fixes back to the projects they rely on.'],
    ),
    card(
      ['Eén lek, miljoenen websites', 'One hole, millions of websites'],
      ['Er is ook een keerzijde. Zit er een fout in één kleine bibliotheek die miljoenen apps gebruiken, dan zijn al die apps tegelijk kwetsbaar. En soms probeert een aanvaller een vals pakketje met bijna dezelfde naam ertussen te smokkelen, in de hoop dat iemand een tikfout maakt.', 'There is a flip side too. If a mistake sits in one small library used by millions of apps, all those apps are vulnerable at the same time. And sometimes an attacker tries to sneak in a fake package with almost the same name, hoping someone makes a typo.'],
      ['Zulke fouten in gebruikte bouwstenen heten problemen in de softwareketen. Bekende voorbeelden, zoals een lek in een kleine log-bibliotheek, dwongen in één week bedrijven over de hele wereld om hun servers bij te werken.', 'Such flaws in used building blocks are called supply-chain issues. Famous examples, such as a hole in a small logging library, forced companies worldwide to update their servers in a single week.'],
      ['Soms wordt een kleine maar cruciale open-source bibliotheek onderhouden door één vrijwilliger in zijn vrije tijd. Als die stopt of wordt misleid, raken grote bedrijven die erop vertrouwen ineens in de problemen.', 'Sometimes a tiny yet crucial open-source library is maintained by a single volunteer in their spare time. If that person stops or is tricked, large companies relying on it suddenly face trouble.'],
    ),
    card(
      ['Overzicht houden en bijwerken', 'Keeping track and updating'],
      ['Hoe blijf je veilig als je op code van anderen bouwt? Kies zo min mogelijk onnodige bouwstenen, kijk of een bibliotheek bekend en actief onderhouden is, en houd een vaste lijst bij van elke versie die je gebruikt. Komt er een waarschuwing over een lek, dan kun je meteen gericht bijwerken.', 'How do you stay safe when building on others’ code? Choose as few unnecessary building blocks as possible, check whether a library is well known and actively maintained, and keep a fixed list of every version you use. When a warning about a hole arrives, you can update right away.'],
      ['Veel projecten laten automatische hulpmiddelen elke week controleren of er een veiligere versie van een bibliotheek is en draaien direct hun automatische tests om te zien of alles blijft werken.', 'Many projects let automated tools check every week whether a safer version of a library exists and immediately run their automated tests to make sure everything keeps working.'],
      ['Veel teams bewaren een volledige ingrediëntenlijst van alle gebruikte bibliotheken en versies. Samen met vastgezette vingerafdrukken (lockfiles) voorkomt dat ongemerkte wijzigingen tijdens het bouwen.', 'Many teams keep a complete list of ingredients for all used libraries and versions. Together with pinned fingerprints (lockfiles), it prevents unnoticed changes during a build.'],
    ),
  ],
  widget: {
    w: 'keten',
    h: ['Proefje: veilig bouwen op anderen', 'Try it: building safely on others'],
    p: ['Kies bij elke gewoonte of hij helpt om je software veilig te houden of juist risico geeft.', 'For each habit choose whether it helps keep your software safe or adds risk.'],
    goal: ['Beoordeel alle vijf gewoonten goed.', 'Judge all five habits correctly.'],
  },
  quiz: [
    q(
      ['Waarom gebruiken bijna alle programmeurs bestaande bibliotheken in plaats van alles zelf te schrijven?', 'Why do almost all programmers use existing libraries instead of writing everything themselves?'],
      [
        ['Het scheelt veel werk en bekende bouwstenen zijn al goed getest', 'It saves a lot of work and known building blocks are already well tested'],
        ['Omdat een computer geen eigen geschreven code mag uitvoeren', 'Because a computer is not allowed to run code you wrote yourself'],
        ['Omdat bibliotheken nooit een fout of beveiligingslek bevatten', 'Because libraries never contain a bug or security hole'],
        ['Omdat een app anders maar op één merk telefoon kan draaien', 'Because otherwise an app can run on only one brand of phone'],
      ],
      ['Bestaande, goed geteste bouwstenen besparen tijd en voorkomen bekende fouten, zolang je ze netjes bijhoudt.', 'Existing, well-tested building blocks save time and prevent common mistakes, as long as you keep them up to date.'],
    ),
    q(
      ['Waarom kan één lek in een kleine open-source bibliotheek plotseling miljoenen websites raken?', 'Why can one hole in a small open-source library suddenly affect millions of websites?'],
      [
        ['Omdat heel veel apps en andere bibliotheken op hetzelfde stukje code leunen', 'Because very many apps and other libraries rely on that same piece of code'],
        ['Omdat open-source code automatisch naar elke computer wordt gestuurd', 'Because open-source code is sent automatically to every computer'],
        ['Omdat websites met open source geen firewall mogen gebruiken', 'Because websites using open source are not allowed to use a firewall'],
        ['Omdat open-source code niet met een update te repareren is', 'Because open-source code cannot be repaired with an update'],
      ],
      ['Doordat projecten op elkaars bouwstenen steunen, verspreidt één zwakke plek zich door de hele keten.', 'Because projects lean on one another’s building blocks, one weak spot spreads through the whole chain.'],
    ),
    multi(
      ['Welke twee gewoonten helpen om veilig op code van anderen te bouwen?', 'Which two habits help you build safely on code from others?'],
      [
        ['Bijhouden welke bibliotheken en versies je project gebruikt', 'Keeping track of which libraries and versions your project uses'],
        ['Beveiligingsupdates snel installeren en testen', 'Installing and testing security updates quickly'],
        ['Zoveel mogelijk onbekende pakketjes toevoegen voor de zekerheid', 'Adding as many unknown packages as possible just in case'],
        ['Nooit updaten zolang het programma op een computer nog start', 'Never updating as long as the program still starts on a computer'],
      ],
      [0, 1],
      ['Overzicht en snel bijwerken dichten lekken zodra ze bekend worden; overbodige pakketten vergroten juist het risico.', 'Oversight and timely updates close holes as soon as they are known; extra unneeded packages increase the risk.'],
    ),
  ],
};
