/** De kernpunten van Van computer tot software, deel Besturingssysteem van binnen (16-2). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const OS_KERNPUNTEN: Record<string, Point[]> = {
  'ai-os-apps-vragen-het-systeem': [
    ['De processor heeft een beschermde stand voor het besturingssysteem en een gewone stand voor apps.', 'The processor has a protected mode for the operating system and an ordinary mode for apps.'],
    ['Voor alles buiten zijn eigen geheugen doet een app een systeemaanroep.', 'For everything outside its own memory an app makes a system call.'],
    ['Door die grens laat een vastgelopen app alleen zichzelf vastlopen.', 'Because of that boundary a crashed app only crashes itself.'],
  ],
  'ai-os-wie-is-er-aan-de-beurt': [
    ['Een wekker in de processor geeft het besturingssysteem steeds de beurt terug.', 'An alarm in the processor keeps giving the turn back to the operating system.'],
    ['De wachttijd is het aantal andere programma’s keer de lengte van een beurt.', 'The waiting time is the number of other programs times the length of a turn.'],
    ['Wachtende programma’s krijgen geen beurt, en wat haast heeft gaat voor.', 'Waiting programs get no turn, and what is in a hurry goes first.'],
  ],
  'ai-os-geheugen-in-paginas': [
    ['Elk programma heeft eigen adressen; de paginatabel vertaalt ze naar echte plekken.', 'Every program has its own addresses; the page table translates them to real places.'],
    ['Het paginanummer is het adres gedeeld door 4096, zonder rest.', 'The page number is the address divided by 4096, without remainder.'],
    ['Een adres buiten je tabel stopt het programma; wat niet past, gaat naar de schijf.', 'An address outside your table stops the program; what does not fit goes to the disk.'],
  ],
  'ai-os-bestanden-op-een-schijf': [
    ['Een schijf kent alleen blokken; het bestandssysteem houdt bij welke bij welk bestand horen.', 'A disk only knows blocks; the file system keeps track of which belong to which file.'],
    ['Een logboek zorgt dat na een stroomuitval alleen het onafgemaakte werk nagekeken wordt.', 'A log makes sure that after a power failure only unfinished work is checked.'],
    ['Weggooien haalt alleen de regel weg; de inhoud staat er nog tot hij overschreven wordt.', 'Throwing away only removes the entry; the contents stay until they are overwritten.'],
  ],
  'ai-os-onderdelen-aansturen': [
    ['Een stuurprogramma vertaalt tussen het besturingssysteem en één soort onderdeel.', 'A device driver translates between the operating system and one kind of part.'],
    ['Een onderbreking meldt dat er iets is, zodat niemand steeds hoeft te kijken.', 'An interrupt reports that something happened, so nobody has to keep looking.'],
    ['Een kopieerhulp verplaatst grote hoeveelheden gegevens zonder de processor.', 'A copy helper moves large amounts of data without the processor.'],
  ],
  'ai-os-programmas-in-hun-eigen-hok': [
    ['Elk proces heeft eigen geheugen, eigen bestanden en zo min mogelijk rechten.', 'Every process has its own memory, its own files and as few rights as possible.'],
    ['Containers delen het besturingssysteem; een virtuele machine heeft een eigen.', 'Containers share the operating system; a virtual machine has its own.'],
    ['Hoe strenger het hok, hoe zwaarder, dus je kiest naar hoeveel je vertrouwt.', 'The stricter the pen, the heavier, so you choose by how much you trust.'],
  ],
};
