import { focusTextField } from './text-focus';
/**
 * Inloggen en registreren: een eigen pagina met twee tabbladen, voor iedereen.
 * #inloggen, #registreren, #wachtwoord-vergeten en #inlogcode. Na inloggen ga je terug naar waar je was.
 * Echte <form>'s, zodat Enter werkt en wachtwoordbeheerders de velden herkennen. Geen pop-ups (WebView).
 */
import { t } from './i18n';
import { icon } from './icons';
import { setAccountLink } from './account-tool';
import { accountState } from './profiles';
import { doneCount, view } from './shared';
import { AccountError, accountsOn, childLogin, login, recover, register, type Age } from './schakel-account';
import { configured as googleOn } from './google-account';

const BACK = 'schakel.naInloggen';
const AUTH = /^#(inloggen|registreren|wachtwoord-vergeten|inlogcode)$/;

/** Onthoud waar iemand was, zodat hij na het inloggen daar terugkomt. */
export function rememberReturn(): void {
  try { if (!AUTH.test(location.hash) && location.hash !== '#account') sessionStorage.setItem(BACK, location.hash || '#start'); } catch { /* niet erg */ }
}
function goBack(): void {
  let to = '#account';
  try { to = sessionStorage.getItem(BACK) || to; sessionStorage.removeItem(BACK); } catch { /* standaard */ }
  location.hash = to;
}

/** Foutcodes van de server in gewone woorden, met het veld waar het om gaat. */
function problem(e: unknown): { field?: string; text: string } {
  const code = e instanceof AccountError ? e.code : 'offline';
  const map: Record<string, [string | undefined, string]> = {
    naam: ['naam', t('Kies een gebruikersnaam van 3 tot 30 tekens: letters, cijfers, punt, liggend streepje of streepje.')],
    wachtwoord: ['wachtwoord', t('Kies een wachtwoord van minstens 8 tekens.')],
    bezet: ['naam', t('Deze gebruikersnaam is al in gebruik. Kies een andere.')],
    onjuist: [undefined, t('Deze combinatie klopt niet. Controleer je gegevens en probeer het opnieuw.')],
    'te-snel': [undefined, t('Te veel pogingen achter elkaar. Wacht een minuut en probeer het opnieuw.')],
    toestemming: ['leeftijd', t('Bevestig je leeftijd. Ben je jonger dan 16, dan is toestemming van een ouder of verzorger nodig.')],
  };
  const [field, text] = map[code] ?? [undefined, t('Er ging iets mis. Controleer je internetverbinding en probeer het opnieuw.')];
  return { field, text };
}

/** Hoe sterk is een wachtwoord? 0 te kort, 1 redelijk, 2 goed, 3 sterk. */
export function strength(pw: string): number {
  if (pw.length < 8) return 0;
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(pw)).length;
  if (pw.length >= 14 || (pw.length >= 12 && kinds >= 3)) return 3;
  return pw.length >= 10 && kinds >= 2 ? 2 : 1;
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

interface FieldOpts { name: string; label: string; type?: string; auto: string; hint?: string; max?: number; placeholder?: string }
function fieldHtml(o: FieldOpts): string {
  const id = 'f-' + o.name, pw = o.type === 'password';
  return '<div class="field-group" data-field="' + o.name + '"><label for="' + id + '">' + o.label + '</label>' +
    '<div class="input-wrap"><input id="' + id + '" name="' + o.name + '" type="' + (o.type ?? 'text') + '" autocomplete="' + o.auto + '" maxlength="' + (o.max ?? 200) + '"' +
    (o.type === 'text' || !o.type ? ' autocapitalize="none" spellcheck="false"' : '') + (o.placeholder ? ' placeholder="' + o.placeholder + '"' : '') +
    ' aria-describedby="' + id + '-msg" required>' +
    (pw ? '<button type="button" class="reveal" data-noicon aria-label="' + t('Toon wachtwoord') + '" aria-pressed="false">' + icon('eye') + '</button>' : '') + '</div>' +
    (o.hint ? '<small class="hint">' + o.hint + '</small>' : '') + '<small class="field-msg" id="' + id + '-msg" role="alert"></small></div>';
}
const carryHtml = () => doneCount() > 0
  ? '<label class="check"><input type="checkbox" name="carry" checked> ' + t('Neem de voortgang van dit toestel mee naar mijn account') + '</label>' : '';

export function renderAuth(): void {
  const mode = (AUTH.exec(location.hash)?.[1] ?? 'inloggen') as 'inloggen' | 'registreren' | 'wachtwoord-vergeten' | 'inlogcode';
  if (!accountsOn) { location.replace('#account'); return; }
  if (accountState()) { location.replace('#account'); return; }
  const tabs = mode === 'inloggen' || mode === 'registreren';
  const titles = {
    inloggen: t('Inloggen bij Schakel'), registreren: t('Account maken'),
    'wachtwoord-vergeten': t('Wachtwoord vergeten'), inlogcode: t('Met inlogcode'),
  };
  const intro = {
    inloggen: t('Log in om je voortgang op al je apparaten te hebben.'),
    registreren: t('Gratis, zonder e-mailadres. Je voortgang gaat daarna mee naar al je apparaten.'),
    'wachtwoord-vergeten': t('Gebruik de herstelcode die je kreeg toen je je account maakte. Daarna krijg je een nieuwe herstelcode.'),
    inlogcode: t('Heeft iemand jou toegevoegd aan een gezin of groep? Vul dan de inlogcode van acht tekens in die je kreeg.'),
  };
  const forms: Record<typeof mode, string> = {
    inloggen:
      fieldHtml({ name: 'naam', label: t('Gebruikersnaam'), auto: 'username', max: 30 }) +
      fieldHtml({ name: 'wachtwoord', label: t('Wachtwoord'), type: 'password', auto: 'current-password' }) +
      '<a class="auth-link" href="#wachtwoord-vergeten">' + t('Wachtwoord vergeten?') + '</a>' + carryHtml() +
      '<button class="btn primary" type="submit">' + t('Inloggen') + '</button>',
    registreren:
      fieldHtml({ name: 'naam', label: t('Gebruikersnaam'), auto: 'username', max: 30, hint: t('3 tot 30 tekens: letters, cijfers, punt of streepje. Anderen zien deze naam alleen als je iets in de galerij zet.') }) +
      fieldHtml({ name: 'wachtwoord', label: t('Wachtwoord'), type: 'password', auto: 'new-password' }) +
      '<div class="meter" aria-hidden="true"><i></i><i></i><i></i></div><small class="hint" id="meter-text">' + t('Minstens 8 tekens. Een zin van een paar woorden is sterk en makkelijk te onthouden.') + '</small>' +
      '<fieldset class="field-group" data-field="leeftijd"><legend>' + t('Leeftijd') + '</legend>' +
      '<label class="check"><input type="radio" name="leeftijd" value="16+"> ' + t('16 jaar of ouder') + '</label>' +
      '<label class="check"><input type="radio" name="leeftijd" value="jonger"> ' + t('Jonger dan 16') + '</label>' +
      '<label class="check consent" hidden><input type="checkbox" name="toestemming"> ' + t('Mijn ouder of verzorger weet dat ik een account maak en geeft toestemming.') + '</label>' +
      '<small class="field-msg" role="alert"></small></fieldset>' + carryHtml() +
      '<button class="btn primary" type="submit">' + icon('plus') + t('Account maken') + '</button>' +
      '<p class="hint">' + t('Schakel bewaart alleen je gebruikersnaam en je voortgang. Je kunt alles downloaden en je account op elk moment verwijderen.') + ' <a href="#over">' + t('Meer over je gegevens') + '</a></p>',
    'wachtwoord-vergeten':
      fieldHtml({ name: 'naam', label: t('Gebruikersnaam'), auto: 'username', max: 30 }) +
      fieldHtml({ name: 'herstelcode', label: t('Herstelcode'), auto: 'off', max: 24, placeholder: 'ABCD-EFGH-JKLM-NPQR' }) +
      fieldHtml({ name: 'wachtwoord', label: t('Nieuw wachtwoord'), type: 'password', auto: 'new-password' }) +
      '<button class="btn primary" type="submit">' + icon('lock') + t('Nieuw wachtwoord') + '</button>' +
      '<p class="hint">' + t('Herstelcode kwijt? Dan kan Schakel je wachtwoord niet herstellen, want Schakel kent je e-mailadres niet. Maak in dat geval een nieuw account.') + '</p>',
    inlogcode:
      fieldHtml({ name: 'code', label: t('Inlogcode'), auto: 'one-time-code', max: 12, placeholder: 'ABCD-EFGH' }) + carryHtml() +
      '<button class="btn primary" type="submit">' + t('Inloggen') + '</button>',
  };
  view.innerHTML = '<section class="auth">' +
    '<div class="auth-card card stack"><div class="auth-head">' + icon('user', 'ic auth-ico') + '<h1>' + titles[mode] + '</h1><p class="muted">' + intro[mode] + '</p></div>' +
    (tabs ? '<div class="seg" role="tablist"><a role="tab" href="#inloggen" data-noicon aria-selected="' + (mode === 'inloggen') + '">' + t('Inloggen') + '</a><a role="tab" href="#registreren" data-noicon aria-selected="' + (mode === 'registreren') + '">' + t('Account maken') + '</a></div>' : '') +
    '<form class="stack auth-form" novalidate>' + forms[mode] + '<p class="form-msg" role="alert"></p></form>' +
    (mode === 'inloggen' ? '<div class="or"><span>' + t('of') + '</span></div><a class="btn" href="#inlogcode">' + icon('swap') + t('Met inlogcode') + '</a>' +
      (googleOn ? '<a class="btn" href="#account">' + icon('user') + t('Inloggen met Google') + '</a>' : '') : '') +
    (!tabs ? '<a class="auth-link" href="#inloggen">' + icon('back') + t('Terug naar inloggen') + '</a>' : '') +
    '</div><p class="hint auth-foot">' + t('Je hebt geen account nodig om Schakel te gebruiken. Zonder account blijft je voortgang op dit toestel.') + '</p></section>';

  const form = view.querySelector<HTMLFormElement>('form')!;
  const msg = form.querySelector<HTMLElement>('.form-msg')!;
  const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const value = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '';
  const checked = (n: string) => (form.querySelector<HTMLInputElement>('input[name="' + n + '"]')?.checked ?? false);
  const setError = (field: string | undefined, text: string) => {
    form.querySelectorAll('.field-group').forEach((g) => { g.classList.remove('bad'); g.querySelector('.field-msg')!.textContent = ''; g.querySelector('input')?.removeAttribute('aria-invalid'); });
    msg.textContent = '';
    const g = field ? form.querySelector<HTMLElement>('[data-field="' + field + '"]') : null;
    if (g) {
      g.classList.add('bad');
      g.querySelector('.field-msg')!.textContent = text;
      const input = g.querySelector<HTMLInputElement>('input');
      input?.setAttribute('aria-invalid', 'true');
      focusTextField(input);
    } else msg.textContent = text;
  };

  /* Wachtwoord tonen of verbergen. */
  form.querySelectorAll<HTMLButtonElement>('.reveal').forEach((b) => b.onclick = () => {
    const input = b.parentElement!.querySelector('input')!, show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    b.setAttribute('aria-pressed', String(show));
    b.setAttribute('aria-label', show ? t('Verberg wachtwoord') : t('Toon wachtwoord'));
  });
  /* Sterkte van een nieuw wachtwoord. */
  const meter = form.querySelector<HTMLElement>('.meter');
  if (meter) form.querySelector<HTMLInputElement>('#f-wachtwoord')!.oninput = (e) => {
    const pw = (e.target as HTMLInputElement).value, s = pw ? strength(pw) : -1;
    meter.dataset.level = String(s);
    form.querySelector('#meter-text')!.textContent = s < 0 ? t('Minstens 8 tekens. Een zin van een paar woorden is sterk en makkelijk te onthouden.')
      : [t('Nog te kort: minstens 8 tekens.'), t('Redelijk. Langer is beter.'), t('Goed.'), t('Sterk wachtwoord.')][s];
  };
  /* Onder 16: toestemming van een ouder of verzorger. */
  form.querySelectorAll<HTMLInputElement>('input[name=leeftijd]').forEach((r) => r.onchange = () => {
    form.querySelector<HTMLElement>('.consent')!.hidden = !form.querySelector<HTMLInputElement>('input[value=jonger]')!.checked;
  });

  /* Wie een veld aanpast, ziet de foutmelding daarvan verdwijnen. */
  form.oninput = form.onchange = (e) => {
    const g = (e.target as HTMLElement).closest('.field-group');
    if (!g?.classList.contains('bad')) return;
    g.classList.remove('bad');
    g.querySelector('.field-msg')!.textContent = '';
    g.querySelector('input')?.removeAttribute('aria-invalid');
  };
  form.onsubmit = async (e) => {
    e.preventDefault();
    setError(undefined, '');
    const carry = checked('carry');
    /* Eerst wat de site zelf al kan nakijken. */
    if (mode !== 'inlogcode' && !value('naam').trim()) return setError('naam', t('Vul je gebruikersnaam in.'));
    if (mode === 'inlogcode' && value('code').replace(/[^A-Za-z0-9]/g, '').length !== 8) return setError('code', t('Een inlogcode heeft acht tekens, zoals ABCD-EFGH.'));
    if (mode !== 'inlogcode' && !value('wachtwoord')) return setError('wachtwoord', t('Vul je wachtwoord in.'));
    if (mode !== 'inloggen' && mode !== 'inlogcode' && value('wachtwoord').length < 8) return setError('wachtwoord', t('Kies een wachtwoord van minstens 8 tekens.'));
    const age = form.querySelector<HTMLInputElement>('input[name=leeftijd]:checked')?.value as Age | undefined;
    if (mode === 'registreren' && !age) return setError('leeftijd', t('Kies je leeftijd.'));
    if (mode === 'registreren' && age === 'jonger' && !checked('toestemming')) return setError('leeftijd', t('Voor een account onder de 16 is toestemming van een ouder of verzorger nodig.'));
    if (mode === 'wachtwoord-vergeten' && value('herstelcode').replace(/[^A-Za-z0-9]/g, '').length !== 16) return setError('herstelcode', t('Een herstelcode heeft zestien tekens, zoals ABCD-EFGH-JKLM-NPQR.'));
    const label = submit.textContent;
    submit.disabled = true;
    submit.textContent = t('Even geduld…');
    try {
      if (mode === 'inloggen') { await login(value('naam'), value('wachtwoord'), carry); goBack(); }
      else if (mode === 'inlogcode') { await childLogin(value('code'), carry); goBack(); }
      else if (mode === 'registreren') showRecovery(await register(value('naam'), value('wachtwoord'), age!, checked('toestemming'), carry), true);
      else showRecovery(await recover(value('naam'), value('herstelcode'), value('wachtwoord'), carry), false);
    } catch (err) {
      const p = problem(err);
      setError(mode === 'inlogcode' && p.field === undefined && err instanceof AccountError && err.code === 'onjuist' ? 'code' : p.field, p.text);
    } finally { if (submit.isConnected) { submit.disabled = false; submit.textContent = label; } }
  };
  focusTextField(form.querySelector('input'), view.querySelector('h1'));
}

/** Na registreren of herstellen: de herstelcode één keer laten zien, om te kopiëren of te downloaden. */
function showRecovery(code: string, fresh: boolean): void {
  const head = document.getElementById('head-me') as HTMLAnchorElement | null;
  if (head) headAccount(head, '');
  view.innerHTML = '<section class="auth"><div class="auth-card card stack"><div class="auth-head">' + icon('lock', 'ic auth-ico') +
    '<h1>' + (fresh ? t('Je account is klaar') : t('Je nieuwe wachtwoord is ingesteld')) + '</h1>' +
    '<p class="muted">' + t('Bewaar je herstelcode. Ben je je wachtwoord kwijt, dan stel je hiermee een nieuw wachtwoord in. Schakel kan deze code later niet meer tonen.') + '</p></div>' +
    '<p class="code-big">' + esc(code) + '</p>' +
    '<div class="row"><button class="btn" type="button" id="rc-copy">' + icon('copy') + t('Kopiëren') + '</button><button class="btn" type="button" id="rc-save">' + icon('save') + t('Downloaden') + '</button></div>' +
    '<label class="check"><input type="checkbox" id="rc-ok"> ' + t('Ik heb mijn herstelcode bewaard') + '</label>' +
    '<button class="btn primary" type="button" id="rc-done" disabled>' + icon('next') + t('Doorgaan') + '</button><p class="form-msg" role="status"></p></div></section>';
  const msg = view.querySelector<HTMLElement>('.form-msg')!;
  view.querySelector<HTMLButtonElement>('#rc-copy')!.onclick = () => navigator.clipboard.writeText(code).then(() => { msg.textContent = t('Gekopieerd.'); }, () => { msg.textContent = t('Kopiëren lukte niet. Selecteer de code en kopieer hem zelf.'); });
  view.querySelector<HTMLButtonElement>('#rc-save')!.onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([t('Herstelcode voor je Schakel-account') + ' (' + (accountState()?.naam ?? '') + '):\n' + code + '\n'], { type: 'text/plain' }));
    a.download = 'schakel-herstelcode.txt';
    a.click();
  };
  const ok = view.querySelector<HTMLInputElement>('#rc-ok')!, done = view.querySelector<HTMLButtonElement>('#rc-done')!;
  ok.onchange = () => { done.disabled = !ok.checked; };
  done.onclick = goBack;
}

/** De knop rechtsboven: Inloggen, of je naam als je bent ingelogd. */
export function headAccount(me: HTMLAnchorElement, profileIcon: string): void {
  const s = accountsOn ? accountState() : null;
  const name = s?.bouwer?.name ?? s?.naam ?? '';
  if (s) {
    me.innerHTML = '<span class="avatar" aria-hidden="true">' + esc((name || '?').slice(0, 1).toUpperCase()) + '</span><span class="head-name">' + esc(name) + '</span>';
    me.href = '#account';
    me.setAttribute('aria-label', t('Mijn account') + ': ' + name);
  } else if (accountsOn) {
    me.innerHTML = profileIcon + '<span class="head-name">' + t('Inloggen') + '</span>';
    me.href = '#inloggen';
    me.setAttribute('aria-label', t('Inloggen'));
  } else {
    me.innerHTML = profileIcon;
    me.href = '#account';
    me.setAttribute('aria-label', t('Mijn bouwprofiel'));
  }
  me.onclick = () => rememberReturn();
  /* Hetzelfde knopje in de vaste lesbalk (keuze Rene, 14 dec 2026). */
  const avatar = me.querySelector('.avatar');
  setAccountLink({ href: me.getAttribute('href') ?? '#account', label: s ? name || t('Mijn account') : accountsOn ? t('Inloggen') : t('Mijn bouwprofiel'), inner: avatar ? avatar.outerHTML : profileIcon });
}

if (typeof document !== 'undefined') document.addEventListener('click', (e) => { if ((e.target as Element | null)?.closest?.('.les-me')) rememberReturn(); });
