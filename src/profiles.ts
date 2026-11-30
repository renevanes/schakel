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
let namespace = localProfile()?.id || '';
export function googleNamespace(uid: string): void { namespace = 'google.' + encodeURIComponent(uid); }
export function scoped(key: string): string { return namespace ? key + '.' + namespace : key; }
