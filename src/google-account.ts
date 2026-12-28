import config from './firebase-config.json' with { type: 'json' };
import { ZONDER_DIENSTEN } from './pakket.ts';
import { googleNamespace } from './profiles.ts';
import { loadProfile } from './shared.ts';

interface User { uid: string; displayName: string | null; getIdToken(): Promise<string> }
interface Auth { currentUser: User | null; authStateReady(): Promise<void> }
interface AuthSDK {
  initializeAuth(app: unknown, options: object): Auth;
  browserSessionPersistence: unknown;
  browserPopupRedirectResolver: unknown;
  GoogleAuthProvider: new () => object;
  signInWithPopup(auth: Auth, provider: object): Promise<{user: User}>;
  signOut(auth: Auth): Promise<void>;
}
export const configured = !ZONDER_DIENSTEN && Object.values(config).every(Boolean);
const base = ZONDER_DIENSTEN ? '' : 'https://www.gstatic.com/firebasejs/11.10.0/';
const sessionKey = 'schakel.google.session';
let auth: Auth, api: AuthSDK;
let loading: Promise<void> | undefined;
export function prepareGoogle(): Promise<void> {
  if (!loading) loading = (async () => {
    const [app, sdk] = await Promise.all(['firebase-app.js','firebase-auth.js'].map(file => import(/* @vite-ignore */ base + file)));
    api = sdk as AuthSDK;
    auth = api.initializeAuth(app.initializeApp(config), { persistence: api.browserSessionPersistence, popupRedirectResolver: api.browserPopupRedirectResolver });
    await auth.authStateReady();
  })().catch(error => { loading = undefined; throw error; });
  return loading;
}
export function currentUser(): User | null { return auth?.currentUser ?? null; }
function activate(user: User): void {
  googleNamespace(user.uid);
  loadProfile();
}
export async function restoreGoogle(): Promise<void> {
  try {
    if (!configured || !sessionStorage.getItem(sessionKey)) return;
    await prepareGoogle();
    if (auth.currentUser) activate(auth.currentUser);
    else sessionStorage.removeItem(sessionKey);
  } catch { /* Local learning remains available offline. */ }
}
export async function login(): Promise<void> {
  const {user} = await api.signInWithPopup(auth, new api.GoogleAuthProvider());
  sessionStorage.setItem(sessionKey,'1');
  activate(user);
}
export async function logout(): Promise<void> {
  await api.signOut(auth);
  sessionStorage.removeItem(sessionKey);
  location.reload();
}
export interface Backup { code: string; revision: string }
function endpoint(user: User): string {
  return 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(config.projectId) +
    '/databases/(default)/documents/schakelProfiles/' + encodeURIComponent(user.uid);
}
async function request(user: User, suffix = '', options: RequestInit = {}): Promise<Response> {
  const token = await user.getIdToken();
  if (currentUser()?.uid !== user.uid) throw Error('account');
  const res = await fetch(endpoint(user) + suffix, { ...options, cache:'no-store', headers: { Authorization: 'Bearer ' + token, 'Content-Type':'application/json' } });
  if (currentUser()?.uid !== user.uid) throw Error('account');
  return res;
}
export async function readBackup(user: User): Promise<Backup | null> {
  const res = await request(user);
  if (res.status === 404) return null;
  if (!res.ok) throw Error('read');
  const doc = await res.json();
  if (typeof doc.fields?.code?.stringValue !== 'string' || typeof doc.updateTime !== 'string') throw Error('format');
  return {code: doc.fields.code.stringValue, revision: doc.updateTime};
}
export async function saveBackup(user: User, code: string, previous: Backup | null): Promise<void> {
  const condition = previous ? 'currentDocument.updateTime=' + encodeURIComponent(previous.revision) : 'currentDocument.exists=false';
  const res = await request(user, '?' + condition, {method:'PATCH', body:JSON.stringify({fields:{code:{stringValue:code}}})});
  if (!res.ok) throw Error('write');
}
