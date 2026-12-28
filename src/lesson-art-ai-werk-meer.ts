/**
 * Tekeningen bij de delen 5 en 6 van AI in je werk (21 dec 2026), één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art.ts';
import { fout as nee, goed as ok, L, stip as dot, streep as arrow, vakCode as box, type Art } from './teken-hulp.ts';
import { bot, chipje, doc, drie, foto, golf, jij, kromme, label, loep, munt, persoon, slot } from './teken-ai.ts';


export const AI_WERK_MEER_ART: Record<string, Art[]> = {
  'ai-werk-opleiden-en-begeleiden': [
    [['AI maakt in een paar minuten oefenvragen.', 'AI makes practice questions in a few minutes.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 100, 55) + label(104, 20, 120, 20, L('vraag 1', 'question 1')) + label(104, 46, 120, 20, L('vraag 2', 'question 2')) + label(104, 72, 120, 20, L('vraag 3', 'question 3'))],
    [['Een leerhulp legt geduldig opnieuw uit, op maat.', 'A learning helper patiently explains again, tailored.'],
      persoon(50, 40) + bot(20, L('Nog een voorbeeld?', 'Another example?'), 130) + jij(70, L('graag', 'please'), 70)],
    [['Programma’s die AI-tekst zouden herkennen, vergissen zich vaak.', 'Programs that supposedly recognise AI text are often wrong.'],
      doc(30, 30) + tx(47, 90, L('zelf', 'own'), 'mid tiny') + arrow(70, 52, 110, 52) + label(114, 40, 70, 26, 'AI?', 'chip') + nee(206, 58)],
    [['Een praktijkopdracht laat zien wat iemand zelf kan.', 'A practical task shows what someone can do themselves.'],
      persoon(60, 40) + box(110, 40, 100, 50, 'part') + tx(160, 70, L('praktijk', 'practice'), 'mid tiny') + ok(200, 30)],
    [['Motiveren en beoordelen blijft het werk van de begeleider.', 'Motivating and assessing remains the coach’s work.'],
      persoon(60, 40) + persoon(150, 50) + label(100, 92, 100, 20, L('jij kunt het', 'you can do it'))],
  ],
  'ai-werk-overheid-en-recht': [
    [['AI vat een dik dossier samen en vindt de passages.', 'AI summarises a thick file and finds the passages.'],
      doc(20, 30) + doc(28, 36) + doc(36, 42) + arrow(80, 60, 110, 60) + label(114, 46, 110, 26, L('samenvatting', 'summary'))],
    [['Een chatbot kan uitspraken verzinnen die echt klinken.', 'A chatbot can make up rulings that sound real.'],
      bot(24, L('Uitspraak 2019/481…', 'Ruling 2019/481…'), 150) + nee(180, 38) + loep(200, 80)],
    [['AI helpt een moeilijke brief in gewone taal te schrijven.', 'AI helps write a difficult letter in plain language.'],
      doc(20, 30) + arrow(60, 52, 100, 52) + doc(110, 30) + tx(160, 60, L('gewone taal', 'plain words'), 'tiny')],
    [['Bij besluiten over burgers beslist een mens die het kan uitleggen.', 'With decisions about citizens a person decides who can explain it.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 120, 55) + persoon(150, 40) + label(176, 44, 50, 22, L('besluit', 'decision'), 'chip')],
    [['Vertrouwelijke dossiers horen niet in een gratis chatbot.', 'Confidential files do not belong in a free chatbot.'],
      doc(30, 30) + slot(47, 86) + arrow(80, 52, 130, 52) + nee(105, 40) + chipje(140, 38, 'AI')],
  ],
  'ai-werk-creatief-en-marketing': [
    [['AI maakt snel veel varianten; jij kiest.', 'AI quickly makes many variants; you choose.'],
      label(14, 14, 60, 20, 'A') + label(84, 14, 60, 20, 'B') + label(154, 14, 60, 20, 'C') + label(14, 44, 60, 20, 'D') + label(84, 44, 60, 20, 'E', 'chip') + label(154, 44, 60, 20, 'F') + persoon(114, 80)],
    [['Als iedereen dezelfde AI gebruikt, gaat alles op elkaar lijken.', 'If everyone uses the same AI, everything starts to look alike.'],
      doc(20, 30) + doc(70, 30) + doc(120, 30) + label(170, 36, 60, 30, L('eigen', 'own'), 'chip')],
    [['Werk dat helemaal door AI gemaakt is, is meestal niet beschermd.', 'Work made entirely by AI is usually not protected.'],
      label(20, 36, 80, 40, L('logo', 'logo'), 'chip') + tx(130, 62, '©', 'mid') + tx(160, 62, '?', 'mid')],
    [['Gebruik geen bekende figuren of werken van anderen.', 'Do not use well-known characters or works by others.'],
      persoon(60, 40) + label(100, 36, 110, 26, L('van een ander', 'someone else’s')) + nee(200, 90)],
    [['Vertel het als een beeld met AI gemaakt is.', 'Say so when an image was made with AI.'],
      foto(30, 30) + label(110, 40, 110, 24, L('gemaakt met AI', 'made with AI'), 'chip')],
  ],
  'ai-werk-herhalend-werk': [
    [['Herhalend werk kun je in een werkstroom laten lopen.', 'You can let repetitive work run in a workflow.'],
      doc(14, 30) + arrow(52, 52, 72, 52) + chipje(76, 38, 'AI') + arrow(130, 52, 150, 52) + label(154, 38, 74, 28, L('vakje', 'box'))],
    [['AI kiest uit een vaste lijst, vaste regels doen de rest.', 'AI chooses from a fixed list, fixed rules do the rest.'],
      drie(L('klacht', 'complaint'), L('vraag', 'question'), L('bestelling', 'order')) + chipje(95, 76, 'AI')],
    [['Bij twijfel gaat het naar een mens.', 'When in doubt it goes to a person.'],
      chipje(20, 40, 'AI') + tx(96, 60, '?', 'mid') + arrow(110, 55, 150, 55) + persoon(180, 40)],
    [['Kijk elke week een paar gevallen na.', 'Check a few cases every week.'],
      doc(20, 30) + doc(70, 30) + doc(120, 30) + loep(186, 56) + ok(37, 96) + ok(87, 96) + nee(137, 96)],
    [['Een werkstroom heeft een eigenaar nodig.', 'A workflow needs an owner.'],
      kromme('M20 60H220') + dot(60, 60) + dot(120, 60) + dot(180, 60) + persoon(120, 76)],
  ],
  'ai-werk-vergaderen-met-ai': [
    [['AI schrijft een vergadering uit en maakt actiepunten.', 'AI transcribes a meeting and makes action points.'],
      persoon(30, 30) + persoon(80, 30) + golf(110, 50, 40) + doc(170, 30)],
    [['Vraag iedereen vooraf om toestemming.', 'Ask everyone for permission in advance.'],
      persoon(40, 40) + persoon(100, 40) + persoon(160, 40) + ok(40, 104) + ok(100, 104) + ok(160, 104) + chipje(190, 14, 'AI')],
    [['Een kort bezwaar kan uit de samenvatting verdwijnen.', 'A short objection can disappear from the summary.'],
      label(14, 20, 140, 22, L('besluit: ja', 'decision: yes')) + label(14, 54, 140, 22, L('bezwaar…', 'objection…')) + nee(180, 70)],
    [['Een AI-hulp ziet wat jij mag zien; ruim de mappen op.', 'An AI helper sees what you may see; tidy up the folders.'],
      box(20, 30, 50, 40, 'paper') + box(80, 30, 50, 40, 'paper') + slot(155, 50) + chipje(176, 40, 'AI')],
    [['Een samenvatting vervangt het gesprek zelf niet.', 'A summary does not replace the conversation itself.'],
      persoon(50, 40) + persoon(110, 40) + doc(170, 30) + tx(140, 112, '≠', 'mid')],
  ],
  'ai-werk-als-zelfstandige': [
    [['Wie alles zelf doet, wint met AI veel tijd.', 'Whoever does everything themselves gains a lot of time with AI.'],
      persoon(40, 40) + label(80, 16, 140, 20, L('offerte', 'quote')) + label(80, 42, 140, 20, L('factuur', 'invoice')) + label(80, 68, 140, 20, L('mail', 'email'))],
    [['Kies eenvoudige, zakelijke hulpmiddelen.', 'Choose simple business tools.'],
      chipje(30, 40, 'AI') + slot(120, 50) + label(150, 44, 76, 24, L('zakelijk', 'business'))],
    [['Alles wat naar een klant gaat, sta je zelf voor.', 'You stand behind everything that goes to a customer.'],
      doc(30, 30) + arrow(70, 52, 130, 52) + persoon(170, 40) + loep(50, 98)],
    [['Je waarde zit in vakkennis, oordeel en contact.', 'Your value lies in expertise, judgement and contact.'],
      persoon(40, 40) + drie(L('vakkennis', 'expertise'), L('oordeel', 'judgement'), L('contact', 'contact'))],
    [['Kies een of twee hulpmiddelen en leer ze goed kennen.', 'Choose one or two tools and get to know them well.'],
      chipje(30, 40, 'AI') + chipje(90, 40, 'AI') + munt(170, 50) + tx(170, 90, L('per maand', 'per month'), 'mid tiny')],
  ],
};
