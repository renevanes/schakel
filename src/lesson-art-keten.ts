/**
 * Tekeningen bij de Ketenlessen en De slimme meter (content/keten-lessen.ts).
 * viewBox 240 × 120, één tekening per uitlegkaart, in de stijl van de andere lestekeningen.
 */
import { tx } from './term-art';
import { lang } from './i18n';

type Words = readonly [nl: string, en: string];
type Art = readonly [caption: Words, svg: string];
const L = (nl: string, en: string): string => (lang === 'en' ? en : nl);
const box = (x: number, y: number, w: number, h: number, cls = 'paper'): string => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" class="' + cls + '"/>';
const arrow = (x1: number, y1: number, x2: number, y2: number): string => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" class="arrow"/>';
const lock = (x: number, y: number): string => '<path d="M' + (x - 6) + ' ' + y + 'v-6a6 6 0 0 1 12 0v6" class="w"/><rect x="' + (x - 9) + '" y="' + y + '" width="18" height="14" rx="3" class="lockbody"/>';

export const KETEN_ART: Record<string, Art[]> = {
  'net-een-tik-op-verstuur': [
    [
      ['Je vinger op het scherm wordt een tik voor de app en elke letter wordt een getal in Unicode.', 'Your finger on the screen becomes a tap for the app and every letter becomes a number in Unicode.'],
      box(18, 22, 62, 76, 'part') + tx(49, 52, L('Tot zo!', 'See you!'), 'mid tiny') + box(28, 66, 42, 18, 'chip') + tx(49, 78, L('Stuur', 'Send'), 'mid tiny chiptx') +
      arrow(86, 60, 118, 60) +
      box(124, 32, 98, 56, 'paper') + tx(173, 54, '84 111 116', 'mid tiny') + tx(173, 72, 'UTF-8', 'mid tiny'),
    ],
    [
      ['De app zet het bericht op slot en knipt het in genummerde pakketjes met een adres.', 'The app locks the message and cuts it into numbered packets with an address.'],
      lock(38, 52) + arrow(58, 60, 82, 60) +
      [0, 1, 2].map((i) => box(88 + i * 48, 36, 40, 48, i === 1 ? 'chip' : 'paper') + tx(108 + i * 48, 56, '#' + (i + 1), i === 1 ? 'mid tiny chiptx' : 'mid tiny') + tx(108 + i * 48, 72, 'IP', i === 1 ? 'mid tiny chiptx' : 'mid tiny')).join(''),
    ],
    [
      ['Dezelfde bits reizen eerst als radiogolf via wifi en daarna als lichtflits door glasvezel.', 'The same bits travel first as a radio wave over wifi and then as flashes of light through fibre.'],
      box(14, 38, 46, 44, 'part') + tx(37, 64, 'Wifi', 'mid tiny') +
      '<path d="M68 50a14 14 0 0 1 0 20M76 44a22 22 0 0 1 0 32" class="w"/>' +
      box(94, 38, 48, 44, 'chip') + tx(118, 64, 'Router', 'mid tiny chiptx') +
      arrow(146, 60, 178, 60) +
      box(184, 38, 44, 44, 'paper') + tx(206, 64, L('Glas', 'Fibre'), 'mid tiny'),
    ],
    [
      ['Aan de andere kant ontsleutelt de telefoon de pakketjes en lichten de pixels op het scherm op.', 'At the other end the phone decrypts the packets and lights up the pixels on screen.'],
      box(16, 36, 56, 48, 'paper') + tx(44, 64, '01101', 'mid tiny') +
      arrow(76, 60, 102, 60) + lock(118, 52) + arrow(134, 60, 158, 60) +
      box(164, 22, 62, 76, 'part') + tx(195, 56, L('Tot zo!', 'See you!'), 'mid tiny') + tx(195, 76, '✓', 'mid ok'),
    ],
  ],
  'ai-een-vraag-aan-een-chatbot': [
    [
      ['Je vraag reist versleuteld als pakketjes van jouw apparaat naar servers in een datacenter.', 'Your question travels encrypted as packets from your device to servers in a data centre.'],
      box(16, 34, 60, 48, 'part') + tx(46, 62, L('Vraag', 'Prompt'), 'mid tiny') +
      arrow(82, 58, 158, 58) + lock(120, 42) +
      box(164, 24, 60, 68, 'chip') + tx(194, 54, L('Data-', 'Data'), 'mid tiny chiptx') + tx(194, 68, L('center', 'centre'), 'mid tiny chiptx'),
    ],
    [
      ['Eerst wordt je zin geknipt in tokens met nummers, daarna wegen lagen met aandacht het verband.', 'First your sentence is cut into numbered tokens, then layers with attention weigh their links.'],
      ['Wat', 'is', 'AI', '?'].map((w, i) => box(14 + i * 54, 20, 46, 26, 'paper') + tx(37 + i * 54, 37, w, 'mid tiny')).join('') +
      arrow(120, 50, 120, 68) +
      box(40, 72, 160, 32, 'chip') + tx(120, 92, L('Aandacht + lagen', 'Attention + layers'), 'mid tiny chiptx'),
    ],
    [
      ['Videokaarten doen miljarden sommen per antwoord en vragen daarbij flink stroom en koeling.', 'Graphics cards run billions of sums per answer and need plenty of power and cooling.'],
      [0, 1, 2].map((i) => box(22 + i * 44, 28, 36, 56, 'chip') + tx(40 + i * 44, 60, 'GPU', 'mid tiny chiptx')).join('') +
      arrow(156, 56, 176, 56) +
      box(180, 26, 46, 28, 'paper') + tx(203, 44, 'kWh', 'mid tiny') +
      box(180, 62, 46, 28, 'paper') + tx(203, 80, L('Koel', 'Cool'), 'mid tiny'),
    ],
    [
      ['Het antwoord komt woord voor woord terug, maar de mens blijft de laatste schakel die controleert.', 'The answer comes back word by word, yet the person stays the final link who checks it.'],
      box(16, 32, 72, 54, 'paper') + tx(52, 56, L('Antwoord', 'Answer'), 'mid tiny') + tx(52, 72, '...', 'mid small') +
      arrow(94, 59, 134, 59) +
      box(140, 32, 84, 54, 'chip') + tx(182, 54, L('Jij checkt', 'You check'), 'mid tiny chiptx') + tx(182, 72, '✓', 'mid chiptx'),
    ],
  ],
  'app-een-videogesprek': [
    [
      ['Camera en microfoon zetten licht en stem tegelijk om in miljoenen getallen per seconde.', 'Camera and microphone turn light and voice into millions of numbers per second at once.'],
      box(18, 22, 68, 34, 'part') + tx(52, 43, 'Camera', 'mid tiny') +
      box(18, 64, 68, 34, 'part') + tx(52, 85, L('Mic', 'Mic'), 'mid tiny') +
      arrow(92, 39, 134, 54) + arrow(92, 81, 134, 66) +
      box(140, 34, 84, 52, 'chip') + tx(182, 56, '010101', 'mid tiny chiptx') + tx(182, 72, '1+ Gbit/s', 'mid tiny chiptx'),
    ],
    [
      ['Door vooral veranderingen in het beeld op te sturen krimpt de videostroom enorm.', 'By sending mainly changes in the picture, the video stream shrinks hugely.'],
      box(16, 24, 66, 68, 'paper') + tx(49, 54, L('Heel', 'Full'), 'mid tiny') + tx(49, 70, L('beeld', 'frame'), 'mid tiny') +
      arrow(86, 58, 108, 58) +
      box(112, 32, 48, 52, 'chip') + tx(136, 62, 'Codec', 'mid tiny chiptx') +
      arrow(164, 58, 184, 58) +
      box(188, 38, 38, 40, 'paper') + tx(207, 62, L('Δ', 'Δ'), 'mid small'),
    ],
    [
      ['Een live gesprek kiest snelheid: één gemist pakketje wordt liever overgeslagen dan lang gewacht.', 'A live call chooses speed: one missed packet is skipped rather than causing a long wait.'],
      [1, 2, 4, 5].map((n, i) => box(18 + i * 52, 38, 42, 40, n === 4 ? 'chip' : 'paper') + tx(39 + i * 52, 62, '#' + n, n === 4 ? 'mid tiny chiptx' : 'mid tiny')).join('') +
      tx(120, 102, L('#3 gemist: gewoon door', '#3 lost: keep going'), 'mid tiny'),
    ],
    [
      ['Aan de andere kant komen beeld en geluid precies tegelijk weer op scherm en luidspreker.', 'At the other end picture and sound return to screen and speaker at the exact same moment.'],
      box(16, 34, 60, 52, 'chip') + tx(46, 64, L('Uitpak', 'Decode'), 'mid tiny chiptx') +
      arrow(82, 50, 128, 36) + arrow(82, 70, 128, 84) +
      box(134, 18, 90, 34, 'paper') + tx(179, 39, L('Scherm', 'Screen'), 'mid tiny') +
      box(134, 68, 90, 34, 'paper') + tx(179, 89, L('Geluid', 'Speaker'), 'mid tiny'),
    ],
  ],
  'app-de-slimme-meter': [
    [
      ['De slimme meter telt zowel stroom die je gebruikt als zonnestroom die terug de straat in gaat.', 'The smart meter counts both power you use and solar power going back into the street.'],
      box(14, 34, 58, 50, 'paper') + tx(43, 63, L('Net', 'Grid'), 'mid tiny') +
      arrow(76, 48, 100, 48) + arrow(100, 72, 76, 72) +
      box(104, 24, 58, 72, 'chip') + tx(133, 56, 'kWh', 'mid tiny chiptx') + tx(133, 72, '← →', 'mid tiny chiptx') +
      arrow(166, 58, 186, 58) +
      box(190, 34, 38, 50, 'part') + tx(209, 63, L('Huis', 'Home'), 'mid tiny'),
    ],
    [
      ['Via het lokale P1-poortje lees je je actuele verbruik direct uit zonder cloud.', 'Through the local P1 port you read your live electricity use directly without a cloud.'],
      box(18, 28, 66, 64, 'chip') + tx(51, 56, L('Meter', 'Meter'), 'mid tiny chiptx') + tx(51, 72, 'P1', 'mid tiny chiptx') +
      arrow(88, 60, 120, 60) +
      box(124, 36, 42, 48, 'paper') + tx(145, 64, 'ESP', 'mid tiny') +
      arrow(170, 60, 188, 60) +
      box(192, 28, 36, 64, 'part') + tx(210, 64, 'W', 'mid small'),
    ],
    [
      ['Als veel buren tegelijk laden of terugleveren, raakt de kabel in de straat vol.', 'When many neighbours charge or export at once, the street cable gets crowded.'],
      [0, 1, 2].map((i) => box(18, 16 + i * 32, 58, 24, 'paper') + tx(47, 32 + i * 32, L('Huis ', 'Home ') + (i + 1), 'mid tiny') + arrow(80, 28 + i * 32, 122, 58)).join('') +
      box(128, 36, 94, 46, 'part') + tx(175, 56, L('Spitsuur', 'Peak hour'), 'mid tiny') + tx(175, 72, '> 253 V', 'mid tiny'),
    ],
    [
      ['Slim sturen gebruikt stroom als de zon schijnt of ’s nachts als het rustig is op het net.', 'Smart steering uses power when the sun shines or at night when the grid is quiet.'],
      box(16, 26, 96, 66, 'paper') + tx(64, 52, L('Zon / nacht', 'Sun / night'), 'mid tiny') + tx(64, 74, '✓', 'mid ok') +
      arrow(116, 59, 134, 59) +
      box(138, 26, 86, 66, 'chip') + tx(181, 54, L('In balans', 'Balanced'), 'mid tiny chiptx') + tx(181, 72, '50 Hz', 'mid tiny chiptx'),
    ],
  ],
};
