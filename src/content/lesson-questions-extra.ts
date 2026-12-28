import type { BilingualQuestion } from '../question-core.ts';

const opt = (id: string, nl: string, en: string) => ({ id, text: [nl, en] as const });

/** Extra vraagvormen oefenen de kern van een bestaande les, zonder een tweede vrageninterface. */
export const extraLessonQuestions: Readonly<Record<string, readonly BilingualQuestion[]>> = {
  'ai-een-neuron': [{
    id: 'neuron-volgorde-bijdragen',
    kind: 'order',
    prompt: ['Zet de vier stappen van het neuron in de juiste volgorde.', 'Put the neuron’s four steps in the correct order.'],
    explain: ['Elke ingang levert eerst een bijdrage. Het neuron telt die bijdragen op en vergelijkt de som met de drempel.', 'Each input first makes a contribution. The neuron adds the contributions and compares the total with the threshold.'],
    options: [
      opt('read', 'Lees de ingangen', 'Read the inputs'),
      opt('weight', 'Vermenigvuldig elke ingang met zijn gewicht', 'Multiply each input by its weight'),
      opt('add', 'Tel de bijdragen op', 'Add the contributions'),
      opt('threshold', 'Vergelijk de som met de drempel', 'Compare the total with the threshold'),
    ],
    answer: ['read', 'weight', 'add', 'threshold'],
  }],
  'ai-oefenen-en-toetsen': [{
    id: 'eerlijk-toetsen-tekeningen',
    kind: 'multiple',
    prompt: ['Welke twee keuzes maken je test met getekende cijfers nuttiger?', 'Which two choices make your handwritten digit test more useful?'],
    explain: ['Een toets laat zien hoe het model omgaat met onbekende voorbeelden. Met meerdere tekenstijlen test je breder dan met één soort handschrift.', 'A test shows what the model does with unfamiliar examples. A variety of drawing styles gives you a broader test than one person’s handwriting.'],
    options: [
      opt('held-out', 'Houd toetskaarten buiten de training', 'Keep the test cards out of training'),
      opt('variety', 'Gebruik verschillende tekenstijlen', 'Use different drawing styles'),
      opt('remove', 'Haal fouten uit de uitslag', 'Remove mistakes from the results'),
      opt('repeat', 'Toets alleen met de oefenkaarten', 'Test only with the training cards'),
    ],
    answer: ['held-out', 'variety'],
  }],
  'ai-geheugen-en-verzinnen': [{
    id: 'controle-nog-niet-gedaan',
    kind: 'multiple',
    prompt: ['Wanneer is de bewering nog niet gecontroleerd? Kies twee.', 'When is the claim still unverified? Choose two.'],
    explain: ['Een stellige formulering of een link is geen bewijs. Open de bron en controleer of die dezelfde bewering ondersteunt.', 'A confident tone or a link is not evidence. Open the source and check that it supports the same claim.'],
    options: [
      opt('certain', 'De chatbot zegt: “Ik weet het zeker”', 'The chatbot says: “I’m certain”'),
      opt('unread', 'Er is een bronlink, maar je hebt hem niet geopend', 'There is a source link, but you have not opened it'),
      opt('original', 'Je hebt in de oorspronkelijke tabel hetzelfde cijfer gevonden', 'You found the same figure in the original table'),
      opt('records', 'Je hebt de datum zelf teruggevonden in het officiële archief', 'You found the date yourself in the official archive'),
    ],
    answer: ['certain', 'unread'],
  }],
  'ai-slim-en-veilig': [{
    id: 'uitleg-vragen-zonder-privedata',
    kind: 'order',
    prompt: ['Je wilt AI om uitleg vragen over een brief. Zet de veilige stappen in volgorde.', 'You want to ask AI to explain a letter. Put the safe steps in order.'],
    explain: ['Schrijf eerst op wat je wilt weten. Laat privégegevens weg vóór je iets deelt, en controleer het antwoord voordat je erop vertrouwt.', 'First write down what you want to know. Leave out private data before sharing anything, and verify the answer before relying on it.'],
    options: [
      opt('goal', 'Bepaal wat je wilt weten', 'Decide what you want to know'),
      opt('redact', 'Schrijf je vraag zonder privégegevens', 'Write your question without private data'),
      opt('ask', 'Stel die vraag aan de chatbot', 'Ask the chatbot that question'),
      opt('verify', 'Controleer het antwoord met de brief of een betrouwbare bron', 'Check the answer against the letter or a reliable source'),
    ],
    answer: ['goal', 'redact', 'ask', 'verify'],
  }],
  'pc-opstarten': [{
    id: 'opstarten-stappen-volgorde',
    kind: 'order',
    prompt: ['Je zet een laptop aan. Zet deze vier momenten in volgorde.', 'You turn on a laptop. Put these four moments in order.'],
    explain: ['De opstartchip controleert de onderdelen en start het besturingssysteem vanaf opslag. Daarna kun je je apps openen.', 'The start-up chip checks the parts and starts the operating system from storage. Then you can open your apps.'],
    options: [
      opt('power', 'Je drukt op de aan-knop', 'You press the power button'),
      opt('check', 'De opstartchip controleert de onderdelen', 'The start-up chip checks the parts'),
      opt('os', 'Het besturingssysteem wordt geladen', 'The operating system loads'),
      opt('app', 'Je opent een app', 'You open an app'),
    ],
    answer: ['power', 'check', 'os', 'app'],
  }],
  'net-pakketjes': [{
    id: 'pakketjes-brief-herstel',
    kind: 'order',
    prompt: ['Een bericht gaat in pakketjes over het internet en één pakketje raakt kwijt. Zet in volgorde wat er gebeurt.', 'A message travels over the internet in packets and one packet gets lost. Put what happens in order.'],
    explain: ['De afzender verdeelt en nummert de delen. Als de ontvanger één nummer mist, kan dat deel opnieuw komen. Daarna is het bericht compleet.', 'The sender splits and numbers the parts. If the receiver notices a missing number, that part can be sent again. Then the message is complete.'],
    options: [
      opt('split', 'De afzender verdeelt en nummert het bericht', 'The sender splits and numbers the message'),
      opt('send', 'De pakketjes gaan op weg', 'The packets are sent'),
      opt('missing', 'De ontvanger ontdekt welk nummer ontbreekt', 'The receiver identifies the missing number'),
      opt('complete', 'Na opnieuw sturen kan de ontvanger alles samenvoegen', 'After retransmission the receiver can put everything together'),
    ],
    answer: ['split', 'send', 'missing', 'complete'],
  }],
  'reken-lampjes-zijn-getallen': [{
    id: 'lampjes-plaatswaarde-volgorde',
    kind: 'order',
    prompt: ['Zet de lampjeswaarden van rechts naar links. Begin met de kleinste.', 'Order the lamp values from right to left. Start with the smallest.'],
    explain: ['Het rechterlampje telt voor 1. Elke plek naar links telt dubbel: 2, 4 en 8.', 'The rightmost lamp is worth 1. Each place to the left is worth twice as much: 2, 4 and 8.'],
    options: [opt('one', '1', '1'), opt('two', '2', '2'), opt('four', '4', '4'), opt('eight', '8', '8')],
    answer: ['one', 'two', 'four', 'eight'],
  }],
};
