/** De kernpunten van Pc samenstellen, hoofdstuk Kiezen en vergelijken (11-4). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const KIEZEN_KERNPUNTEN: Record<string, Point[]> = {
  'pcb-waarvoor-gebruik-je-hem': [
    ['Begin bij wat je met de computer doet, niet bij het snelste onderdeel.', 'Start with what you do with the computer, not with the fastest part.'],
    ['Het onderdeel waarop de rest wacht, de bottleneck, bepaalt hoe snel een klus gaat.', 'The part the rest waits for, the bottleneck, decides how fast a job goes.'],
    ['Spellen en AI vragen de videokaart, video omzetten de processor, veel tegelijk het werkgeheugen, veel bewaren de opslag.', 'Games and AI ask for the graphics card, converting video the processor, lots at once the working memory, keeping lots the storage.'],
  ],
  'pcb-processors-vergelijken': [
    ['Meer kernen helpen alleen als een programma zijn werk kan verdelen.', 'More cores only help if a program can split its work.'],
    ['Een nieuwere generatie doet meer per tik, dus kloksnelheden van verschillende generaties zeggen weinig.', 'A newer generation does more per tick, so clock speeds from different generations say little.'],
    ['Een benchmark die lijkt op jouw klussen zegt het meest.', 'A benchmark that resembles your jobs says the most.'],
  ],
  'pcb-hoeveel-geheugen-en-opslag': [
    ['Duizend megabyte is een gigabyte, duizend gigabyte een terabyte.', 'A thousand megabytes is a gigabyte, a thousand gigabytes a terabyte.'],
    ['Tel op wat je wilt bewaren en neem er een kwart bij; een volle SSD wordt trager.', 'Add up what you want to keep and add a quarter; a full SSD gets slower.'],
    ['16 GB werkgeheugen is voor de meeste mensen genoeg, in twee gelijke latjes.', '16 GB of working memory is enough for most people, in two identical sticks.'],
  ],
  'pcb-de-voeding-uitrekenen': [
    ['Tel de watts van processor, videokaart en de rest op.', 'Add up the watts of the processor, graphics card and the rest.'],
    ['Neem de helft erbij voor korte pieken en om de voeding zuinig in het midden te laten werken.', 'Add half for short peaks and so the power supply works efficiently in the middle.'],
    ['Een keurmerk als 80 Plus Gold zegt hoeveel stroom echt bij de onderdelen aankomt.', 'A label such as 80 Plus Gold says how much power really reaches the parts.'],
  ],
  'pcb-een-specificatielijst-lezen': [
    ['Vergelijk alleen getallen die je kunt tellen of opzoeken; woorden als ultrasnel zijn reclame.', 'Only compare numbers you can count or look up; words like ultra-fast are advertising.'],
    ['Tot betekent het beste geval, niet wat je normaal haalt.', 'Up to means the best case, not what you normally get.'],
    ['Zet twee lijsten naast elkaar en streep weg wat gelijk is: wat overblijft zijn de echte verschillen.', 'Put two lists side by side and cross out what is equal: what remains are the real differences.'],
  ],
};
