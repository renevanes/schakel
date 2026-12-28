/* Schijven, wifi en tunnels: de lessen in volgorde. */
import eenVersleuteldeSchijf from './een-versleutelde-schijf.ts';
import deKluisInJeComputer from './de-kluis-in-je-computer.ts';
import opstartenDatJeKuntVertrouwen from './opstarten-dat-je-kunt-vertrouwen.ts';
import jeTelefoonOpSlot from './je-telefoon-op-slot.ts';
import wifiVanWepTotWpa3 from './wifi-van-wep-tot-wpa3.ts';
import wifiOpHetWerk from './wifi-op-het-werk.ts';
import eenTunnelDoorInternet from './een-tunnel-door-internet.ts';
import wireguardVanBinnen from './wireguard-van-binnen.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [eenVersleuteldeSchijf, deKluisInJeComputer, opstartenDatJeKuntVertrouwen, jeTelefoonOpSlot, wifiVanWepTotWpa3, wifiOpHetWerk, eenTunnelDoorInternet, wireguardVanBinnen];
