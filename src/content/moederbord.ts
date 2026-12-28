/** De plekken op de plaat van het moederbord (pc-lessen). Apart bestand, zodat pc.ts ze kan gebruiken zonder alle pc-lessen te laden. */
import type { BoardSpot, Words } from './pc-lessen.ts';

/** Namen van de plekken op het moederbord, met wat ze doen. */
export const BOARD_SPOTS: Record<BoardSpot, { name: Words; what: Words }> = {
  cpu: { name: ['Processor (CPU)', 'Processor (CPU)'], what: ['Haalt opdrachten op en voert ze uit, net als jouw computer van Schakel. Hij zit in een voetje (socket) en heeft een koeler bovenop.', 'Fetches instructions and carries them out, just like your Schakel computer. It sits in a socket and has a cooler on top.'] },
  ram: { name: ['Werkgeheugen (RAM)', 'Working memory (RAM)'], what: ['Lange reepjes met geheugenchips. Hier staan het programma en de getallen waar de processor nu mee werkt.', 'Long sticks with memory chips. The program and the numbers the processor is working with right now live here.'] },
  ssd: { name: ['Opslag (SSD)', 'Storage (SSD)'], what: ['Een plat reepje dat onthoudt als de stroom eraf is: je bestanden, apps en het besturingssysteem.', 'A flat stick that remembers when the power is off: your files, apps and the operating system.'] },
  pcie: { name: ['Sleuf voor de videokaart (PCIe)', 'Slot for the graphics card (PCIe)'], what: ['Een lange sleuf voor een insteekkaart, meestal de videokaart. Veel draadjes naast elkaar: een brede bus.', 'A long slot for a plug-in card, usually the graphics card. Many wires side by side: a wide bus.'] },
  power: { name: ['Stroomaansluiting', 'Power connector'], what: ['Hier komt de stekker van de voeding in: 12, 5 en 3,3 volt voor alle onderdelen.', 'The plug from the power supply goes here: 12, 5 and 3.3 volts for all the parts.'] },
  chipset: { name: ['Verkeersregelaar (chipset)', 'Traffic controller (chipset)'], what: ['Een chip die de processor verbindt met USB, opslag en netwerk. Zoals de kiezer in jouw computer bepaalt wie op de bus mag.', 'A chip that connects the processor to USB, storage and network. Like the selector in your computer that decides who may use the bus.'] },
  bios: { name: ['Opstartchip (BIOS of UEFI)', 'Start-up chip (BIOS or UEFI)'], what: ['Een klein geheugenchipje met het allereerste programma dat de processor uitvoert als je de pc aanzet.', 'A small memory chip with the very first program the processor runs when you switch the PC on.'] },
  io: { name: ['Aansluitingen (USB, scherm, netwerk)', 'Connectors (USB, screen, network)'], what: ['De stekkers aan de achterkant: USB voor toetsenbord en muis, een uitgang voor het scherm en een netwerkstekker.', 'The plugs at the back: USB for keyboard and mouse, an output for the screen and a network plug.'] },
};

