/** De proefjes van Beveiliging, deel Oplichting en je telefoon (39-5). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const OPLICHTING_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'net-nepmedewerker-bank-p': { soort: 'sorteer', vraag: ["Zou een echte bank dit doen?", "Would a real bank do this?"], bakken: [["Kan echt zijn", "Could be real"], ["Altijd nep", "Always fake"]], items: [
    [["Zet uw spaargeld even op onze kluisrekening", "Put your savings in our safe account for a moment"], 1],
    [["Hang gerust op en bel ons zelf terug", "Feel free to hang up and call us back yourself"], 0],
    [["Een koerier haalt zo uw pas op", "A courier will collect your card shortly"], 1],
    [["We hebben een vreemde betaling tegengehouden", "We have stopped an odd payment"], 0],
    [["Lees de code voor die u net kreeg", "Read out the code you just received"], 1],
    [["Vertel dit gesprek aan niemand", "Do not tell anyone about this call"], 1],
  ] },
  'net-valse-factuur-p': { soort: 'volgorde', stappen: [
    ["Je merkt dat het rekeningnummer anders is dan vorige maand", "You notice the account number differs from last month"],
    ["Je legt de betaling stil", "You put the payment on hold"],
    ["Je zoekt het telefoonnummer in je eigen administratie", "You look up the phone number in your own records"],
    ["Je belt de leverancier en vraagt of de wijziging klopt", "You call the supplier and ask whether the change is right"],
    ["Een collega kijkt mee en keurt de betaling goed", "A colleague checks it and approves the payment"],
  ] },
  'net-nummer-gestolen-p': { soort: 'sorteer', vraag: ["Krijgt de dief dit?", "Does the thief get this?"], bakken: [["Ja, wel", "Yes"], ["Nee, niet", "No"]], items: [
    [["Een inlogcode per sms", "A login code by text message"], 0],
    [["De foto’s op jouw toestel", "The photos on your phone"], 1],
    [["Een telefoontje van je tandarts", "A call from your dentist"], 0],
    [["De code in je code-app", "The code in your code app"], 1],
    [["Een voorgelezen code via een belletje", "A code read out in a phone call"], 0],
    [["Je toegangssleutel", "Your passkey"], 1],
  ] },
  'net-wat-een-app-mag-p': { soort: 'sorteer', vraag: ["Past deze vraag bij de app?", "Does this question fit the app?"], bakken: [["Past erbij", "It fits"], ["Vreemde vraag", "Odd question"]], items: [
    [["Een app om te videobellen wil je camera gebruiken", "A video calling app wants to use your camera"], 0],
    [["Een rekenmachine wil je contacten lezen", "A calculator wants to read your contacts"], 1],
    [["Een kaartenapp wil je plek weten terwijl je hem gebruikt", "A map app wants your location while you use it"], 0],
    [["Een spelletje wil je scherm kunnen bedienen", "A game wants to be able to control your screen"], 1],
    [["Een zaklamp wil je microfoon gebruiken", "A torch wants to use your microphone"], 1],
    [["Een app om bonnetjes te scannen wil één foto maken", "An app for scanning receipts wants to take one photo"], 0],
  ] },
  'net-telefoon-kwijt-p': { soort: 'volgorde', stappen: [
    ["Je zet het toestel op afstand op slot", "You lock the phone remotely"],
    ["Je laat je simkaart blokkeren", "You have your SIM card blocked"],
    ["Je belt je bank", "You call your bank"],
    ["Je verandert het wachtwoord van je mail", "You change the password of your mail"],
    ["Je doet aangifte met het nummer van je toestel", "You report it to the police with your phone’s number"],
  ] },
};
