/* Een agent en zijn harnas: de lessen in volgorde. */
import vakHarnasModelEnHarnas from './vak-harnas-model-en-harnas';
import vakHarnasEenVolContextvenster from './vak-harnas-een-vol-contextvenster';
import vakHarnasInstructiesEnGeheugen from './vak-harnas-instructies-en-geheugen';
import vakHarnasEenStekkerVoorGereedschap from './vak-harnas-een-stekker-voor-gereedschap';
import vakHarnasVeiligLatenWerken from './vak-harnas-veilig-laten-werken';
import vakHarnasAgentsDieSamenwerken from './vak-harnas-agents-die-samenwerken';
import type { Les } from '../../les';

export const LESSEN: Les[] = [vakHarnasModelEnHarnas, vakHarnasEenVolContextvenster, vakHarnasInstructiesEnGeheugen, vakHarnasEenStekkerVoorGereedschap, vakHarnasVeiligLatenWerken, vakHarnasAgentsDieSamenwerken];
