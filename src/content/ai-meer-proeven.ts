/** De proefjes van de nieuwere delen van Hoe AI werkt en AI van binnen (21 dec 2026): sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal';

export const AI_MEER_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'ai-kern-p-plaatje': { soort: 'volgorde', stappen: [
    ["Je typt een zin", "You type a sentence"],
    ["De zin wordt omgezet in getallen", "The sentence is turned into numbers"],
    ["Het model begint met een vlak vol ruis", "The model starts with a surface full of noise"],
    ["Het haalt een stukje ruis weg, gestuurd door de zin", "It removes a bit of noise, steered by the sentence"],
    ["Dat herhaalt het tientallen keren", "It repeats that dozens of times"],
    ["Er staat een plaatje dat bij je zin past", "There is a picture that fits your sentence"],
  ] },
  'ai-kern-p-stem': { soort: 'sorteer', vraag: ["Helpt dit echt?", "Does this really help?"], bakken: [["Helpt echt", "Really helps"], ["Helpt niet", "Does not help"]], items: [
    [["Ophangen en zelf terugbellen", "Hanging up and calling back yourself"], 0],
    [["Horen dat het echt haar stem is", "Hearing that it really is her voice"], 1],
    [["Vragen naar het geheime familiewoord", "Asking for the secret family word"], 0],
    [["Het nummer op je scherm herkennen", "Recognising the number on your screen"], 1],
    [["Even wachten en iemand anders bellen", "Waiting a moment and calling someone else"], 0],
    [["Snel betalen omdat het dringend klinkt", "Paying quickly because it sounds urgent"], 1],
  ] },
  'ai-kern-p-filmpje': { soort: 'sorteer', vraag: ["Zegt dit iets?", "Does this say something?"], bakken: [["Zegt iets", "Says something"], ["Zegt weinig", "Says little"]], items: [
    [["Wie het filmpje als eerste deelde", "Who shared the video first"], 0],
    [["Hoe vaak het al gedeeld is", "How often it has been shared"], 1],
    [["Of een nieuwsbron het ook heeft", "Whether a news source also has it"], 0],
    [["Of het er scherp uitziet", "Whether it looks sharp"], 1],
    [["Een hand met te veel vingers", "A hand with too many fingers"], 0],
    [["Of het je boos of bang maakt", "Whether it makes you angry or scared"], 1],
  ] },
  'ai-kern-p-proberen': { soort: 'volgorde', stappen: [
    ["Het model ziet de stand van het spel", "The model sees the state of the game"],
    ["Het kiest een zet", "It chooses a move"],
    ["Het spel gaat verder tot het einde", "The game goes on to the end"],
    ["Het krijgt punten voor winst of verlies", "It gets points for winning or losing"],
    ["Zetten die tot winst leidden, krijgen meer kans", "Moves that led to winning get more chance"],
    ["Het begint aan het volgende potje", "It starts the next game"],
  ] },
  'ai-kern-p-auto': { soort: 'volgorde', stappen: [
    ["Camera’s en radar meten de omgeving", "Cameras and radar measure the surroundings"],
    ["Een netwerk herkent auto’s, fietsers en lijnen", "A network recognises cars, cyclists and lines"],
    ["Het voorspelt waar iedereen heen kan", "It predicts where everyone may go"],
    ["Het kiest een veilige route", "It chooses a safe route"],
    ["Het stuurt, geeft gas of remt", "It steers, accelerates or brakes"],
  ] },
  'ai-kern-p-robot': { soort: 'sorteer', vraag: ["Makkelijk of moeilijk voor een robot?", "Easy or hard for a robot?"], bakken: [["Makkelijk voor een computer", "Easy for a computer"], ["Moeilijk voor een robot", "Hard for a robot"]], items: [
    [["Een schaakpartij winnen", "Winning a game of chess"], 0],
    [["Een rijp ei uit een doos pakken", "Taking a ripe egg from a box"], 1],
    [["Duizend getallen optellen", "Adding up a thousand numbers"], 0],
    [["Een veter strikken", "Tying a shoelace"], 1],
    [["Een route over de kaart berekenen", "Calculating a route over the map"], 0],
    [["Een rommelige tafel afruimen", "Clearing a messy table"], 1],
  ] },
};
