import { DISPLAY_CHOICES, getDisplay, saveDisplay } from './display-settings.ts';
import { t } from './i18n.ts';
import { samAvatar, type SamLook } from './sam-avatars.ts';
import { refreshSam } from './sam.ts';

/** De namen van de vier uiterlijken van Sam. */
export function samLookName(look: SamLook): string {
  return { bol: t('Bol'), hoodie: t('Hoodie'), lichtje: t('Lichtje'), scherm: t('Schermpje') }[look];
}

/**
 * Vier knopjes om te kiezen hoe Sam eruitziet, elk met een plaatje en een naam.
 * Staat op Meer > Sam en voorlezen en in de chat, onder een tik op Sams portret (keuze Rene, 14 dec 2026).
 * Niet in het menu Weergave: dat is alleen voor het beeld.
 */
export function samLookRow(): string {
  const now = getDisplay().sam;
  return '<div class="display-row sam-looks" role="radiogroup" aria-label="' + t('Hoe ziet Sam eruit?') + '"><span>' + t('Hoe ziet Sam eruit?') + '</span><div class="display-seg">' +
    DISPLAY_CHOICES.sam.map(look => '<button type="button" role="radio" data-sam-look="' + look + '" aria-checked="' + (now === look) + '">' +
      samAvatar(look) + '<span>' + samLookName(look) + '</span></button>').join('') + '</div></div>';
}

/** Een keuze geldt meteen overal: alle portretten op het scherm en alle keuzerijtjes tegelijk. */
export function chooseSam(look: SamLook): void {
  saveDisplay({ ...getDisplay(), sam: look });
  refreshSam();
  document.querySelectorAll('[data-sam-look]').forEach(b => b.setAttribute('aria-checked', String((b as HTMLElement).dataset.samLook === look)));
}

if (typeof document !== 'undefined') document.addEventListener('click', e => {
  const b = (e.target as Element | null)?.closest<HTMLElement>('[data-sam-look]');
  const look = b?.dataset.samLook as SamLook | undefined;
  if (look && (DISPLAY_CHOICES.sam as readonly string[]).includes(look)) { chooseSam(look); e.stopPropagation(); }
});
