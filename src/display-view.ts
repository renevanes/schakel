import { DEFAULT_DISPLAY, DISPLAY_CHOICES, getDisplay, saveDisplay, type DisplaySetting } from './display-settings.ts';
import { t } from './i18n.ts';
import { speechSettingsCard } from './speech-view.ts';
import { view } from './shared.ts';
import './display.css';
import { samLookRow } from './sam-kiezen.ts';

/** De instellingen voor het beeld. Sams uiterlijk staat op een eigen scherm (#sam), net als voorlezen. */
type Beeld = Exclude<DisplaySetting, 'sam'>;
const BEELD = (Object.keys(DISPLAY_CHOICES) as DisplaySetting[]).filter((k): k is Beeld => k !== 'sam');

export function renderDisplay(): void {
  const fields: Record<Beeld, string> = {
    theme: t('Kleuren'), contrast: t('Contrast'), size: t('Tekstgrootte'), font: t('Lettertype kiezen'), motion: t('Beweging'),
  };
  const labels: Record<Beeld, string[]> = {
    theme: [t('Volg het toestel'), t('Licht thema'), t('Donker thema')],
    contrast: [t('Gewoon contrast'), t('Meer contrast')],
    size: [t('Normale tekst'), t('Grote tekst'), t('Extra grote tekst')],
    font: [t('Schakel-stijl'), t('Atkinson leesletter')],
    motion: [t('Volg het toestel'), t('Minder beweging')],
  };
  const setting = (key: Beeld) => '<label class="display-setting" for="display-' + key + '"><span>' + fields[key] +
    '</span><select class="search" id="display-' + key + '" name="' + key + '">' +
    DISPLAY_CHOICES[key].map((choice, n) => '<option value="' + choice + '">' + labels[key][n] + '</option>').join('') + '</select></label>';
  view.innerHTML = '<section class="stack display-settings"><h1>' + t('Weergave en leesbaarheid') + '</h1><p class="lead">' +
    t('Kies hoe Schakel eruitziet. Je keuzes gelden voor deze browser, ook zonder account.') + '</p>' +
    '<form class="card stack" aria-label="' + t('Weergave en leesbaarheid') + '">' + BEELD.map(setting).join('') +
    '<button type="reset" class="btn">' + t('Zet weergave terug') + '</button></form>' +
    '<div class="card stack display-example"><h2>' + t('Zo ziet je les eruit') + '</h2><p>' +
    t('Een schakelaar opent of sluit de stroomkring. Is de kring dicht, dan kan het lampje branden.') +
    '</p><p class="note">' + t('Je kunt je keuze altijd aanpassen.') + '</p></div></section>';

  const form = view.querySelector('form')!;
  const field = (key: Beeld) => form.elements.namedItem(key) as HTMLSelectElement;
  const show = () => { BEELD.forEach(key => { field(key).value = getDisplay()[key]; }); };
  show();
  /* Sams uiterlijk blijft zoals het was: dat hoort niet bij het beeld. */
  form.addEventListener('change', () => { saveDisplay({ ...getDisplay(), ...Object.fromEntries(BEELD.map(key => [key, field(key).value])) }); });
  form.addEventListener('reset', e => { e.preventDefault(); saveDisplay({ ...DEFAULT_DISPLAY, sam: getDisplay().sam }); show(); });
}

/** Meer > Sam en voorlezen: hoe Sam eruitziet en hoe Schakel voorleest. */
export function renderSamSettings(): void {
  view.innerHTML = '<section class="stack display-settings"><h1>' + t('Sam en voorlezen') + '</h1><p class="lead">' +
    t('Kies hoe Sam eruitziet en hoe Schakel voorleest. Je keuzes gelden voor deze browser, ook zonder account.') + '</p>' +
    '<div class="card stack">' + samLookRow() + '</div>' + speechSettingsCard() + '</section>';
}
