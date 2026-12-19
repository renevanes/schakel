/* Schijven, wifi en tunnels: de lessen in volgorde. */
import eenVersleuteldeSchijf from './een-versleutelde-schijf';
import deKluisInJeComputer from './de-kluis-in-je-computer';
import opstartenDatJeKuntVertrouwen from './opstarten-dat-je-kunt-vertrouwen';
import jeTelefoonOpSlot from './je-telefoon-op-slot';
import wifiVanWepTotWpa3 from './wifi-van-wep-tot-wpa3';
import wifiOpHetWerk from './wifi-op-het-werk';
import eenTunnelDoorInternet from './een-tunnel-door-internet';
import wireguardVanBinnen from './wireguard-van-binnen';
import type { Les } from '../../les';

export const LESSEN: Les[] = [eenVersleuteldeSchijf, deKluisInJeComputer, opstartenDatJeKuntVertrouwen, jeTelefoonOpSlot, wifiVanWepTotWpa3, wifiOpHetWerk, eenTunnelDoorInternet, wireguardVanBinnen];
