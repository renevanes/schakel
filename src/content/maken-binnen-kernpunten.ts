/** De kernpunten van Microcontroller van binnen in Zelf apparaten maken (Nederlands, Engels). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const MAAK_BINNEN_KERNPUNTEN: Record<string, Point[]> = {
  'maak-binnen-een-pin-is-een-vakje': [
    ['Voor de processor is een pin een bit in een register op een vast adres.', 'To the processor a pin is a bit in a register at a fixed address.'],
    ['Pin 0 en pin 3 aan is binair 1001: het getal 9.', 'Pin 0 and pin 3 on is binary 1001: the number 9.'],
    ['Een apart zetvakje verandert één pin in één stap, zonder de andere te raken.', 'A separate set box changes one pin in one step, without touching the others.'],
  ],
  'maak-binnen-de-klok-en-de-timers': [
    ['Een kwartskristal geeft de maat; alles in de chip loopt op die tikken.', 'A quartz crystal sets the pace; everything in the chip runs on those ticks.'],
    ['Een timer telt mee en geeft een seintje: klok gedeeld door eindgetal keer per seconde.', 'A timer counts along and gives a signal: clock divided by end number times per second.'],
    ['Een timer kan zelf een pin aan en uit zetten en zo PWM maken.', 'A timer can switch a pin on and off by itself and so make PWM.'],
  ],
  'maak-binnen-onderbrekingen-van-binnen': [
    ['Bij een onderbreking bewaart de chip eerst waar hij was op de stapel.', 'At an interrupt the chip first saves where it was on the stack.'],
    ['De vectortabel zegt welk stukje programma bij welk seintje hoort.', 'The vector table says which piece of program belongs to which signal.'],
    ['Houd het stukje kort en wees voorzichtig met een getal dat ook de hoofdlus gebruikt.', 'Keep the piece short and be careful with a number the main loop uses too.'],
  ],
  'maak-binnen-flash-en-werkgeheugen': [
    ['Flashgeheugen bewaart je programma zonder stroom; werkgeheugen houdt wat verandert.', 'Flash memory keeps your program without power; working memory holds what changes.'],
    ['Werkgeheugen is veel kleiner, en de stapel en je lijsten groeien naar elkaar toe.', 'Working memory is much smaller, and the stack and your lists grow towards each other.'],
    ['Flash slijt bij vaak wissen, dus bewaar alleen wat na een herstart moet blijven.', 'Flash wears with frequent erasing, so only keep what must remain after a restart.'],
  ],
  'maak-binnen-van-aanzetten-tot-programma': [
    ['Na het aanzetten wacht de chip tot de spanning goed is.', 'After switching on the chip waits until the voltage is right.'],
    ['Het beginadres staat op een vaste plek; de opstartcode zet klok en werkgeheugen klaar.', 'The start address is at a fixed place; the start-up code prepares clock and working memory.'],
    ['De bootloader zet een nieuw programma in het flashgeheugen.', 'The bootloader puts a new program into flash memory.'],
  ],
  'maak-binnen-als-het-vastloopt': [
    ['De waakhond start opnieuw als je hoofdlus hem niet meer terugzet.', 'The watchdog restarts when your main loop no longer resets it.'],
    ['De spanningsbewaker grijpt in als de spanning wegzakt, bijvoorbeeld door een motor.', 'The voltage guard steps in when the voltage dips, for example because of a motor.'],
    ['Met een debugger zet je het programma stil en kijk je in de chip.', 'With a debugger you pause the program and look inside the chip.'],
  ],
};
