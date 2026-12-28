import { t } from './i18n.ts';
import lamp from './concepts/seinlamp.webp';
import lock from './concepts/slot.webp';
import calculator from './concepts/rekenen.webp';
import computer from './concepts/computer.webp';

const designs: Record<string,{ image:string; alt:string; caption:string }> = {
  seinlamp: {image:lamp, alt:t('Seinlamp met een amberkleurige lichtkap en een groene drukknop'), caption:t('Met je duim geef je korte en lange lichtseinen. Onder de kap kan het lampje zitten dat je zelf op het prikbord aansluit.')},
  slot: {image:lock, alt:t('Crèmekleurig doosje met twee drukknoppen en een controlelampje'), caption:t('Stel je voor dat je schakeling in een doosje past. Aan het lampje zie je of de twee knoppen samen de juiste stand hebben.')},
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
