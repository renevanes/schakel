/* Een agent en zijn harnas: de lessen in volgorde. */
import vakHarnasModelEnHarnas from './vak-harnas-model-en-harnas.ts';
import vakHarnasEenVolContextvenster from './vak-harnas-een-vol-contextvenster.ts';
import vakHarnasInstructiesEnGeheugen from './vak-harnas-instructies-en-geheugen.ts';
import vakHarnasEenStekkerVoorGereedschap from './vak-harnas-een-stekker-voor-gereedschap.ts';
import vakHarnasVeiligLatenWerken from './vak-harnas-veilig-laten-werken.ts';
import vakHarnasAgentsDieSamenwerken from './vak-harnas-agents-die-samenwerken.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [vakHarnasModelEnHarnas, vakHarnasEenVolContextvenster, vakHarnasInstructiesEnGeheugen, vakHarnasEenStekkerVoorGereedschap, vakHarnasVeiligLatenWerken, vakHarnasAgentsDieSamenwerken];
