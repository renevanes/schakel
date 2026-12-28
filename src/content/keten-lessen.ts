/**
 * Ketenlessen ("Van begin tot eind") en de verbindende energieles De slimme meter en je stroom thuis:
 * - net-een-tik-op-verstuur: van aanraakscherm tot telefoon van de ander (Netwerk en veiligheid)
 * - ai-een-vraag-aan-een-chatbot: van typen tot gecontroleerd antwoord (Hoe AI werkt)
 * - app-een-videogesprek: camera, microfoon, compressie, pakketjes en scherm (Hoe apparaten werken)
 * - app-de-slimme-meter: meten, terugleveren en het net in balans thuis (Hoe apparaten werken)
 * Teksten staan als [Nederlands, Engels].
 */
import type { Words } from './pc-lessen.ts';


/** Proefje keten-verstuur: de 6 schakels van een chatbericht in volgorde. */
export const VERSTUUR_STAPPEN: Words[] = [
  ['Het aanraakscherm merkt je vinger op de knop Verstuur', 'The touchscreen senses your finger on the Send button'],
  ['De letters van je bericht worden getallen in Unicode (UTF-8)', 'The letters of your message become numbers in Unicode (UTF-8)'],
  ['Je chatapp versleutelt het bericht met een sleutel voor de ontvanger', 'Your chat app encrypts the message with a key for the receiver'],
  ['Je telefoon stuurt de pakketjes via wifi-radiogolven naar de router', 'Your phone sends the packets over wifi radio waves to the router'],
  ['De pakketjes reizen door glasvezel langs een server naar het andere netwerk', 'The packets travel through fibre past a server to the other network'],
  ['De telefoon van de ander ontsleutelt het bericht en tekent de letters op het scherm', 'The other person’s phone decrypts the message and draws the letters on screen'],
];
export const VERSTUUR_START = [2, 0, 4, 1, 5, 3];

/** Proefje keten-chatbot: de 6 schakels van een vraag aan een chatbot in volgorde. */
export const CHATBOT_KETEN_STAPPEN: Words[] = [
  ['Je typt een vraag zonder wachtwoorden of privégegevens van anderen', 'You type a question without passwords or other people’s private details'],
  ['Je browser stuurt de vraag versleuteld als pakketjes naar het datacenter', 'Your browser sends the question encrypted as packets to the data centre'],
  ['Een programma knipt je zin in kleine stukjes (tokens) met elk een nummer', 'A program cuts your sentence into small pieces (tokens), each with a number'],
  ['Videokaarten rekenen miljarden vermenigvuldigingen uit om het volgende stukje te kiezen', 'Graphics cards calculate billions of multiplications to pick the next piece'],
  ['Het antwoord stroomt woord voor woord terug naar jouw scherm', 'The answer streams back to your screen word by word'],
  ['Jij leest het antwoord kritisch na en controleert feiten bij een betrouwbare bron', 'You read the answer critically and check facts against a reliable source'],
];
export const CHATBOT_KETEN_START = [3, 1, 5, 0, 4, 2];

/** Proefje videogesprek: de 6 schakels van een live videogesprek in volgorde. */
export const VIDEO_KETEN_STAPPEN: Words[] = [
  ['Camera en microfoon zetten licht en geluid om in elektrische signalen en getallen', 'Camera and microphone turn light and sound into electric signals and numbers'],
  ['Beeld en geluid worden ingepakt door alleen verschillen tussen beeldjes te bewaren', 'Video and sound are packed by keeping only changes between frames'],
  ['De ingepakte stukjes worden versleuteld en in korte pakketjes geknipt', 'The packed pieces are encrypted and cut into short packets'],
  ['De pakketjes reizen razendsnel via wifi of 5G en glasvezel naar de ander', 'The packets travel rapidly over wifi or 5G and fibre to the other person'],
  ['Een kleine buffer vangt haperingen op zonder het gesprek merkbaar te vertragen', 'A small buffer smooths out hiccups without noticeably delaying the conversation'],
  ['Het toestel van de ander pakt uit en zet geluid op de luidspreker en pixels op het scherm', 'The other device unpacks and puts sound on the speaker and pixels on the screen'],
];
export const VIDEO_KETEN_START = [4, 0, 2, 5, 1, 3];

/** Proefje slimme meter: helpt dit het stroomnet thuis in balans te houden? */
export const METER_KEUZES: { what: Words; helpt: boolean }[] = [
  { what: ['De wasmachine aanzetten op een zonnige middag als je eigen panelen stroom leveren', 'Running the washing machine on a sunny afternoon when your own panels supply power'], helpt: true },
  { what: ['De elektrische auto, kookplaat en droger allemaal tegelijk om zes uur ’s avonds aanzetten', 'Turning on the electric car charger, hob and dryer all at once at six in the evening'], helpt: false },
  { what: ['De auto rustig opladen in de nacht als het stroomnet veel ruimte over heeft', 'Charging the car calmly at night when the power grid has plenty of room left'], helpt: true },
  { what: ['Zonder te kijken steeds op het drukste uur van de dag alle apparaten starten', 'Starting every appliance at the busiest hour of the day without looking'], helpt: false },
  { what: ['Met de gegevens van de slimme meter sluipverbruik van oude apparaten opsporen', 'Using smart meter readings to track down standby waste from old devices'], helpt: true },
];

