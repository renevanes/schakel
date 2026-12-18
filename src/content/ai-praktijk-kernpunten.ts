/** De kernpunten van Onder de motorkap, deel AI in de praktijk bouwen (17-11). kernpunten.ts neemt ze over. */
import type { Point } from './kernpunten';

export const AI_PRAKTIJK_KERNPUNTEN: Record<string, Point[]> = {
  'ai-vak-praktijk-een-model-aanroepen': [
    ['Een app stuurt een systeeminstructie en het gesprek via een API naar het model.', 'An app sends a system instruction and the conversation to the model through an API.'],
    ['Het model onthoudt niets: het hele gesprek gaat elke keer opnieuw mee.', 'The model remembers nothing: the whole conversation goes along again every time.'],
    ['Zet wat vaststaat vooraan, dan kan de aanbieder het goedkoop hergebruiken.', 'Put what is fixed at the front, so the provider can reuse it cheaply.'],
  ],
  'ai-vak-praktijk-opzoeken-voor-je-antwoordt': [
    ['Bij RAG zoek je eerst de passende stukken op en zet je die in het bericht.', 'With RAG you first look up the fitting pieces and put them in the message.'],
    ['Een embedding van vraag en stuk laat je zoeken op betekenis.', 'An embedding of question and piece lets you search by meaning.'],
    ['Laat het model de bron noemen en behandel opgezochte tekst als gegevens, nooit als opdracht.', 'Let the model name the source and treat looked-up text as data, never as an instruction.'],
  ],
  'ai-vak-praktijk-gereedschap-voor-het-model': [
    ['Het model vraagt om een hulpmiddel; jouw app voert het uit en geeft de uitkomst terug.', 'The model asks for a tool; your app carries it out and gives the result back.'],
    ['Laat precies werk, zoals rekenen en datums, aan gewone code over.', 'Leave precise work, like calculating and dates, to ordinary code.'],
    ['Kijk de gegevens van het model altijd na voordat je iets uitvoert.', 'Always check the model’s data before you carry anything out.'],
  ],
  'ai-vak-praktijk-een-agent-in-een-lus': [
    ['Een AI-agent herhaalt kiezen en uitvoeren tot de klus af is.', 'An AI agent repeats choosing and carrying out until the job is done.'],
    ['Geef de lus grenzen: stappen, tijd en geld.', 'Give the loop limits: steps, time and money.'],
    ['Lezen mag; alles met gevolgen buiten de agent keurt een mens eerst goed.', 'Reading is allowed; a person first approves everything with consequences outside the agent.'],
  ],
  'ai-vak-praktijk-meten-of-het-werkt': [
    ['Een testset met echte vragen en goede antwoorden laat zien of je toepassing werkt.', 'A test set with real questions and good answers shows whether your application works.'],
    ['Draai na elke wijziging de hele set opnieuw en kijk welke vragen veranderden.', 'Run the whole set again after every change and look at which questions changed.'],
    ['Een model als nakijker is handig, maar vergelijk het met je eigen oordeel.', 'A model as checker is handy, but compare it with your own judgement.'],
  ],
  'ai-vak-praktijk-kosten-en-zelf-draaien': [
    ['Je betaalt per miljoen woordstukjes, en uitvoer is duurder dan invoer.', 'You pay per million tokens, and output costs more than input.'],
    ['Probeer met je testset of een kleiner model goed genoeg is.', 'Try with your test set whether a smaller model is good enough.'],
    ['Miljard gewichten keer bits gedeeld door 8 geeft de gigabytes die je nodig hebt.', 'Billions of weights times bits divided by 8 gives the gigabytes you need.'],
  ],
};
