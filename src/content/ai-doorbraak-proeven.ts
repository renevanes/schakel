/** De proefjes van AI en de wereld, deel Hoe AI doorbrak (62-8). Sorteer- en volgordespellen uit een beschrijving (proefSpel in src/proef-spel.ts). */
import type { Proef } from './pad-verhaal.ts';

export const AI_DOORBRAAK_PROEVEN: Record<string, Extract<Proef, { soort: 'sorteer' | 'volgorde' }>> = {
  'ai-hist-van-regels-naar-kansen-p': { soort: 'sorteer', vraag: ["Meer kans op spam, of op gewone post?", "More likely spam, or ordinary mail?"], bakken: [["Spam", "Spam"], ["Gewone post", "Ordinary mail"]], items: [
    [["U heeft gewonnen! Klik binnen 24 uur", "You have won! Click within 24 hours"], 0],
    [["Tot zaterdag bij de training", "See you on Saturday at training"], 1],
    [["GRATIS geld, geen risico", "FREE money, no risk"], 0],
    [["De foto’s van het feest van oma", "The photos of grandma’s party"], 1],
    [["Goedkope horloges, alleen vandaag", "Cheap watches, only today"], 0],
    [["Kun je mijn verslag even nalezen?", "Could you read through my report?"], 1],
  ] },
  'ai-hist-spelletjes-als-meetlat-p': { soort: 'sorteer', vraag: ["Kennis van mensen, of zelf geleerd?", "Knowledge from people, or learned by itself?"], bakken: [["Van mensen", "From people"], ["Zelf geleerd", "Learned by itself"]], items: [
    [["Grootmeesters vertellen Deep Blue wat een loper waard is", "Grandmasters tell Deep Blue what a bishop is worth"], 0],
    [["AlphaZero speelt alleen tegen zichzelf", "AlphaZero only plays against itself"], 1],
    [["Watson zoekt in boeken en Wikipedia", "Watson searches books and Wikipedia"], 0],
    [["AlphaGo kijkt eerst naar 30 miljoen zetten van spelers", "AlphaGo first looks at 30 million moves by players"], 0],
    [["Een offer in schaken dat geen programma kende", "A sacrifice in chess that no program knew"], 1],
    [["Het damprogramma stelt zijn getallen bij na elke partij", "The draughts program adjusts its numbers after every game"], 1],
  ] },
  'ai-hist-de-fotowedstrijd-p': { soort: 'volgorde', stappen: [
    ["Li wil meer voorbeelden in plaats van slimmere regels", "Li wants more examples instead of smarter rules"],
    ["Thuiswerkers kijken 160 miljoen foto’s na", "Home workers check 160 million photos"],
    ["De wedstrijd met 1.000 soorten begint", "The contest with 1,000 kinds begins"],
    ["AlexNet wint met grote voorsprong", "AlexNet wins by a wide margin"],
    ["De wedstrijd stopt, want de meetlat is vol", "The contest stops, because the yardstick is full"],
  ] },
  'ai-hist-van-vertalen-naar-chatten-p': { soort: 'volgorde', stappen: [
    ["Elk woord krijgt een plek als rij getallen", "Every word gets a place as a row of numbers"],
    ["Een vertaalnetwerk leert terugkijken met aandacht", "A translation network learns to look back with attention"],
    ["De transformer kijkt naar alle woorden tegelijk", "The transformer looks at all words at once"],
    ["GPT-3 kan dingen waar niemand hem voor trainde", "GPT-3 can do things nobody trained it for"],
    ["Mensen leren het model om netjes te antwoorden: ChatGPT", "People teach the model to answer politely: ChatGPT"],
  ] },
  'ai-hist-van-praten-naar-doen-p': { soort: 'sorteer', vraag: ["Voor 1990 of na 2010?", "Before 1990 or after 2010?"], bakken: [["Voor 1990", "Before 1990"], ["Na 2010", "After 2010"]], items: [
    [["ELIZA stelt je vragen terug", "ELIZA asks you questions back"], 0],
    [["Een chatbot die veel gelezen heeft geeft antwoord", "A chatbot that has read a lot gives an answer"], 1],
    [["Shakey maakt een plan om een blok te duwen", "Shakey makes a plan to push a block"], 0],
    [["Een agent schrijft en test zelf een programma", "An agent writes and tests a program itself"], 1],
    [["Een net van Hopfield vult een vlekkerig plaatje aan", "A Hopfield net completes a smudged picture"], 0],
    [["Een diffusiemodel maakt een beeld uit ruis", "A diffusion model makes an image from noise"], 1],
  ] },
};
