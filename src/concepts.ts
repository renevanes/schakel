import { t } from './i18n';
import lamp from './concepts/seinlamp.webp';
import lock from './concepts/slot.webp';
import calculator from './concepts/rekenen.webp';
import computer from './concepts/computer.webp';
import night from './concepts/nachtlampje.webp';
import alarm from './concepts/alarm.webp';
import doorbell from './concepts/deurbel.webp';
import stairs from './concepts/traplamp.webp';

const designs: Record<string,{ image:string; alt:string; caption:string }> = {
  seinlamp: {image:lamp, alt:t('Seinlamp met een amberkleurige lichtkap en een groene drukknop'), caption:t('Met je duim geef je korte en lange lichtseinen. Onder de kap kan het lampje zitten dat je zelf op het prikbord aansluit.')},
  nachtlampje: {image:night, alt:t('Rond nachtlampje met warme gloed en een donkergroene sensor'), caption:t('Stel je een lampje op je nachtkastje voor. Het merkt zelf of het donker is: jij hoeft geen knop in te drukken.')},
  alarm: {image:alarm, alt:t('Crèmekleurig alarmdoosje met twee knoppen en een oranje waarschuwingslicht'), caption:t('Twee knoppen zijn deur en raam. Brandt het oranje lampje, dan staat er iets open.')},
  deurbel: {image:doorbell, alt:t('Staande deurbel met twee drukknoppen en een amberkleurig lampje'), caption:t('Eén knop voor, één knop achter. Welke je ook indrukt: het lampje is de bel.')},
  slot: {image:lock, alt:t('Crèmekleurig doosje met twee drukknoppen en een controlelampje'), caption:t('Stel je voor dat je schakeling in een doosje past. Aan het lampje zie je of de twee knoppen samen de juiste stand hebben.')},
  traplamp: {image:stairs, alt:t('Paneel met twee tuimelschakelaars en één amberkleurige lamp ertussen'), caption:t('Beneden één schakelaar, boven de andere. Zet je er één om, dan verandert de lamp altijd.')},
  rekenen: {image:calculator, alt:t('Tafelrekenmachine met tuimelschakelaars en vier ronde lichtvensters'), caption:t('Met schakelaars voer je twee getallen in. De rij lichtjes bovenaan laat zien wat de opteller binnenin heeft uitgerekend.')},
  computer: {image:computer, alt:t('Een kleine tafelcomputer met vier lichte schakelaars, gele lampjes en een grote staptoets'), caption:t('Stel je eigen tafelcomputer voor. Met de grote toets ga je één opdracht verder. De lampjes maken zichtbaar wat er binnenin verandert.')},
};
export function conceptImage(key:string): string {
  const d = designs[key];
  return '<img src="' + d.image + '" alt="' + d.alt + '" width="627" height="627">';
}
export function conceptFigure(key:string): string {
  const d = designs[key];
  return '<figure class="finished-design"><button class="design-open" type="button" aria-haspopup="dialog">' +
    conceptImage(key) + '<span>' + t('Vergroot het ontwerp') + '</span></button><figcaption><b>' + t('Zo zou het eruit kunnen zien') +
    '</b><p>' + d.caption + '</p><small>' + t('Ontwerpidee voor een behuizing. In de les bouw je de schakeling.') + '</small></figcaption></figure>';
}
export function enableConceptZoom(parent: HTMLElement): void {
  const opener = parent.querySelector<HTMLButtonElement>('.design-open');
  if (!opener) return;
  opener.onclick = () => {
    const modal = document.createElement('dialog');
    modal.className = 'design-dialog';
    modal.setAttribute('aria-label',t('Vergroot ontwerp'));
    const close = document.createElement('button');
    close.className = 'btn';
    close.textContent = t('Sluiten');
    close.onclick = () => modal.close();
    modal.append(close,opener.querySelector('img')!.cloneNode());
    parent.append(modal);
    modal.onclose = () => { modal.remove(); opener.focus(); };
    modal.showModal();
  };
}
