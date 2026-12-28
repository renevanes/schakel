/** De proefjes van Netwerk en internet, deel Wachttijd op internet (13-14). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const WACHTTIJD_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'net-heen-en-terug-p': { soort: 'volgorde', stappen: [
    ["Het adres van de website opzoeken", "Look up the website’s address"],
    ["De twee computers begroeten elkaar", "The two computers greet each other"],
    ["Samen een geheime sleutel afspreken", "Agree on a secret key together"],
    ["Om de pagina vragen", "Ask for the page"],
    ["De eerste letters verschijnen", "The first letters appear"],
  ] },
  'net-breed-is-niet-snel-p': { soort: 'sorteer', vraag: ["Wat telt hier het zwaarst?", "What counts most here?"], bakken: [["Breedte", "Width"], ["Korte wachttijd", "Short delay"]], items: [
    [["Een groot spel downloaden", "Downloading a large game"], 0],
    [["Schieten in een online spel", "Shooting in an online game"], 1],
    [["Een videogesprek met je oma", "A video call with your gran"], 1],
    [["Alle foto’s in de cloud zetten", "Putting all your photos in the cloud"], 0],
    [["Een graafmachine op afstand besturen", "Controlling a digger remotely"], 1],
    [["Een film in 4K streamen", "Streaming a film in 4K"], 0],
  ] },
  'net-wachtrij-en-drukte-p': { soort: 'sorteer', vraag: ["Helpt dit tegen het haperen?", "Does this help against the stuttering?"], bakken: [["Dit helpt", "This helps"], ["Dit helpt niet", "This does not help"]], items: [
    [["Het gesprek voorrang geven in de router", "Giving the call priority in the router"], 0],
    [["Meer geheugen voor de wachtrij", "More memory for the queue"], 1],
    [["De video ’s nachts versturen", "Sending the video at night"], 0],
    [["Een langzamer tempo voor de video instellen", "Setting a slower pace for the video"], 0],
    [["Een groter scherm kopen", "Buying a larger screen"], 1],
    [["Harder praten", "Talking louder"], 1],
  ] },
  'net-haperen-en-opvangen-p': { soort: 'sorteer', vraag: ["Er raakt een pakketje kwijt. Wat doe je?", "A packet gets lost. What do you do?"], bakken: [["Opnieuw vragen", "Ask again"], ["Overslaan en doorgaan", "Skip and go on"]], items: [
    [["Een foto downloaden", "Downloading a photo"], 0],
    [["Een telefoongesprek", "A phone call"], 1],
    [["Geld overmaken", "Transferring money"], 0],
    [["De plek van een speler in een spel", "A player’s position in a game"], 1],
    [["Een update installeren", "Installing an update"], 0],
    [["Live beeld van een drone tijdens het vliegen", "Live pictures from a drone in flight"], 1],
  ] },
};
