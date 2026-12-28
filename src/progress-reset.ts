import './progress-reset.css';
import { currentUser } from './google-account.ts';
import { t } from './i18n.ts';
import { accountState, scoped } from './profiles.ts';
import { profilePhotoKey, resetSections } from './progress-core.ts';
import { resetLocalProfileData } from './shared.ts';
import { removePhotos } from './werkplaats.ts';

export const canResetLocalProgress = (): boolean => !currentUser() && !accountState()?.bouwer;

/** Dezelfde bediening bij het lokale bouwprofiel en bij Mijn voortgang. */
export function progressReset(onReset: () => void): HTMLElement {
  const labels = [
    t('Lesvoortgang, badges en oefenresultaten'), t('Opgeslagen borden, programma’s en foto’s'),
    t('Bouwtests en notities'), t('Bestellijst en voorraad'), t('Instellingen van dit bouwprofiel'),
  ];
  const panel = document.createElement('details');
  panel.className = 'stack progress-reset';
  panel.innerHTML = '<summary>' + t('Gegevens resetten') + '</summary><fieldset class="progress-reset-choices"><legend>' + t('Wat wil je wissen?') +
    '</legend><label class="check progress-reset-choice progress-reset-all"><input type="checkbox" data-all><span>' + t('Selecteer alles') + '</span></label>' +
    labels.map((label, i) => '<label class="check progress-reset-choice"><input type="checkbox" data-choice' + (i === 0 ? ' checked' : '') + '><span>' + label + '</span></label>').join('') +
    '</fieldset><p class="note">' + t('Dit geldt alleen voor dit bouwprofiel in deze browser. Je profielnaam, andere profielen en online gegevens blijven staan.') +
    '</p><div class="row"><button type="button" class="btn" aria-controls="reset-progress-confirm" aria-expanded="false">' +
    t('Controleer je keuze') + '</button></div><div class="stack" id="reset-progress-confirm" hidden><ul class="plain"></ul><p class="note">' +
    t('Dit kun je niet ongedaan maken.') + '</p><div class="row"><button type="button" class="btn">' + t('Toch niet') +
    '</button><button type="button" class="btn primary">' + t('Ja, wis deze gegevens') + '</button></div></div><p role="status" hidden></p>';
  const all = panel.querySelector<HTMLInputElement>('[data-all]')!;
  const choices = [...panel.querySelectorAll<HTMLInputElement>('[data-choice]')];
  const [review, cancel, confirm] = panel.querySelectorAll('button');
  const prompt = panel.querySelector<HTMLElement>('#reset-progress-confirm')!;
  const list = prompt.querySelector('ul')!;
  const status = panel.querySelector<HTMLElement>('[role="status"]')!;
  const show = (visible: boolean, focus = true) => {
    prompt.hidden = !visible; review.setAttribute('aria-expanded', String(visible));
    if (focus) (visible ? cancel : review).focus();
  };
  const refresh = () => {
    const count = choices.filter((input) => input.checked).length;
    all.checked = count === choices.length;
    all.indeterminate = count > 0 && !all.checked;
    review.disabled = count === 0;
    status.hidden = true;
    show(false, false);
  };
  all.onchange = () => { for (const choice of choices) choice.checked = all.checked; refresh(); };
  for (const choice of choices) choice.onchange = refresh;
  panel.addEventListener('toggle', () => { if (!panel.open) refresh(); });
  refresh();
  review.onclick = () => {
    list.replaceChildren(...labels.flatMap((label, i) => {
      if (!choices[i].checked) return [];
      const item = document.createElement('li'); item.textContent = label;
      return [item];
    }));
    show(true);
  };
  cancel.onclick = () => { status.hidden = true; show(false); };
  confirm.onclick = async () => {
    if (!canResetLocalProgress()) return;
    const sections = new Set(resetSections.filter((_, i) => choices[i].checked));
    if (!sections.size) return;
    const suffix = scoped('');
    const controls = panel.querySelectorAll<HTMLInputElement | HTMLButtonElement>('button, input');
    for (const control of controls) control.disabled = true;
    const photos = !sections.has('work') || await removePhotos((key) => profilePhotoKey(key, suffix));
    const saved = scoped('') === suffix && canResetLocalProgress() && resetLocalProfileData(sections);
    if (!photos || !saved) {
      for (const control of controls) control.disabled = false;
      status.hidden = false;
      status.textContent = t('Niet alles kon worden gewist. Probeer het opnieuw.');
      return;
    }
    if (!panel.isConnected) return;
    onReset();
    document.querySelector<HTMLElement>('[data-progress-reset-result]')?.focus();
  };
  return panel;
}
