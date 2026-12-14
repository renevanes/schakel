import { DEFAULT_DISPLAY, DISPLAY_CHOICES, getDisplay, saveDisplay, type DisplaySetting } from './display-settings';
import { t } from './i18n';
import { speechSettingsCard } from './speech-view';
import { view } from './shared';
import './display.css';
import { samLookName } from './sam-kiezen';
import { refreshSam } from './sam';

export function renderDisplay(): void {
  const fields: Record<DisplaySetting, string> = {
    theme: t('Kleuren'), contrast: t('Contrast'), size: t('Tekstgrootte'), font: t('Lettertype kiezen'), motion: t('Beweging'), sam: t('Hoe ziet Sam eruit?'),
  };
  const labels = {
    theme: [t('Volg het toestel'), t('Licht thema'), t('Donker thema')],
    contrast: [t('Gewoon contrast'), t('Meer contrast')],
    size: [t('Normale tekst'), t('Grote tekst'), t('Extra grote tekst')],
    font: [t('Schakel-stijl'), t('Atkinson leesletter')],
    motion: [t('Volg het toestel'), t('Minder beweging')],
    sam: DISPLAY_CHOICES.sam.map(samLookName),
  };
  const keys = Object.keys(DISPLAY_CHOICES) as DisplaySetting[];
  const setting = (key: DisplaySetting) => '<label class="display-setting" for="display-' + key + '"><span>' + fields[key] +
    '</span><select class="search" id="display-' + key + '" name="' + key + '">' +
    DISPLAY_CHOICES[key].map((choice, n) => '<option value="' + choice + '">' + labels[key][n] + '</option>').join('') + '</select></label>';
  view.innerHTML = '<section class="stack display-settings"><h1>' + t('Weergave en leesbaarheid') + '</h1><p class="lead">' +
    t('Kies hoe Schakel eruitziet. Je keuzes gelden voor deze browser, ook zonder account.') + '</p>' +
    '<form class="card stack" aria-label="' + t('Weergave en leesbaarheid') + '">' + keys.map(setting).join('') +
    '<button type="reset" class="btn">' + t('Zet weergave terug') + '</button></form>' + speechSettingsCard() +
    '<div class="card stack display-example"><h2>' + t('Zo ziet je les eruit') + '</h2><p>' +
    t('Een schakelaar opent of sluit de stroomkring. Is de kring dicht, dan kan het lampje branden.') +
    '</p><p class="note">' + t('Je kunt je keuze altijd aanpassen.') + '</p></div></section>';

  const form = view.querySelector('form')!;
  const field = (key: DisplaySetting) => form.elements.namedItem(key) as HTMLSelectElement;
  const show = () => { keys.forEach(key => { field(key).value = getDisplay()[key]; }); };
  show();
  form.addEventListener('change', () => { saveDisplay(Object.fromEntries(keys.map(key => [key, field(key).value]))); refreshSam(); });
  form.addEventListener('reset', e => { e.preventDefault(); saveDisplay(DEFAULT_DISPLAY); show(); refreshSam(); });
}
