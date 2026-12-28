/**
 * Het Modellenlab, de uitgebreide uitleg bij elke stap. Bij Trainen zijn het vijf schermen over de fout: waar het goede antwoord
 * vandaan komt, hoe één voorbeeld wordt nagekeken, hoe alle fouten samen één getal worden en hoe dat getal kleiner wordt.
 * Alles met de eigen gegevens en het eigen model, zoals het nu is.
 */
import { balk, esc, vul, type Fouten, type Stap } from './modellenlab-gemeen.ts';
import { icon } from './icons.ts';
import { t } from './i18n.ts';
import { view } from './shared.ts';

/** De uitleg bij de andere stappen: een kopje met een stukje tekst. */
const TEKST: Record<Exclude<Stap, 'trainen'>, () => [string, string][]> = {
  vraag: () => [
    [t('Iets erin, iets eruit'), t('Een model beantwoordt steeds dezelfde soort vraag. Er gaat iets in dat je al weet (de invoer) en er komt iets uit dat je wilt weten (de uitvoer).')],
    [t('Kies iets dat je kunt nakijken'), t('Je hebt voorbeelden nodig waarbij het goede antwoord bekend is. Kun je het antwoord nooit meten of opzoeken, dan kan het model er niet van leren.')],
    [t('Geef alleen wat je op tijd weet'), t('De invoer moet je kennen op het moment dat je het antwoord wilt. Wat je pas achteraf weet, helpt je dan niet.')],
  ],
  gegevens: () => [
    [t('Jij geeft het goede antwoord'), t('Bij elk voorbeeld hoort het antwoord dat jij goed noemt. Dat heet een label. Het model weet zelf niet wat waar is en neemt jouw antwoord over, ook als er een typefout in staat.')],
    [t('Verschillende voorbeelden'), t('Een model leert van verschillen. Tien keer bijna hetzelfde voorbeeld leert het minder dan tien voorbeelden die uit elkaar liggen.')],
    [t('Een kwart blijft achter'), t('Het lab houdt elk vierde voorbeeld apart. Daarop oefent het model nooit. Zo kun je later eerlijk nagaan of het echt iets leerde.')],
  ],
  toetsen: () => [
    [t('Waarom op nieuwe voorbeelden'), t('Bij het oefenen zag het model de antwoorden. Een goede uitslag daar kan betekenen dat het ze uit het hoofd kent. Alleen voorbeelden die het nooit zag, laten zien of het de regel erachter leerde.')],
    [t('Vergelijk met gokken'), t('Een uitslag zegt pas iets als je hem ergens naast legt. Daarom staat er een balk bij van iemand die niets leerde en steeds hetzelfde antwoordt, of zomaar iets kiest. Het model moet daar duidelijk beter dan zijn.')],
    [t('Drie uitslagen die je vaak ziet'), t('Oefenen en toets allebei goed: het model leerde iets. Allebei slecht: train langer, geef het meer om naar te kijken of kies een ander soort model. Oefenen goed en toets slecht: het leerde de voorbeelden uit het hoofd (overfitting).')],
    [t('Bij weinig voorbeelden speelt toeval mee'), t('Met drie of vier toetsvoorbeelden kan één toevallige meting de uitslag al flink veranderen. Hoe meer je er hebt, hoe zekerder je het weet.')],
  ],
  gebruiken: () => [
    [t('Het model leert nu niet meer'), t('Bij het gebruiken staan alle gewichten stil. Het model rekent alleen uit wat er uitkomt. Wil je dat het bijleert, zet er dan voorbeelden bij en train opnieuw.')],
    [t('Het zegt nooit: ik weet het niet'), t('Er komt altijd een antwoord uit, ook op een rare vraag. Vraag je iets waar geen voorbeeld op leek, dan is dat antwoord weinig waard.')],
    [t('Blijf zelf nadenken'), t('Een voorspelling is geen meting. Hoe erger een vergissing is, hoe belangrijker het is dat iemand het antwoord nakijkt.')],
  ],
};
/** Een scherm met uitleg bij een stap. eigen is wat er bij deze werkbank anders is. */
export function toonUitleg(terug: string, naam: string, stap: Exclude<Stap, 'trainen'>, eigen: string): void {
  view.innerHTML = '<a class="back" href="' + terug + '">← ' + naam + '</a><section class="stack"><h1>' + t('Uitleg') + ': ' + naam.toLowerCase() + '</h1>' + (eigen ? '<p class="lead">' + eigen + '</p>' : '') +
    TEKST[stap]().map(([k, x]) => '<section class="stack ml-stuk"><h2>' + k + '</h2><p>' + x + '</p></section>').join('') + '<div class="row"><a class="btn primary" href="' + terug + '">' + icon('back') + t('Terug') + '</a></div></section>';
}

/** Vijf schermen over de fout, met de eigen voorbeelden. */
export function toonFouten(terug: string, f: Fouten): void {
  let blad = 0, nr = 0;
  const top = Math.max(...f.rijen.map((r) => r.fout), 1e-9), getraind = f.stappen > 0;
  const staat = getraind ? vul(t('Zo rekent je model nu. Stappen tot nu toe: {n}.'), { n: f.stappen }) : t('Je model is nog niet getraind. Kom hier na het trainen terug, dan zie je het verschil.');
  const BLADEN: [string, () => string][] = [
    [t('Het goede antwoord staat er al'), () => '<p>' + f.antwoord + '</p><div class="ml-tabel"><table class="groei-tabel ml-log"><thead><tr><th>' + t('Dit gaat erin') + '</th><th>' + t('Dit is goed') + '</th></tr></thead><tbody>' + f.rijen.slice(0, 4).map((r) => '<tr><td>' + esc(r.in) + '</td><td><b>' + esc(r.goed) + '</b></td></tr>').join('') + '</tbody></table></div>' +
      '<p>' + t('Het model bepaalt dus niet zelf wat fout is. Het vergelijkt alleen met jouw voorbeelden. Staat daar iets verkeerds in, dan leert het dat ook.') + '</p>'],
    [t('Eén voorbeeld nakijken'), () => { const r = f.rijen[nr]; return '<ol class="ml-nakijk"><li><span>' + t('Dit gaat erin') + '</span><b>' + esc(r.in) + '</b></li><li><span>' + t('Het model zegt') + '</span><b>' + esc(r.zegt) + '</b></li><li><span>' + t('Dit is goed') + '</span><b>' + esc(r.goed) + '</b></li><li class="mis"><span>' + t('De fout') + '</span><b>' + esc(r.som) + '</b></li></ol><p>' + f.maat + '</p><p class="note">' + staat + '</p><div class="row"><button type="button" class="btn" data-ander>' + icon('redo') + t('Ander voorbeeld') + '</button></div>'; }],
    [t('Alle fouten samen'), () => '<p>' + t('Zo kijkt het lab elk oefenvoorbeeld na. Het gemiddelde van al die fouten is één getal: de totale fout (verlies). Hoe kleiner, hoe beter het model bij je voorbeelden past.') + '</p><ul class="ml-balken">' + f.rijen.map((r) => balk(esc(r.in) + ' → ' + esc(r.goed), r.fout / top, f.toon(r.fout), 'toets')).join('') + '</ul>' + (f.meer ? '<p class="note">' + vul(t('En nog {n} voorbeelden.'), { n: f.meer }) + '</p>' : '') + '<p class="pc-big">' + t('Totale fout') + ': <b>' + f.toon(f.verloop[0][1]) + '</b></p>'],
    [t('Zo wordt de fout kleiner'), () => { const hoog = Math.max(...f.verloop.map((r) => r[1])) || 1; return '<p>' + t('Voor elk gewicht rekent je toestel uit: wordt de totale fout kleiner als dit getal iets groter wordt, of juist als het iets kleiner wordt? Daarna schuift elk gewicht een stukje de goede kant op. Dat is één stap.') + '</p><p>' + t('Dit uitrekenen begint bij de fout en gaat terug door het model. Daarom heet het terugrekenen (backpropagation).') + '</p><p class="ml-kop">' + t('De totale fout als je model nu verder oefent') + '</p><ul class="ml-balken">' + f.verloop.map(([n, v]) => balk(n ? (n === 1 ? t('Na 1 stap') : vul(t('Na {n} stappen'), { n })) : t('Nu'), Math.min(1, v / hoog), f.toon(v), 'oefen')).join('') + '</ul><p class="note">' + t('Is het model bijna uitgeleerd, dan verandert er weinig meer. Bij te grote stappen wordt de fout juist groter.') + '</p>'; }],
    [t('Fout bij het oefenen, fout bij de toets'), () => '<p>' + t('Bij het trainen telt alleen de fout op de oefenvoorbeelden. Daar stuurt het model op bij.') + '</p><p>' + t('Bij Toetsen kijkt het lab het model na op voorbeelden die het nooit zag. Die gebruikt het model niet om te leren, alleen om te laten zien hoe goed het is.') + '</p><p>' + t('Wordt de fout bij het oefenen steeds kleiner, maar die bij de toets niet meer? Dan leert het model toeval uit je voorbeelden. Dat is het moment om te stoppen.') + '</p>'],
  ];
  const teken = (focus = true) => {
    const laatste = blad === BLADEN.length - 1;
    view.innerHTML = '<a class="back" href="' + terug + '">' + t('← Trainen') + '</a><section class="stack ml-scherm"><p class="ml-teller">' + t('Wanneer is het fout?') + ' · ' + (blad + 1) + ' ' + t('van') + ' ' + BLADEN.length + '</p><h1 tabindex="-1">' + BLADEN[blad][0] + '</h1><div class="ml-vak stack">' + BLADEN[blad][1]() + '</div><div class="row ml-nav">' +
      (blad ? '<button type="button" class="btn" data-blad="-1">' + icon('back') + t('Terug') + '</button>' : '<a class="btn" href="' + terug + '">' + icon('back') + t('Terug') + '</a>') +
      (laatste ? '<a class="btn primary" href="' + terug + '">' + icon('check') + t('Klaar') + '</a>' : '<button type="button" class="btn primary" data-blad="1">' + t('Verder') + icon('next') + '</button>') + '</div></section>';
    if (focus) { view.querySelector<HTMLElement>('h1')!.focus({ preventScroll: true }); window.scrollTo(0, 0); }
  };
  view.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('button');
    if (b?.dataset.blad) { blad += Number(b.dataset.blad); teken(); }
    else if (b?.dataset.ander !== undefined) { nr = (nr + 1) % f.rijen.length; teken(false); view.querySelector<HTMLElement>('[data-ander]')!.focus(); }
  };
  teken(false);
}
