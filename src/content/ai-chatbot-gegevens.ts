/**
 * Wat je wel en niet in een chatbot zet (plan Schakel voor ondernemingen, René 17 dec 2026): een kijkles in het AI-pad,
 * deel Verantwoord gebruiken. Waar je tekst heen gaat, wie hem kan lezen en hoe je een vraag stelt zonder iets geheims te delen.
 * De voorbeelden gelden op het werk en thuis. Teksten als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';


/** Het proefje: wat doe je met deze tekst? */
export const DELEN_KEUZES: Words[] = [['Gewoon vragen', 'Just ask'], ['Eerst kaal maken', 'Strip it first'], ['Niet in de chatbot', 'Not in the chatbot']];
export const DELEN_TEKSTEN: { what: Words; right: number }[] = [
  { what: ['Hoe schrijf je een vriendelijke mail om een afspraak te verzetten?', 'How do you write a friendly email to move an appointment?'], right: 0 },
  { what: ['Een klacht van een klant, met naam, adres en ordernummer, om een antwoord te laten schrijven', 'A complaint from a customer, with name, address and order number, to have a reply written'], right: 1 },
  { what: ['Het wachtwoord van het klantensysteem, om te vragen of het sterk genoeg is', 'The password of the customer system, to ask whether it is strong enough'], right: 2 },
  { what: ['Wat een rekenregel in je rekenblad doet, zonder de cijfers erbij', 'What a formula in your spreadsheet does, without the figures'], right: 0 },
  { what: ['Een verslag van een overleg met de namen van collega’s, om samen te vatten', 'Minutes of a meeting with the names of colleagues, to summarise'], right: 1 },
  { what: ['De ziekmelding van een collega, om er een planning bij te maken', 'A colleague’s sick note, to make a schedule around it'], right: 2 },
  { what: ['Cijfers van een plan dat nog geheim is, om er een presentatie van te maken', 'Figures of a plan that is still secret, to turn into a presentation'], right: 2 },
];

