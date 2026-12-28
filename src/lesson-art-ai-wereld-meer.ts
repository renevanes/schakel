/**
 * Tekeningen bij de delen 5 en 6 van AI en de wereld (21 dec 2026), één per uitlegkaart.
 * Zelfgetekende SVG in de stijl van de andere lestekeningen (viewBox 240 × 120).
 */
import { tx } from './term-art.ts';
import { fout as nee, goed as ok, L, lijnDun as line, pad, stip as dot, streep as arrow, vakCode as box, type Art } from './teken-hulp.ts';
import { bar, chipje, doc, foto, golf, jij, klok, kromme, label, loep, persoon, phone, slot } from './teken-ai.ts';


export const AI_WERELD_MEER_ART: Record<string, Art[]> = {
  'ai-wereld-ai-in-de-zorg': [
    [['AI wijst op een scan plekken aan om extra goed te bekijken.', 'AI points out spots on a scan to look at extra carefully.'],
      box(20, 20, 90, 80, 'screen') + dot(55, 50) + tx(150, 50, L('kijk hier', 'look here'), 'tiny') + arrow(130, 50, 72, 50) + persoon(180, 80)],
    [['AI stelt een verslag voor; de arts leest het na.', 'AI proposes a report; the doctor reads it through.'],
      persoon(40, 40) + golf(64, 50, 48) + chipje(118, 36, 'AI') + arrow(170, 52, 184, 52) + doc(188, 30)],
    [['Een zorgmodel wordt eerst getest bij nieuwe patiënten.', 'A care model is first tested on new patients.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 104, 55) + label(108, 30, 110, 22, L('ziekenhuis A', 'hospital A')) + label(108, 60, 110, 22, L('ziekenhuis B', 'hospital B')) + ok(200, 100)],
    [['De arts kent de patiënt en neemt de beslissing.', 'The doctor knows the patient and takes the decision.'],
      persoon(60, 40) + persoon(150, 40) + label(90, 90, 60, 22, L('samen', 'together'), 'chip')],
    [['Een chatbot helpt je vragen voor de arts voorbereiden.', 'A chatbot helps you prepare questions for the doctor.'],
      phone(40, 60) + arrow(70, 60, 110, 60) + label(114, 46, 110, 26, L('mijn vragen', 'my questions'))],
  ],
  'ai-wereld-ai-in-de-wetenschap': [
    [['AI voorspelt hoe een eiwit gevouwen is.', 'AI predicts how a protein is folded.'],
      kromme('M20 90C40 20 60 100 80 40S120 90 140 30S190 80 220 50') + dot(20, 90) + dot(220, 50)],
    [['AI kiest welke stoffen eerst getest worden.', 'AI chooses which substances get tested first.'],
      label(14, 20, 40, 20, 'a') + label(60, 20, 40, 20, 'b', 'chip') + label(106, 20, 40, 20, 'c') + label(152, 20, 40, 20, 'd', 'chip') + arrow(120, 50, 120, 76) + box(90, 80, 60, 30, 'part') + tx(120, 100, L('lab', 'lab'), 'mid tiny')],
    [['Een voorspelling moet nog bewezen worden in een proef.', 'A prediction still has to be proven in an experiment.'],
      chipje(20, 40, 'AI') + tx(96, 60, '?', 'mid') + arrow(110, 55, 150, 55) + box(156, 38, 64, 34, 'part') + tx(188, 60, L('proef', 'test'), 'mid tiny') + ok(188, 100)],
    [['AI helpt stapels artikelen doorzoeken.', 'AI helps search through piles of articles.'],
      doc(20, 30) + doc(28, 36) + doc(36, 42) + loep(110, 60) + arrow(135, 60, 165, 60) + label(170, 48, 60, 24, L('kern', 'gist'))],
    [['Nieuwe medicijnen en materialen kunnen sneller komen.', 'New medicines and materials can come faster.'],
      klok(40, 56) + arrow(64, 56, 110, 56) + label(116, 40, 104, 30, L('ontdekking', 'discovery'), 'chip')],
  ],
  'ai-wereld-ai-voor-natuur-en-rampen': [
    [['Een weermodel met AI rekent veel sneller.', 'A weather model with AI calculates much faster.'],
      pad('M40 70a18 18 0 0 1 30-20a22 22 0 0 1 40 6a14 14 0 0 1 0 28H46a14 14 0 0 1-6-14Z', 'part') + klok(170, 60)],
    [['Een waarschuwing op tijd geeft mensen uren extra.', 'A timely warning gives people extra hours.'],
      golf(20, 80, 120) + phone(180, 60) + tx(180, 64, '!', 'mid')],
    [['AI telt dieren op foto’s en geluiden.', 'AI counts animals in photos and sounds.'],
      foto(20, 30) + golf(110, 58, 48) + arrow(170, 58, 190, 58) + tx(206, 62, '128', 'mid')],
    [['Satellietbeelden laten zien waar bos verdwijnt.', 'Satellite images show where forest disappears.'],
      box(20, 26, 80, 60, 'screen') + box(130, 26, 80, 60, 'screen') + dot(50, 56, 'part', 12) + dot(80, 56, 'part', 12) + dot(160, 56, 'part', 12) + arrow(102, 56, 128, 56)],
    [['AI helpt, maar mensen moeten zelf handelen.', 'AI helps, but people must act themselves.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 120, 55) + persoon(150, 40) + persoon(190, 40)],
  ],
  'ai-wereld-wie-heeft-de-macht': [
    [['Maar een paar bedrijven kunnen de grootste modellen bouwen.', 'Only a few companies can build the largest models.'],
      bar(30, 80, 'chip') + bar(64, 60, 'chip') + bar(98, 50, 'chip') + bar(132, 12) + bar(166, 10) + bar(200, 8)],
    [['Wie de chips heeft, heeft een voorsprong.', 'Whoever has the chips has a head start.'],
      chipje(30, 40, 'chip') + chipje(90, 40, 'chip') + chipje(150, 40, 'chip') + persoon(120, 100)],
    [['Een open model kan iedereen ophalen; een gesloten niet.', 'An open model anyone can download; a closed one not.'],
      chipje(30, 40, 'AI') + ok(55, 100) + chipje(150, 40, 'AI') + slot(175, 96)],
    [['Europa bouwt eigen rekencentra en regels.', 'Europe builds its own computing centres and rules.'],
      box(30, 40, 60, 50, 'part') + line(40, 55, 80, 55) + line(40, 70, 80, 70) + doc(150, 36)],
    [['Wie de macht heeft, bepaalt wat AI wel en niet doet.', 'Whoever holds the power decides what AI does and does not do.'],
      persoon(60, 40) + arrow(84, 50, 130, 50) + chipje(136, 36, 'AI') + persoon(160, 100)],
  ],
  'ai-wereld-risicos-van-krachtige-ai': [
    [['Modellen worden elk jaar krachtiger.', 'Models get more powerful every year.'],
      kromme('M20 100C80 98 140 90 220 20') + dot(220, 20)],
    [['Kwaadwillenden kunnen AI misbruiken.', 'Bad actors can misuse AI.'],
      persoon(40, 40, 'chip') + arrow(64, 50, 110, 50) + chipje(116, 36, 'AI') + nee(196, 56)],
    [['Een model kan iets anders doen dan bedoeld.', 'A model can do something other than intended.'],
      label(14, 30, 90, 24, L('bedoeld', 'intended')) + label(130, 30, 90, 24, L('gedaan', 'done'), 'chip') + tx(117, 48, '≠', 'mid')],
    [['Te veel vertrouwen in AI is ook een risico.', 'Too much trust in AI is also a risk.'],
      persoon(60, 40) + chipje(120, 36, 'AI') + arrow(84, 50, 116, 50) + tx(200, 56, '?', 'mid')],
    [['Testen en regels houden de risico’s klein.', 'Testing and rules keep the risks small.'],
      chipje(20, 40, 'AI') + loep(110, 55) + doc(160, 30) + ok(176, 100)],
  ],
  'ai-wereld-wie-beslist-over-de-toekomst': [
    [['AI houdt zich niet aan landsgrenzen.', 'AI does not stop at national borders.'],
      box(20, 30, 70, 60, 'part') + box(150, 30, 70, 60, 'part') + chipje(95, 45, 'AI')],
    [['Landen praten op topconferenties over AI.', 'Countries talk about AI at summits.'],
      persoon(50, 40) + persoon(100, 40) + persoon(150, 40) + persoon(200, 40) + box(40, 76, 170, 14, 'paper')],
    [['Instituten testen nieuwe modellen voordat ze uitkomen.', 'Institutes test new models before they come out.'],
      chipje(20, 40, 'AI') + arrow(74, 55, 110, 55) + loep(130, 55) + arrow(150, 55, 180, 55) + ok(200, 60)],
    [['De Verenigde Naties zoeken afspraken voor alle landen.', 'The United Nations look for agreements for all countries.'],
      dot(120, 56, 'part', 36) + line(84, 56, 156, 56) + line(120, 20, 120, 92) + doc(186, 30)],
    [['Ook jij kunt meepraten over AI.', 'You too can join the conversation about AI.'],
      persoon(60, 50) + jij(40, L('Mijn mening…', 'My opinion…'), 120)],
  ],
};
