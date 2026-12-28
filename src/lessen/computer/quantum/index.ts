/* Quantumcomputers van binnen: de lessen in volgorde. */
import eenQubitAlsPijl from './een-qubit-als-pijl.ts';
import poortenVoorQubits from './poorten-voor-qubits.ts';
import tweeQubitsVerstrengelen from './twee-qubits-verstrengelen.ts';
import zoekenDoorVersterken from './zoeken-door-versterken.ts';
import ontbindenMetEenRitme from './ontbinden-met-een-ritme.ts';
import foutenVerbeteren from './fouten-verbeteren.ts';
import soortenQubits from './soorten-qubits.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [eenQubitAlsPijl, poortenVoorQubits, tweeQubitsVerstrengelen, zoekenDoorVersterken, ontbindenMetEenRitme, foutenVerbeteren, soortenQubits];
