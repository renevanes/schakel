/**
 * Vaktermen uit Hoe apparaten werken deel 29-12, Energie uitgerekend (18 dec 2026).
 * VAKTERMEN in ../vaktermen.ts neemt de Nederlandse op, vaktermenEn in ../en-vaktermen.ts de Engelse.
 */
import type { Vakterm, VaktermText } from '../vaktermen';

export const ENERGIE_VAK_VAKTERMEN: Record<string, Vakterm> = {
  inwendigeweerstand: { nl: ['Inwendige weerstand', 'weerstand in de accu', 'De kleine weerstand binnen in een accu. Hoe meer stroom je trekt, hoe meer spanning daar verloren gaat als warmte.', 'Spanning aan de pootjes = spanning binnenin − stroom × inwendige weerstand. Een koude of oude accu heeft een grotere inwendige weerstand, daarom zakt de spanning bij een stroompiek verder.'], w: { nl: ['inwendige weerstand'], en: ['internal resistance'] } },
  hbrug: { nl: ['H-brug', 'vier schakelaars om een motor', 'Een schakeling van vier schakelaars waarmee een motor vooruit en achteruit kan, zonder iets los te halen.', 'Twee schakelaars schuin tegenover elkaar dicht: de motor draait de ene kant op. Beide aan één kant dicht is kortsluiting, daarom wacht de regelaar bij het omschakelen even met alles uit (dode tijd).'], w: { nl: ['H-brug', 'H-bruggen'], en: ['H-bridge', 'H-bridges'] } },
  hvdc: { nl: ['HVDC', 'gelijkstroom met hoge spanning', 'Stroom over heel lange kabels als gelijkstroom met een hoge spanning, vooral onder de zee.', 'High-Voltage Direct Current. Een kabel onder water moet bij wisselstroom steeds geladen en geleegd worden; bij gelijkstroom niet. De NorNed-kabel naar Noorwegen is 580 kilometer lang en werkt met 450 000 volt.'], w: { nl: ['HVDC'], en: ['HVDC'] } },
  mppt: { nl: ['MPPT', 'het beste punt zoeken', 'Hoe een omvormer steeds het punt zoekt waar een zonnepaneel het meeste vermogen levert.', 'Maximum Power Point Tracking. De omvormer verschuift de spanning een klein beetje en kijkt of spanning maal stroom groter wordt (perturb and observe), vele keren per seconde.'], w: { nl: ['MPPT'], en: ['MPPT'] } },
};

export const ENERGIE_VAK_VAKTERMEN_EN: Record<string, VaktermText> = {
  inwendigeweerstand: ['Internal resistance', 'resistance inside the battery', 'The small resistance inside a battery. The more current you draw, the more voltage is lost there as heat.', 'Voltage at the terminals = voltage inside − current × internal resistance. A cold or old battery has a bigger internal resistance, which is why the voltage drops further at a current peak.'],
  hbrug: ['H-bridge', 'four switches around a motor', 'A circuit of four switches that lets a motor run forwards and backwards, without disconnecting anything.', 'Two diagonally opposite switches closed: the motor turns one way. Both on one side closed is a short circuit, which is why the controller waits briefly with everything off when switching over (dead time).'],
  hvdc: ['HVDC', 'high-voltage direct current', 'Power over very long cables as direct current at a high voltage, especially under the sea.', 'High-Voltage Direct Current. With alternating current a cable under water has to be filled and emptied all the time; with direct current it does not. The NorNed cable to Norway is 580 kilometres long and runs on 450,000 volts.'],
  mppt: ['MPPT', 'finding the best point', 'How an inverter keeps looking for the point where a solar panel delivers the most power.', 'Maximum Power Point Tracking. The inverter shifts the voltage a tiny bit and checks whether voltage times current gets bigger (perturb and observe), many times per second.'],
};
