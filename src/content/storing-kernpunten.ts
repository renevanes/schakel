/** De kernpunten van Instellen en storingen zoeken in Pc samenstellen (Nederlands, Engels). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const STORING_KERNPUNTEN: Record<string, Point[]> = {
  'pcb-het-bios-instellen': [
    ['In het BIOS kies je waar de pc van opstart; voor één keer gebruik je de aparte opstarttoets.', 'In the BIOS you choose what the PC starts from; for a one-off you use the separate start-up key.'],
    ['Het geheugenprofiel laat het geheugen lopen op de snelheid van de doos.', 'The memory profile lets the memory run at the speed on the box.'],
    ['Een ventilatorcurve houdt de pc stil bij weinig werk en koel bij veel werk.', 'A fan curve keeps the PC quiet with little work and cool with a lot of work.'],
  ],
  'pcb-stuurprogrammas-goed-zetten': [
    ['Een stuurprogramma vertaalt de opdrachten van het systeem naar de taal van één onderdeel.', 'A device driver translates the system’s instructions into the language of one part.'],
    ['Haal stuurprogramma’s bij de maker of via de updates, nooit via een helperprogramma.', 'Get device drivers from the maker or through updates, never through a helper program.'],
    ['Geeft een nieuwe versie problemen, zet dan de vorige terug.', 'If a new version causes problems, put the previous one back.'],
  ],
  'pcb-hij-start-niet': [
    ['Kijk eerst het simpele na: stroom, schakelaars en kabels.', 'First check the simple things: power, switches and cables.'],
    ['De lampjes op het moederbord zeggen waar het opstarten stopte.', 'The lights on the motherboard say where starting up stopped.'],
    ['Start met zo weinig mogelijk onderdelen en zet ze één voor één terug.', 'Start with as few parts as possible and put them back one by one.'],
  ],
  'pcb-vastlopers-en-uitvallers': [
    ['Wanneer een pc vastloopt, wijst naar de oorzaak: warmte, geheugen, voeding of een stuurprogramma.', 'When a PC freezes points to the cause: heat, memory, power supply or a device driver.'],
    ['Een geheugentest van een nacht vindt zeldzame fouten.', 'An overnight memory test finds rare errors.'],
    ['De veilige stand scheidt fouten in software van fouten in onderdelen.', 'Safe mode separates faults in software from faults in parts.'],
  ],
  'pcb-traag-warm-of-luid': [
    ['Taakbeheer laat zien welk onderdeel op 100 procent staat en de rest ophoudt.', 'Task Manager shows which part is at 100 percent and holds up the rest.'],
    ['Meestarters uitzetten en stof wegblazen kost niets en helpt vaak.', 'Switching off start-up programs and blowing out dust costs nothing and often helps.'],
    ['Meet voor en na, zodat je weet of een verandering echt hielp.', 'Measure before and after, so you know whether a change really helped.'],
  ],
};
