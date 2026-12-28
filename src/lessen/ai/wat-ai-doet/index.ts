/* Wat AI doet: de lessen in volgorde. */
import verhaalOveral from './verhaal-overal.ts';
import verhaalVanSchakelaarTotNeuron from './verhaal-van-schakelaar-tot-neuron.ts';
import verhaalVanSchaakcomputerTotChatbot from './verhaal-van-schaakcomputer-tot-chatbot.ts';
import type { Les } from '../../les.ts';

export const LESSEN: Les[] = [verhaalOveral, verhaalVanSchakelaarTotNeuron, verhaalVanSchaakcomputerTotChatbot];
