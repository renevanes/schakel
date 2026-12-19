import { codeles } from '../../codeles';
import { KIT_LOCK, P, lv, v } from './hulp';
import { isImage } from '../../../code-core';

export default codeles({
  slug: 'codeslot', hoofdstuk: 'alarm', kit: KIT_LOCK, invoer: ['A', 'B'],
  titel: ['Het codeslot', 'The code lock'],
  doel: ['Maak een slot dat alleen opengaat met de geheime code: twee keer A en dan B.', 'Make a lock that only opens with the secret code: A twice and then B.'],
  wat: ['De servo is de grendel. Met A tik je de code in, met B probeer je het slot. Klopt de code niet, dan blijft het dicht en begin je opnieuw.', 'The servo is the bolt. With A you tap in the code, with B you try the lock. If the code is wrong, it stays shut and you start again.'],
  leer: ['Een variabele telt wat je intikt; bij B vergelijk je dat met de code.', 'A variable counts what you tap in; on B you compare it with the code.'],
  stappen: [
    { text: ['Zet in Bij start: Draai servo op aansluiting 2 naar 0 graden.', 'Put in On start: Turn servo on pin 2 to 0 degrees.'], why: ['Het slot begint dicht.', 'The lock starts shut.'] },
    { text: ['Zet in Bij knop A: Verhoog code met 1.', 'Put in On button A: Change code by 1.'], why: ['Het bordje telt hoe vaak je op A drukt.', 'The board counts how often you press A.'] },
    { text: ['Zet in Bij knop B een Als … anders met de vraag: code = 2. Bij dan: servo naar 90 en plaatje Ja. Bij anders: servo naar 0 en plaatje Nee.', 'In On button B put an If … else with the question: code = 2. Under then: servo to 90 and picture Yes. Under else: servo to 0 and picture No.'], why: ['Twee keer A is de juiste code.', 'A twice is the right code.'] },
    { text: ['Zet onder de Als … anders, nog in Bij knop B: Zet code op 0.', 'Below the If … else, still in On button B: Set code to 0.'], why: ['Na elke poging begin je opnieuw met tellen.', 'After every try you start counting again.'] },
  ],
  snap: ['Het slot onthoudt wat je hebt ingetikt en vergelijkt het pas als je B drukt. Na elke poging wordt de teller weer 0, anders kon je gewoon blijven drukken tot het klopt. Echte codesloten werken net zo, alleen met meer knoppen en een langere code.', 'The lock remembers what you tapped in and only compares it when you press B. After every try the counter goes back to 0, otherwise you could just keep pressing until it matches. Real code locks work the same way, only with more buttons and a longer code.'],
  uitdaging: ['Laat het slot na drie foute pogingen een minuut lang niets doen.', 'Make the lock do nothing for a minute after three wrong tries.'],
  echt: ['Druk A, A, B: de grendel draait open. Druk A, B: hij blijft dicht en je ziet een kruis.', 'Press A, A, B: the bolt turns open. Press A, B: it stays shut and you see a cross.'],
  niveaus: lv(
    ['Een toestand bijhouden in een variabele en die bij een gebeurtenis controleren.', 'Keeping a state in a variable and checking it on an event.'],
    ['Dit is een kleine toestandsmachine: de teller is de toestand, A maakt hem hoger, B controleert en zet hem terug. Met alleen tellen is de code makkelijk te raden; echte sloten onthouden de volgorde.', 'This is a small state machine: the counter is the state, A increases it, B checks and resets it. With counting alone the code is easy to guess; real locks remember the order.'],
    ['Toestandsmachine met reset; overweeg een volgorde-buffer en een vertraging tegen raden.', 'State machine with reset; consider a sequence buffer and a delay against guessing.'],
    ['Met n pogingen per minuut en een code van k tekens uit 2 symbolen zijn er 2^k mogelijkheden; een vertraging na fouten (rate limiting) maakt raden onpraktisch. Sla een volgorde op als getal: code = code × 2 + knop.', 'With n tries per minute and a code of k characters from 2 symbols there are 2^k possibilities; a delay after mistakes (rate limiting) makes guessing impractical. Store a sequence as a number: code = code × 2 + button.'],
  ),
  oplossing: P({ start: [{ k: 'servo', p: 2, hoek: 0 }], knopA: [{ k: 'verhoog', n: 'code', e: { k: 'getal', v: 1 } }], knopB: [{ k: 'als', c: { k: 'vergelijk', op: '=', a: { k: 'var', n: 'code' }, b: { k: 'getal', v: 2 } }, dan: [{ k: 'servo', p: 2, hoek: 90 }, { k: 'plaatje', p: 'ja' }], anders: [{ k: 'servo', p: 2, hoek: 0 }, { k: 'plaatje', p: 'nee' }] }, { k: 'zet', n: 'code', e: { k: 'getal', v: 0 } }] }),
  controle: (fresh) => {
    const r = fresh(), angle = () => r.board.servo[2]; r.advance(100);
    const tap = (keys: string) => { for (const k of keys) { r.press(k as 'A' | 'B'); r.advance(200); } };
    tap('AB');
    if (angle() === 90) return ['Met A, B gaat het slot al open. De code is twee keer A: vergelijk code met 2.', 'With A, B the lock already opens. The code is A twice: compare code with 2.'];
    if (!isImage(r.board.leds, 'nee')) return ['Na een foute code zie ik geen kruis (Nee).', 'After a wrong code I see no cross (No).'];
    tap('AAB');
    if (angle() !== 90) return ['Na A, A, B gaat het slot niet open. Zet je code bij elke B weer op 0? Draai je de servo naar 90?', 'After A, A, B the lock does not open. Do you set code back to 0 on every B? Do you turn the servo to 90?'];
    if (!isImage(r.board.leds, 'ja')) return ['Het slot gaat open. Laat er ook Ja bij zien.', 'The lock opens. Also show Yes.'];
    tap('AAAB');
    return angle() === 0 ? null : ['Met drie keer A gaat het slot ook open. Alleen precies twee keer A mag.', 'With A three times the lock opens too. Only exactly two times A is allowed.'];
  },
  kern: [
    ["Een variabele telt wat je intikt.","A variable counts what you type in."],
    ["Bij de laatste knop vergelijk je dat met de geheime code.","At the last button you compare that with the secret code."],
    ["Klopt het niet, dan begin je weer bij nul.","If it does not match, you start again from zero."],
  ],
});
