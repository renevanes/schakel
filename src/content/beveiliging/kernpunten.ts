/** De kernpunten van de lessen in het pad Beveiliging (Nederlands, Engels). kernpunten.ts neemt ze over. */
import type { Point } from '../kernpunten';

export const BEV_KERNPUNTEN: Record<string, Point[]> = {
  'verhaal-beveiliging-drie-vragen': [
    ['Een bericht reist langs vreemden, dus iemand kan meelezen, knoeien of doen alsof hij een ander is.', 'A message travels past strangers, so someone can read along, tamper or pretend to be someone else.'],
    ['Versleutelen houdt alleen meelezers buiten; tegen knoeien en nepafzenders heb je meer nodig.', 'Encryption only keeps readers out; against tampering and fake senders you need more.'],
    ['Een goede beveiliging beantwoordt alle drie de vragen: geheim, onveranderd en echt.', 'Good security answers all three questions: secret, unchanged and genuine.'],
  ],
  'verhaal-beveiliging-het-geheim-zit-in-de-sleutel': [
    ['Een goed slot blijft veilig, ook als iedereen weet hoe het werkt.', 'A good lock stays safe, even when everyone knows how it works.'],
    ['Openbare versleuteling is sterker, omdat iedereen haar mag proberen te kraken.', 'Public encryption is stronger, because everyone may try to crack it.'],
    ['Elk extra bit in een sleutel verdubbelt het aantal sleutels dat een kraker moet proberen.', 'Every extra bit in a key doubles the number of keys a cracker has to try.'],
  ],
  'verhaal-beveiliging-wie-ben-jij': [
    ['Op internet ziet niemand je, dus je moet bewijzen dat jij het bent.', 'On the internet nobody sees you, so you have to prove it is you.'],
    ['Er zijn drie soorten bewijs: iets wat je weet, iets wat je hebt en iets wat je bent.', 'There are three kinds of proof: something you know, something you have and something you are.'],
    ['Met één keer inloggen voor alles vraagt elk programma aan één centrale plek wie je bent.', 'With one login for everything, each program asks one central place who you are.'],
  ],
  'bev-geheimschrift-door-de-eeuwen': [
    ['Vervang je elke letter door een vaste andere, dan verraadt het tellen van letters de sleutel.', 'If you replace each letter by a fixed other one, counting letters gives the key away.'],
    ['Met een sleutelwoord schuift dezelfde letter steeds anders, zodat letters tellen niet meer direct werkt.', 'With a key word the same letter shifts differently each time, so counting letters no longer works directly.'],
    ['Wie de lengte van het sleutelwoord vindt, kan elk stukje weer met letters tellen kraken.', 'Whoever finds the length of the key word can crack each piece by counting letters again.'],
  ],
  'bev-de-enigma': [
    ['De Enigma veranderde na elke letter van stand, dus dezelfde letter werd steeds iets anders.', 'The Enigma changed its setting after every letter, so the same letter kept becoming something else.'],
    ['Een letter werd nooit zichzelf, en daardoor kon je een bekend woord op veel plekken uitsluiten.', 'A letter never became itself, so you could rule out a known word in many places.'],
    ['De krakers wonnen vooral door de gewoontes en fouten van de mensen die de machine bedienden.', 'The crackers won mostly through the habits and mistakes of the people who operated the machine.'],
  ],
  'bev-het-onkraakbare-kladblok': [
    ['ANDERS met dezelfde sleutel twee keer geeft je oude bit terug: één handeling sluit af en maakt open.', 'XOR with the same key twice gives your old bit back: one action locks and unlocks.'],
    ['Bij een kladblok past elk bericht bij de geheimtekst, dus die verraadt niets.', 'With a notepad every message fits the secret text, so it gives nothing away.'],
    ['Het kladblok werkt alleen als de sleutel echt toeval is, even lang als het bericht en nooit opnieuw gebruikt wordt.', 'The notepad only works if the key is real chance, as long as the message and never used again.'],
  ],
  'bev-echt-toeval-maken': [
    ['Een computer doet precies wat zijn programma zegt, dus toeval moet ergens anders vandaan komen.', 'A computer does exactly what its program says, so chance has to come from somewhere else.'],
    ['Wie de regel van een slechte toevalsmaker kent, kan elk volgend getal voorspellen.', 'Whoever knows the rule of a bad random maker can predict every next number.'],
    ['Echt toeval komt uit dingen die niemand kan voorspellen, zoals ruis in een chip en tijd tussen toetsaanslagen.', 'Real chance comes from things nobody can predict, like noise in a chip and the time between keystrokes.'],
  ],
  'bev-des-de-eerste-standaard': [
    ['DES versleutelt een blok van 64 bits in 16 rondes, telkens met een linker- en een rechterhelft.', 'DES encrypts a block of 64 bits in 16 rounds, each time with a left and a right half.'],
    ['Een Feistelronde draai je terug met dezelfde husselstap, alleen met de sleutels in omgekeerde volgorde.', 'You turn a Feistel round back with the same mixing step, only with the keys in reverse order.'],
    ['Met 56 bits werd de sleutel te kort: in 1998 probeerde een machine alle sleutels in een paar dagen.', 'With 56 bits the key became too short: in 1998 a machine tried every key in a few days.'],
  ],
  'bev-husselen-en-vervangen': [
    ['Een goed blokcijfer verwart met vervangtabellen en verspreidt door bits te verplaatsen.', 'A good block cipher confuses with replacement tables and spreads by moving bits.'],
    ['Na genoeg rondes verandert één bit van het bericht ongeveer de helft van de uitkomst.', 'After enough rounds one bit of the message changes about half of the result.'],
    ['Dat lawine-effect zorgt dat je aan de geheimtekst niet kunt zien wat er in het bericht veranderde.', 'That avalanche effect means you cannot see from the secret text what changed in the message.'],
  ],
  'bev-aes-de-opvolger': [
    ['AES won in 2000 een open wedstrijd en versleutelt blokken van 16 bytes in een raster van 4 bij 4.', 'AES won an open contest in 2000 and encrypts blocks of 16 bytes in a grid of 4 by 4.'],
    ['Elke ronde vervangt AES bytes, schuift rijen, mengt kolommen en doet de rondesleutel erbij.', 'Each round AES replaces bytes, shifts rows, mixes columns and adds the round key.'],
    ['Na meer dan twintig jaar is er geen aanval gevonden die veel sneller is dan alle sleutels proberen.', 'After more than twenty years no attack has been found that is much faster than trying every key.'],
  ],
  'bev-blokken-aan-elkaar': [
    ['Versleutel je elk blok los, dan worden gelijke blokken gelijke geheimtekst en blijft een patroon zichtbaar.', 'If you encrypt each block separately, equal blocks become equal secret text and a pattern stays visible.'],
    ['CBC koppelt elk blok aan het vorige, en een teller maakt een rij toeval die over het bericht gaat.', 'CBC links each block to the one before, and a counter makes a row of chance that goes over the message.'],
    ['Een controlegetal erbij zorgt dat je merkt als iemand bits van de geheimtekst heeft veranderd.', 'An extra check number makes sure you notice when someone has changed bits of the secret text.'],
  ],
};
