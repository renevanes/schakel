export interface Profile { id: string; name: string }
const roster = 'schakel.profiles';
const selected = 'schakel.localProfile';
const uuid = /^[a-f0-9-]{36}$/;
export function profiles(): Profile[] {
  try {
    const rows: unknown = JSON.parse(localStorage.getItem(roster) || '[]');
    return Array.isArray(rows) ? rows.filter(p => p && uuid.test(p.id) && typeof p.name === 'string') : [];
  } catch { return []; }
}
export function localProfile(): Profile | undefined {
  try { return profiles().find(p => p.id === sessionStorage.getItem(selected)); } catch { return undefined; }
}
export function selectLocal(id: string): void {
  if (id && !profiles().some(p => p.id === id)) throw Error('profile');
  sessionStorage.setItem(selected, id);
}
export function createLocal(name: string): void {
  const clean = name.trim().slice(0, 40);
  if (!clean) throw Error('name');
  const id = crypto.randomUUID();
  localStorage.setItem(roster, JSON.stringify([...profiles(), { id, name: clean }]));
  selectLocal(id);
}
/* ---------- Schakel-account: wie er op dit toestel is ingelogd ---------- */
export interface AccountState { token: string; rol: 'ouder' | 'bouwer'; naam?: string; bouwer?: Profile }
const ACCOUNT = 'schakel.account';
export function accountState(): AccountState | null {
  try {
    const s = JSON.parse(localStorage.getItem(ACCOUNT) || 'null') as AccountState | null;
    if (!s || typeof s.token !== 'string' || (s.rol !== 'ouder' && s.rol !== 'bouwer')) return null;
    if (s.bouwer && !(uuid.test(s.bouwer.id) && typeof s.bouwer.name === 'string')) delete s.bouwer;
    return s;
  } catch { return null; }
}
export function setAccountState(s: AccountState | null): void {
  try { if (s) localStorage.setItem(ACCOUNT, JSON.stringify(s)); else localStorage.removeItem(ACCOUNT); } catch { /* zonder opslag geen account */ }
  namespace = s?.bouwer ? 'acc.' + s.bouwer.id : localProfile()?.id || '';
}
let namespace = (() => { const b = accountState()?.bouwer; return b ? 'acc.' + b.id : localProfile()?.id || ''; })();
export function googleNamespace(uid: string): void { namespace = 'google.' + encodeURIComponent(uid); }
export function scoped(key: string): string { return namespace ? key + '.' + namespace : key; }
