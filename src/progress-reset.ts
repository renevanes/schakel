import { currentUser } from './google-account';
import { t } from './i18n';
import { accountState } from './profiles';
import { resetLearningProgress } from './shared';

export const canResetLocalProgress = (): boolean => !currentUser() && !accountState()?.bouwer;

/** Dezelfde bediening bij het lokale bouwprofiel en bij Mijn voortgang. */
export function progressReset(onReset: () => void): HTMLElement {
  const panel = document.createElement('section');
  panel.className = 'stack progress-reset';
  panel.innerHTML = '<div class="row"><button type="button" class="btn" aria-expanded="false" aria-controls="reset-progress-confirm">' +
    t('Zet lesvoortgang op nul') + '</button></div><div class="stack" id="reset-progress-confirm" hidden><p class="note">' +
    t('Je lesvoortgang, badges en oefenresultaten van dit profiel worden gewist in deze browser. Je borden, programma’s, bouwtestnotities en bestellijst blijven staan.') +
    '</p><p class="note">' + t('Dit kun je niet ongedaan maken.') + '</p><div class="row"><button type="button" class="btn">' +
    t('Toch niet') + '</button><button type="button" class="btn primary">' + t('Ja, zet op nul') +
    '</button></div></div><p role="status" hidden></p>';
  const [open, cancel, confirm] = panel.querySelectorAll('button');
  const prompt = panel.querySelector<HTMLElement>('#reset-progress-confirm')!;
  const status = panel.querySelector<HTMLElement>('[role="status"]')!;
  const show = (visible: boolean) => {
    prompt.hidden = !visible; open.setAttribute('aria-expanded', String(visible));
    (visible ? cancel : open).focus();
  };
  open.onclick = () => show(prompt.hasAttribute('hidden'));
  cancel.onclick = () => { status.hidden = true; show(false); };
  confirm.onclick = () => {
    if (!canResetLocalProgress() || !resetLearningProgress()) {
      status.hidden = false;
      status.textContent = t('De voortgang kon niet worden gewist op dit toestel.');
      return;
    }
    onReset();
    const next = document.querySelector<HTMLElement>('[data-progress-reset-result]');
    next?.focus();
  };
  return panel;
}
