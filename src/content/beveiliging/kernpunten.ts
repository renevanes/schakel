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
};
