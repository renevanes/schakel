import { t } from './i18n';
import { currentUser, configured, login as googleLogin, logout as googleLogout, prepareGoogle, readBackup, saveBackup } from './google-account';
import { profiles, createLocal, selectLocal, localProfile, accountState } from './profiles';
import { view, doneCount, nextLesson, exportCode, importCode } from './shared';
import {
  AccountError, accountsOn, addBuilder, changePassword, childLogin, deleteAccount, download, login, logout, me, newCode, recover,
  register, removeBuilder, syncState, sync, useBuilder, type Builder,
} from './schakel-account';
import { galleryAccount } from './galerij';

/** Foutcodes van de server in gewone woorden. */
function problem(e: unknown): string {
  const code = e instanceof AccountError ? e.code : 'offline';
  const words: Record<string, string> = {
    naam: t('Kies een gebruikersnaam van 3 tot 30 tekens: letters, cijfers, punt of streepje.'),
    wachtwoord: t('Kies een wachtwoord van minstens 8 tekens.'),
    bezet: t('Die gebruikersnaam is al in gebruik. Kies een andere.'),
    onjuist: t('Dat klopt niet. Kijk de naam en het wachtwoord of de code nog eens na.'),
    'te-snel': t('Even wachten: je hebt het te vaak achter elkaar geprobeerd. Probeer het over een minuut opnieuw.'),
    toestemming: t('Alleen een volwassene kan een account maken.'),
    bijnaam: t('Vul eerst een bijnaam in.'),
    vol: t('Er kunnen hooguit 20 bouwers onder één account.'),
  };
  return words[code] ?? t('Dit is niet gelukt. Controleer je verbinding en probeer het opnieuw.');
}

/** note: een melding die na het opnieuw tekenen bovenaan blijft staan, zoals een nieuwe kindcode. */
export function renderAccount(note = ''): void {
  const box = document.createElement('section');
  box.className = 'stack account';
  view.replaceChildren(box);
  const el = <K extends keyof HTMLElementTagNameMap>(parent: HTMLElement, tag: K, label = ''): HTMLElementTagNameMap[K] => {
    const node = document.createElement(tag);
    node.textContent = label;
    parent.append(node);
    return node;
  };
  const card = (title: string, parent: HTMLElement = box) => {
    const section = el(parent, 'section');
    section.className = 'card stack';
    el(section, 'h2', title);
    return section;
  };
  const action = (parent: HTMLElement, label: string, fn: () => void | Promise<void>, primary = false) => {
    const button = el(parent, 'button', label);
    button.className = primary ? 'btn primary' : 'btn';
    button.type = 'button';
    button.onclick = async () => {
      button.disabled = true;
      status.textContent = '';
      try { await fn(); } catch (e) { status.textContent = problem(e); } finally { button.disabled = false; }
    };
    return button;
  };
  const field = (parent: HTMLElement, label: string, type: string, complete: string, max = 200) => {
    const input = document.createElement('input');
    input.type = type;
    input.autocomplete = complete as AutoFill;
    input.maxLength = max;
    if (type === 'text') { input.autocapitalize = 'none'; input.spellcheck = false; }
    el(parent, 'label', label).append(input);
    return input;
  };
  /** Een uitklapblok met een formulier, zodat de pagina rustig blijft. */
  const fold = (parent: HTMLElement, title: string, open = false) => {
    const d = el(parent, 'details');
    d.className = 'stack';
    d.open = open;
    el(d, 'summary', title);
    return d;
  };
  const carryBox = (parent: HTMLElement) => {
    const label = el(parent, 'label', ' ' + t('Neem de voortgang mee die nu op dit toestel staat'));
    label.className = 'check';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = doneCount() > 0;
    label.prepend(box);
    return box;
  };

  const user = currentUser();
  const acc = accountsOn ? accountState() : null;
  el(box, 'h1', t('Mijn bouwprofiel'));
  const dashboard = card(acc?.bouwer?.name || (user ? user.displayName || t('Google-account') : localProfile()?.name || t('Gast')));
  el(dashboard, 'p', doneCount() + t(' lessen klaar'));
  const lesson = el(dashboard, 'a', t('Ga naar je les') + ' · ' + nextLesson().title);
  lesson.href = '#les-' + nextLesson().id;
  el(dashboard, 'a', t('Mijn voortgang')).href = '#voortgang';
  const status = el(box, 'p', typeof note === 'string' ? note : '');
  status.setAttribute('role', 'status');

  if (accountsOn) schakelAccount();
  if (acc) return;

  if (user) {
    const cloud = card(t('Mijn reservekopie'));
    el(cloud, 'p', t('Bewaar lessen, badges, spullen en je bestellijst bij je Google-account. Oefenantwoorden, proefborden en testnotities blijven op dit toestel.'));
    action(cloud, t('Bekijk mijn reservekopie'), async () => {
      const previous = await readBackup(user);
      if (!box.isConnected) return;
      const panel = document.createElement('div');
      panel.className = 'stack';
      cloud.querySelector('[data-backup]')?.remove();
      panel.dataset.backup = '';
      cloud.append(panel);
      el(panel, 'p', previous ? t('Bewaard op') + ' ' + new Date(previous.revision).toLocaleString() : t('Je hebt nog geen reservekopie.'));
      if (previous) action(panel, t('Voeg deze kopie toe aan mijn voortgang'), () => {
        if (!importCode(previous.code)) throw Error('format');
        renderAccount();
      });
      action(panel, previous ? t('Vervang deze kopie met mijn huidige voortgang') : t('Bewaar mijn voortgang'), async () => {
        await saveBackup(user, exportCode(), previous);
        panel.remove();
        status.textContent = t('Je reservekopie is bewaard.');
      });
    });
    action(dashboard, t('Uitloggen'), googleLogout);
    return;
  }
  const local = card(t('Samen op één toestel'));
  el(local, 'p', t('Kies voor iedere bouwer een eigen naam. Iedereen op dit toestel kan deze profielen openen. Je eerdere werk staat bij Gast.'));
  const select = document.createElement('select');
  el(local, 'label', t('Kies een bouwer')).append(select);
  select.add(new Option(t('Gast'), ''));
  for (const profile of profiles()) select.add(new Option(profile.name, profile.id));
  select.value = localProfile()?.id || '';
  action(local, t('Open dit profiel'), () => { selectLocal(select.value); location.reload(); });
  const name = field(local, t('Naam voor een nieuw profiel'), 'text', 'off', 40);
  name.autocapitalize = 'words';
  action(local, t('Maak mijn profiel'), () => {
    if (!name.value.trim()) { name.focus(); status.textContent = t('Vul eerst een naam in.'); return; }
    createLocal(name.value); location.reload();
  });
  const google = card(t('Google-account'));
  el(google, 'p', configured ? t('Met Google krijg je een eigen bouwprofiel. Je kiest zelf wanneer je een reservekopie bewaart of ophaalt.') : t('Google-login is hier nog niet geactiveerd. Je kunt al wel een eigen profiel op dit toestel maken.'));
  if (configured) action(google, t('Google-login openen'), async () => {
    await prepareGoogle();
    if (!box.isConnected) return;
    google.querySelector('button')?.remove();
    action(google, t('Doorgaan met Google'), async () => { await googleLogin(); if (location.hash === '#account') renderAccount(); else location.reload(); }).focus();
  });

  /* ---------- Schakel-account ---------- */
  function schakelAccount(): void {
    if (!acc) return loggedOut();
    if (acc.rol === 'bouwer') return child();
    parent();
  }

  function syncLine(parent: HTMLElement): void {
    const line = el(parent, 'p');
    line.className = 'muted';
    const show = () => {
      line.textContent = syncState.error
        ? (syncState.error === 'offline' ? t('Nog niet bijgewerkt: er is geen internet. Dat gebeurt vanzelf zodra er weer verbinding is.') : t('Bijwerken lukte niet. Probeer het later opnieuw.'))
        : syncState.last ? t('Je voortgang is bijgewerkt om') + ' ' + new Date(syncState.last).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + '.' : t('Je voortgang wordt bijgewerkt na elke les, ook op je andere toestellen.');
    };
    show();
    action(parent, t('Werk mijn voortgang nu bij'), async () => { if (await sync()) renderAccount(); else show(); });
  }

  function loggedOut(): void {
    const c = card(t('Schakel-account'));
    el(c, 'p', t('Je hebt geen account nodig. Met een account gaat je voortgang mee naar je andere toestellen. Een ouder of begeleider maakt het account en zet de kinderen eronder, met alleen een bijnaam.'));
    const kid = fold(c, t('Ik heb een kindcode'), true);
    el(kid, 'p', t('Je ouder of begeleider geeft je een kindcode van acht tekens.'));
    const code = field(kid, t('Kindcode'), 'text', 'one-time-code', 12);
    code.placeholder = 'ABCD-EFGH';
    const carry = carryBox(kid);
    action(kid, t('Inloggen met mijn kindcode'), async () => {
      await childLogin(code.value, carry.checked);
      renderAccount();
    }, true);

    const inl = fold(c, t('Inloggen als ouder of begeleider'));
    const n1 = field(inl, t('Gebruikersnaam'), 'text', 'username', 30);
    const p1 = field(inl, t('Wachtwoord'), 'password', 'current-password');
    action(inl, t('Inloggen'), async () => { await login(n1.value, p1.value); renderAccount(); }, true);

    const reg = fold(c, t('Account maken'));
    el(reg, 'p', t('Voor ouders, begeleiders en volwassen bouwers. Schakel vraagt geen e-mail en geen echte naam. Kies een gebruikersnaam die niet je eigen naam is.'));
    const n2 = field(reg, t('Gebruikersnaam'), 'text', 'username', 30);
    const p2 = field(reg, t('Wachtwoord (minstens 8 tekens)'), 'password', 'new-password');
    const adult = carryBox(reg);
    adult.checked = false;
    adult.parentElement!.lastChild!.textContent = ' ' + t('Ik ben 16 jaar of ouder. Voor kinderen onder de 16 maak ik het account als ouder of begeleider.');
    action(reg, t('Maak mijn account'), async () => {
      if (!adult.checked) { status.textContent = t('Alleen een volwassene kan een account maken.'); return; }
      showRecovery(await register(n2.value, p2.value), true);
    }, true);

    const lost = fold(c, t('Wachtwoord kwijt'));
    el(lost, 'p', t('Gebruik de herstelcode die je kreeg toen je het account maakte. Je krijgt dan meteen een nieuwe herstelcode.'));
    const n3 = field(lost, t('Gebruikersnaam'), 'text', 'username', 30);
    const r3 = field(lost, t('Herstelcode'), 'text', 'off', 24);
    r3.placeholder = 'ABCD-EFGH-JKLM-NPQR';
    const p3 = field(lost, t('Nieuw wachtwoord'), 'password', 'new-password');
    action(lost, t('Zet mijn nieuwe wachtwoord'), async () => showRecovery(await recover(n3.value, r3.value, p3.value), false), true);
  }

  /** Na registreren of herstellen: de herstelcode één keer laten zien. Schakel kan hem daarna niet meer tonen. */
  function showRecovery(code: string, fresh: boolean): void {
    box.replaceChildren();
    el(box, 'h1', fresh ? t('Je account is klaar') : t('Je nieuwe wachtwoord werkt'));
    const c = card(t('Bewaar je herstelcode'));
    el(c, 'p', t('Ben je je wachtwoord kwijt, dan zet je met deze code een nieuw wachtwoord. Schakel kan hem later niet meer laten zien. Schrijf hem op of bewaar hem in je wachtwoordbeheer.'));
    const pre = el(c, 'p', code);
    pre.className = 'code-big';
    action(c, t('Kopieer de herstelcode'), async () => { await navigator.clipboard.writeText(code); status.textContent = t('Gekopieerd.'); });
    action(c, t('Klaar, ik heb hem bewaard'), () => renderAccount(), true);
    box.append(status);
  }

  function child(): void {
    const c = card(t('Ingelogd met een kindcode'));
    el(c, 'p', t('Je bouwt als') + ' ' + (acc!.bouwer?.name ?? '') + '. ' + t('Je ouder of begeleider beheert dit account.'));
    syncLine(c);
    action(c, t('Uitloggen'), async () => { await logout(); renderAccount(); });
    galleryAccount(box, false);
  }

  function parent(): void {
    const c = card(t('Account') + ' ' + (acc!.naam ?? ''));
    const list = el(c, 'div');
    list.className = 'stack';
    el(list, 'p', t('Even laden…'));
    const active = acc!.bouwer;
    if (active) syncLine(c);

    void me().then(({ bouwers }) => {
      if (!list.isConnected) return;
      list.replaceChildren();
      el(list, 'h3', t('Bouwers'));
      if (!bouwers.length) el(list, 'p', t('Zet hieronder iedereen die gaat bouwen, ook jezelf als je zelf meedoet. Een bijnaam is genoeg.'));
      for (const b of bouwers) builderRow(list, b, active?.id === b.id);
    }).catch((e) => { if (list.isConnected) list.replaceChildren(Object.assign(document.createElement('p'), { textContent: problem(e) })); if (!accountState()) renderAccount(); });

    const add = fold(c, t('Bouwer toevoegen'));
    const nick = field(add, t('Bijnaam'), 'text', 'off', 30);
    nick.autocapitalize = 'words';
    action(add, t('Voeg deze bouwer toe'), async () => {
      if (!nick.value.trim()) { nick.focus(); status.textContent = t('Vul eerst een bijnaam in.'); return; }
      const b = await addBuilder(nick.value);
      renderAccount(t('Kindcode voor') + ' ' + b.bijnaam + ': ' + b.code + '. ' + t('Hiermee logt deze bouwer in op een eigen toestel.'));
    });

    const pw = fold(c, t('Wachtwoord wijzigen'));
    const old = field(pw, t('Huidig wachtwoord'), 'password', 'current-password');
    const fresh = field(pw, t('Nieuw wachtwoord'), 'password', 'new-password');
    action(pw, t('Wijzig mijn wachtwoord'), async () => {
      await changePassword(old.value, fresh.value);
      old.value = fresh.value = '';
      status.textContent = t('Je wachtwoord is gewijzigd.');
    });

    const data = fold(c, t('Je gegevens'));
    el(data, 'p', t('Schakel bewaart de gebruikersnaam, de bijnamen en de voortgang per bouwer. Geen e-mail, geen echte namen. Een account dat twee jaar niet gebruikt is, gaat vanzelf weg.'));
    action(data, t('Download mijn gegevens'), async () => {
      const blob = new Blob([JSON.stringify(await download(), null, 2)], { type: 'application/json' });
      const a = el(data, 'a');
      a.href = URL.createObjectURL(blob);
      a.download = 'schakel-account.json';
      a.click();
      a.remove();
    });
    action(data, t('Account verwijderen'), () => {
      const sure = el(data, 'div');
      sure.className = 'stack';
      el(sure, 'p', t('Weet je het zeker? Het account, alle bouwers en hun voortgang op de server gaan weg. Wat op dit toestel staat, blijft bij Gast.'));
      action(sure, t('Ja, verwijder alles'), async () => { await deleteAccount(); renderAccount(t('Je account is verwijderd.')); });
    });
    action(c, t('Uitloggen'), async () => { await logout(); renderAccount(); });
    galleryAccount(box, true);
  }

  function builderRow(list: HTMLElement, b: Builder, here: boolean): void {
    const row = el(list, 'div');
    row.className = 'card stack';
    el(row, 'b', b.bijnaam + (here ? ' · ' + t('bouwt nu op dit toestel') : ''));
    const actions = el(row, 'div');
    actions.className = 'row';
    if (!here) {
      const carry = carryBox(row);
      row.insertBefore(carry.parentElement!, actions);
      action(actions, t('Bouw hier als') + ' ' + b.bijnaam, async () => { await useBuilder({ id: b.id, name: b.bijnaam }, carry.checked); renderAccount(); }, true);
    } else action(actions, t('Stop met bouwen op dit toestel'), async () => { await sync().catch(() => false); await useBuilder(undefined); renderAccount(); });
    action(actions, t('Nieuwe kindcode'), async () => {
      const { code } = await newCode(b.id);
      status.textContent = t('Nieuwe kindcode voor') + ' ' + b.bijnaam + ': ' + code + '. ' + t('De oude code werkt niet meer.');
    });
    action(actions, t('Verwijder bouwer'), () => {
      const sure = el(row, 'div');
      sure.className = 'stack';
      el(sure, 'p', t('Weet je het zeker? De voortgang van deze bouwer op de server gaat weg.'));
      action(sure, t('Ja, verwijder') + ' ' + b.bijnaam, async () => { await removeBuilder(b.id); if (here) await useBuilder(undefined); renderAccount(); });
    });
  }
}
