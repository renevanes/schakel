/**
 * Vaktermen uit Onder de motorkap, deel AI in de praktijk bouwen (plan verdieping, 18 dec 2026).
 * VAKTERMEN in ../vaktermen.ts neemt de Nederlandse op, vaktermenEn in ../en-vaktermen.ts de Engelse.
 */
import type { Vakterm, VaktermText } from '../vaktermen.ts';

export const AI_PRAKTIJK_VAKTERMEN: Record<string, Vakterm> = {
  rag: { nl: ['RAG', 'eerst opzoeken, dan antwoorden', 'Je zoekt eerst de stukken tekst op die bij de vraag passen en zet ze in het bericht. Het taalmodel antwoordt dan uit die tekst, met bron.', 'Retrieval-augmented generation. Documenten in stukken knippen, per stuk een embedding maken, bij een vraag de dichtstbijzijnde stukken zoeken (vaak samen met gewoon woordzoeken) en die in de prompt zetten.'], w: { nl: ['RAG'], en: ['RAG'] } },
  systeeminstructie: { nl: ['Systeeminstructie', 'vaste opdracht vooraf', 'De vaste tekst die een app bovenaan elk bericht aan een taalmodel zet: wie het model is en hoe het moet antwoorden. De gebruiker ziet hem niet.', 'Ook wel system prompt. Een verzoek, geen slot: een model volgt hem meestal, en met slimme vragen komt hij vaak boven water. Zet er dus geen geheimen in.'], w: { nl: ['systeeminstructie', 'systeeminstructies'], en: ['system instruction', 'system instructions'] } },
};

export const AI_PRAKTIJK_VAKTERMEN_EN: Record<string, VaktermText> = {
  rag: ['RAG', 'look up first, then answer', 'You first look up the pieces of text that fit the question and put them in the message. The language model then answers from that text, with a source.', 'Retrieval-augmented generation. Cut documents into pieces, make an embedding per piece, at a question search for the nearest pieces (often together with ordinary word search) and put them in the prompt.'],
  systeeminstructie: ['System instruction', 'fixed instruction up front', 'The fixed text an app puts at the top of every message to a language model: who the model is and how it should answer. The user does not see it.', 'Also called system prompt. A request, not a lock: a model usually follows it, and with clever questions it often comes to the surface. So do not put secrets in it.'],
};
